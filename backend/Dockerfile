# Build from repository root: docker compose -f backend/docker-compose.yml build
FROM golang:1.22-alpine AS build
WORKDIR /src
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /server ./cmd

FROM alpine:3.19
RUN apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=build /server ./server
COPY public ./public
EXPOSE 8081
USER nobody
ENTRYPOINT ["/app/server"]
