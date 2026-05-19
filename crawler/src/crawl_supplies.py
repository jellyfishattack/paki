"""
한국 파충류 용품 Cafe24 기반 쇼핑몰 상품 크롤러.

대상 사이트:
  - BIGHORN        https://bighorn.co.kr
  - 뉴런렙타일      https://newrunreptile.co.kr
  - 발토앤제이      https://baltonj.com

전략:
  1) 메인페이지에서 모든 카테고리 ID 추출
  2) 각 카테고리 페이지를 페이지네이션 따라 순회
  3) 상품 카드에서 이름/가격/이미지/URL/카테고리 추출
  4) supply_products.csv, supply_sites.csv 출력
"""
from __future__ import annotations

import csv
import re
import sys
import time
from dataclasses import dataclass, asdict
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from tqdm import tqdm

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8",
}

# Product URL patterns Cafe24 uses
PRODUCT_RE_QS = re.compile(r"/product/detail\.html\?product_no=(\d+)")
PRODUCT_RE_SEO = re.compile(r"^/product/[^/]+/(\d+)/category/(\d+)/")
PRICE_RE = re.compile(r"\d{1,3}(?:,\d{3})+원|\d+원")
CATE_QS_RE = re.compile(r"cate_no=(\d+)")
CATE_SEO_RE = re.compile(r"/category/[^/]+/(\d+)/?")


@dataclass
class SiteConfig:
    name: str
    base_url: str
    # category URL builder: returns category page URL given cate_no and page
    list_url_pattern: str = "{base}/product/list.html?cate_no={cate}&page={page}"


SITES: list[SiteConfig] = [
    SiteConfig("BIGHORN", "https://bighorn.co.kr"),
    SiteConfig("뉴런렙타일", "https://newrunreptile.co.kr"),
    SiteConfig("발토앤제이", "https://baltonj.com"),
]


def fetch(session: requests.Session, url: str, retries: int = 3) -> str | None:
    for attempt in range(retries):
        try:
            r = session.get(url, headers=HEADERS, timeout=20)
            if r.status_code == 200 and len(r.text) > 500:
                return r.text
            time.sleep(0.5 + attempt)
        except requests.RequestException:
            time.sleep(1 + attempt)
    return None


def discover_categories(session: requests.Session, base_url: str) -> dict[str, str]:
    """홈에서 카테고리 ID → 카테고리명(또는 ID 문자열) 매핑 추출."""
    html = fetch(session, base_url + "/")
    if not html:
        return {}
    soup = BeautifulSoup(html, "lxml")
    cats: dict[str, str] = {}
    for a in soup.find_all("a", href=True):
        h = a["href"]
        name = a.get_text(strip=True)
        m = CATE_QS_RE.search(h) or CATE_SEO_RE.search(h)
        if not m:
            continue
        cate_id = m.group(1)
        # 카테고리명: 앵커 텍스트 우선, 없으면 SEO URL의 한글 슬러그
        if not name and "/category/" in h:
            slug_m = re.search(r"/category/([^/]+)/", h)
            if slug_m:
                from urllib.parse import unquote
                name = unquote(slug_m.group(1))
        if not name:
            name = f"cate_{cate_id}"
        # Prefer the longer/more descriptive name if we have multiple
        if cate_id not in cats or len(name) > len(cats[cate_id]):
            cats[cate_id] = name
    return cats


