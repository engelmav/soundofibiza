#!/usr/bin/env python3
"""Generate a Sound of Ibiza equipment rental agreement PDF.

Usage:
    python3 scripts/generate_agreement.py agreements/inputs/ayleen.json
    python3 scripts/generate_agreement.py agreements/inputs/ayleen.json --out /tmp/test.pdf

Wording lives in agreements/templates/rental-agreement.template.json.
Per-rental details live in an input JSON file (see agreements/inputs/ayleen.json).
Requires: pip install reportlab
"""
import argparse
import json
import re
import sys
from datetime import datetime
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "agreements" / "templates" / "rental-agreement.template.json"
NUMBER_WORDS = {1: "one (1) day", 2: "two (2) days", 3: "three (3) days", 4: "four (4) days", 5: "five (5) days"}


def money(n):
    return f"${n:,.2f}"


def when(s):
    d = datetime.strptime(s, "%Y-%m-%d %H:%M")
    return d, f"{d:%A}, {d:%B} {d.day}, {d.year} at {d.hour % 12 or 12}:{d:%M} {'AM' if d.hour < 12 else 'PM'}"


def day(d):
    return f"{d:%B} {d.day}, {d.year}"


def fail(msg):
    sys.exit(f"error: {msg}")


def build_context(tpl, inp):
    for key in ("lessee_first", "delivery", "pickup", "items"):
        if key not in inp:
            fail(f"input is missing '{key}'")
    d = {**tpl["defaults"], **{k: v for k, v in inp.items() if k in tpl["defaults"]}}
    delivery_dt, delivery = when(inp["delivery"])
    pickup_dt, pickup = when(inp["pickup"])
    if pickup_dt <= delivery_dt:
        fail("pickup must be after delivery")
    if d["rental_fee"] > d["security_deposit"]:
        fail("rental_fee is larger than security_deposit")
    days = d["rental_days"]
    if days not in NUMBER_WORDS:
        fail(f"rental_days must be one of {sorted(NUMBER_WORDS)}")
    agreement_date = (
        day(datetime.strptime(inp["agreement_date"], "%Y-%m-%d")) if inp.get("agreement_date") else day(delivery_dt)
    )
    last = inp.get("lessee_last", None)
    last = "[LAST NAME]" if last is None else last
    name = f"{inp['lessee_first']} {last}".strip()
    period = f"{days} day{'s' if days > 1 else ''} ({day(delivery_dt)})"
    return {
        "lessor_name": tpl["lessor"]["name"],
        "lessor_dba": tpl["lessor"]["dba"],
        "lessor_address": tpl["lessor"]["address"],
        "lessee_name": name,
        "lessee_address": inp.get("lessee_address") or "[STREET ADDRESS]",
        "agreement_date": agreement_date,
        "delivery": delivery,
        "pickup": pickup,
        "rental_period": period,
        "days_words": NUMBER_WORDS[days],
        "deposit": money(d["security_deposit"]),
        "rental_fee": money(d["rental_fee"]),
        "refund": money(d["security_deposit"] - d["rental_fee"]),
        "late_fee": money(d["late_fee_per_day"]),
        "acceptance_hours": d["acceptance_hours"],
    }


def build_items(tpl, inp):
    rows = []
    for it in inp["items"]:
        qty = it.get("qty", 1)
        if "id" in it:
            if it["id"] not in tpl["catalog"]:
                fail(f"unknown item id '{it['id']}'. Known: {', '.join(tpl['catalog'])}")
            c = tpl["catalog"][it["id"]]
            desc = c["description_plural"] if qty > 1 else c["description"]
            rows.append((f"{qty}x {c['name']}", desc, c["unit_value"] * qty))
        else:
            rows.append((f"{qty}x {it['name']}", it["description"], it["value"]))
    return rows


def fmt(text, ctx):
    """Fill {placeholders}, escape &, keep <b> tags."""
    out = text.format(**{k: escape(str(v), quote=False) for k, v in ctx.items()})
    return re.sub(r"&(?!amp;)", "&amp;", out)


