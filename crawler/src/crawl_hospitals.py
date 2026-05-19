"""
국가동물보호정보시스템(animal.go.kr) 전국 동물병원 리스트 크롤링 후
특수동물(파충류/조류/이그조틱 등) 진료 가능성이 높은 병원을 키워드로 필터링.

출력: data/hospitals_all.csv (전체), data/hospitals_exotic.csv (필터링됨)
"""
from __future__ import annotations

import csv
import re
import sys
import time
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from tqdm import tqdm

BASE_URL = "https://www.animal.go.kr/front/awtis/shop/hospitalList.do"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
}

# 병원명에 포함되면 특수동물 진료 가능성이 높은 키워드.
# (수의사회 회원 + 큐레이션 자료 + 일반적 네이밍 컨벤션 기반)
EXOTIC_NAME_KEYWORDS = [
    "특수", "엑조틱", "엑스틱", "이그조틱", "Exotic", "exotic", "EXOTIC",
    "이국", "조류", "야생", "파충", "수족관", "어류",
    "월드펫", "VIP동물의료센터", "한양동물", "에코동물",
    "햄찌", "햄스터", "토끼", "기니피", "고슴도치",
]

# 광역시도 추출용
SIDO_LIST = [
    "서울특별시", "부산광역시", "대구광역시", "인천광역시", "광주광역시",
    "대전광역시", "울산광역시", "세종특별자치시", "경기도", "강원도", "강원특별자치도",
    "충청북도", "충청남도", "전라북도", "전북특별자치도", "전라남도",
    "경상북도", "경상남도", "제주특별자치도",
]

PAGE_SIZE = 10


def fetch_page(session: requests.Session, page: int, retries: int = 3) -> str | None:
    for attempt in range(retries):
        try:
            r = session.get(
                BASE_URL,
                params={"menuNo": "6000000002", "page": page},
                headers=HEADERS,
                timeout=20,
            )
            if r.status_code == 200 and len(r.text) > 1000:
                return r.text
            time.sleep(1 + attempt)
        except requests.RequestException:
            time.sleep(2 + attempt * 2)
    return None


def parse_rows(html: str) -> list[dict]:
    soup = BeautifulSoup(html, "lxml")
    table = soup.find("table")
    if not table:
        return []
    rows = table.find_all("tr")[1:]  # skip header
    out = []
    for tr in rows:
        # 번호 셀은 <th>, 나머지는 <td>로 렌더됨
        cells = [c.get_text(strip=True) for c in tr.find_all(["th", "td"])]
        if len(cells) < 5:
            continue
        _no, name, phone, address, license_no = cells[:5]
        if not name:
            continue
        out.append(
            {
                "name": name,
                "phone": phone,
                "address": address,
                "license_no": license_no,
            }
        )
    return out


def parse_region(address: str) -> tuple[str, str, str]:
    """주소 문자열에서 (시도, 시군구, 읍면동) 추출."""
    region = ""
    for sido in SIDO_LIST:
        if address.startswith(sido):
            region = sido
            break
    parts = address.split()
    sigungu = parts[1] if len(parts) > 1 else ""
    # 광역시의 자치구는 두 번째 토큰 (예: '서울특별시 금천구')
    # 일반 도의 시는 '경기도 용인시 기흥구' — 시군구는 보통 첫 시/군
    eupmyeondong = parts[-1] if len(parts) > 2 else ""
    return region, sigungu, eupmyeondong


def is_exotic_candidate(name: str) -> bool:
    for kw in EXOTIC_NAME_KEYWORDS:
        if kw in name:
            return True
    return False


def main(max_pages: int | None = None, delay: float = 0.5) -> None:
    out_dir = Path(__file__).resolve().parent.parent / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    all_path = out_dir / "hospitals_all.csv"
    exotic_path = out_dir / "hospitals_exotic.csv"

    session = requests.Session()

    # First page → grab total count to know page range
    first_html = fetch_page(session, 1)
    if not first_html:
        print("ERR: page 1 fetch failed", file=sys.stderr)
        sys.exit(1)
    m = re.search(r"전체\s*<[^>]*>?\s*(\d[\d,]*)", first_html) or re.search(
        r"전체\s*(\d[\d,]*)\s*건", first_html
    )
    total = int(m.group(1).replace(",", "")) if m else 5400
    total_pages = (total + PAGE_SIZE - 1) // PAGE_SIZE
    if max_pages:
        total_pages = min(total_pages, max_pages)
    print(f"전체 {total:,}건 — {total_pages} 페이지 크롤링")

    all_rows: list[dict] = []
    # parse first page
    all_rows.extend(parse_rows(first_html))

    for page in tqdm(range(2, total_pages + 1), desc="crawling"):
        html = fetch_page(session, page)
        if html is None:
            print(f"WARN: page {page} skipped", file=sys.stderr)
            continue
        rows = parse_rows(html)
        if not rows:
            # empty page — assume end
            break
        all_rows.extend(rows)
        time.sleep(delay)

    # enrich + dedupe by 인허가번호
    seen = set()
    enriched: list[dict] = []
    for r in all_rows:
        key = r["license_no"] or f"{r['name']}|{r['address']}"
        if key in seen:
            continue
        seen.add(key)
        region, sigungu, eupmyeondong = parse_region(r["address"])
        enriched.append(
            {
                "id": len(enriched) + 1,
                "name": r["name"],
                "phone": r["phone"],
                "address": r["address"],
                "region": region,
                "sigungu": sigungu,
                "eupmyeondong": eupmyeondong,
                "license_no": r["license_no"],
                "is_exotic_candidate": is_exotic_candidate(r["name"]),
            }
        )

    fields = [
        "id", "name", "phone", "address", "region", "sigungu",
        "eupmyeondong", "license_no", "is_exotic_candidate",
    ]
    with all_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(enriched)
    print(f"✓ {all_path} — {len(enriched):,} rows")

    exotic = [r for r in enriched if r["is_exotic_candidate"]]
    # re-number for the filtered file
    for i, r in enumerate(exotic, 1):
        r2 = dict(r)
        r2["id"] = i
        exotic[i - 1] = r2
    with exotic_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(exotic)
    print(f"✓ {exotic_path} — {len(exotic):,} rows")


if __name__ == "__main__":
    import argparse

    p = argparse.ArgumentParser()
    p.add_argument("--max-pages", type=int, default=None)
    p.add_argument("--delay", type=float, default=0.5)
    args = p.parse_args()
    main(max_pages=args.max_pages, delay=args.delay)
