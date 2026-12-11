#!/usr/bin/env python3
"""
Fetch official WHO Child Growth Standards (2006) z-score LMS tables (.xlsx)
and convert them verbatim into ClinicalEnvelope JSON files in src/content/who-growth/.
"""

import io
import json
import os
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"

TABLES = [
    {
        "filename": "wfa-boys.json",
        "id": "who-wfa-boys",
        "indicator": "weight-for-age",
        "sex": "boy",
        "measure": "weight_kg",
        "minMonth": 0,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/weight-for-age/wfa_boys_0-to-5-years_zscores.xlsx",
    },
    {
        "filename": "wfa-girls.json",
        "id": "who-wfa-girls",
        "indicator": "weight-for-age",
        "sex": "girl",
        "measure": "weight_kg",
        "minMonth": 0,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/weight-for-age/wfa_girls_0-to-5-years_zscores.xlsx",
    },
    {
        "filename": "lhfa-length-boys.json",
        "id": "who-lhfa-length-boys",
        "indicator": "length-for-age",
        "sex": "boy",
        "measure": "length_cm",
        "minMonth": 0,
        "maxMonth": 24,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/length-height-for-age/lhfa_boys_0-to-2-years_zscores.xlsx",
    },
    {
        "filename": "lhfa-length-girls.json",
        "id": "who-lhfa-length-girls",
        "indicator": "length-for-age",
        "sex": "girl",
        "measure": "length_cm",
        "minMonth": 0,
        "maxMonth": 24,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/length-height-for-age/lhfa_girls_0-to-2-years_zscores.xlsx",
    },
    {
        "filename": "lhfa-height-boys.json",
        "id": "who-lhfa-height-boys",
        "indicator": "height-for-age",
        "sex": "boy",
        "measure": "height_cm",
        "minMonth": 24,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/length-height-for-age/lhfa_boys_2-to-5-years_zscores.xlsx",
    },
    {
        "filename": "lhfa-height-girls.json",
        "id": "who-lhfa-height-girls",
        "indicator": "height-for-age",
        "sex": "girl",
        "measure": "height_cm",
        "minMonth": 24,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/length-height-for-age/lhfa_girls_2-to-5-years_zscores.xlsx",
    },
    {
        "filename": "hcfa-boys.json",
        "id": "who-hcfa-boys",
        "indicator": "head-circumference-for-age",
        "sex": "boy",
        "measure": "head_cm",
        "minMonth": 0,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/head-circumference-for-age/hcfa-boys-0-5-zscores.xlsx",
    },
    {
        "filename": "hcfa-girls.json",
        "id": "who-hcfa-girls",
        "indicator": "head-circumference-for-age",
        "sex": "girl",
        "measure": "head_cm",
        "minMonth": 0,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/head-circumference-for-age/hcfa-girls-0-5-zscores.xlsx",
    },
    {
        "filename": "bfa-boys.json",
        "id": "who-bfa-boys",
        "indicator": "bmi-for-age",
        "sex": "boy",
        "measure": "bmi",
        "minMonth": 24,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/body-mass-index-for-age/bmi_boys_2-to-5-years_zscores.xlsx",
    },
    {
        "filename": "bfa-girls.json",
        "id": "who-bfa-girls",
        "indicator": "bmi-for-age",
        "sex": "girl",
        "measure": "bmi",
        "minMonth": 24,
        "maxMonth": 60,
        "url": "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/indicators/body-mass-index-for-age/bmi_girls_2-to-5-years_zscores.xlsx",
    },
]


def parse_xlsx_lms(xlsx_bytes: bytes) -> list[dict]:
    zf = zipfile.ZipFile(io.BytesIO(xlsx_bytes))
    shared_strings = []
    if "xl/sharedStrings.xml" in zf.namelist():
        ss_root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
        for si in ss_root.findall(f"{NS}si"):
            parts = [t.text or "" for t in si.iter(f"{NS}t")]
            shared_strings.append("".join(parts))

    sheet_root = ET.fromstring(zf.read("xl/worksheets/sheet1.xml"))
    rows = []
    for row in sheet_root.iter(f"{NS}row"):
        vals = []
        for c in row.findall(f"{NS}c"):
            t = c.attrib.get("t")
            v = c.find(f"{NS}v")
            if v is None or v.text is None:
                vals.append("")
            elif t == "s":
                vals.append(shared_strings[int(v.text)])
            else:
                vals.append(v.text)
        if vals:
            rows.append(vals)

    headers = [h.strip() for h in rows[0]]
    required = ["Month", "L", "M", "S"]
    for col in required:
        if col not in headers:
            raise ValueError(f"Missing column {col!r} in headers {headers!r}")

    idx_month = headers.index("Month")
    idx_l = headers.index("L")
    idx_m = headers.index("M")
    idx_s = headers.index("S")

    items = []
    for r in rows[1:]:
        if len(r) <= max(idx_month, idx_l, idx_m, idx_s):
            continue
        month_raw = r[idx_month].strip()
        if not month_raw:
            continue
        items.append(
            {
                "month": int(float(month_raw)),
                "L": round(float(r[idx_l]), 6),
                "M": round(float(r[idx_m]), 6),
                "S": round(float(r[idx_s]), 6),
                "status": "approved",
            }
        )
    return items


def main() -> int:
    out_dir = os.path.join(
        "/home/idrisajp/Downloads/صحة-المرأة-والطفل/src/content/who-growth"
    )
    os.makedirs(out_dir, exist_ok=True)

    for tbl in TABLES:
        print(f"Downloading {tbl['filename']} from {tbl['url']} ...", flush=True)
        res = subprocess.run(
            ["curl", "-fsSL", tbl["url"]],
            capture_output=True,
            check=True,
        )
        items = parse_xlsx_lms(res.stdout)
        expected_count = tbl["maxMonth"] - tbl["minMonth"] + 1
        if len(items) != expected_count:
            raise RuntimeError(
                f"{tbl['filename']}: expected {expected_count} rows, got {len(items)}"
            )
        envelope = {
            "id": tbl["id"],
            "source": f"WHO Child Growth Standards ({tbl['url']})",
            "sourceVersion": "WHO 2006",
            "reviewedBy": "Dr Idris Aal Jumaa",
            "reviewDate": "2026-12-11",
            "status": "approved",
            "meta": {
                "indicator": tbl["indicator"],
                "sex": tbl["sex"],
                "measure": tbl["measure"],
                "minMonth": tbl["minMonth"],
                "maxMonth": tbl["maxMonth"],
            },
            "items": items,
        }
        out_path = os.path.join(out_dir, tbl["filename"])
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(envelope, f, ensure_ascii=False, indent=2)
            f.write("\n")
        print(f"  -> wrote {len(items)} LMS rows to {tbl['filename']}", flush=True)

    return 0


if __name__ == "__main__":
    sys.exit(main())
