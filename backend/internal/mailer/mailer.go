// Package mailer sends transactional email over SMTP (e.g. new-enquiry
// notifications to the team inbox). When not configured, Enabled() is false
// and Send is a no-op so the app runs without email.
package mailer

import (
	"fmt"
	"net"
	"net/smtp"
	"strings"
)

// Config holds SMTP settings. Host empty = disabled.
type Config struct {
	Host     string // e.g. "smtp.gmail.com"
	Port     string // e.g. "587"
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

// Send delivers an HTML email. replyTo may be empty.
func (m *Mailer) Send(subject, htmlBody, replyTo string) error {
	if !m.Enabled() {
		return fmt.Errorf("mailer: not configured")
	}
	port := strings.TrimSpace(m.cfg.Port)
	if port == "" {
		port = "587"
	}
	addr := net.JoinHostPort(m.cfg.Host, port)

	var b strings.Builder
	fmt.Fprintf(&b, "From: %s\r\n", m.cfg.From)
	fmt.Fprintf(&b, "To: %s\r\n", m.cfg.To)
	if rt := strings.TrimSpace(replyTo); rt != "" {
		fmt.Fprintf(&b, "Reply-To: %s\r\n", rt)
	}
	fmt.Fprintf(&b, "Subject: %s\r\n", subject)
	b.WriteString("MIME-Version: 1.0\r\n")
	b.WriteString("Content-Type: text/html; charset=UTF-8\r\n")
	b.WriteString("\r\n")
	b.WriteString(htmlBody)

	// Use PLAIN auth only when a username is set; some relays (and local catchers)
	// accept unauthenticated mail. smtp.SendMail upgrades to STARTTLS automatically
	// when the server offers it (standard for port 587 — Gmail, Workspace, relays).
	var auth smtp.Auth
	if strings.TrimSpace(m.cfg.Username) != "" {
		auth = smtp.PlainAuth("", m.cfg.Username, m.cfg.Password, m.cfg.Host)
	}
	return smtp.SendMail(addr, auth, m.cfg.From, []string{m.cfg.To}, []byte(b.String()))
}
