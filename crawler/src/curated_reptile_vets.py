"""
파충류/특수동물 진료 가능 병원 큐레이션 시드 데이터.

소스:
  - iamhoarder.weebly.com 특수동물병원 페이지 (38곳, 가장 포괄적)
  - 24worldpet.com 큐레이션 페이지
  - DC inside 파충류 갤러리 커뮤니티 추천글
  - 힐링앤라이프 / 건강인포 기사
  - 기존 hospitals_exotic.csv (이름 키워드 기반 자동 추출분)

각 항목 필드:
  name            병원명
  region_hint     '서울/경기/부산' 등 시도 (animal.go.kr 매칭용)
  district_hint   '강남구/성동구' 등 (선택)
  phone           큐레이션 소스에 명시된 번호 (없으면 빈 문자열)
  treats_reptile  파충류 진료 명시 여부 ('yes' | 'likely' | 'no')
                    yes  : 파충류/거북이/도마뱀/뱀 등 명시
                    likely: '특수동물', '이그조틱' 일반 명시 (보통 파충류 포함)
                    no   : 특정 동물(설치류/가금류만 등)으로 한정됨
  notes           원본 코멘트
  source          출처 (콤마 구분)
"""

CURATED: list[dict] = [
    # ===== iamhoarder =====
    {"name": "오즈동물병원", "region_hint": "경기도", "district_hint": "의정부시", "phone": "031-840-0075", "treats_reptile": "yes", "notes": "포유류/조류/파충양서류 진료", "source": "iamhoarder"},
    {"name": "가람동물병원", "region_hint": "경기도", "district_hint": "고양시", "phone": "031-906-0976", "treats_reptile": "yes", "notes": "햄스터/고슴도치/패럿/기니피그/파충양서류", "source": "iamhoarder"},
    {"name": "일산시티동물의료센터", "region_hint": "경기도", "district_hint": "고양시", "phone": "031-932-0085", "treats_reptile": "yes", "notes": "포유류/조류/파충양서류", "source": "iamhoarder"},
    {"name": "파우동물병원", "region_hint": "경기도", "district_hint": "용인시", "phone": "031-898-0030", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "24시 폴동물병원", "region_hint": "경기도", "district_hint": "성남시", "phone": "031-717-7558", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "캐비어 동물메디컬센터", "region_hint": "경기도", "district_hint": "성남시", "phone": "031-741-1799", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "25시 종합동물병원", "region_hint": "경기도", "district_hint": "오산시", "phone": "031-378-1114", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "WE 동물병원", "region_hint": "경기도", "district_hint": "수원시", "phone": "031-269-9975", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "아프리카 동물병원", "region_hint": "경기도", "district_hint": "안산시", "phone": "031-486-7533", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "한양 동물 메디컬 센터", "region_hint": "서울특별시", "district_hint": "성동구", "phone": "02-2281-5200", "treats_reptile": "yes", "notes": "파충류 진료 - 오후 2:30 이후", "source": "iamhoarder,healingnlife"},
    {"name": "오석헌 동물병원", "region_hint": "서울특별시", "district_hint": "성동구", "phone": "02-6402-0301", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "아크리스 동물의료센터", "region_hint": "서울특별시", "district_hint": "강남구", "phone": "02-583-7582", "treats_reptile": "yes", "notes": "파충류/설치류/조류 등 특수동물 전문", "source": "iamhoarder,dcinside,healingnlife"},
    {"name": "대치 성심 동물병원", "region_hint": "서울특별시", "district_hint": "강남구", "phone": "02-501-1139", "treats_reptile": "no", "notes": "설치류 한정", "source": "iamhoarder"},
    {"name": "개포 별빛 동물병원", "region_hint": "서울특별시", "district_hint": "강남구", "phone": "02-573-7582", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "고려 종합 동물병원", "region_hint": "서울특별시", "district_hint": "강남구", "phone": "02-575-7999", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "금강종합동물병원", "region_hint": "서울특별시", "district_hint": "구로구", "phone": "02-2686-8008", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "벨라동물병원", "region_hint": "서울특별시", "district_hint": "구로구", "phone": "02-859-8775", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "24시 지구촌 동물병원", "region_hint": "서울특별시", "district_hint": "구로구", "phone": "02-869-7582", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "공항축산동물병원", "region_hint": "서울특별시", "district_hint": "강서구", "phone": "02-2663-8520", "treats_reptile": "no", "notes": "가금류 한정", "source": "iamhoarder"},
    {"name": "굿모닝동물병원", "region_hint": "서울특별시", "district_hint": "강서구", "phone": "02-2665-8256", "treats_reptile": "no", "notes": "앵무새 (조류) 한정", "source": "iamhoarder"},
    {"name": "서울종합동물병원", "region_hint": "서울특별시", "district_hint": "관악구", "phone": "02-888-8807", "treats_reptile": "no", "notes": "햄스터/토끼/고슴도치 (포유류 한정)", "source": "iamhoarder"},
    {"name": "한수24동물병원", "region_hint": "서울특별시", "district_hint": "은평구", "phone": "02-306-8575", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "우성동물의료센터", "region_hint": "서울특별시", "district_hint": "서초구", "phone": "02-546-9539", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "에코동물병원", "region_hint": "서울특별시", "district_hint": "송파구", "phone": "02-443-2222", "treats_reptile": "yes", "notes": "에코특수동물병원, 파충류/조류 검진+수술 전문", "source": "iamhoarder,healingnlife"},
    {"name": "숲속동물병원", "region_hint": "서울특별시", "district_hint": "중랑구", "phone": "02-492-9303", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "어울림동물병원", "region_hint": "서울특별시", "district_hint": "서대문구", "phone": "02-305-4242", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "도담동물병원", "region_hint": "서울특별시", "district_hint": "도봉구", "phone": "02-955-8400", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "충북대학교 동물의료센터", "region_hint": "충청북도", "district_hint": "청주시", "phone": "043-261-2602", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "시지동물병원", "region_hint": "대구광역시", "district_hint": "수성구", "phone": "053-791-5945", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "탑스동물메디컬센터", "region_hint": "대구광역시", "district_hint": "달서구", "phone": "053-637-7501", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "리틀쥬동물원", "region_hint": "울산광역시", "district_hint": "남구", "phone": "052-268-8884", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "예담동물병원", "region_hint": "대전광역시", "district_hint": "유성구", "phone": "042-822-5071", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "펫가든동물병원", "region_hint": "부산광역시", "district_hint": "중구", "phone": "051-462-8559", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "구서동물병원", "region_hint": "부산광역시", "district_hint": "금정구", "phone": "051-512-1661", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "서동 동물병원", "region_hint": "부산광역시", "district_hint": "금정구", "phone": "051-525-7810", "treats_reptile": "likely", "notes": "응급진료 가능", "source": "iamhoarder"},
    {"name": "레알동물병원", "region_hint": "부산광역시", "district_hint": "동래구", "phone": "051-524-8275", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "UN동물의료센터", "region_hint": "부산광역시", "district_hint": "남구", "phone": "051-624-2475", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},
    {"name": "덕천동물의료센터", "region_hint": "부산광역시", "district_hint": "북구", "phone": "051-332-8060", "treats_reptile": "likely", "notes": "", "source": "iamhoarder"},

    # ===== DC Inside 파충류 갤러리 =====
    {"name": "대인동물병원", "region_hint": "서울특별시", "district_hint": "서초구", "phone": "", "treats_reptile": "yes", "notes": "거북이 진료, 커뮤니티 추천 (파사모/거공)", "source": "dcinside-reptile"},
    {"name": "한성동물병원", "region_hint": "서울특별시", "district_hint": "관악구", "phone": "", "treats_reptile": "yes", "notes": "파충류 진료, 커뮤니티 추천", "source": "dcinside-reptile"},
    {"name": "웰니스 클리닉", "region_hint": "충청남도", "district_hint": "천안시", "phone": "", "treats_reptile": "likely", "notes": "", "source": "dcinside-reptile"},

    # ===== 24worldpet =====
    {"name": "24시월드펫동물메디컬센터", "region_hint": "서울특별시", "district_hint": "양천구", "phone": "02-2698-7582", "treats_reptile": "yes", "notes": "최영민 원장 특수동물 전문, 24시간, 파충류 명시", "source": "24worldpet,healingnlife"},

    # ===== healingnlife 기사 + 큐레이션 =====
    {"name": "VIP동물의료센터 동대문점", "region_hint": "서울특별시", "district_hint": "동대문구", "phone": "02-2215-7522", "treats_reptile": "likely", "notes": "2차 동물의료센터 - 특수동물 가능", "source": "healingnlife"},
    {"name": "VIP동물의료센터 청담점", "region_hint": "서울특별시", "district_hint": "강남구", "phone": "02-511-7522", "treats_reptile": "likely", "notes": "2차 동물의료센터 - 특수동물 가능", "source": "healingnlife"},
    {"name": "VIP동물의료센터 서초동작점", "region_hint": "서울특별시", "district_hint": "서초구", "phone": "02-525-3102", "treats_reptile": "likely", "notes": "2차 동물의료센터 - 특수동물 가능", "source": "healingnlife"},
    {"name": "특수동물 행동정신병원", "region_hint": "서울특별시", "district_hint": "", "phone": "", "treats_reptile": "likely", "notes": "특수동물 명시 (정신/행동)", "source": "animal.go.kr 명칭"},
    {"name": "닥터펫보리 특수클리닉", "region_hint": "", "district_hint": "", "phone": "", "treats_reptile": "likely", "notes": "특수클리닉 명시", "source": "animal.go.kr 명칭"},

    # ===== 야생동물구조센터 (전공 파충류 가능) - 일반 진료는 아님 =====
    # 이들은 위 의도에 맞지 않으므로 제외함 (구조/재활 목적)
]
