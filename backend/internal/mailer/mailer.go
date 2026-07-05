// Package mailer sends transactional email over SMTP (e.g. new-enquiry
// notifications to the team inbox). When not configured, Enabled() is false
// and Send is a no-op so the app runs without email.
package mailer

import (
	"crypto/tls"
	"fmt"
	"net"
	"net/smtp"
	"strings"
	"time"
)

// dialTimeout bounds the whole SMTP conversation so a slow relay can never hang
// the sender goroutine indefinitely.
const dialTimeout = 20 * time.Second

// Config holds SMTP settings. Host empty = disabled.
type Config struct {
	Host     string // e.g. "smtp.gmail.com"
	Port     string // e.g. "587" (STARTTLS) or "465" (implicit TLS)
	Username string
	Password string // app password / SMTP token
	From     string // envelope + header From (e.g. "Somsuite <info@somsuite.tech>")
	To       string // notification recipient (e.g. "info@somsuite.tech")
}

// Mailer sends mail via the configured SMTP relay.
type Mailer struct {
	cfg Config
}

// New returns a Mailer. It is always non-nil; check Enabled().
func New(cfg Config) *Mailer { return &Mailer{cfg: cfg} }

// Enabled reports whether SMTP is configured.
func (m *Mailer) Enabled() bool {
	return m != nil && strings.TrimSpace(m.cfg.Host) != "" &&
		strings.TrimSpace(m.cfg.From) != "" && strings.TrimSpace(m.cfg.To) != ""
}

// NotifyTo returns the configured recipient.
func (m *Mailer) NotifyTo() string { return m.cfg.To }

// Send delivers an HTML email with a bounded timeout. replyTo may be empty.
// Supports both STARTTLS (587) and implicit TLS (465); auth is optional.
func (m *Mailer) Send(subject, htmlBody, replyTo string) error {
	if !m.Enabled() {
		return fmt.Errorf("mailer: not configured")
	}
	port := strings.TrimSpace(m.cfg.Port)
	if port == "" {
		port = "587"
	}
	addr := net.JoinHostPort(m.cfg.Host, port)

	conn, err := net.DialTimeout("tcp", addr, dialTimeout)
	if err != nil {
		return fmt.Errorf("mailer: dial %s: %w", addr, err)
	}
	_ = conn.SetDeadline(time.Now().Add(dialTimeout))

	// Port 465 uses implicit TLS from the first byte.
	if port == "465" {
		conn = tls.Client(conn, &tls.Config{ServerName: m.cfg.Host})
	}

	client, err := smtp.NewClient(conn, m.cfg.Host)
	if err != nil {
		_ = conn.Close()
		return fmt.Errorf("mailer: smtp client: %w", err)
	}
	defer client.Close()

	// STARTTLS on 587/25 when the server advertises it.
	if port != "465" {
		if ok, _ := client.Extension("STARTTLS"); ok {
			if err := client.StartTLS(&tls.Config{ServerName: m.cfg.Host}); err != nil {
				return fmt.Errorf("mailer: starttls: %w", err)
			}
		}
	}

	if strings.TrimSpace(m.cfg.Username) != "" {
		auth := smtp.PlainAuth("", m.cfg.Username, m.cfg.Password, m.cfg.Host)
		if ok, _ := client.Extension("AUTH"); ok {
			if err := client.Auth(auth); err != nil {
				return fmt.Errorf("mailer: auth: %w", err)
			}
		}
	}

	if err := client.Mail(envelopeAddr(m.cfg.From)); err != nil {
		return fmt.Errorf("mailer: MAIL FROM: %w", err)
	}
	if err := client.Rcpt(m.cfg.To); err != nil {
		return fmt.Errorf("mailer: RCPT: %w", err)
	}

	w, err := client.Data()
	if err != nil {
		return fmt.Errorf("mailer: DATA: %w", err)
	}
	msg := buildMessage(m.cfg.From, m.cfg.To, subject, htmlBody, replyTo)
	if _, err := w.Write([]byte(msg)); err != nil {
		return fmt.Errorf("mailer: write: %w", err)
	}
	if err := w.Close(); err != nil {
		return fmt.Errorf("mailer: close data: %w", err)
	}
	return client.Quit()
}

// buildMessage renders the RFC 5322 message.
func buildMessage(from, to, subject, htmlBody, replyTo string) string {
	var b strings.Builder
	fmt.Fprintf(&b, "From: %s\r\n", from)
	fmt.Fprintf(&b, "To: %s\r\n", to)
	if rt := strings.TrimSpace(replyTo); rt != "" {
		fmt.Fprintf(&b, "Reply-To: %s\r\n", rt)
	}
	fmt.Fprintf(&b, "Subject: %s\r\n", subject)
	b.WriteString("MIME-Version: 1.0\r\n")
	b.WriteString("Content-Type: text/html; charset=UTF-8\r\n")
	b.WriteString("\r\n")
	b.WriteString(htmlBody)
	return b.String()
}

// envelopeAddr strips a display name, leaving the bare address for MAIL FROM.
func envelopeAddr(from string) string {
	if i := strings.LastIndex(from, "<"); i >= 0 {
		if j := strings.Index(from[i:], ">"); j >= 0 {
			return strings.TrimSpace(from[i+1 : i+j])
		}
	}
	return strings.TrimSpace(from)
}
