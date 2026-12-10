"""Branded PDF rendering for quotations and digital contracts."""

from __future__ import annotations

import base64
import io
from decimal import Decimal
from xml.sax.saxutils import escape

from django.conf import settings
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Image,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

BRAND = settings.BRANDING


def _hex(value: str) -> colors.Color:
    return colors.HexColor(value or "#78d655")


GREEN = _hex(BRAND.get("brand_green", "#78d655"))
DARK = _hex(BRAND.get("brand_dark", "#25362b"))
MUTED = colors.HexColor("#6b7a70")
LIGHT_LINE = colors.HexColor("#dbe7de")
SOFT_GREEN = colors.HexColor("#eef8e7")


def _styles():
    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="BrandTitle",
            parent=styles["Heading1"],
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=24,
            textColor=DARK,
            spaceAfter=2,
        )
    )
    styles.add(
        ParagraphStyle(
            name="BrandTag",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            textColor=MUTED,
            leading=13,
        )
    )
    styles.add(
        ParagraphStyle(
            name="DocLabel",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10,
            textColor=GREEN,
            leading=14,
            alignment=2,
            spaceAfter=2,
        )
    )
    styles.add(
        ParagraphStyle(
            name="DocNumber",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=15,
            textColor=DARK,
            leading=18,
            alignment=2,
        )
    )
    styles.add(
        ParagraphStyle(
            name="Small",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9,
            leading=13,
            textColor=MUTED,
        )
    )
    styles.add(
        ParagraphStyle(
            name="SmallRight",
            parent=styles["Small"],
            alignment=2,
        )
    )
    styles.add(
        ParagraphStyle(
            name="SectionHeading",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9,
            leading=12,
            textColor=MUTED,
            spaceAfter=4,
        )
    )
    styles.add(
        ParagraphStyle(
            name="BodyText2",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=10,
            leading=15,
            textColor=colors.HexColor("#2f3b34"),
        )
    )
    styles.add(
        ParagraphStyle(
            name="TableCell",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=13,
            textColor=colors.HexColor("#2f3b34"),
        )
    )
    return styles


def _money(value) -> str:
    return f"${Decimal(value):,.2f}"


def _date(value, fmt: str = "%b %d, %Y") -> str:
    return value.strftime(fmt) if value else "—"


def _brand_header(styles, document_label: str, document_number: str) -> Table:
    left = [
        Paragraph(escape(BRAND.get("company_name", "Somsuite")), styles["BrandTitle"]),
        Paragraph(escape(BRAND.get("company_tagline", "")), styles["BrandTag"]),
        Spacer(1, 6),
        Paragraph(escape(BRAND.get("company_address", "")), styles["Small"]),
        Paragraph(
            f"{escape(BRAND.get('company_phone', ''))} · {escape(BRAND.get('company_email', ''))}",
            styles["Small"],
        ),
        Paragraph(escape(BRAND.get("company_website", "")), styles["Small"]),
    ]
    right = [
        Paragraph(escape(document_label), styles["DocLabel"]),
        Paragraph(escape(document_number), styles["DocNumber"]),
    ]
    table = Table([[left, right]], colWidths=[105 * mm, 65 * mm])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return table


def _signature(value: str, styles):
    if not value:
        return Paragraph("—", styles["Small"])
    raw = value
    if value.startswith("data:") and "," in value:
        raw = value.split(",", 1)[1]
    try:
        data = base64.b64decode(raw)
        return Image(io.BytesIO(data), width=52 * mm, height=18 * mm, kind="proportional")
    except Exception:
        return Paragraph(escape(value[:160]), styles["Small"])


