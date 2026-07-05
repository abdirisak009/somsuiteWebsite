package handlers

import (
	"fmt"
	"html"
	"log/slog"
	"strings"
	"time"
)

// notifyNewRequest emails the team inbox with a new Contact / service-request
// submission. It runs in the background and never blocks the HTTP response.
func (h *Handlers) notifyNewRequest(name, service, description, email, phone, company string) {
	if h.mailer == nil || !h.mailer.Enabled() {
		return
	}

	displayName := strings.TrimSpace(name)
	if displayName == "" {
		displayName = "Website visitor"
	}
	subject := fmt.Sprintf("New website enquiry — %s", displayName)
	body := buildEnquiryEmail(name, service, description, email, phone, company)

	// Retry transient SMTP failures (timeouts, rate limits) so a submission is
	// not silently lost. Runs in the background; never blocks the HTTP response.
	go func() {
		var err error
		for attempt := 1; attempt <= 3; attempt++ {
			if err = h.mailer.Send(subject, body, strings.TrimSpace(email)); err == nil {
				slog.Info("enquiry email sent", "to", h.mailer.NotifyTo(), "from_visitor", email, "attempt", attempt)
				return
			}
			slog.Warn("enquiry email attempt failed", "attempt", attempt, "to", h.mailer.NotifyTo(), "err", err)
			time.Sleep(time.Duration(attempt) * 3 * time.Second)
		}
		slog.Error("enquiry email gave up after retries", "to", h.mailer.NotifyTo(), "from_visitor", email, "err", err)
	}()
}

// buildEnquiryEmail renders a simple, readable HTML email of the submission.
func buildEnquiryEmail(name, service, description, email, phone, company string) string {
	row := func(label, value string) string {
		v := strings.TrimSpace(value)
		if v == "" {
			v = "—"
		}
		return fmt.Sprintf(
			`<tr><td style="padding:8px 14px;font-weight:600;color:#25362c;white-space:nowrap;vertical-align:top">%s</td>`+
				`<td style="padding:8px 14px;color:#333">%s</td></tr>`,
			html.EscapeString(label), html.EscapeString(v),
		)
	}

	return `<!doctype html><html><body style="margin:0;background:#f4f6f5;font-family:Arial,Helvetica,sans-serif">` +
		`<div style="max-width:600px;margin:0 auto;padding:24px">` +
		`<div style="background:#25362c;border-radius:14px 14px 0 0;padding:20px 24px">` +
		`<h1 style="margin:0;color:#a8ef85;font-size:18px">New website enquiry</h1>` +
		`<p style="margin:6px 0 0;color:#cfe9c2;font-size:13px">Submitted via somsuite.tech</p></div>` +
		`<table style="width:100%;border-collapse:collapse;background:#fff;border-radius:0 0 14px 14px;overflow:hidden">` +
		row("Name", name) +
		row("Email", email) +
		row("Phone", phone) +
		row("Company", company) +
		row("Service / Subject", service) +
		`<tr><td style="padding:8px 14px;font-weight:600;color:#25362c;vertical-align:top">Message</td>` +
		`<td style="padding:8px 14px;color:#333;white-space:pre-wrap">` + html.EscapeString(strings.TrimSpace(description)) + `</td></tr>` +
		`</table>` +
		`<p style="color:#888;font-size:12px;margin:16px 4px 0">Reply directly to this email to respond to the sender.</p>` +
		`</div></body></html>`
}
