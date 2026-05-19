"""CSV 사후처리: 전화번호 포맷 통일 (010-XXXX-XXXX / 02-XXX-XXXX)."""
from __future__ import annotations
import csv
import re
from pathlib import Path


def normalize_phone(raw: str) -> str:
    if not raw:
        return ""
    digits = re.sub(r"\D", "", raw)
    if not digits:
        return ""
    # 서울 02-XXX(X)-XXXX
    if digits.startswith("02"):
        rest = digits[2:]
        if len(rest) == 7:
            return f"02-{rest[:3]}-{rest[3:]}"
        if len(rest) == 8:
            return f"02-{rest[:4]}-{rest[4:]}"
        return raw
    # 050X-XXXX-XXXX (안심번호), 070, 070, 010, 031, 032, ...
    # 11자리: 010/050X
    if len(digits) == 11:
        return f"{digits[:3]}-{digits[3:7]}-{digits[7:]}"
    # 10자리: 0X1-XXX-XXXX or 0XX-XXX-XXXX
    if len(digits) == 10:
        return f"{digits[:3]}-{digits[3:6]}-{digits[6:]}"
    # 12자리(0507- 안심번호 일부) 등은 원본 유지
    return raw


def normalize_csv(path: Path, phone_col: str = "phone") -> None:
    rows = list(csv.DictReader(path.open(encoding="utf-8-sig")))
    if not rows or phone_col not in rows[0]:
        return
    for r in rows:
        r[phone_col] = normalize_phone(r.get(phone_col, ""))
    fields = list(rows[0].keys())
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)
    print(f"✓ normalized {path.name} ({len(rows):,} rows)")


if __name__ == "__main__":
    data_dir = Path(__file__).resolve().parent.parent / "data"
    for fn in ["hospitals_all.csv", "hospitals_exotic.csv"]:
        normalize_csv(data_dir / fn)