def quotation_pdf(quotation) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title=f"Quotation {quotation.quote_number}",
        author=BRAND.get("company_name", "Somsuite"),
    )
    styles = _styles()
    story = [
        _brand_header(styles, "QUOTATION", quotation.quote_number),
        Spacer(1, 6),
        HRFlowable(width="100%", thickness=1, color=GREEN, spaceBefore=4, spaceAfter=12),
    ]

    meta = Table(
        [
            [
                Paragraph("PREPARED FOR", styles["SectionHeading"]),
                Paragraph("QUOTE DETAILS", styles["SectionHeading"]),
            ],
            [
                Paragraph(
                    "<br/>".join(
                        [
                            escape(quotation.customer_name or "—"),
                            escape(quotation.customer_company or ""),
                            escape(quotation.customer_email or ""),
                            escape((quotation.customer_address or "").replace("\n", "<br/>")),
                        ]
                    ),
                    styles["BodyText2"],
                ),
                Paragraph(
                    "<br/>".join(
                        [
                            f"Date: {_date(quotation.created_at)}",
                            f"Valid until: {_date(quotation.valid_until)}",
                            f"Status: {escape(quotation.status.title())}",
                        ]
                    ),
                    styles["BodyText2"],
                ),
            ],
        ],
        colWidths=[95 * mm, 75 * mm],
    )
    meta.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 4),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    story += [meta, Spacer(1, 14)]

    rows = [
        [
            Paragraph("<b>Description</b>", styles["TableCell"]),
            Paragraph("<b>Qty</b>", styles["TableCell"]),
            Paragraph("<b>Unit price</b>", styles["TableCell"]),
            Paragraph("<b>Amount</b>", styles["TableCell"]),
        ]
    ]
    for line in quotation.lines.all():
        rows.append(
            [
                Paragraph(escape(line.description), styles["TableCell"]),
                Paragraph(f"{Decimal(line.quantity):,.2f}", styles["TableCell"]),
                Paragraph(_money(line.unit_price), styles["TableCell"]),
                Paragraph(_money(line.quantity * line.unit_price), styles["TableCell"]),
            ]
        )

    subtotal = quotation.subtotal
    tax_amount = quotation.tax_amount
    for label, value, bold in [
        ("Subtotal", subtotal, False),
        (f"Tax ({Decimal(quotation.tax_percent):g}%)", tax_amount, False),
        ("Total", subtotal + tax_amount, True),
    ]:
        rows.append(
            [
                Paragraph("", styles["TableCell"]),
                Paragraph("", styles["TableCell"]),
                Paragraph(
                    f"<b>{label}</b>" if bold else label,
                    styles["TableCell"],
                ),
                Paragraph(
                    f"<b>{_money(value)}</b>" if bold else _money(value),
                    styles["TableCell"],
                ),
            ]
        )

    table = Table(rows, colWidths=[92 * mm, 20 * mm, 29 * mm, 29 * mm], repeatRows=1)
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), DARK),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("ALIGN", (1, 1), (-1, -1), "RIGHT"),
                ("GRID", (0, 0), (-1, -4), 0.5, LIGHT_LINE),
                ("LINEABOVE", (0, -3), (-1, -3), 0.75, LIGHT_LINE),
                ("BACKGROUND", (0, -1), (-1, -1), SOFT_GREEN),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    story += [table]

    if quotation.notes:
        story += [
            Spacer(1, 16),
            Paragraph("NOTES", styles["SectionHeading"]),
            Paragraph(escape(quotation.notes).replace("\n", "<br/>"), styles["BodyText2"]),
        ]

    story += [
        Spacer(1, 24),
        HRFlowable(width="100%", thickness=0.5, color=LIGHT_LINE, spaceAfter=6),
        Paragraph(
            "Thank you for your business. This quotation is generated electronically.",
            styles["Small"],
        ),
    ]

    doc.build(story)
    return buffer.getvalue()


def contract_pdf(contract) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title=contract.title,
        author=BRAND.get("company_name", "Somsuite"),
    )
    styles = _styles()
    story = [
        _brand_header(styles, "AGREEMENT", contract.title),
        Spacer(1, 6),
        HRFlowable(width="100%", thickness=1, color=GREEN, spaceBefore=4, spaceAfter=12),
    ]

    party_lines = [escape(contract.party_name or "—")]
    if contract.party_email:
        party_lines.append(escape(contract.party_email))
    if contract.employee_id and contract.employee:
        party_lines.append(f"Employee: {escape(contract.employee.full_name)}")

    meta = Table(
        [
            [
                Paragraph("PARTY", styles["SectionHeading"]),
                Paragraph("AGREEMENT DETAILS", styles["SectionHeading"]),
            ],
            [
                Paragraph("<br/>".join(party_lines), styles["BodyText2"]),
                Paragraph(
                    "<br/>".join(
                        [
                            f"Type: {escape(contract.contract_kind.title())}",
                            f"Status: {escape(contract.status.title())}",
                            f"Created: {_date(contract.created_at)}",
                        ]
                    ),
                    styles["BodyText2"],
                ),
            ],
        ],
        colWidths=[95 * mm, 75 * mm],
    )
    meta.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    story += [meta, Spacer(1, 16)]

    content_html = escape(contract.content or "").replace("\n", "<br/>")
    story += [Paragraph(content_html, styles["BodyText2"]), Spacer(1, 24)]

    signatures = Table(
        [
            [
                Paragraph("FOR THE COMPANY", styles["SectionHeading"]),
                Paragraph("PARTY SIGNATURE", styles["SectionHeading"]),
            ],
            [
                _signature(contract.ceo_signature, styles),
                _signature(contract.party_signature, styles),
            ],
            [
                Paragraph(
                    f"{escape(contract.ceo_name or BRAND.get('company_name', ''))}<br/>"
                    f"Date: {_date(contract.created_at)}",
                    styles["Small"],
                ),
                Paragraph(
                    f"{escape(contract.party_name or '—')}<br/>"
                    f"Date: {_date(contract.signed_at)}",
                    styles["Small"],
                ),
            ],
        ],
        colWidths=[85 * mm, 85 * mm],
    )
    signatures.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEABOVE", (0, 1), (-1, 1), 0.75, LIGHT_LINE),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    story += [signatures]

    doc.build(story)
    return buffer.getvalue()
