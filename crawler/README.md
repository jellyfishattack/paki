# 🦎 파키 데이터 크롤러

유나의 Lovable 프로젝트 초기 데이터셋용 크롤러.

## 결과물 (`data/`)

### 병원 — **`hospitals_reptile_only.csv`가 메인 결과물**

| 파일 | 행 수 | 설명 |
|---|---:|---|
| **`hospitals_reptile_only.csv`** | **43** | **파충류/특수동물 진료 가능한 병원 (메인)** |
| `hospitals_reptile.csv` | 47 | 위 + 파충류 미진료 4건 (설치류/가금류 한정) |
| `hospitals_all.csv` | 5,363 | animal.go.kr 전국 동물병원 전체 (참조용) |
| `hospitals_exotic.csv` | 30 | 자동 키워드 추출분 (참조용, 야생동물구조센터 다수 포함) |

`hospitals_reptile_only.csv`의 `treats_reptile` 컬럼:
- `yes` (9건): 큐레이션 소스에 **파충류/거북이/도마뱀** 명시
- `likely` (34건): 특수동물/엑조틱 일반 진료 명시 (보통 파충류 포함하나 미확인)

큐레이션 소스: [iamhoarder](https://iamhoarder.weebly.com/), [24worldpet](https://24worldpet.com/exotic-pet-clinic-seoul/), [DC inside 파충류 갤러리](https://gall.dcinside.com/board/lists/?id=reptile), [힐링앤라이프 기사](https://www.healingnlife.com/news/articleView.html?idxno=3457). 큐레이션 47건 중 34건은 animal.go.kr 공식 DB와 fuzzy match로 주소/면허번호 보강됨 (`match_score` 컬럼).

### 용품 쇼핑몰

| 파일 | 행 수 | 설명 |
|---|---:|---|
| `supply_products.csv` | 3,363 | BIGHORN + 뉴런렙타일 + 발토앤제이 상품 카탈로그 |
| `supply_sites.csv` | 3 | 크롤링한 쇼핑몰 요약 |

### 컬럼

- **`hospitals_reptile*`**: `id, name, curated_name, phone, address, region, sigungu, eupmyeondong, license_no, treats_reptile, notes, source, match_score`
- `hospitals_all` / `hospitals_exotic`: `id, name, phone, address, region, sigungu, eupmyeondong, license_no, is_exotic_candidate`
- `supply_products`: `id, site, product_id, category_id, category_name, name, price, image_url, product_url`
- `supply_sites`: `id, name, url, platform, category_count, product_count`

전화번호는 `010-XXXX-XXXX` / `02-XXX(X)-XXXX` 포맷으로 정규화됨.

> ⚠️ `is_exotic_candidate=true`는 **병원명에 '특수/엑조틱/이국/파충/조류/야생' 등 키워드가 포함**된 경우. 진료 가능 동물을 명시한 메타데이터가 공공 DB에 없어 키워드 기반 필터링을 사용했음. 실제 진료 여부는 병원 확인 필요. 유나가 Lovable에서 추가 검수/수정하면 됨.

## 데이터 소스

### 병원 — `animal.go.kr`
국가동물보호정보시스템의 동물병원 리스트 (537페이지, 약 5,363건). 전국 모든 등록 동물병원 포함하지만 진료 가능 동물 정보는 없음.

### 용품 쇼핑몰
- [BIGHORN](https://bighorn.co.kr) — Cafe24
- [뉴런렙타일](https://newrunreptile.co.kr) — Cafe24
- [발토앤제이](https://baltonj.com) — Cafe24

(서울렙타일은 Godomall 플랫폼이라 별도 파서 필요. 다른 사이트도 동일.)

## 실행 방법

```bash
cd crawler
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 1) 전국 동물병원 크롤링 (animal.go.kr, ~9분)
python src/crawl_hospitals.py --delay 0.4

# 2) 전화번호 포맷 정규화
python src/normalize.py

# 3) 큐레이션 시드와 fuzzy match해서 파충류 진료 병원 확정 (메인 산출물)
python src/build_reptile_csv.py

# 4) 용품 쇼핑몰 크롤링 (~10분, 3개 사이트)
python src/crawl_supplies.py --max-pages 10 --delay 0.4

# 특정 사이트만
python src/crawl_supplies.py --site BIGHORN
```

큐레이션 시드 리스트는 `src/curated_reptile_vets.py`에 하드코딩됨. 새 병원 추가하려면 이 파일에 항목 추가 후 step 3 재실행.

## Lovable 임포트 가이드

Lovable의 Supabase 연동을 사용한다면:

1. Supabase 대시보드 → Table Editor → "Import data from CSV"
2. 첫 행을 헤더로 사용 (UTF-8 BOM 포함되어 있음)
3. 추천 테이블 구조:
   - `hospitals` (id PK, name, phone, address, region, sigungu, eupmyeondong, license_no, is_exotic_candidate)
   - `supply_products` (id PK, site_id FK, product_id, category_name, name, price, image_url, product_url)
   - `supply_sites` (id PK, name, url, platform)

## 추가 작업 아이디어

- **병원 진료 가능 동물 데이터 보강**: 네이버 플레이스 리뷰/소개글에서 '파충류 진료' 등 키워드 매칭 (Naver Map은 봇 차단이 있어 Playwright 필요)
- **다른 쇼핑몰 추가**: 서울렙타일(Godomall), 더쥬라기, 반모리 등은 별도 파서 필요
- **가격/상품 변경 추적**: 정기 크롤링하여 변경분만 diff
- **Geo 좌표 추가**: hospitals_all.csv의 주소를 Kakao/Naver 지오코딩 API로 lat/lng 보강 (Lovable 지도 UI용)

## 참고

- 모든 요청에 0.4초 delay + 표준 User-Agent. 대상 사이트 부하 최소화.
- 출력 CSV는 `utf-8-sig` (Excel/Google Sheets에서 한글 깨짐 방지).
