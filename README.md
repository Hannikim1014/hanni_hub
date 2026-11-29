# 하니 허브 (hanni.hannis-deutschland.de)

블로그 · KDP 책 · 앱 · 인스타를 한 페이지에 모은 개인 브랜드 허브. 한국어 기본, 독일어 전환 버튼.

- `index.html` — 허브 한 장 (책 표지·브랜드 폰트는 사이트 안에, 외부 요청·추적 없음)
- `img/` 책 표지(KDP cover.pdf에서 앞면만), `fonts/` Playfair Display·Cormorant Garamond (OFL)
- `impressum.html` — § 5 DDG (이름·주소 칸 `[ ]` 하니가 채움)
- `datenschutz.html` — GitHub Pages 호스팅 기준
- `CNAME` — `hanni.hannis-deutschland.de`
- `test-hub.mjs` — `node test-hub.mjs` (링크·법 페이지·추적 없음·제휴 태그 로직)

## 바꿀 곳 (index.html 맨 아래 `HUB`)
- `links.book1/book2`: Amazon.de 상품 주소(…/dp/ASIN). 지금은 검색 주소.
- `amazonTag`: Amazon PartnerNet 태그. 넣으면 링크에 `tag=` 붙고 제휴 안내 문구가 보임.

## 배포 (GitHub Pages, 무료)
이 레포(`Hannikim1014/hanni_hub`, Public)가 사이트 그 자체. 원본·회의록은 `hanni_office/apps/hanni-hub`.
1. Settings › Pages › Source: Deploy from a branch · `main` / `(root)` › Save
2. Custom domain에 `hanni.hannis-deutschland.de`가 들어가 있는지 확인 (CNAME 파일)
3. INWX › hannis-deutschland.de › DNS › 레코드 추가: Name `hanni` · Type `CNAME` · Value `hannikim1014.github.io`
4. 반영되면 Pages에서 **Enforce HTTPS** 체크

www(티스토리 블로그)는 건드리지 않음.
