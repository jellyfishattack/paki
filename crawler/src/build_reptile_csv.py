"""
큐레이션 시드 리스트를 hospitals_all.csv와 fuzzy match해서
주소/면허번호를 보강한 hospitals_reptile.csv 생성.

매칭 전략:
  1) 병원명 공백 정규화 후 region_hint 같은 행 부분집합에서 검색
  2) rapidfuzz token_set_ratio ≥ 80 이면 매칭
  3) district_hint가 주어졌으면 동일 시군구 우선
"""
from __future__ import annotations
import csv
import re
from pathlib import Path

import pandas as pd
from rapidfuzz import fuzz, process

from curated_reptile_vets import CURATED


def normalize(name: str) -> str:
    return re.sub(r"\s+", "", name).lower()


def find_match(
    db: pd.DataFrame, name: str, region: str, district: str
) -> dict | None:
    """가장 잘 매칭되는 hospitals_all 행을 찾아 dict 반환 (없으면 None)."""
    norm_name = normalize(name)

    # 1차 후보: region 일치
    subset = db
    if region:
        sub_r = db[db["region"] == region]
        if len(sub_r) > 0:
            subset = sub_r
    # 2차: district hint
    if district:
        sub_d = subset[subset["sigungu"].fillna("").str.contains(district, na=False)]
        if len(sub_d) > 0:
            subset = sub_d

    # 정규화된 이름 시리즈
    candidate_names = subset["name"].fillna("").map(normalize).tolist()
    candidate_indices = subset.index.tolist()
    if not candidate_names:
        return None

    best_idx, best_score = -1, 0
    # rapidfuzz extract
    matches = process.extract(
        norm_name, candidate_names, scorer=fuzz.token_set_ratio, limit=3
    )
    for matched_str, score, pos in matches:
        if score > best_score:
            best_score = score
            best_idx = candidate_indices[pos]

    if best_score >= 80 and best_idx >= 0:
        # 안전장치: 큐레이션 이름의 핵심 토큰(첫 3글자)이 매칭 이름에 포함돼야 함.
        # "대치 성심" → "대치수" 같은 동일 prefix 오매칭 차단.
        head = re.sub(r"\s+", "", name)[:3]
        matched_name = db.loc[best_idx, "name"]
        if head and head not in matched_name:
            return None
        row = db.loc[best_idx].to_dict()
        row["_match_score"] = best_score
        return row
    return None


def main() -> None:
    data_dir = Path(__file__).resolve().parent.parent / "data"
    db = pd.read_csv(data_dir / "hospitals_all.csv", encoding="utf-8-sig")

    rows_out: list[dict] = []
    matched_count = 0
    unmatched: list[str] = []

    for seed in CURATED:
        match = find_match(db, seed["name"], seed.get("region_hint", ""), seed.get("district_hint", ""))
        if match:
            matched_count += 1
            row = {
                "id": len(rows_out) + 1,
                "name": match["name"],                  # 공식 등록명 사용
                "curated_name": seed["name"],            # 큐레이션 원본명
                "phone": match["phone"] or seed["phone"],
                "address": match["address"],
                "region": match["region"],
                "sigungu": match["sigungu"],
                "eupmyeondong": match["eupmyeondong"],
                "license_no": match["license_no"],
                "treats_reptile": seed["treats_reptile"],
                "notes": seed["notes"],
                "source": seed["source"],
                "match_score": match["_match_score"],
            }
        else:
            unmatched.append(seed["name"])
            row = {
                "id": len(rows_out) + 1,
                "name": seed["name"],
                "curated_name": seed["name"],
                "phone": seed["phone"],
                "address": "",
                "region": seed.get("region_hint", ""),
                "sigungu": seed.get("district_hint", ""),
                "eupmyeondong": "",
                "license_no": "",
                "treats_reptile": seed["treats_reptile"],
                "notes": seed["notes"],
                "source": seed["source"],
                "match_score": 0,
            }
        rows_out.append(row)

    # 출력
    fields = [
        "id", "name", "curated_name", "phone", "address", "region",
        "sigungu", "eupmyeondong", "license_no",
        "treats_reptile", "notes", "source", "match_score",
    ]
    # 전체 (yes/likely/no 다 포함)
    out_all = data_dir / "hospitals_reptile.csv"
    with out_all.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows_out)

    # treats_reptile=yes 또는 likely 만 (no 제외)
    reptile_only = [r for r in rows_out if r["treats_reptile"] in ("yes", "likely")]
    for i, r in enumerate(reptile_only, 1):
        r2 = dict(r)
        r2["id"] = i
        reptile_only[i - 1] = r2
    out_filtered = data_dir / "hospitals_reptile_only.csv"
    with out_filtered.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(reptile_only)

    print(f"✓ {out_all.name}: {len(rows_out)} 큐레이션 entries")
    print(f"   - animal.go.kr DB 매칭: {matched_count}건")
    print(f"   - 미매칭 (이름만 유지): {len(unmatched)}건 → {unmatched}")
    yes_count = sum(1 for r in rows_out if r["treats_reptile"] == "yes")
    likely_count = sum(1 for r in rows_out if r["treats_reptile"] == "likely")
    no_count = sum(1 for r in rows_out if r["treats_reptile"] == "no")
    print(f"   - 파충류 yes={yes_count}, likely={likely_count}, no={no_count}")
    print(f"✓ {out_filtered.name}: {len(reptile_only)} entries (yes+likely)")


if __name__ == "__main__":
    main()
