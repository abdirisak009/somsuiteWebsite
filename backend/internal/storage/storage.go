// Package storage provides S3-compatible object storage (MinIO) for the CMS:
// image uploads and generated PDFs. When not configured, Enabled() is false and
// callers fall back to inline behaviour.
package storage

import (
	"context"
	"errors"
	"fmt"
	"io"
	"path"
	"strings"
	"time"

	"github.com/minio/minio-go/v7"
	"github.com/minio/minio-go/v7/pkg/credentials"
)

// Config holds the connection settings for the object store.
type Config struct {
	Endpoint  string // host:port, no scheme (e.g. "minio:9000")
	AccessKey string
	SecretKey string
	Bucket    string
	UseSSL    bool
}

// Storage is a thin wrapper around the MinIO client scoped to one bucket.
type Storage struct {
	client *minio.Client
	bucket string
}

// Object is the result of a Get.
type Object struct {
	Body        io.ReadCloser
	ContentType string
	Size        int64
}

var ErrNotConfigured = errors.New("object storage is not configured")

// New connects to the object store and ensures the bucket exists.
// Returns (nil, nil) when Endpoint is empty so the app runs without storage.
func New(cfg Config) (*Storage, error) {
	if strings.TrimSpace(cfg.Endpoint) == "" {
		return nil, nil
	}
	client, err := minio.New(cfg.Endpoint, &minio.Options{
		Creds:  credentials.NewStaticV4(cfg.AccessKey, cfg.SecretKey, ""),
		Secure: cfg.UseSSL,
	})
	if err != nil {
		return nil, fmt.Errorf("storage: connect: %w", err)
	}

	// Wait for the object store to be reachable (it may start after the API).
	var lastErr error
	for attempt := 0; attempt < 15; attempt++ {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		exists, err := client.BucketExists(ctx, cfg.Bucket)
		if err == nil {
			if !exists {
				err = client.MakeBucket(ctx, cfg.Bucket, minio.MakeBucketOptions{})
			}
		}
		cancel()
		if err == nil {
			return &Storage{client: client, bucket: cfg.Bucket}, nil
		}
		lastErr = err
		time.Sleep(2 * time.Second)
	}
	return nil, fmt.Errorf("storage: bucket not ready after retries: %w", lastErr)
}

// Enabled reports whether storage is usable.
func (s *Storage) Enabled() bool { return s != nil && s.client != nil }

// Upload stores an object under key and returns the key.
// contentType may be empty (defaults to application/octet-stream).
func (s *Storage) Upload(ctx context.Context, key string, r io.Reader, size int64, contentType string) (string, error) {
	if !s.Enabled() {
		return "", ErrNotConfigured
	}
	if contentType == "" {
		contentType = "application/octet-stream"
	}
	key = strings.TrimPrefix(path.Clean("/"+key), "/")
	_, err := s.client.PutObject(ctx, s.bucket, key, r, size, minio.PutObjectOptions{
		ContentType: contentType,
	})
	if err != nil {
		return "", fmt.Errorf("storage: put %q: %w", key, err)
	}
	return key, nil
}

// Get streams an object by key. Caller must Close Object.Body.
func (s *Storage) Get(ctx context.Context, key string) (*Object, error) {
	if !s.Enabled() {
		return nil, ErrNotConfigured
	}
	key = strings.TrimPrefix(path.Clean("/"+key), "/")
	obj, err := s.client.GetObject(ctx, s.bucket, key, minio.GetObjectOptions{})
	if err != nil {
		return nil, err
	}
	info, err := obj.Stat()
	if err != nil {
		_ = obj.Close()
		// Normalise "not found" so handlers can return 404.
		if minio.ToErrorResponse(err).Code == "NoSuchKey" {
			return nil, ErrNotFound
		}
		return nil, err
	}
	return &Object{Body: obj, ContentType: info.ContentType, Size: info.Size}, nil
}

// ErrNotFound is returned by Get when the key does not exist.
var ErrNotFound = errors.New("object not found")
