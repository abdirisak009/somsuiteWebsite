package handlers

import (
	"bytes"
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"path"
	"strings"
	"time"

	"somsuite/backend/internal/storage"
	"somsuite/backend/pkg/response"

	"github.com/gin-gonic/gin"
)

// archivePDF best-effort uploads a generated PDF to object storage.
// Failures are logged but never block the HTTP response.
func (h *Handlers) archivePDF(ctx context.Context, key string, data []byte) {
	if !h.storage.Enabled() {
		return
	}
	if _, err := h.storage.Upload(ctx, key, bytes.NewReader(data), int64(len(data)), "application/pdf"); err != nil {
		slog.Warn("pdf archive failed", "key", key, "err", err)
	}
}

// maxUploadBytes caps a single uploaded file (images / PDFs).
const maxUploadBytes = 20 << 20 // 20 MiB

// allowedUploadTypes maps accepted content types to a folder prefix.
var allowedUploadTypes = map[string]string{
	"image/png":       "images",
	"image/jpeg":      "images",
	"image/jpg":       "images",
	"image/webp":      "images",
	"image/gif":       "images",
	"image/svg+xml":   "images",
	"application/pdf": "pdfs",
}

// randomKeyHex returns a random hex string for object names.
func randomKeyHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

// Upload handles POST /uploads (protected): multipart "file" → object store.
// Returns { key, url, contentType } where url is the browser-loadable path.
func (h *Handlers) Upload(c *gin.Context) {
	if !h.storage.Enabled() {
		response.Error(c, http.StatusServiceUnavailable, "file storage is not configured (set STORAGE_ENDPOINT)")
		return
	}

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, maxUploadBytes+1024)
	fileHeader, err := c.FormFile("file")
	if err != nil {
		response.Error(c, http.StatusBadRequest, "missing 'file' in multipart form")
		return
	}
	if fileHeader.Size > maxUploadBytes {
		response.Error(c, http.StatusRequestEntityTooLarge, "file exceeds 20MB limit")
		return
	}

	contentType := fileHeader.Header.Get("Content-Type")
	folder, ok := allowedUploadTypes[strings.ToLower(strings.TrimSpace(contentType))]
	if !ok {
		response.Error(c, http.StatusUnsupportedMediaType, "unsupported file type (images and PDF only)")
		return
	}

	src, err := fileHeader.Open()
	if err != nil {
		response.Error(c, http.StatusBadRequest, "could not read uploaded file")
		return
	}
	defer src.Close()

	ext := strings.ToLower(path.Ext(fileHeader.Filename))
	key := fmt.Sprintf("%s/%s/%s%s", folder, time.Now().UTC().Format("2006/01"), randomKeyHex(12), ext)

	if _, err := h.storage.Upload(c.Request.Context(), key, src, fileHeader.Size, contentType); err != nil {
		response.Error(c, http.StatusInternalServerError, "upload failed")
		return
	}

	response.JSON(c, http.StatusOK, gin.H{
		"key":         key,
		"url":         "/public/files/" + key,
		"contentType": contentType,
	})
}

// ServeFile handles GET /public/files/*key (public): streams an object.
func (h *Handlers) ServeFile(c *gin.Context) {
	if !h.storage.Enabled() {
		response.Error(c, http.StatusServiceUnavailable, "file storage is not configured")
		return
	}
	key := strings.TrimPrefix(c.Param("key"), "/")
	if key == "" {
		response.Error(c, http.StatusBadRequest, "missing file key")
		return
	}

	obj, err := h.storage.Get(c.Request.Context(), key)
	if err != nil {
		if errors.Is(err, storage.ErrNotFound) {
			response.Error(c, http.StatusNotFound, "file not found")
			return
		}
		response.Error(c, http.StatusInternalServerError, "could not read file")
		return
	}
	defer obj.Body.Close()

	if obj.ContentType != "" {
		c.Header("Content-Type", obj.ContentType)
	}
	// Long cache: object keys are content-unique (random), safe to cache hard.
	c.Header("Cache-Control", "public, max-age=31536000, immutable")
	c.Status(http.StatusOK)
	_, _ = io.Copy(c.Writer, obj.Body)
}
