# Rental agreements

Make a new agreement:

1. Copy `inputs/ayleen.json` to `inputs/<customer>.json` and edit it.
2. Run `python3 scripts/generate_agreement.py agreements/inputs/<customer>.json`
3. The PDF is written to `agreements/rental-agreement-<first>-<last>.pdf`.

Needs Python 3 and `pip install reportlab`.

## Input fields

| Field | Notes |
| --- | --- |
| `lessee_first` | Required. |
| `lessee_last` | Omit to print `[LAST NAME]`. Use `""` to leave it out. |
| `lessee_address` | Omit (or `null`) to print `[STREET ADDRESS]`. |
| `delivery`, `pickup` | Required. `YYYY-MM-DD HH:MM`, 24-hour. The weekday is filled in automatically. |
| `items` | Required. `{"id": "mackie-thump-210", "qty": 2}` uses the catalog. A custom item is `{"name", "description", "value", "qty"}`. |
| `security_deposit`, `rental_fee`, `late_fee_per_day`, `rental_days` | Optional. Defaults are in the template (400 / 120 / 99 / 1). Refund is deposit minus fee. |
| `agreement_date` | Optional, `YYYY-MM-DD`. Defaults to the delivery date. |
| `output` | Optional output path, relative to the repo root. |

`--out <path>` overrides the output location.

## Editing wording, prices or equipment

Everything is in `templates/rental-agreement.template.json`: clause text, defaults, lessor details and the equipment catalog (name, description, unit value).