def render(tpl, ctx, rows, out_path):
    body = ParagraphStyle("b", fontName="Helvetica", fontSize=10, leading=13, spaceAfter=6)
    title = ParagraphStyle("t", fontName="Helvetica-Bold", fontSize=16, leading=22, alignment=TA_CENTER)
    sub = ParagraphStyle("s", fontName="Helvetica-Bold", fontSize=13, leading=22, alignment=TA_CENTER, spaceAfter=14)
    bul = ParagraphStyle("bu", parent=body, leftIndent=20, spaceAfter=4)
    cell = ParagraphStyle("c", fontName="Helvetica", fontSize=9, leading=12)
    cellr = ParagraphStyle("cr", parent=cell, alignment=2)
    hd = ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=9, leading=12, textColor=colors.white)
    hdr = ParagraphStyle("hr", parent=hd, alignment=2)
    P = Paragraph

    def clause(c):
        if c.get("plain"):
            return [P(fmt(c["text"], ctx), body)]
        out = [P(f"<b>{fmt(c['title'], ctx)}</b> {fmt(c['text'].strip(), ctx)}", body)]
        return out + [P(f"&bull; {fmt(b, ctx)}", bul) for b in c.get("bullets", [])]

    def equipment_table():
        data = [[P("ITEM", hd), P("DESCRIPTION", hd), P("VALUE", hdr)]]
        for name, desc, value in rows:
            data.append([P(fmt(name, {}), cell), P(fmt(desc, {}), cell), P(money(value), cellr)])
        t = Table(data, colWidths=[129.6, 230.4, 86.4], hAlign="CENTER")
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.Color(.2, .2, .2)),
            ("GRID", (0, 0), (-1, -1), .5, colors.Color(.5, .5, .5)),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 6), ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ]))
        return t

    s = [P(tpl["document_title"], title), P(tpl["business_name"], sub)]
    for c in tpl["intro_clauses"]:
        s += clause(c)
        if c.get("table"):
            s += [equipment_table(), Spacer(1, 10)]
    for c in tpl["terms_clauses"]:
        s += clause(c)
    s.append(PageBreak())
    for c in tpl["fixed_clauses"]:
        s += clause(c)
    s += [P(f"<b>{tpl['closing_line']}</b>", body), Spacer(1, 24)]

    lab = ParagraphStyle("lb", fontName="Helvetica-Bold", fontSize=9, leading=14)
    head = ParagraphStyle("hx", fontName="Helvetica-Bold", fontSize=10, leading=14)
    line = ParagraphStyle("ln", fontName="Helvetica", fontSize=10, leading=14)
    u = "_" * 26
    blank = ["", "", "", ""]
    sig = [[P("LESSOR", head), "", P("LESSEE", head), ""], blank]
    for label in ("Signature:", "Print Name:", "Date Signed:"):
        sig += [[P(label, lab), P(u, line), P(label, lab), P(u, line)], blank]
    sig.pop()
    st = Table(sig, colWidths=[72, 174, 72, 174], rowHeights=[18, 8, 18, 8, 18, 8, 18])
    st.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 6), ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    s.append(st)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    SimpleDocTemplate(
        str(out_path), pagesize=letter, leftMargin=60, rightMargin=60, topMargin=60, bottomMargin=50,
        title=f"{tpl['document_title'].title()} - {tpl['business_name']}", author=tpl["business_name"],
    ).build(s)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("input", type=Path, help="rental input JSON")
    ap.add_argument("--out", type=Path, help="output PDF path (default: agreements/rental-agreement-<name>.pdf)")
    ap.add_argument("--template", type=Path, default=TEMPLATE)
    a = ap.parse_args()

    tpl = json.loads(a.template.read_text())
    inp = json.loads(a.input.read_text())
    ctx = build_context(tpl, inp)
    rows = build_items(tpl, inp)
    if a.out:
        out = a.out
    elif inp.get("output"):
        out = ROOT / inp["output"]
    else:
        slug = re.sub(r"[^a-z0-9]+", "-", f"{inp['lessee_first']} {inp.get('lessee_last') or ''}".lower()).strip("-")
        out = ROOT / "agreements" / f"rental-agreement-{slug}.pdf"
    render(tpl, ctx, rows, out)

    print(f"wrote {out}")
    print(f"  lessee:   {ctx['lessee_name']}, {ctx['lessee_address']}")
    print(f"  delivery: {ctx['delivery']}\n  pickup:   {ctx['pickup']}")
    print(f"  deposit {ctx['deposit']}, fee {ctx['rental_fee']}, refund {ctx['refund']}, late fee {ctx['late_fee']}/day")
    print(f"  equipment value: {money(sum(r[2] for r in rows))}")
    left = [p for p in ("[LAST NAME]", "[STREET ADDRESS]") if p in ctx["lessee_name"] + ctx["lessee_address"]]
    if left:
        print(f"  placeholders still in document: {', '.join(left)}")


if __name__ == "__main__":
    main()
