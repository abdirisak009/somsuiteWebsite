# Build from repository root: docker compose -f backend/docker-compose.yml build
FROM golang:1.25-alpine AS build
WORKDIR /src
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /server ./cmd

FROM alpine:3.19
RUN apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=build /server ./server
# PDF-branding logo is optional: the server falls back gracefully when absent
# (findDefaultLogoPath). Set COMPANY_LOGO_PATH (mounted file) or use object
# storage to supply it. No repo-root COPY here, so the image builds regardless
# of Docker build context (Dokploy, compose, plain docker).
EXPOSE 8081
USER nobody
ENTRYPOINT ["/app/server"]