def extract_products(
    soup: BeautifulSoup, base_url: str, cate_id: str, cate_name: str, site_name: str
) -> list[dict]:
    """페이지 HTML에서 상품 카드 정보 추출."""
    out: list[dict] = []
    seen_pids: set[str] = set()

    # 1) 표준 ?product_no= URL
    for a in soup.find_all("a", href=True):
        h = a["href"]
        m = PRODUCT_RE_QS.search(h) or PRODUCT_RE_SEO.match(h)
        if not m:
            continue
        pid = m.group(1)
        if pid in seen_pids:
            continue
        # Walk up to find the product card container
        container = (
            a.find_parent("li")
            or a.find_parent("div", class_="item")
            or a.find_parent("div")
        )
        if container is None:
            continue
        # name
        name = ""
        name_el = (
            container.select_one(".name")
            or container.select_one("p.name")
            or container.select_one("strong.name")
            or container.select_one(".description .name")
        )
        if name_el:
            name = name_el.get_text(" ", strip=True)
        if not name:
            img = container.find("img")
            if img and img.get("alt"):
                name = img.get("alt").strip()
        name = name.replace("상품명:", "").replace("상품명 :", "").strip()
        if not name:
            continue
        # price
        price = ""
        price_el = container.select_one(".price") or container.select_one("li.price")
        if price_el:
            price_text = price_el.get_text(" ", strip=True)
            pm = PRICE_RE.search(price_text)
            if pm:
                price = pm.group(0)
        if not price:
            # search container text broadly
            pm = PRICE_RE.search(container.get_text(" ", strip=True))
            if pm:
                price = pm.group(0)
        # image
        img_url = ""
        img = container.find("img")
        if img and img.get("src"):
            src = img["src"]
            if src.startswith("//"):
                src = "https:" + src
            elif src.startswith("/"):
                src = base_url + src
            img_url = src
        # product url (absolute)
        prod_url = urljoin(base_url + "/", a["href"])

        seen_pids.add(pid)
        out.append(
            {
                "site": site_name,
                "product_id": pid,
                "category_id": cate_id,
                "category_name": cate_name,
                "name": name,
                "price": price,
                "image_url": img_url,
                "product_url": prod_url,
            }
        )
    return out


def crawl_site(
    session: requests.Session,
    cfg: SiteConfig,
    max_pages_per_cat: int = 20,
    delay: float = 0.4,
) -> list[dict]:
    print(f"\n=== {cfg.name} ({cfg.base_url}) ===")
    cats = discover_categories(session, cfg.base_url)
    print(f"  카테고리 {len(cats)}개 발견")

    all_products: list[dict] = []
    seen_pids: set[tuple[str, str]] = set()  # (site, pid)

    for cate_id, cate_name in tqdm(cats.items(), desc=cfg.name):
        for page in range(1, max_pages_per_cat + 1):
            url = cfg.list_url_pattern.format(
                base=cfg.base_url, cate=cate_id, page=page
            )
            html = fetch(session, url)
            if not html:
                break
            soup = BeautifulSoup(html, "lxml")
            products = extract_products(soup, cfg.base_url, cate_id, cate_name, cfg.name)
            if not products:
                break
            # detect end of pagination: if all products are repeats from previous page
            new_products = [
                p for p in products if (cfg.name, p["product_id"]) not in seen_pids
            ]
            if not new_products:
                break
            for p in new_products:
                seen_pids.add((cfg.name, p["product_id"]))
            all_products.extend(new_products)
            time.sleep(delay)
    print(f"  {cfg.name} 상품 {len(all_products):,}건 수집")
    return all_products


def main(max_pages_per_cat: int = 20, delay: float = 0.4, sites_filter: list[str] | None = None) -> None:
    out_dir = Path(__file__).resolve().parent.parent / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    products_path = out_dir / "supply_products.csv"
    sites_path = out_dir / "supply_sites.csv"

    session = requests.Session()
    all_products: list[dict] = []
    site_summaries: list[dict] = []

    for cfg in SITES:
        if sites_filter and cfg.name not in sites_filter:
            continue
        prods = crawl_site(session, cfg, max_pages_per_cat=max_pages_per_cat, delay=delay)
        all_products.extend(prods)
        unique_cats = {(p["category_id"], p["category_name"]) for p in prods}
        site_summaries.append(
            {
                "id": len(site_summaries) + 1,
                "name": cfg.name,
                "url": cfg.base_url,
                "platform": "Cafe24",
                "category_count": len(unique_cats),
                "product_count": len(prods),
            }
        )

    # Re-id products globally
    for i, p in enumerate(all_products, 1):
        p["id"] = i

    fields = [
        "id", "site", "product_id", "category_id", "category_name",
        "name", "price", "image_url", "product_url",
    ]
    with products_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows([{k: p.get(k, "") for k in fields} for p in all_products])
    print(f"\n✓ {products_path} — {len(all_products):,} rows")

    site_fields = ["id", "name", "url", "platform", "category_count", "product_count"]
    with sites_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=site_fields)
        w.writeheader()
        w.writerows(site_summaries)
    print(f"✓ {sites_path} — {len(site_summaries)} rows")


if __name__ == "__main__":
    import argparse

    p = argparse.ArgumentParser()
    p.add_argument("--max-pages", type=int, default=20)
    p.add_argument("--delay", type=float, default=0.4)
    p.add_argument("--site", action="append", help="(반복 가능) 특정 사이트만")
    args = p.parse_args()
    main(max_pages_per_cat=args.max_pages, delay=args.delay, sites_filter=args.site)
