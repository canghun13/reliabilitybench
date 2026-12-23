# ReliabilityBench Handover

## 0. 현재 상태 요약 (최신: 2026-12-23, 관리: Claude)

**현재 목표: Google AdSense 승인.** 아직 신청 전. 신청은 사용자가 결정하며, 신청 시점에 ads.txt·AdSense 코드·GDPR 메시지를 함께 처리한다.

AdSense 준비 체크리스트 (2026-12-23 기준):
- [x] 개인정보 처리방침: GA4, Consent Mode, 광고 쿠키(Google/제3자, 옵트아웃 링크) 고지
- [x] 이용약관 `/terms.html`, 소개, 연락처(이메일) — 모든 페이지 푸터에서 HTML 링크로 접근
- [x] 명확한 탐색: 정적 헤더/푸터, `/tools/` 전체 69개 목록, 허브별 안내, 깨진 링크 0
- [x] 얇은 콘텐츠 정리: 본문 300단어 미만 페이지 70 → 11 (남은 것은 404·연락처·허브 일부)
- [x] 모바일 레이아웃: 390px 포함 4개 폭에서 가로 넘침 0
- [ ] 신청 시: `ads.txt`(pub ID 필요), AdSense 코드 삽입, "개인 정보 보호 및 메시지" GDPR 메시지 활성화
- 연락처 이메일: `canghun13@naver.com` (2026-12-23 사용자 지정, 연락처·개인정보·이용약관 3개 페이지). 임의로 바꾸지 말 것.

이 절만 읽으면 현재 상태를 알 수 있도록 매 작업 후 갱신한다. 아래 1~12절은 원래 기획 문서, 그 아래는 날짜별 작업 기록이다.

- 운영 주체: 2026-12-23부터 Claude가 관리 (이전: Codex, 2026-07-22 ~ 2026-12-01).
- 호스팅: GitHub Pages (Jekyll 기본 빌드, `_config.yml`의 `exclude`로 내부 문서 비공개 처리) + Cloudflare DNS. 도메인 `reliabilitybench.com`, www는 apex로 이동.
- 인벤토리: 공개 HTML 117 (색인 대상 116 + noindex 404). 도구 69 = 계산기 47 + 워크플로 도구 22, 워크스테이션 허브 11 + 전체 도구 허브 `/tools/`. 가이드 16 + 허브, 레퍼런스 12 + 허브. 소개·연락·개인정보·이용약관 4.
- GA4 `G-6Z73P5MMNS` 전 페이지. Google Consent Mode v2 기본값 적용: EEA·영국·스위스는 ad/analytics storage 기본 denied(쿠키 없음), 그 외 지역은 기본 허용. 동의 배너(CMP)는 AdSense 승인 후 AdSense "개인 정보 보호 및 메시지"의 GDPR 메시지를 켜면 그것이 동의 값을 갱신한다(Google 인증 CMP). 그 전까지 EEA 방문자는 거부 상태로 집계된다.
- 공통 헤더/푸터: `partials/header.html`, `partials/footer.html`이 원본. **수정 후 반드시 `node tools/build-shell.mjs`** 로 111개 페이지에 정적으로 복사한다. `site-shell.js`는 정적 사본이 없을 때만 partial을 fetch한다.
- `/tools/` 전체 도구 목록과 메인 도구 수: `node tools/build-tool-index.mjs` (각 도구는 자신을 링크하는 워크스테이션 허브에 속함; 허브에 없는 도구가 있으면 실패).
- sitemap(lastmod 포함), OG/트위터 태그, llms.txt: `node tools/build-seo.mjs`.
- QA (배포 전 전부 PASS 필수): `calculator-qa.mjs`(내부에서 parallel/failure-rate QA 포함), `final-site-qa.mjs`, `qa-check.mjs`, `intermittent-demand-qa.mjs`, `j1939-qa.mjs`, `operating-profile-qa.mjs`, `reliability-data-qa.mjs`.
- 데이터 입력형 도구 7개(Crow-AMSAA, Weibull 적합, 직병렬 가용도, B10D, Norris-Landzberg, Series, B10)는 `assets/js/reliability-data-core.mjs`(계산) + `reliability-data-tools.mjs`(화면) + `assets/css/reliability-data.css`를 공유한다. 수정 시 HTML의 `?v=` 값과 tools 파일 안 core import의 `?v=`를 함께 올린다.
- 제목·라벨·표머리에 그리스 문자를 쓰면 `<span class="sym">β</span>`로 감싼다(대문자 CSS가 β→B, η→H로 바꾼다).
- 보호 영역: 메인 페이지 푸터 **아래**의 디렉터리 뱃지 블록(사용자 직접 관리). 수정·삭제·이동 금지. 푸터 partial 자체는 일반 영역.
- 비공개 처리된 파일: `handover.md`, `README.md`, `research/`, `tools/*.mjs`. 저장소는 공개 유지로 결정(무료 GitHub Pages 조건, 문서에 비밀번호·키 등 민감정보 없음). 새 문서에도 계정 정보·토큰은 절대 넣지 않는다.
- 최근 지표(2026-12-23 자료): GSC 3개월 클릭 42 / 노출 4,753 / CTR 0.88%. 최근 28일 노출 2,052(직전 28일 909), 클릭 8 → 8. Bing 클릭 44 / 노출 1,570(페이지 기준, 기간 미표시).
- 색인 문제(GSC): "크롤링됨-미색인" 6건(hazard-rate, maintenance-roi, mttr, series, system-availability 계산기, downtime-cost 가이드)은 마지막 크롤링이 모두 2026-07-23, 즉 보강 전 버전 기준. "발견됨-미색인" 4건(OEE 가이드, Weibull 레퍼런스, 운전 프로파일 허브, Machine State Log)은 아직 크롤링 안 됨. 수동 재요청 안 함(사용자 결정), 다음 자료에서 재크롤링 여부 확인.
- GA4 주의: 28일 활성 238명 중 direct 213, 싱가포르 124, 대부분 이탈률 100%. 봇 의심 트래픽이며 실제 검색 세션은 약 24. 직접 유입 수치를 성장 근거로 쓰지 말 것. AdSense 게재 후에는 무효 트래픽 위험 요소.
- Codex는 이 사이트 작업에서 손을 뗐다(사용자 결정). 사이트 관리는 Claude만 한다.
- 남은 사용자 결정: AdSense 신청 시점.
- 전략(사용자 지시, 변경 금지): 공격적 확장 + 롱테일. 다만 할 것이 없으면 억지로 만들지 않는다.
- 확장 방법: 낯선 새 분야를 찾기보다 GSC/Bing 검색어 중 "들어오는데 받아줄 기능이 없는" 것을 먼저 찾는다. 계산기 하나로 끝나는 일반 키워드(MTBF/OEE calculator, 순위 80~90위)는 추격하지 않는다.
- 다음 추천: 다음 주간 자료에서 신규 5개 페이지 색인·노출 확인. 아래 12/23 주간 기록의 보류 후보를 새 검색어 근거와 대조.


## 1. 프로젝트 개요

- 프로젝트명: ReliabilityBench
- 도메인: `reliabilitybench.com`
- 목적: Reliability & Maintenance Engineering 분야의 전문 계산기/참고자료/가이드 사이트 구축
- 주요 수익화: Google AdSense + 향후 CMMS/EAM/maintenance software 제휴 또는 리드
- 호스팅: GitHub Pages
- DNS/CDN: Cloudflare
- 구조: Static HTML/CSS/JavaScript only
- 데이터베이스: 사용하지 않음
- 기본 언어: 영어
- 개발/운영 지시 문서: 한국어 사용

---

## 2. 핵심 포지셔닝

단순 Maintenance KPI 계산기 모음이 아니라 아래 4개 축을 통합한 전문 산업 툴 사이트로 구축한다.

1. Reliability Engineering
2. Maintenance Performance
3. Asset & Downtime Economics
4. MRO Spare Parts Planning

HVAC Tools Hub 및 PlasticsCalc와 구조/디자인/콘텐츠 인상을 확실히 분리한다.

---

## 3. 절대 규칙

### 3.1 PlasticsCalc식 사후 대수술 금지

초기 구축 단계부터 아래 항목을 반드시 반영한다.

- 디자인 독립성
- 충분한 본문 콘텐츠
- 명확한 페이지 계층
- 모바일 반응형
- 계산기 입력/결과 UX
- Formula / Method / Example / Notes 구조
- 내부 링크
- canonical/meta/OG/JSON-LD
- About / Contact / Privacy
- robots.txt / sitemap.xml / llms.txt
- favicon
- GA4
- GSC 대응 구조

### 3.2 Thin Content 방지

계산기 페이지는 계산기 UI만 두지 않는다.

각 툴 페이지는 가능한 범위에서 다음을 포함한다.

- 목적 설명
- 입력값 설명
- 계산 공식 또는 방법론
- 계산 절차
- 결과 해석
- 실무 예시
- 주의사항 / 한계
- 관련 계산기
- 관련 가이드 또는 reference

불필요하게 같은 설명을 복제하지 않는다.

### 3.3 검색 의도 중복 금지

비슷한 계산을 URL만 나누어 중복 생성하지 않는다.

독립 페이지는 아래 조건 중 하나 이상을 만족해야 한다.

- 입력값이 실질적으로 다름
- 계산 목적이 다름
- 사용자가 기대하는 결과가 다름
- 검색 의도가 명확히 다름
- 실무 활용 맥락이 다름

---

## 4. 초기 콘텐츠 클러스터

### Reliability Engineering
- MTBF Calculator
- MTTR Calculator
- MTTF Calculator
- Failure Rate Calculator
- Reliability Probability Calculator
- Mission Reliability Calculator
- Series System Reliability Calculator
- Parallel System Reliability Calculator
- K-out-of-N Reliability Calculator
- System Availability Calculator
- Inherent Availability Calculator
- Operational Availability Calculator

### Failure & Life Analysis
- Weibull Reliability Calculator
- Weibull Failure Probability Calculator
- B10 Life Calculator
- B50 Life Calculator
- Hazard Rate Calculator
- Probability of Failure Calculator
- Expected Failures Calculator

### Maintenance Performance
- OEE Calculator
- TEEP Calculator
- OOE Calculator
- Planned Maintenance Percentage Calculator
- Preventive Maintenance Compliance Calculator
- Schedule Compliance Calculator
- Maintenance Backlog Calculator
- Wrench Time Calculator
- Reactive vs Planned Maintenance Ratio Calculator

### Asset & Downtime Economics
- Downtime Cost Calculator
- Lost Production Calculator
- Breakdown Cost Calculator
- Maintenance Cost per Asset Calculator
- Maintenance Cost as % of RAV Calculator
- Repair vs Replace Calculator
- Maintenance ROI Calculator

### MRO Spare Parts
- Reorder Point Calculator
- Safety Stock Calculator
- Lead-Time Demand Calculator
- EOQ Calculator
- Annual Holding Cost Calculator
- Stockout Cost Calculator
- Spare Parts Service Level Calculator
- Critical Spare Quantity Calculator
- Inventory Turnover Calculator

실제 구축 시 중복성/공식 정확성/검색 의도를 검토하고 최종 공개 툴 수를 확정한다.

---

## 5. 디렉터리 구조 (실제, 2026-12-23 기준)

```text
/
├─ index.html, about.html, contact.html, privacy.html, 404.html
├─ robots.txt, sitemap.xml, llms.txt, CNAME, _config.yml
├─ README.md, handover.md          (사이트에서 제외)
├─ assets/
│  ├─ css/   site.css, logo-system.css, failure-rate.css, parallel.css, j1939.css
│  ├─ js/    site-shell.js, calculators/{engine,failure-rate,parallel}.js,
│  │         cmms-data-tools.js, intermittent-*-tools.js, operating-profile-tools.js,
│  │         j1939-core.mjs, j1939-tools.mjs
│  └─ icons/ favicon.svg, og-image.png
├─ partials/ header.html, footer.html   (원본; build-shell로 각 페이지에 복사)
├─ tools/    도구 64 + 허브 12, build-*.mjs, *-qa.mjs (사이트에서 제외)
├─ guides/   가이드 16 + 허브
├─ reference/ 레퍼런스 12 + 허브
└─ research/ 주간 리뷰 기록 (사이트에서 제외)
```

(원래 기획의 `style.css`, `common.js`, `compare/`는 만들지 않았다.)

---

## 6. 디자인 원칙

ReliabilityBench는 기존 프로젝트와 완전히 다른 시각 체계를 사용한다.

### 목표 인상
- 산업 현장용 engineering workbench
- 신뢰성 분석
- maintenance operations
- 전문 B2B 도구

### 금지
- HVAC Tools Hub 카드/히어로/헤더 복제
- PlasticsCalc 카드/섹션/레이아웃 복제
- 과도한 둥근 카드
- 동일한 버튼 스타일 재사용
- 템플릿 복사 느낌
- 불필요한 장식 이미지

### 권장
- 데이터 중심 UI
- 표와 수치가 잘 읽히는 구조
- compact but readable spacing
- calculator input/output 구분 명확
- 결과 해석을 바로 확인할 수 있는 패널
- 전문 reference table 스타일
- desktop/mobile 모두 실사용 우선

---

## 7. Mandatory Quality Gate

모든 주요 배포 전 반드시 수행한다.

### 자동 검사
- broken internal links
- malformed HTML
- duplicate IDs
- JavaScript syntax/runtime errors
- missing canonical
- sitemap URL consistency
- internal link consistency
- orphan public pages
- missing title/meta description
- calculator 기본 동작
- invalid or exposed anchor markup
- `.html">` 같은 깨진 문자열 노출
- unclosed/mis-nested anchors
- partial insertion 오류
- mobile overflow

### 시각 샘플 검사
최소 아래 페이지 직접 렌더링 확인.

- Homepage
- Tools hub
- Reliability category
- Maintenance category
- MRO category
- 대표 calculator 5개 이상
- Guide 대표 1개
- Reference 대표 1개
- About
- Privacy / Contact

### Calculator 샘플
서로 다른 유형 최소 5개 확인.

- 단순 비율형
- 시간/고장 데이터형
- 시스템 reliability형
- 경제성/비용형
- 재고/MRO형

### 배포 조건
위 검사에서 HIGH 위험이 남아 있으면 commit/push 금지.

---

## 8. SEO 기본 규칙

모든 공개 페이지:

- unique `<title>`
- unique meta description
- canonical
- robots meta
- Open Graph
- viewport
- semantic heading hierarchy
- breadcrumb 또는 명확한 계층
- 관련 내부 링크
- 필요한 경우 JSON-LD

홈페이지 canonical:

`https://reliabilitybench.com/`

도메인 표기는 항상 소문자 `reliabilitybench.com` 사용.

---

## 9. Analytics / Search Console

GA4 Measurement ID:

```text
GA4: G-6Z73P5MMNS
GSC: Domain Property - reliabilitybench.com
```

GA 스크립트는 공통 구조에서 누락 없이 전체 공개 페이지에 적용한다.

---

## 10. 구축 단계

### 1차
- 공통 구조
- 독립 디자인 시스템
- header/footer
- homepage
- Tools hub
- About/Contact/Privacy
- robots/sitemap/llms
- favicon
- SEO base
- 핵심 계산기 12~15개
- QA

### 2차
- Reliability Engineering 확장
- Failure/Life Analysis
- guides/reference
- 내부 링크 강화
- QA

### 3차
- Asset Economics
- MRO Spare Parts
- compare/commercial-intent content
- final sitewide QA

---

## 11. 작업 기록 규칙

모든 주요 작업 후 아래 형식으로 기록한다.

### YYYY-MM-DD
- 작업 내용:
- 추가/수정 페이지:
- QA 결과:
- 남은 HIGH 위험:
- 남은 MEDIUM 위험:
- 남은 LOW 위험:
- 다음 추천 작업:
- commit:

---

## 12. 현재 상태

맨 위 "0. 현재 상태 요약"을 본다.

---

## 2026-07-22 — Phase 1 implementation

- Public pages created: 27 total (26 indexable pages plus a noindex 404 page).
- Calculators: 15 distinct calculators across reliability, maintenance performance, asset economics, and MRO planning.
- Guides / reference: 2 hub pages, containing four practical guide entries and a formula reference table.
- Implemented: independent industrial-workbench design system; responsive shared header/footer partials; 4 category hubs; complete homepage; About, Contact, Privacy, robots.txt, sitemap.xml, llms.txt, favicon, 404 page; GA4 `G-6Z73P5MMNS` on every public HTML page; SEO metadata, canonical URLs, Open Graph, and JSON-LD where appropriate.
- CNAME: retained unchanged as `reliabilitybench.com`.
- QA: `node tools/qa-check.mjs` passed for all 26 indexable pages (links, title/meta, canonical, GA4, duplicate IDs, malformed document/anchor checks, sitemap). JavaScript syntax checks passed. Browser QA passed on desktop representative pages and 390px mobile homepage/calculator with no horizontal overflow; tested MTBF, series reliability, OEE, downtime cost, and reorder point outputs. No browser console errors.
- Remaining HIGH risk: none identified.
- Remaining MEDIUM risk: GA4 loads immediately; before serving regions that require opt-in analytics consent, implement and validate a jurisdiction-appropriate consent-management flow. Full lifecycle-cost and probabilistic life-data tools are intentionally deferred.
- Remaining LOW risk: guides and reference are strong hub content in this phase, but later phases should publish independently addressable long-form guides and cited technical references.
- Recommended next step: add technical guide pages and expanded reliability/life-analysis tools, then introduce a compliant analytics-consent strategy if required by target visitor jurisdictions.
- Implementation commit: `202cdf2` (`Build ReliabilityBench engineering workbench`).

---

## 2026-07-22 — Design independence rework

- Reason: the first-phase visual system was rejected because its dark header, accented two-column hero, and grid/card rhythm could be read as too close to PlasticsCalc.
- Reworked: header into a two-tier operations status console; homepage into a three-zone work surface with a vertical station marker, operational readout, decision-routing rail, linear tool ledger, and evidence record; category navigation into workstation routing; buttons into terminal-style action controls; type hierarchy into condensed uppercase display headings and monospaced operational labels; spacing into a compact console scale.
- Reworked component system: calculator pages now use a horizontal input field bank and a separate high-contrast result band; formulas use a `// METHOD` technical strip; related links, notes, and tables use line-ledger and control-panel treatments; footer is a system/documentation strip. Rounded-card styling and marketing-card grids were removed.
- QA: compared a locally rendered PlasticsCalc homepage with the redesigned ReliabilityBench homepage. Rendered and inspected ReliabilityBench homepage, Tools hub, MTBF, Series Reliability, OEE, Downtime Cost, Reorder Point, Guides, Reference, and About at desktop size; inspected homepage and OEE calculator at 390px. No horizontal overflow observed. Five calculator default results were verified (100 hours, 93.14%, 79.17%, 22,500, 81 units). Automated HTML/metadata/link/sitemap QA and JavaScript syntax checks passed; browser console had no errors.
- Independence judgment: approved. ReliabilityBench now reads as an industrial reliability operations console with a light control-panel shell, status/readout hierarchy, ledger navigation, and horizontal calculation console; it no longer shares PlasticsCalc's dark/orange reference-desk hero or its card-grid page rhythm.
- Remaining HIGH risk: none identified.
- Remaining MEDIUM risk: GA4 consent management remains a jurisdiction-dependent implementation decision; it is unrelated to this design rework.
- Remaining LOW risk: desktop condensed display fonts rely on local system availability; CSS fallbacks preserve hierarchy but may vary slightly between devices.
- Recommended next step: establish a small screenshot regression set for the console layout before future content expansion.
- Design implementation commit: `ae03c6c` (`Redesign as reliability operations console`).

---

## 2026-07-22 — Logo and favicon independence rework

- Reason: the previous square `RB` header mark and square favicon still resembled PlasticsCalc's badge/monogram system despite the page-level design rework.
- Reworked: removed the letter badge entirely. The shared header and favicon symbol is now a standalone reliability curve: a cyan survival/uptime curve crossing toward a dark engineering baseline and ending at a lime system-state node. It is an engineering signal, not a typographic monogram.
- Implementation: the header uses the same SVG asset as the favicon; a dedicated `logo-system.css` establishes the symbol and wordmark treatment without changing the workbench layout.
- QA: rendered the new header on ReliabilityBench and verified the loaded SVG symbol. Opened ReliabilityBench and PlasticsCalc in adjacent visible browser tabs, then compared the rendered headers. ReliabilityBench shows a curve/baseline/node symbol; PlasticsCalc shows an orange `PC` square badge. The silhouette, semantic concept, and color structure are clearly distinct. The curve has deliberately simplified strokes and endpoint dots so it remains legible at favicon scale.
- Automated QA: `node tools/qa-check.mjs`, JavaScript syntax checks, and `git diff --check` passed. Browser console reported no errors.
- Remaining HIGH risk: none identified.
- Remaining MEDIUM risk: none introduced by this logo-only work.
- Remaining LOW risk: SVG favicon rendering can vary slightly between legacy browser favicon implementations; modern browser support is the deployment target.
- Recommended next step: no logo changes unless a real-browser deployment check shows a browser-specific favicon cache or rendering issue.
- Logo implementation commit: `dcf21e0` (`Create reliability curve logo system`).

---

## 2026-07-22 — Phase 1 final closure

- Phase 1 completion date: 2026-07-22.
- Final public pages: 27 HTML pages total; 26 indexable canonical URLs in `sitemap.xml`; one noindex `404.html`.
- Final calculators: 15.
- Final guides: 1 public Guides hub containing 4 practical guide records.
- Final references: 1 public Formula Reference hub/table.
- Legal / trust pages: 3 (About, Contact, Privacy).
- Major implementation: static GitHub Pages foundation, shared partial shell, four workstations, 15 calculator workflows, sitewide GA4, SEO metadata and JSON-LD, robots/sitemap/llms, CNAME, 404, responsive workbench UI, and reusable final QA scripts.
- Design independence: complete. The site uses the light reliability operations console, station rail, tool ledger, horizontal calculator input bank, result band, and control-panel reference treatments; final rendered comparison confirms it does not present as a PlasticsCalc template.
- Logo / favicon independence: complete. The square monogram was replaced with the shared reliability-curve/baseline/system-node symbol. Final comparison confirms it is distinct from the PlasticsCalc orange PC badge.
- Final automated QA: `node tools/final-site-qa.mjs`, `node tools/calculator-qa.mjs`, and `node tools/qa-check.mjs` all passed. Checks cover HTML/tag/anchor structure, links, IDs, title/meta/canonical/robots/OG/JSON-LD, sitemap, orphan pages, robots, llms, CNAME, GA4, favicon/partial paths, calculator configuration and outputs, validation guards, content sections, JavaScript syntax, and diff whitespace.
- Final visual QA: all 27 public pages rendered on desktop and at 390px mobile. Homepage, Tools, all four category hubs, 8 representative calculator types, Guides, Reference, About, Contact, Privacy, and 404 were specifically reviewed. No desktop or final mobile horizontal overflow, text clipping, broken controls, input overflow, table overflow, missing header/footer, or console errors remain. One mobile Privacy heading overflow was found, corrected, and rechecked in the full 27-page mobile pass.
- Final calculator QA: all 15 calculators initialized in the browser with visible units and interpreted results. Normal sample results were verified for every calculator. Engine tests verified zero, blank-required control, negative, NaN, Infinity, and extreme-value safeguards; reset handler, formula outputs, and content/related-link coverage passed.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: GA4 still loads immediately; before targeting jurisdictions that require prior analytics consent, implement and validate an appropriate consent-management flow.
- Remaining LOW risk: display-font fallback and legacy SVG favicon rendering may vary slightly by browser; future traffic and search-console data should guide content prioritization.
- Is immediate additional work required: No.
- Phase 1 completion judgment: Approved and officially closed. The current foundation is sufficient; Phase 2 expansion can occur later without blocking public use.
- Recommended next step: use real traffic/search data to prioritize a small number of standalone deep guides and advanced life-analysis tools, while adding consent management if the target visitor jurisdictions require it.
- Quality-gate implementation commit: `5b5532c` (`Complete phase one quality gate`).

---

## 2026-07-22 — Phase 2 expansion and quality closure

- Phase 2 completion date: 2026-07-22.
- Final public pages: 53 HTML pages total; 52 indexable canonical URLs in `sitemap.xml`; one noindex `404.html`.
- Final calculators: 29 (15 Phase 1 calculators plus 14 distinct Phase 2 calculators).
- Final guides: 9 public guide pages (one guide hub plus eight independent guides).
- Final references: 5 public reference pages (one reference hub plus four technical references).
- New calculator pages: Weibull Reliability, B10 Life, Weibull Hazard Rate, Expected Failures, K-out-of-N Reliability, Operational Availability, Reliability to MTBF, Lost Production, Maintenance Cost per Asset, Maintenance Cost as % of RAV, Lifecycle Maintenance Cost, Lead-Time Demand, Economic Order Quantity, and Inventory Turnover.
- New guide pages: MTBF vs MTTF vs MTTR, Equipment Availability, Reliability Block Diagrams, Weibull Analysis, OEE Loss Categories, Downtime Cost Framework, Repair vs Replace Framework, and MRO Safety Stock Planning.
- New reference pages: Maintenance KPI Formulas, Availability Definitions, Weibull Parameter Reference, and MRO Inventory Formulas.
- Implementation: expanded category hubs and tool ledger; natural calculator-to-guide/reference links; static SEO, canonical URLs, robots, Open Graph metadata, JSON-LD, GA4 `G-6Z73P5MMNS`, and sitemap entries on all new public pages. The Phase 1 industrial reliability operations-console design and reliability-curve favicon/logo system were retained without reverting to the PlasticsCalc/HVAC visual pattern.
- Final automated QA: `node tools/final-site-qa.mjs`, `node tools/calculator-qa.mjs`, and `node tools/qa-check.mjs` passed. They scanned 53 public HTML pages / 52 indexable URLs and verified links, malformed or mis-nested HTML/anchors, duplicate IDs, static SEO, JSON-LD, sitemap, orphan pages, robots, llms, CNAME, GA4, favicon/partials, calculator initialization, validation, normal/zero/extreme samples, units, reset, formula outputs, content coverage, and JavaScript syntax.
- Final visual QA: rendered homepage, Tools hub, all major category hubs, seven representative new calculators, three existing calculators, Guides hub, three new guides, Reference hub, two new references, About, Contact, Privacy, and 404 at desktop and 390px mobile. The console/workbench hierarchy, curve logo/favicon system, responsive input/result panels, mobile table treatment, text wrapping, and navigation were visually checked. No blocking clipping, overlap, input overflow, or page-level horizontal overflow was observed.
- Calculator QA: all 29 calculator configurations passed independent expected-output tests and zero/extreme/invalid guards. Browser rendering confirmed initialized fields, visible units, interpreted result bands, reset controls, and sample outputs for representative reliability, maintenance, economics, and MRO tools.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: GA4 loads immediately. Before targeting jurisdictions requiring opt-in analytics consent, implement and validate an appropriate consent-management flow.
- Remaining LOW risk: condensed display font fallback and legacy SVG favicon rendering can vary slightly by browser; use real traffic, Search Console, and on-site behavior data to prioritize future content and UI refinements.
- Is immediate additional work required: No.
- Phase 2 completion judgment: Approved. The site now has a substantive 52-URL indexable technical foundation with differentiated calculator intent, independent guide/reference content, and maintained design independence.
- Recommended next step: monitor search demand and calculator usage, then selectively add advanced life-data topics, cited standards-oriented references, or comparison content. Do not add further pages until those signals justify a distinct search intent.
- Phase 2 implementation commit: `1cf1021` (`Expand ReliabilityBench phase two`).

---

## 2026-07-22 — Header brand-area stability fix

- Issue: desktop screenshots showed the `ReliabilityBench` wordmark area competing with the long `WORKBENCH / RELIABILITY + MAINTENANCE` status context, making the shared header feel compressed.
- Implementation: increased the desktop brand column to a protected 350–390px range; made the wordmark and subtitle non-wrapping; added a deliberate gap between the curve symbol and wordmark; converted the header to a three-zone grid with a bounded console region and a max-content navigation region.
- Responsive behavior: the full status context remains at wide desktop widths; it becomes `R+M WORKBENCH` at 1350px and below; at 1199px and below the navigation moves to a dedicated second row; at 700px and below the status console is hidden so the brand block has the full row.
- Visual QA: rendered the homepage header at 1440px, 1280px, 1024px, and 390px. The logo, subtitle, context/status, and navigation remain separated with no wordmark wrapping, compression, or overlap. Mobile retains the logo and horizontally scrollable navigation without page-level overflow.
- Automated QA: `node tools/final-site-qa.mjs`, `node tools/qa-check.mjs`, and `git diff --check` passed after the CSS and shared-header update.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: unchanged GA4 consent-management decision for applicable jurisdictions.
- Remaining LOW risk: condensed display font fallback may change exact wordmark width slightly on uncommon systems; the new protected column and non-wrapping rules preserve separation.
- Header-fix commit: `2b40886` (`Stabilize header brand layout`).

---

## 2026-07-26 — Final content audit and Phase 1 closure confirmation

- Audit scope: latest `main`, full `handover.md`, 53 public HTML pages, 29 calculator pages and calculator engine, 9 guide pages, 5 reference pages, shared partials, shared CSS/JS, SEO files, and CNAME.
- Audited public pages: 53 total HTML pages; 52 indexable canonical URLs; one noindex 404 page.
- Content inventory: Homepage 1; Tools/category hubs 6; calculators 29; guide pages 9; reference pages 5; legal/trust pages 3; 404 page 1.
- Content audit result before remediation: sufficient 24; reinforcement needed 29 calculator pages because input definitions, unit boundaries, decision use, and common-mistake guidance were not presented consistently; thin 0.
- Content audit result after remediation: sufficient 53; reinforcement needed 0; thin 0. Existing calculator-specific formulas, worked examples, interpretations, notes, and related links were retained, while the shared calculator briefing now adds visible per-input unit definitions, decision use, model limits, and invalid-input guidance for all 29 tools.
- Calculator content audit: all 29 pages now expose purpose, use case, input definitions and units, method/formula, worked example, result interpretation, practical decision use, assumptions/limitations/common mistakes, related calculators, and related guide/reference routes. The briefing is grouped by reliability, maintenance, economics, or MRO context so the operating guidance is not a repeated one-size-fits-all paragraph.
- Guide audit: 9 guide pages retained as independent method or operating-decision content; each has its own intent and links back to relevant calculators. No guide is a calculator-page copy.
- Reference audit: 5 reference pages retained as formula/definition lookup material, distinct from the explanatory guides and interactive calculators.
- Formula and boundary corrections: Failure Rate no longer reports an infinite reciprocal MTBF for a zero-failure sample; OEE rejects zero ideal cycle time; Weibull Hazard Rate rejects the age-zero / shape-below-one singularity; K-out-of-N limits N to 100 to prevent impractical computation. Existing sample-output formula checks remain unchanged and pass.
- Duplicate/near-duplicate audit: all calculator URLs retained. Each has a distinct input structure, result purpose, or intended user decision; no consolidation, deletion, canonical merge, or noindex action is recommended. Guides and references remain complementary rather than duplicate.
- Internal-link and navigation audit: automated local-link, orphan-page, breadcrumb, category hub, guide/reference hub, partial, and sitemap checks passed. All indexable pages are reachable through normal HTML links; no fragment-only or JavaScript-only dependency was introduced.
- SEO and technical audit: unique title/meta, canonical domain/path, robots, Open Graph, JSON-LD syntax, GA4 `G-6Z73P5MMNS`, CNAME `reliabilitybench.com`, robots.txt, llms.txt, sitemap consistency, favicon path, duplicate IDs, malformed HTML, and partial loading checks passed.
- Visual and mobile QA: all 53 pages were checked at 1280px, 1024px, and 390px for one H1, common shell presence, and horizontal overflow; no failures. The non-calculator pages also passed at 1440px. All 29 calculators rendered with fields, result, briefing content, and no console errors at desktop; representative reliability and MRO calculators were visually inspected at desktop and mobile.
- Calculator QA: all 29 normal samples, zero/extreme guards, unit labels, reset handler, calculated output, content headings, and new boundary assertions passed. Browser test confirmed the zero-failure rate result is `0 failures / hour` with the correct non-finite MTBF explanation.
- Final HIGH risk: 0.
- Final MEDIUM risk: GA4 loads immediately. Add and validate consent management before targeting visitor jurisdictions that require opt-in analytics consent.
- Final LOW risk: system display-font fallback and legacy SVG favicon rendering can vary slightly; continued Search Console and actual-use monitoring should guide only evidence-based future updates.
- ReliabilityBench Phase 1 completion judgment: confirmed complete and suitable for ongoing public operation. No immediate content or structural expansion is required.
- Immediate additional work required: No.
- Next recommended work and timing: after sufficient search and calculator-use data exists, prioritize only demonstrably distinct topics or standards-backed references; separately schedule consent management if the target audience requires it.
- Final audit commit: `abd487b` (`Complete final content audit`).

---

## 2026-08-01 — Maintenance Planning & Scheduling validation and expansion

- Start local HEAD: `fd91f4532e0504d1b939bcb112270b81dfd59a0e` (`Update index.html`).
- Start origin/main: `fd91f4532e0504d1b939bcb112270b81dfd59a0e`.
- Pull performed: no. The freshly cloned local `main` equaled `origin/main`; `git fetch origin` confirmed there was no divergence or behind state.
- Repository inventory from files, sitemap, and HTML links before expansion: 53 public HTML pages (52 indexable URLs), 29 calculator pages, 9 guide pages, and 5 reference pages. The prior handover’s suggested maintenance KPI list was not treated as evidence: current files contained OEE and Maintenance Backlog but none of Schedule Compliance, PM Compliance, Planned Maintenance Percentage, Wrench Time, or Planning Accuracy.

### Candidate validation

- **Maintenance Planning & Scheduling — GO.** Existing overlap: none for the five selected calculators; Maintenance Backlog is adjacent capacity context rather than a duplicate. Independent intent: strong—weekly schedule execution, PM due-date integrity, work mix, execution friction, and labor-estimate quality answer different work-management decisions. Formula verification: Schedule Compliance, PM Compliance, PMP, and Wrench Time use transparent numerator/denominator definitions corroborated by the SMRP metric hierarchy and cross-checked against public maintenance KPI definitions. Planning Accuracy has no single universal formula, so ReliabilityBench declares its local absolute-variance convention and excludes zero planned hours. Practical value: strong and repeatedly usable by planners, schedulers, supervisors, and reliability teams. Implementation difficulty: low in static HTML/vanilla JS. Competition/duplication risk: controlled by preserving scope boundaries and avoiding a separate Reactive vs Planned Ratio page.
- **Advanced Life & Failure Analysis — NO-GO.** Existing Weibull Reliability, B10 Life, Hazard Rate, Expected Failures, Reliability Probability, and related Guide/Reference already cover the proposed base decision intents. No additional candidate with equally clear independent search intent and a verified primary formula was identified in this audit.
- **Critical Spares Decision Support — NO-GO.** Existing Safety Stock, Reorder Point, Lead-Time Demand, EOQ, Inventory Turnover, and MRO Guide/Reference cover the quantitative replenishment decisions. “Critical spare” decisions additionally require local safety, consequence, substitute, repair-loop, and policy inputs; no universal formula was found that would justify a generic calculator without inventing site-specific scores.

### Selected cluster and pages added

- Final selected cluster: Maintenance Planning & Scheduling.
- New calculator pages: `tools/schedule-compliance-calculator.html`, `tools/preventive-maintenance-compliance-calculator.html`, `tools/planned-maintenance-percentage-calculator.html`, `tools/wrench-time-calculator.html`, and `tools/maintenance-planning-accuracy-calculator.html`.
- New guide: `guides/maintenance-planning-and-scheduling.html`.
- New reference: `reference/maintenance-planning-metrics.html`.
- Integration: Maintenance hub, Guides hub, Reference hub, calculator engine, calculator QA expectations, sitemap, and llms.txt were updated. Existing URLs, CNAME, GA4 `G-6Z73P5MMNS`, favicon, visual system, and the user-managed directory-badge area were preserved.
- Final inventory after expansion: 60 public HTML pages, 59 indexable canonical URLs, 34 calculators, 10 guides, and 6 references.

### Formula and definition verification

- Schedule Compliance: completed scheduled work orders within the original schedule window / work orders scheduled in that window. Overdue and carryover work are treated as misses for the original period.
- PM Compliance: PM work orders completed in the locally defined due window / PM work orders due. It is PM-only and is not a substitute for all-work Schedule Compliance.
- Planned Maintenance Percentage: planned maintenance labor hours / total maintenance labor hours. Emergency, corrective, predictive, contractor, and overtime coding must remain consistent.
- Wrench Time: direct hands-on maintenance time / paid maintenance labor time. Travel, waits, materials search, permits, preparation, and administration are excluded; this is not an individual productivity score.
- Planning Accuracy: `max(0, 1 - |actual hours - planned hours| / planned hours) × 100`. This explicitly declared site convention is not presented as a universal standard; zero planned hours are not applicable, and signed variance should be reviewed separately.
- Primary/authoritative corroboration used in the audit: SMRP metric hierarchy material identifies Schedule Compliance Hours and Wrench Time; ISO 23323:2021 confirms planned-maintenance systems must support planning, scheduling, recording, reporting, analysis, and optimisation. Government inventory guidance confirms that reorder points and safety stock are already established quantitative controls, reinforcing the Critical Spares NO-GO decision.

### QA results

- Automated site QA: `node tools/final-site-qa.mjs` passed: 60 public HTML pages, 59 indexable pages, 59 sitemap URLs; structure, links, SEO, canonical, robots, Open Graph, JSON-LD, partials, sitemap, robots.txt, llms.txt, CNAME, GA4, and favicon paths passed.
- Calculator QA: `node tools/calculator-qa.mjs` passed for 34 calculators: independent normal results, zero, blank-required, negative, NaN, Infinity, extreme values, labels/units, reset, formula outputs, content sections, and validation guards.
- JavaScript QA: `node --check assets/js/calculators/engine.js` and `node --check assets/js/site-shell.js` passed. `git diff --check` passed.
- Browser QA: all five new calculators rendered at 1440px and 390px with one H1, visible form/results, no calculator-page horizontal overflow, and no console errors. Default outputs were 90%, 90%, 80%, 43.75%, and 87.5% respectively.
- Existing-page visual QA at 1440px, 1280px, 1024px, 768px, and 390px found two unresolved pre-existing homepage deployment-gate failures: (1) the source has an extra closing `</div>` after the user-managed directory-badge block, which makes `qa-check.mjs` report malformed/mis-nested HTML; (2) the homepage tool ledger has 47px horizontal overflow at 768px. The user-managed badge area was not edited, and no unrelated responsive refactor was made in this task.

### Risks and release state

- Remaining HIGH risk: 2 deployment-gate failures above (homepage malformed source and 768px horizontal overflow). No new cluster-page HIGH risk was found.
- Remaining MEDIUM risk: GA4 loads immediately; implement and validate consent management before targeting jurisdictions requiring opt-in analytics consent.
- Remaining LOW risk: system display-font fallback and legacy SVG favicon rendering may vary slightly by browser.
- Is immediate additional work required: yes, but only to resolve the two pre-existing homepage gate failures with explicit permission to touch the user-managed badge-adjacent markup and the existing ledger CSS.
- Next recommended work and timing: repair and re-run full-site QA before any deployment commit; after that, wait for search/use evidence before considering the excluded life-analysis or critical-spares topics.
- Implementation commit: not created. Final commit: not created. Main push: not attempted, because the required all-site zero-error / zero-overflow deployment gate is not met.


## 2026-07-29
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://kittylaunch.com, https://sellwithboost.com 에 등록 (내가 직접함)


## 2026-07-30
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://twelve.tools, https://findly.tools 에 등록 (내가 직접함)

---

## 2026-08-01 — Maintenance Planning & Scheduling closure

- Scope: completed the existing uncommitted Maintenance Planning & Scheduling cluster without pull, clone, reset, stash, deletion, or overwrite of the prior implementation.
- Homepage HTML repair: preserved the user-managed directory-badge block exactly (badge links, images, order, position, and inline styles). Removed only the unmatched extra closing `</div>` immediately after that block. Header, main, footer, and badge DOM nesting now pass the HTML structure checker.
- 768px repair: added one bounded `701px–900px` ledger-grid rule. It permits the existing title and description columns to shrink/wrap with `min-width: 0`; desktop widths and mobile layout retain their existing rules.
- Final inventory: 60 public HTML pages; 59 indexable canonical URLs and sitemap entries; 34 calculators; 10 guides; 6 references.
- Automated QA: `node tools/final-site-qa.mjs`, `node tools/calculator-qa.mjs`, `node tools/qa-check.mjs`, JavaScript syntax checks, and `git diff --check` all passed. Checks cover HTML nesting, links, orphans, IDs, title/meta/canonical/robots/OG/JSON-LD, sitemap, llms.txt, CNAME, GA4, calculator boundary and regression cases.
- Browser QA: Homepage, Tools hub, Maintenance hub, all five new calculators, new Guide, new Reference, About, Contact, Privacy, and 404 were rendered at 1440px, 1280px, 1024px, 768px, and 390px. Every sample had one H1, loaded header/main/footer, no overlap, no console errors, and no page-level horizontal overflow.
- Badge preservation check: the five existing directory-badge anchors, image URLs, ordering, and inline presentation remain unchanged.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: GA4 loads immediately; add and validate consent management before targeting jurisdictions requiring opt-in analytics consent.
- Remaining LOW risk: display-font fallback and legacy SVG favicon rendering can vary slightly by browser.
- Immediate additional work required: no.
- Implementation commit: `d7a2fee` (`Add maintenance planning tools and close QA gates`).
- Final handover commit: pending.


## 2026-08-06
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://boostdomainrating.com/ 에 등록 (내가 직접함)

---

## 2026-08-08 — Reliability Growth / Duane Model cluster

### Repository sync and starting state

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`.
- The initial working tree was clean. Local HEAD was `a94467a` and was two commits behind `origin/main`.
- Ran `git fetch origin` followed by `git pull --ff-only origin main`; starting local HEAD and `origin/main` were both `c9edc62907b594189809515072c25e12924b02f3` before any file edit.
- Starting verified inventory: 60 public HTML pages, 59 indexable URLs, 34 calculators, 10 guide HTML pages including the hub, and 6 reference HTML pages including the hub.
- Existing hubs, calculator configurations, guides, references, sitemap, llms.txt, internal links, and the full prior `handover.md` were inventoried before candidate selection. The recently completed Maintenance Planning & Scheduling scope was excluded from re-expansion.

### Candidate research and decisions

- **Reliability demonstration test planning — NO-GO.** Demand signals were strong across zero-failure sample size, reliability demonstration, confidence, and MTBF test-plan queries, but direct free tools already cover the core workflow: MetricGate, Texas Instruments, Reliability Analytics Toolkit, and Minitab methods. A four-tool cluster would enter strong exact-intent competition rather than fill a clear gap.
- **Asset criticality / FMEA scoring — NO-GO.** Search intent is recurrent, but severity/occurrence/detection scales, RPN, criticality matrices, and action-priority rules vary materially by method and organization. Existing FMEA tools and PTC documentation cover the calculation patterns, while a generic score risks false precision and definition conflict.
- **Critical and repairable spares planning — NO-GO.** Fleet quantity, failure rate, lead-time, stockout, and rotable-pool queries are useful, but SpareMind already offers a direct free workflow. Several proposed pages would reuse the same Poisson-demand core with different labels, creating thin mathematical duplication.
- **Maintenance staffing and workload — NO-GO.** Spreadsheet and paid-tool competition is weaker, but the natural inputs (backlog, capacity, wrench time, schedule workload) overlap the just-completed maintenance planning cluster. Extending it now would violate the non-duplication objective.
- **Reliability Growth / Duane Model — GO.** Search demand is narrower but recurrent around “Duane reliability growth calculator,” “reliability growth slope,” “target MTBF test time,” and “achieved MTBF.” Competition is mostly legacy calculators, technical PDFs, or software-library functions; MetricGate is the clearest modern direct tool. ReliabilityBench can differentiate with a free, no-login four-step workflow that keeps cumulative and instantaneous MTBF, model limits, and decision use visible.

### Demand, competition, and technical sources

- Reliability growth demand/competition reviewed: [MetricGate Duane calculator](https://metricgate.com/docs/duane-reliability-growth/), [Reliability Analytics Toolkit growth planning](https://reliabilityanalyticstoolkit.appspot.com/reliability_growth_planning), [Quanterion model overview](https://www.quanterion.com/models-commonly-used-to-measure-reliability-growth/), and the Python `reliability` package documentation.
- Rejected test-planning competition reviewed: [MetricGate reliability demonstration](https://metricgate.com/docs/reliability-demonstration-test/), [Texas Instruments acceptance sample size](https://www.ti.com/support-quality/reliability/acceptance-sample-size.html), [Reliability Analytics Toolkit sample size](https://reliabilityanalyticstoolkit.appspot.com/sample_size), and [Minitab substantiation test methods](https://support.minitab.com/en-us/minitab/help-and-how-to/statistical-modeling/reliability/how-to/demonstration-test-plan/methods-and-formulas/substantiation-testing/).
- Rejected FMEA/criticality and spares examples: [PTC FMEA criticality assessment methods](https://support.ptc.com/help/wrr/r12.0.1.0/en/wrr/ReferenceGuide/fmea/criticality_assessment_methods.html) and [SpareMind](https://www.getsparemind.com/).
- Primary formula basis: NIST Engineering Statistics Handbook sections on [NHPP power-law models](https://www.itl.nist.gov/div898/handbook/apr/section1/apr191.htm), [Duane plots](https://www.itl.nist.gov/div898/handbook/apr/section1/apr192.htm), [reliability growth planning](https://www.itl.nist.gov/div898/handbook/apr/section3/apr313.htm), and [power-law model relationships](https://www.itl.nist.gov/div898/handbook/apr/section4/apr452.htm).

### Implemented cluster

- Hub: `tools/reliability-growth/index.html`.
- Calculators: `tools/reliability-growth-test-time-calculator.html`, `tools/duane-mtbf-projection-calculator.html`, `tools/reliability-growth-slope-calculator.html`, and `tools/achieved-reliability-growth-mtbf-calculator.html`.
- Guide: `guides/reliability-growth-and-duane-model.html`.
- Reference: `reference/duane-reliability-growth-formulas.html`.
- Integration: Tools hub, Reliability hub, Guides hub, Reference hub, calculator engine, calculator QA expectations, sitemap.xml, and llms.txt.
- No new CSS or visual system was introduced. Branding, logo, favicon, header/footer partials, existing URLs, CNAME, GA4 ID, and the homepage were not modified.
- The user-managed homepage directory-badge block remains byte-for-byte outside the diff. Browser QA found the same six anchors and image order: KittyLaunch, Sell With Boost, Twelve Tools, Findly.tools, SaaSGrow, and Boost Domain Rating.

### Formula definitions and boundaries

- Growth test time: `T_target = T0 × (M_target / M0)^(1 / β)`, restricted to positive baseline time/MTBF, target at least baseline, and `0 < β < 1`.
- Duane projection: `M_c(T) = M0 × (T / T0)^β`; instantaneous `M_i(T) = M_c(T) / (1 - β)`, with future time at least baseline and `0 ≤ β < 1`.
- Two-point slope: `β = ln(M2 / M1) / ln(T2 / T1)`, with positive MTBF/time and `T2 > T1`. Negative values remain visible as a deterioration diagnostic; values at or above 1 are explicitly outside the standard improving range.
- Achieved end-of-test MTBF: observed cumulative `T/r`; fitted instantaneous `T / [r × (1 - β)]`, with a positive integer failure count and `0 ≤ β < 1`.
- All four are point-model tools. They do not fit a full failure-time dataset, produce confidence bounds, demonstrate a requirement, or certify corrective-action effectiveness.

### Final QA and inventory

- Final inventory: 67 public HTML pages; 66 indexable canonical URLs; 66 sitemap URLs; 38 calculators; 11 guide HTML pages including the hub; 7 reference HTML pages including the hub.
- Automated site QA: `tools/final-site-qa.mjs` passed structure/nesting, links, orphans, duplicate IDs, unique title/meta, canonical, robots, OG, JSON-LD syntax, partials, sitemap, robots.txt, llms.txt, CNAME, GA4, and favicon-path checks across all 67 pages.
- Calculator QA: all 38 configurations passed independent expected-value checks, initialization, labels/units, normal samples, zero and extreme inputs, NaN/Infinity/negative guards, reset handling, content coverage, and targeted new-domain assertions. JavaScript syntax and `git diff --check` passed.
- New browser sample results: 400 hours required test time, 87.06 hours projected cumulative MTBF, β = 0.4, and 333.04 hours achieved instantaneous MTBF. Existing MTBF and maintenance-planning-accuracy regressions remained 100 hours and 87.5%.
- Browser QA: 19 required/representative pages × 5 viewports = 95 render combinations at 1440, 1280, 1024, 768, and 390px. Every page had one H1, loaded header/footer, non-overlapping header/main/footer, and zero page-level horizontal overflow.
- Browser boundary interactions passed: target below baseline rejected, β = 1 rejected, fractional failure count rejected, negative slope interpreted as deterioration, long projection result rendered without overflow, and Reset restored samples.
- Horizontal overflow: 1440 = 0; 1280 = 0; 1024 = 0; 768 = 0; 390 = 0.
- Browser console errors: 0.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management before use in opt-in jurisdictions.
- Remaining LOW risk: search demand was validated qualitatively rather than with a paid keyword-volume dataset; the deterministic Duane projections remain sensitive to slope and phase changes, which is disclosed on every cluster page.
- Immediate additional work required: no. Wait for Search Console and usage evidence before adding another cluster.
- Next observation point: review impressions, query mix, CTR, calculator interaction, invalid-input frequency, and exits after 60–90 days; do not add a second cluster merely from elapsed time.
- Implementation/final commit: pending until this entry is committed.

---

## 2026-08-08 — Accelerated Life Testing / Acceleration Models cluster

### Repository sync and starting state

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`.
- Before any edit, the working tree was clean and local HEAD, `origin/main`, and the fetched remote-tracking state were all `4cbc7f12ff794ae4f09ab7e1896e61fd0e35b2f0` with ahead/behind `0/0`. No pull, clone, reset, stash, or destructive operation was used.
- Starting verified inventory: 67 public HTML pages, 66 indexable URLs and sitemap entries, 38 calculator configurations, 11 guide HTML pages including the hub, and 7 reference HTML pages including the hub.
- All existing hubs, calculators, purposes, inputs, outputs, formulas, guides, references, sitemap entries, llms.txt entries, and internal links were inventoried. Basic reliability, Maintenance Planning & Scheduling, MRO, economics, and Reliability Growth were treated as protected non-duplication boundaries.

### Candidate research and decisions

- **Accelerated Life Testing / acceleration models — GO.** Recurrent intent exists around Arrhenius acceleration factor, accelerated test time, inverse power law, Peck temperature-humidity, and Coffin-Manson thermal-cycle calculations. Exact modern competition is strongest for Arrhenius and temperature-humidity, but a free no-login mechanism-first workbench joining four distinct physical model decisions, equivalent exposure, a selection guide, and a compact reference remains differentiated. The cluster is separate from Weibull life distributions and Duane reliability-growth learning.
- **Maintainability prediction — NO-GO.** Maintainability probability and repair-time percentile are inverse views of the same lognormal SLA decision, while weighted system MTTR adds only one distinct calculation and overlaps the existing MTTR scope. Relyence, MetricGate, and Reliability Analytics already cover the useful workflow; a separate cluster would be thin.
- **Reliability allocation — NO-GO.** Equal, ARINC, and weighted allocation methods are legitimate but mostly variants of one subsystem-target decision. Demand is specialized, assumptions are architecture/program-specific, and splitting variants into separate calculator pages would create filler despite limited free competition.
- **PM/CBM age replacement and inspection intervals — NO-GO.** Demand is real, but age-replacement and failure-finding tools already have exact modern competitors. P-F and hidden-failure intervals depend materially on detection capability, uncertainty, consequence, and safety governance; generic outputs risk false authority and overlap maintenance planning.
- Previously rejected reliability demonstration testing, FMEA/criticality, and critical-spares topics were not reintroduced because no decisive new evidence overcame their earlier competition, overlap, or governance concerns.

### Demand, competition, community, and technical sources

- ALT competition and workflow examples reviewed: [FIRGELLI Arrhenius calculator](https://www.firgelliauto.com/blogs/calculators/accelerated-life-test-arrhenius-calculator), [PackCalc accelerated aging calculator](https://packcalc.com/tools/accelerated-aging-calculator), [MetricGate Peck model](https://metricgate.com/docs/peck-temperature-humidity-bias/), calculatorshub combined ALT tooling, the Python `reliability` package acceleration-factor documentation, and community discussions of spreadsheet/freemium Arrhenius, Coffin-Manson, Peck, and inverse-power workflows.
- Maintainability sources reviewed: MIL-HDBK-472 references, the [NASA system MTTR paper](https://ntrs.nasa.gov/api/citations/20160003131/downloads/20160003131.pdf?attachment=true), Relyence maintainability prediction, MetricGate MTTR/lognormal-percentile tooling, and Reliability Analytics maintainability analysis.
- Reliability-allocation sources reviewed: the [FAA Guide to Reliability Analysis](https://www.faa.gov/sites/faa.gov/files/space/legislation_regulation_guidance/FAA_AST_Guide_to_Reliability_Analysis_v1.pdf), MIL-HDBK allocation references, and [PTC ARINC allocation documentation](https://support.ptc.com/help/wrr/r12.0.1.0/en/wrr/ReferenceGuide/prediction/arinc_alloc_method_calc.html).
- PM/CBM competition and guidance reviewed: MetricGate optimal age replacement, ToolGrit PM Interval Optimizer, Reliability Management failure-finding interval tools, and [ABS Equipment Condition Monitoring guidance](https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/224-GN-EquipCndMonitoring/Equipment_Condition_Monitoring_GN_e.pdf).
- Primary ALT formula and model-selection basis: NIST Engineering Statistics Handbook sections on [choosing an acceleration model](https://www.itl.nist.gov/div898/handbook/apr/section2/apr24.htm), [Arrhenius acceleration](https://www.itl.nist.gov/div898/handbook/apr/section1/apr151.htm), and [other acceleration models](https://www.itl.nist.gov/div898/handbook/apr/section1/apr153.htm). NIST's mechanism-selection warning and model forms are reflected in every cluster page.

### Implemented cluster

- Hub: `tools/accelerated-life-testing/index.html`.
- Calculators: `tools/arrhenius-acceleration-factor-calculator.html`, `tools/inverse-power-law-acceleration-calculator.html`, `tools/temperature-humidity-acceleration-calculator.html`, and `tools/coffin-manson-acceleration-factor-calculator.html`.
- Guide: `guides/accelerated-life-testing-model-selection.html`.
- Reference: `reference/accelerated-life-testing-formulas.html`.
- Integration: Reliability hub, Guides hub, Reference hub, calculator engine, calculator QA expectations, sitemap.xml, and llms.txt.
- The existing visual system and CSS were reused without new styling. Homepage, user-managed six-badge block, header/footer partials, branding, logo, favicon, CNAME, GA4 ID, and every existing URL remain outside the implementation diff.

### Formula definitions and boundaries

- Arrhenius: `AF = exp[(Ea/k) × (1/Tuse − 1/Ttest)]`, using kelvin, eV, and `k = 8.617333262 × 10^-5 eV/K`; test temperature must exceed use temperature.
- Inverse power: `AF = (Stest/Suse)^n`, with one consistent positive stress unit, higher test stress, and a positive mechanism-supported exponent.
- Temperature-humidity: Arrhenius temperature factor multiplied by `(RHtest/RHuse)^gamma`, with both accelerated conditions above their use conditions and RH limited to 100%.
- Reduced Coffin-Manson: `AF = (delta-T-test/delta-T-use)^m`; this implementation deliberately omits frequency and maximum-temperature terms and states that boundary on the calculator, guide, and reference.
- Equivalent accelerated exposure is target use exposure divided by AF. All four are deterministic point-model calculations: no distribution fit, parameter estimation, confidence bound, sample-size decision, qualification proof, or certification is implied.

### Final QA and inventory

- Final inventory: 74 public HTML pages; 73 indexable canonical URLs; 73 sitemap URLs; 42 calculators; 12 guide HTML pages including the hub; 8 reference HTML pages including the hub.
- Automated site QA: `tools/final-site-qa.mjs` passed HTML structure/nesting, links, orphan checks, duplicate IDs, unique title/meta, canonical, robots, OG, JSON-LD syntax, header/footer partials, sitemap, robots.txt, llms.txt, CNAME, GA4, and favicon paths across all 74 public pages. `tools/qa-check.mjs`, JavaScript syntax checks, and `git diff --check` also passed.
- Calculator QA: all 42 configurations passed independent expected-value checks, normal samples, zero/extreme/non-finite guards, required units, reset handling, content coverage, existing calculator regression, and four targeted ALT boundary assertions.
- New browser sample results: Arrhenius AF `95.998`, inverse-power AF `8`, temperature-humidity AF `734.735`, and reduced Coffin-Manson AF `9`. Invalid equal/lower stress, exponent overflow, RH above 100%, and lower accelerated temperature range were blocked; Reset restored sample values.
- Browser QA: 20 required/representative pages × 5 viewports = 100 render combinations at 1440, 1280, 1024, 768, and 390px. Coverage included Home, Tools, Reliability, ALT hub, all four new calculators, new Guide and Reference, Guides and Reference hubs, Reliability Growth hub and calculator, Weibull and B10 regressions, About, Contact, Privacy, and 404.
- Every browser sample had one H1, loaded header/main/footer, no header-main or main-footer overlap, and zero page-level horizontal overflow. The homepage retained the same six user-managed badge images at every viewport.
- Horizontal overflow: 1440 = 0; 1280 = 0; 1024 = 0; 768 = 0; 390 = 0.
- Browser console errors: 0.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management before use in opt-in jurisdictions.
- Remaining LOW risk: demand was validated qualitatively rather than with a paid keyword-volume dataset; acceleration factors can be highly sensitive to fitted activation energy/exponents and mechanism transitions, which is disclosed throughout the cluster.
- Immediate additional work required: no. Observe Search Console query/impression evidence and calculator engagement before considering another cluster.
- Implementation/final commit: pending until this entry is committed.

---

## 2026-08-08 — ALT formula-block readability follow-up

- Scope: corrected only the visual separation between the final Formula/Method block and the following H2 on the four Accelerated Life Testing calculators: Arrhenius, Inverse Power Law, Temperature-Humidity, and Coffin-Manson.
- Selector audit: `.formula` is a shared site-wide calculator selector, so it was not changed. The added rule targets only `body[data-calc]` values for the four ALT calculators and only `.formula + h2`.
- Change: added a 28px `margin-top` to the H2 immediately after the final Formula/Method block. Consecutive Formula blocks remain visually grouped; formula content, borders, typography, color, and equations are unchanged.
- Browser QA: all four calculators rendered at 1440px, 768px, and 390px. Every measured Formula-to-next-H2 gap was 28px; formula internal overflow and page-level horizontal overflow were 0; H1, input form, result panel, and sample calculation results remained normal.
- Console errors: 0 across the browser QA session.
- Static QA: JavaScript syntax, `tools/calculator-qa.mjs` (42 calculators), `tools/final-site-qa.mjs` (74 public HTML / 73 indexable / 73 sitemap), `tools/qa-check.mjs`, and `git diff --check` passed.
- Existing calculator Formula layouts were not changed because the rule cannot match any non-ALT calculator body. No separate broad Formula-style regression was required.
- Remaining HIGH risk: 0. Remaining MEDIUM and LOW risks unchanged from the ALT-cluster entry.
- Implementation/final commit: pending until this entry is committed.

---

## 2026-08-10 — Full audit and homepage inventory-count correction

### Repository sync and starting state

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`.
- The workspace began as an empty Git repository with no remote or commits. It was connected to the target repository, `origin` was fetched, and local `main` was created to track `origin/main` without reset, stash, overwrite, merge, or rebase.
- Starting local HEAD and `origin/main`: `2c6b0f8ed0de15560cf75f962518b5c386f2723a`; ahead/behind `0/0`; working tree clean.
- Starting verified inventory: 74 public HTML pages; 73 indexable canonical URLs; 73 sitemap URLs; 42 calculators; 12 guide HTML pages including the hub; 8 reference HTML pages including the hub.
- The complete current `handover.md`, public pages, calculator engine/configurations, shared shell and styles, hubs, sitemap, llms.txt, QA scripts, recent Reliability Growth and ALT scopes, and protected homepage badge area were reviewed before modification.

### Search and analytics evidence

- Search Console: the handover identifies a domain property, but no current GSC query/page export or connector data was available in the repository or supplied files. No impressions, clicks, CTR, average-position, or trend claim was inferred.
- GA4: measurement ID `G-6Z73P5MMNS` is present sitewide and passed static QA, but no GA4 landing-page, engagement, calculator-use, exit, referral, or traffic-quality export was available. Automated QA/direct traffic was not treated as demand evidence.
- Because no current search or behavior evidence was available and the two newest clusters were added on 2026-08-08, no existing search-targeted page was rewritten and no new cluster was proposed as an evidence-backed priority.

### Full audit result

- Baseline automated QA passed before modification: `tools/final-site-qa.mjs` scanned 74 public / 73 indexable / 73 sitemap URLs; `tools/calculator-qa.mjs` passed all 42 calculators; `tools/qa-check.mjs`, JavaScript syntax checks, and `git diff --check` passed.
- Baseline browser QA covered 18 representative pages across Home, hubs, all four workstations, recent and existing calculators, Guide, Reference, trust pages, and 404 at 1440, 1280, 1024, 768, and 390px: 90 render combinations, zero shell/H1 failures, zero overlap, zero page-level horizontal overflow, and zero console warnings/errors.
- Calculator formulas, normal samples, zero/extreme/non-finite/negative guards, units, Reset, content sections, result interpretation, and targeted domain boundaries passed the independent regression suite for all 42 configurations.
- Link, orphan, breadcrumb/hub, metadata, canonical, robots, Open Graph, JSON-LD, sitemap, llms.txt, CNAME, favicon, GA4, duplicate-ID, and HTML nesting checks passed. No evidence-backed consolidation, noindex, canonical merge, link addition, Guide/Reference rewrite, shared CSS/JS change, or calculator change was justified.
- One user-visible factual mismatch remained on the homepage: the status strip said `15 focused tools online` and the primary ledger CTA said `View all 15 tools`, while the verified current inventory contains 42 calculators.

### Candidate decisions

- **Homepage inventory-count correction — SELECTED.** Evidence: two prominent homepage strings contradicted the verified 42-calculator inventory. User value: removes an immediate scope/credibility mismatch on the main entry page. Search value: keeps homepage copy factually aligned without adding keywords or filler. Technical value: two text-only replacements, no layout or routing change. Regression risk: very low and directly testable.
- **Analytics consent management — DEFER.** It remains a conditional MEDIUM risk, but no target-jurisdiction requirement, approved consent policy, or CMP choice was supplied. Implementing legal/analytics behavior by assumption would be materially broader and riskier than the verified defect.
- **New calculator/content cluster — NO-GO.** No current GSC/GA4 evidence was available, recent Reliability Growth and ALT expansions still need observation, and previously considered adjacent topics have documented competition, overlap, or governance concerns. Page-count growth alone is not value.
- **Internal-link or content reinforcement — NO-GO.** All indexable pages are linked and sitemap-consistent, the hubs route correctly, and calculator content coverage passed. Adding links or prose without a user or search failure would create noise rather than a measurable improvement.

### Implemented change and scope

- Updated only `index.html`: `15 focused tools online` → `42 focused tools online`; `View all 15 tools` → `View all 42 tools`.
- No title, description, canonical, URL, sitemap, shared CSS/JS, calculator, Guide, Reference, brand, logo, favicon, CNAME, GA4 ID, or navigation structure changed.
- The user-managed six-badge directory block was not edited, deleted, moved, or refactored. Browser verification retained all six badge images at every tested viewport.

### Final QA and release state

- Final automated QA passed: `tools/final-site-qa.mjs` (74 public / 73 indexable / 73 sitemap), `tools/calculator-qa.mjs` (42 calculators), `tools/qa-check.mjs`, both shared JavaScript syntax checks, and `git diff --check`.
- Final homepage browser QA passed at 1440, 1280, 1024, 768, and 390px: both corrected `42` strings rendered, one H1 remained, horizontal overflow was 0, all six protected badges remained, and console warnings/errors were 0.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management before targeting jurisdictions that require opt-in analytics consent.
- Remaining LOW risk: no current GSC/GA4 export was available, so content/search prioritization remains observational; display-font fallback and legacy SVG favicon behavior remain unchanged.
- Immediate additional work required: no. Do not add another cluster or rewrite stable pages without current query/use evidence.
- Next observation point: review GSC query/page impressions, clicks, CTR, average position, and GA4 organic landing/calculator engagement after the recent clusters have had a meaningful observation window (the prior recommendation remains 60–90 days).
- Implementation/final commit: pending until this entry is committed.

---

## 2026-08-11 — New search-cluster discovery and external SERP validation (NO-GO)

### Repository sync and starting inventory

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`.
- Starting local HEAD: `ea83873a3e2068e0907749febb52094782d55d9e`; starting `origin/main`: `ea83873a3e2068e0907749febb52094782d55d9e`.
- `git fetch origin` completed before any file change. Local HEAD, `origin/main`, and ahead/behind were verified as equal with a clean working tree (`0/0`). No pull, reset, stash, checkout, merge, rebase, or overwrite was used.
- Starting verified inventory: 74 public HTML pages excluding the two shared partials; 73 indexable canonical/sitemap URLs; 42 calculator configurations; 12 Guide HTML pages including the hub; 8 Reference HTML pages including the hub.
- Existing calculators, hubs, Guide/Reference pages, formulas, sitemap, `llms.txt`, and the complete prior handover were inventoried before research.

### Protected exclusion list

- Existing site boundaries: basic and system reliability, exponential and Weibull life calculations, availability, Maintenance Planning & Scheduling, maintenance KPIs, downtime/economics, MRO inventory, Reliability Growth / Duane, and Accelerated Life Testing / acceleration models.
- Prior NO-GO boundaries: Reliability Demonstration Test Planning; Asset Criticality / FMEA Scoring; Critical / Repairable Spares; Maintenance Staffing and Workload; Advanced Life & Failure Analysis adjacency; Maintainability Prediction; Reliability Allocation; PM/CBM Age Replacement and Inspection / Failure-Finding Intervals.
- The research below did not rename or subdivide any of those topics into a nominally new cluster.

### First-pass candidate families

1. **Rotating-equipment spectral marker diagnostics.** User: vibration analyst, condition-monitoring technician, rotating-equipment engineer. Job: calculate expected mechanical/electrical frequencies before comparing them with a measured spectrum. Situation: pump, motor, bearing, fan, belt, or gearbox vibration with uncertain peak identity. Core queries: `bearing fault frequency calculator`, `gear mesh frequency calculator`, `vane pass frequency calculator`, `belt passing frequency calculator`, `motor slip frequency calculator`. Expected tools: bearing BPFO/BPFI/BSF/FTF, gear mesh/sidebands, blade or vane pass, belt pass, and induction-motor slip/pole-pass frequencies. Difference from the site: diagnosis support from equipment geometry and RPM, not failure probability, life, or maintenance KPI calculation.
2. **Condition-trend and remaining-useful-life screening.** User: condition-monitoring engineer or predictive-maintenance planner. Job: fit a degradation trend to inspection/sensor readings and estimate threshold crossing. Situation: incomplete run-to-failure data but an engineering alarm/failure threshold is known. Core queries: `remaining useful life calculator`, `degradation trend calculator`, `equipment threshold forecast`, `RUL spreadsheet`. Expected tools: linear threshold crossing, exponential degradation, confidence-bound screening, and trend/change-point screening. Difference: condition-data prognosis rather than distribution-based life probability.
3. **Warranty and field-return analytics.** User: field reliability, quality, warranty, or service-cost analyst. Job: normalize claims, compare cohorts, forecast returns, and estimate financial exposure. Situation: shipped populations, reported failures, right censoring, reporting delay, and mixed product cohorts. Core queries: `warranty claim rate calculator`, `warranty data analysis calculator`, `warranty return forecast`, `warranty reserve calculator`, `field failure rate calculator`. Expected tools: claim-rate normalization, cohort return forecast, expected claims/cost reserve, and no-trouble-found rate. Difference: post-sale cohort and cost workflow rather than laboratory reliability or MRO stock policy.
4. **Rolling-bearing selection and life verification.** User: machine designer or rotating-equipment engineer. Job: check equivalent load, L10 life, required dynamic rating, and reliability adjustment. Situation: bearing catalog selection under radial/axial load and speed. Core queries: `bearing L10 life calculator`, `required dynamic load rating calculator`, `equivalent bearing load calculator`, `adjusted bearing life calculator`. Expected tools: equivalent dynamic load, L10 hours, required C rating, and adjusted life. Difference: component-selection workflow, but with direct adjacency to the existing B10/Weibull life pages.
5. **Bearing lubrication route planning.** User: lubrication technician or planner. Job: estimate grease quantity, interval, viscosity adequacy, and automatic-lubricator feed rate. Situation: over-greasing, high temperature, contamination, vertical shafts, or missing route settings. Core queries: `bearing grease quantity calculator`, `relubrication interval calculator`, `viscosity ratio kappa calculator`, `lubricator setting calculator`. Expected tools: grease quantity, interval screening, kappa ratio, and dispense rate. Difference: physical maintenance execution rather than work-order compliance.
6. **Repairable-system deterioration and bad-actor screening.** User: reliability engineer or fleet asset manager. Job: decide whether failure intensity is worsening and which assets dominate frequency, downtime, and cost. Situation: recurrent failures after minimal repair and competing bad-actor rankings. Core queries: `Laplace trend test calculator`, `repairable system trend calculator`, `maintenance bad actor ranking`, `Jackknife plot maintenance`. Expected tools: Laplace trend test, repairable-system ROCOF, frequency-versus-downtime screening, and cost-concentration ranking. Difference: field deterioration/prioritization, but potentially adjacent to the existing Duane power-law workflow.

### Search-demand and SERP evidence

- No paid keyword-volume dataset was available, so no numeric search-volume claim was made. Demand labels below are qualitative and based on exact/near-exact result depth, recurring professional documentation, commercial software coverage, calculator/spreadsheet intent, and practitioner discussion.
- Exact and long-tail queries were run for calculator, formula, spreadsheet/template, how-to, planning, and troubleshooting intent. The searched groups included all core queries listed above plus `bearing fault frequency spreadsheet`, `remaining useful life spreadsheet degradation trend threshold`, `warranty claim analysis spreadsheet template`, `bearing relubrication interval calculator`, and `bad actor analysis calculator maintenance`.
- Rotating spectral diagnostics demand: **Strong.** Exact calculators and professional guidance recur for bearings, gears, fans/pumps, belts, and induction motors. Spreadsheet/manual-formula and practitioner troubleshooting traces also recur. However, this same evidence shows a crowded current SERP rather than a workbench gap.
- Condition-trend/RUL demand: **Moderate to Strong.** RUL is a recurring predictive-maintenance task covered by NIST degradation guidance, MathWorks tooling, commercial PdM content, academic work, and practitioner questions. Exact browser tools are now present, and trustworthy use requires a defensible condition indicator and engineering threshold.
- Warranty/field-return demand: **Moderate.** Warranty rate, return forecasting, reserve, cohort, and spreadsheet/software intents are all visible. The serious workflow is data-heavy and dominated by life-data/warranty software; the lightweight metric/calculator intents already have exact free results.
- Bearing selection/life demand: **Strong**, but exact free ISO-281-style calculators are saturated and several combine load, required rating, life, reliability adjustment, and frequency analysis in one page.
- Lubrication-route demand: **Moderate to Strong**, but OEM/manufacturer calculators and specialist tools already cover fill, quantity, and interval. Interval models depend on manufacturer diagrams, grease properties, bearing type, temperature, load, contamination, orientation, and application-specific corrections.
- Repairable-system/bad-actor demand: **Moderate.** The formal trend-test intent is real, but it intersects the existing Reliability Growth / Duane model. Bad-actor ranking is operationally common, yet weighting/ranking conventions are organization-specific and often delivered as CMMS dashboards or spreadsheets.

### Competitors and source checks

- Rotating diagnostics direct competition: [FrequencyDetector bearing fault frequency](https://frequencydetector.com/bearing-fault-frequency-calculator/), [FrequencyDetector gear mesh frequency](https://frequencydetector.com/gear-mesh-frequency-calculator/), [VibCloud fault-frequency suite](https://vib.cloud/fault-calculator.html), [Mobius vibration calculators](https://www.mobiusinstitute.com/calculators-simulations-severity-charts/), [RITEC belt passing frequency](https://www.ritec-eg.com/Library%20%26%20Tools/Belt-Vibration-Frequency-Calculator.html), [Vibromera blade/vane pass](https://vibromera.eu/scn/calculators/blade-pass-frequency/), and [RF Tools induction-motor slip](https://rftools.io/calculators/motor/induction-motor-slip/). Formula corroboration included [MathWorks rotating-machinery vibration analysis](https://www.mathworks.com/help/signal/ug/vibration-analysis-of-rotating-machinery.html), [AIHA blade passing frequency](https://www.aiha.org/ih-calculator-app/calcs/blade-passing-frequency.html), and SKF spectrum-analysis material surfaced in the SERP. Source quality is high enough to implement marker calculations, but not to turn marker coincidence into an automatic diagnosis.
- Condition/RUL direct competition: [Vibromera RUL prognostics calculator](https://vibromera.eu/ml/calculators/rul-prognostics-calculator/), [Simulations4All degradation/RUL estimator](https://simulations4all.com/simulations/degradation-remaining-useful-life-estimator), and [MathWorks `predictRUL`](https://www.mathworks.com/help/predmaint/ref/lineardegradationmodel.predictrul.html). Primary technical basis reviewed: [NIST degradation-data modeling](https://www.itl.nist.gov/div898/handbook/apr/section4/apr423.htm). NIST explicitly frames the simple case around a measurable monotonic parameter, a critical threshold, and a defensible linearizing model; a generic tool cannot establish those prerequisites for the user.
- Warranty direct competition: [MetricGate warranty data analysis](https://metricgate.com/docs/warranty-data-analysis/), [CalcBee warranty claim rate](https://calcbee.com/calculators/manufacturing/quality/warranty-claim-rate/), [CalcoI warranty reserve](https://calcoi.com/en/calculator/warranty-reserve-calculator/), [ReliaSoft warranty data analysis](https://help.reliasoft.com/reference/life_data_analysis/lda/warranty_data_analysis.html), [PTC warranty analysis](https://support.ptc.com/help/wrr/r12.0.0.0/en/wrr/ReferenceGuide/weibull/warranty_analysis.html), and [Relyence Weibull/field data](https://relyence.eu/weibull-analysis/). These results cover simple rates, free parametric forecasts, censored-data conversion, conditional return prediction, and commercial field-data workflows.
- Bearing-selection direct competition: [Fault Ledger bearing life](https://faultledger.com/bearing-life-calculator/), [ToolGrit L10 calculator](https://www.toolgrit.com/tools/bearing-life-calculator), [Reuven bearing life](https://reuven.tools/tools/bearing-life/), and [Calculator Academy bearing load](https://calculator.academy/bearing-load-calculator/). Manufacturer/technical corroboration included [NSK bearing-life guidance](https://www.nsk.com/content/dam/nsk/eu/en_gb/documents/bearings-europe/P_TI-0102_EN.pdf) and Timken design material.
- Lubrication direct competition: [Timken grease lubrication tool](https://engineering.timken.com/engineering-tool/grease-lubrication-tool/), [Fault Ledger lubrication calculator](https://faultledger.com/lubrication-calculator/), [ToolGrit lubrication interval](https://www.toolgrit.com/tools/lube-interval-calculator), [Interlub relubrication frequency](https://interlub.com/en/lubrication-tools/bearing-grease-fill-frequency/), and [Vibromera grease quantity](https://vibromera.eu/calculators/bearing-grease-quantity/). [Schaeffler rolling-bearing lubrication](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/publication/downloads_18/wl_81115_4_de_en.pdf) confirms that quantity varies with interval and application; generic interval multipliers would require a declared local approximation rather than a universal formula.
- Repairable-system/bad-actor competition: [MetricGate repairable-system trend test](https://metricgate.com/docs/repairable-system-trend-test/), [NIST reliability trend test](https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/trentest.htm), [Python reliability ROCOF](https://reliability.readthedocs.io/en/stable/API/Repairable_systems/ROCOF.html), and the commercial [ReliabilityX bad-actor ranking spreadsheet](https://reliabilityx.com/product/bad-actor-ranking-tool/). NIST also confirms the [NHPP power-law relationship](https://www.itl.nist.gov/div898/handbook/apr/section1/apr191.htm), which is already a protected overlap boundary because ReliabilityBench has a Duane/reliability-growth cluster.

### Deep validation candidate 1 — Rotating-equipment spectral marker diagnostics

- User workflow: enter known geometry, element counts, RPM/supply frequency, and compare calculated marker lines with a measured vibration/current spectrum during fault investigation.
- Core intent and long-tail groups: bearing-geometry-specific BPFO/BPFI/BSF/FTF; single/multistage gear mesh and shaft-spaced sidebands; pump/fan blade or vane pass; belt length/pass; induction-motor synchronous speed, slip, and electrical sidebands.
- Demand: **Strong** qualitative evidence. The problem is repeated in condition monitoring, OEM training, calculators, and practitioner discussions.
- Competition: **Strong.** Exact modern free calculators exist for every proposed sub-intent. VibCloud already advertises one free suite spanning bearings, gearboxes, belts, motor electrical frequencies, planetary gears, and blade/vane pass; FrequencyDetector and Mobius add modern multi-tool coverage.
- Competition gap: formula explanation and warnings vary, but there is no defensible broad workflow gap. A new suite would compete on presentation rather than an unserved decision. Automatic interpretation would be unsafe because speed variation, slip, resonance, modulation, sensor position, load, and spectrum quality affect the observed peaks.
- Existing-site overlap: **NO OVERLAP** for the direct diagnostic inputs/results; adjacency only through reliability and maintenance audiences.
- Independent tools: five legitimate tools were identified (bearing, gear, blade/vane, belt, motor), each with different geometry and outputs. Expansion passes the count test but fails the SERP-gap test.
- Formula/source quality: **Strong** for kinematic marker frequencies; **insufficient for automated diagnosis**. Source warnings consistently frame calculated frequencies as places to inspect, not proof of a defect.
- Repeat-use/commercial relevance: strong; naturally adjacent to condition-monitoring and predictive-maintenance software.
- Implementation/maintenance: moderate static implementation; low data maintenance if geometry is user-entered, but meaningful diagnostic UX would be substantially more than arithmetic.
- Key risk: publishing an apparently differentiated suite that is already directly available from multiple current free competitors.
- Decision: **NO-GO.** Criterion B (SERP gap/free-workbench differentiation) is not met despite A, C, E, F, H, I, and J being plausible.

### Deep validation candidate 2 — Condition-trend and remaining-useful-life screening

- User workflow: supply a time series of condition readings, choose a justified degradation form and engineering threshold, inspect fit/uncertainty, and estimate time to threshold.
- Core intent and long-tail groups: linear versus exponential degradation, limited data, known upper/lower threshold, vibration/temperature/wear indicators, confidence bounds, and change-point/trend onset.
- Demand: **Moderate to Strong** qualitative evidence. Exact calculator and how-to results coexist with commercial predictive-maintenance documentation and recurring professional questions.
- Competition: **Strong at the head intent.** Vibromera offers a free multi-model RUL calculator with trend points, threshold, and confidence level; Simulations4All advertises linear, exponential, power-law, Wiener, Gamma, and Paris-law models; MathWorks provides mature commercial model workflows.
- Competition gap: simplified browser screening could be easier than commercial software, but the strongest free calculators already occupy that position. Equipment-specific thresholds cannot be supplied responsibly without OEM/process evidence.
- Existing-site overlap: **PARTIAL OVERLAP.** The condition-data workflow is new, but Weibull reliability/B10, ALT degradation assumptions, and maintenance planning already occupy life and intervention-adjacent decisions.
- Independent tools: only two clearly independent static decisions emerged—fit/threshold prognosis and trend-onset screening. Linear, exponential, and polynomial pages would reuse the same inputs and return the same threshold-crossing decision, so they count as model modes, not independent tools. Fleet similarity/survival prognosis would require much heavier datasets and algorithms.
- Formula/source quality: **Moderate.** NIST supports the narrow monotonic-threshold case, but the user must validate the indicator, transformation, failure threshold, operating regime, and extrapolation. A generic calculator cannot verify them.
- Repeat-use/commercial relevance: strong for mature condition-monitoring programs; weak for users without stable sensors, baselines, or thresholds.
- Implementation/maintenance: moderate to high for regression, diagnostics, uncertainty, pasted-series UX, and tests; a credible multi-model suite is beyond the site's current simple-scalar engine.
- Key risk: false confidence in an RUL number driven by an arbitrary threshold, short/noisy trend, or regime change.
- Decision: **NO-GO.** It fails B, E, and the safe/maintainable part of F/G; a four-page cluster would be model-splitting rather than four independent workflows.

### Deep validation candidate 3 — Warranty and field-return analytics

- User workflow: combine shipments/installed population, return timing/status, warranty horizon, and claim cost to monitor field quality and forecast claims/cost.
- Core intent and long-tail groups: claims per population/PPM, shipment-cohort/Nevada charts, right-censored field data, expected returns, claim-cost reserve, no-trouble-found, and product/failure-mode comparison.
- Demand: **Moderate** qualitative evidence. Exact calculators, specialist statistical software, warranty-management SaaS, spreadsheet traces, and field-reliability documentation recur.
- Competition: simple calculator intents are already served by CalcBee and CalcoI; MetricGate exposes a free parametric warranty-data workflow; ReliaSoft, PTC, Relyence, and warranty-management systems cover serious cohort/censoring workflows.
- Competition gap: a no-login cohort workbench might differ from enterprise systems, but MetricGate closes much of the free statistical gap. The remaining real gap is data ingestion/cleaning/cohort transformation and reporting, not a set of simple static calculators.
- Existing-site overlap: **PARTIAL to STRONG.** Claim rate closely overlaps Failure Rate when exposure is population-based; Weibull forecast and expected returns reuse existing Weibull Reliability and Expected Failures models; cost reserve is adjacent to lifecycle/downtime economics. Nevada/cohort transformation would be new but is a data application rather than a scalar calculator.
- Independent tools: claim-rate normalization, cohort conversion/forecast, cost reserve, and no-trouble-found rate can be named separately, but only the cohort workflow is mathematically substantial. The others are simple ratios/products, and forecast/cost pages would chain the same existing failure probability.
- Formula/source quality: **Strong** for basic ratios and expected cost; **specialized** for censored/cohort forecasts. Correct use needs shipment cohorts, units at risk, censoring, reporting delay, model fit, and homogeneous failure-mode review.
- Repeat-use/commercial relevance: strong for manufacturers with structured warranty data; lower for the site's broader maintenance-operations audience.
- Implementation/maintenance: high for table/file input, censoring, cohort transformation, model fitting, and validation; simple scalar pages would be thin.
- Key risk: either duplicating existing ReliabilityBench formulas under warranty labels or under-building a data workflow that users expect to handle cohorts and censoring correctly.
- Decision: **NO-GO.** Criteria C/E are not met cleanly and B/G are weak; the differentiated product would require a data-analysis application beyond the current static calculator pattern.

### Remaining candidate decisions

- **Rolling-bearing selection and life verification — NO-GO.** Demand and sources are strong, but current SERPs contain numerous complete free ISO-281-style tools. The core L10/B10 survival decision is also adjacent to the existing B10 and Weibull pages. Splitting equivalent load, life, required rating, and reliability adjustment would not create a defensible gap against competitors already combining them.
- **Bearing lubrication route planning — NO-GO.** Four apparent tools exist, but interval and viscosity decisions depend on OEM/manufacturer charts and application corrections, while Timken and several specialist sites already provide direct free workflows. A static local approximation would be less authoritative than the SERP leaders and could be misapplied as a work instruction.
- **Repairable-system deterioration and bad-actor screening — NO-GO.** Laplace/ROCOF formulas have strong sources, but the formal statistical half overlaps the recent Duane/power-law cluster and has an exact modern free competitor. The operational ranking half lacks a universal scoring rule; separate frequency, downtime, and cost ranks are spreadsheet/dashboard features rather than four independent calculators.

### Final decision and release scope

- Final decision: **NO-GO**.
- GO criteria not met: every candidate failed at least the defensible SERP-gap criterion; RUL and warranty also failed independent-tool and/or existing-overlap criteria. The best tool-count candidate, rotating diagnostics, was directly pre-empted by complete current free suites.
- New production pages: **0**. No HTML, CSS, JavaScript, calculator configuration, hub, Guide, Reference, sitemap, `llms.txt`, homepage, badge block, branding, CNAME, GA4, or existing URL was changed.
- This task did not turn into a maintenance audit. Only the required repository/inventory checks and NO-GO release QA were performed.
- Reconsider rotating diagnostics only if competitor suites disappear, real GSC queries show persistent spectral-marker demand on ReliabilityBench, or a differentiated measured-spectrum workflow (not just formula calculators) becomes safely implementable.
- Reconsider condition/RUL only with a narrowly supported equipment/indicator/threshold use case and at least four genuinely different decisions, or with evidence that a pasted-series analysis application is the intended product direction.
- Reconsider warranty analytics only if users provide cohort/censored field datasets or queries that justify a dedicated table/file-based application distinct from existing Weibull and Expected Failures tools.
- Remaining HIGH risk: 0 introduced. Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management in opt-in jurisdictions. Remaining LOW risk: demand was validated qualitatively without paid volume data; fast-moving 2026 calculator SERPs should be rechecked before any later implementation.
- Final static QA: `tools/final-site-qa.mjs` passed for 74 public / 73 indexable / 73 sitemap URLs; `tools/calculator-qa.mjs` passed all 42 calculators; `tools/qa-check.mjs`, both shared JavaScript syntax checks, and `git diff --check` passed. The final commit and synchronized local/origin/actual-remote hashes are verified after push and reported in the task result.

---

## 2026-08-13 — Aggressive new-cluster discovery and live SERP validation (NO-GO)

### Repository sync and starting state

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`.
- Starting local HEAD: `fb4fad1d300e55c50215e839e1f786bd816fc399`.
- Starting `origin/main`: `fb4fad1d300e55c50215e839e1f786bd816fc399`.
- Starting actual remote `refs/heads/main`: `fb4fad1d300e55c50215e839e1f786bd816fc399`.
- `git fetch origin main` completed before any file change. Local HEAD, fetched `origin/main`, and the actual remote hash were equal; ahead/behind was `0/0`; the working tree was clean. No pull was needed, and no reset, stash, checkout, merge, rebase, overwrite, or destructive command was used.
- Starting verified inventory: 74 public HTML pages excluding the two shared partials; 73 indexable canonical/sitemap URLs; 42 calculator configurations; 12 Guide HTML pages including the hub; 8 Reference HTML pages including the hub.
- The complete current `handover.md`, public-page inventory, calculator engine/configurations, hubs, formulas, sitemap, and `llms.txt` were reviewed before candidate research.

### Protected exclusion list

- Existing site boundaries remained protected: basic/system reliability, exponential and Weibull life calculations, availability, maintenance KPIs and planning/scheduling, downtime/economics, MRO inventory, Reliability Growth / Duane, and Accelerated Life Testing / acceleration models.
- Explicitly excluded prior clusters and NO-GO families were not renamed or subdivided: Reliability Demonstration Testing; Asset Criticality / FMEA; Critical / Repairable Spares; Maintainability Prediction; Reliability Allocation; PM/CBM Age Replacement and Inspection Interval; Maintenance Planning & Scheduling; Reliability Growth / Duane; ALT variants; Rotating Machinery Spectrum Marker Diagnostics; Condition Trending / RUL; Warranty / Field Return; Bearing Selection / Life; Bearing Lubrication; and Repairable-System Degradation / Bad-Actor analysis.

### Candidate families and first-pass decisions

1. **Fault-tree quantification and minimal-cut-set screening.** Queries included `fault tree probability calculator`, `minimal cut set calculator`, `Birnbaum importance calculator`, and `common cause beta factor calculator`. Demand is strong and the workflow is reliability-specific. Four real decisions are possible—gate/top-event quantification, minimal cut sets, event importance, and common-cause sensitivity—but current free tools already combine them. **NO-GO: direct free-suite competition and safety-context risk.**
2. **Variable-amplitude fatigue and mission-profile damage.** Queries included `Palmgren Miner calculator`, `fatigue equivalent load calculator`, `Goodman correction calculator`, `Basquin S-N calculator`, and `rainflow fatigue calculator`. Demand is strong and four independent technical steps exist, but free competitors already bundle S-N/Basquin life, mean-stress correction, Marin factors, and Miner damage. It also moves toward mechanical design/safety rather than the site's core maintenance decision surface. **NO-GO: saturated integrated SERP and domain-boundary risk.**
3. **Lubricant and used-oil condition analytics.** Queries included `ASTM D2270 viscosity index calculator`, `ASTM D341 viscosity temperature calculator`, `ISO 4406 cleanliness calculator`, `TAN TBN trend used oil`, and `viscosity change alarm calculator`. Demand is moderate to strong. VI, viscosity-temperature conversion, cleanliness coding, and trend normalization appear separable, but the first three already have exact free tools and interpretation thresholds depend on equipment, lubricant, OEM, lab, and operating context. **NO-GO: exact-tool saturation and non-universal action thresholds.**
4. **Fleet and asset-renewal wave forecasting.** Queries included `fleet replacement forecast age cohort`, `equipment replacement 20 year spreadsheet`, `capital replacement plan calculator`, and `fleet replacement budget smoothing`. Demand is moderate and spreadsheet/SaaS intent repeats. Age-cohort waves, annual capital profile, backlog/deferred replacement, and budget smoothing are possible, but replacement criteria are local policy inputs and keep/replace economics overlaps the existing Repair vs Replace workflow. **NO-GO: weak universal formula core and material existing overlap.**
5. **Acceptance sampling and receiving/commissioning plans.** Queries included `acceptance sampling calculator`, `OC curve calculator`, `AQL sample size calculator`, `c=0 sampling calculator`, and `MIL-STD-105 calculator`. Demand is strong, but Texas Instruments, MetricGate, Vibromera, Industrial Engineering Calculators, and eAuditor already cover the exact free intents. The family is also adjacent to the excluded Reliability Demonstration Testing cluster and quality assurance rather than maintenance. **NO-GO: saturated exact SERP and protected adjacency.**
6. **Post-maintenance precision and performance verification.** Queries covered `post maintenance verification calculator`, `pump performance test calculator`, `shaft alignment tolerance calculator`, `compressor performance acceptance`, and `maintenance commissioning checklist`. Real practice exists, but the SERP fragments by equipment type and applicable code/tolerance. Pump, alignment, compressor, and electrical checks are not one coherent search cluster or one trustworthy shared formula family. **NO-GO: no coherent Hub/Tools/Guide/Reference architecture.**
7. **Compressed-air leak survey and repair economics.** Queries included `compressed air leak calculator`, `receiver pressure decay leak calculator`, `orifice air leak cost calculator`, `compressed air leak repair payback`, and `compressor specific power calculator`. Demand is strong and four tools are technically plausible. However, the free DOE/ORNL MEASUR suite already supports estimate, decibel, bag, and orifice leak methods plus annual cost, while Ensign and CPP PREMA provide overlapping free workflows. **NO-GO: an authoritative free integrated solution already owns the workflow.**
8. **Corrosion-rate, remaining-life, and thickness planning.** Queries included `corrosion rate remaining life calculator`, `API 570 inspection interval calculator`, `minimum required thickness calculator`, and `pressure vessel MAWP calculator`. Demand is strong and the arithmetic is established, but WeldFabWorld, GammaTec, AsInt, and other tools already provide integrated free calculations. Responsible outputs depend on current pressure-equipment codes, design details, damage mechanisms, and qualified review. **NO-GO: exact competition plus unacceptable code/safety dependence for a generic static suite.**
9. **Heat-exchanger fouling performance and cleaning economics.** Queries included `heat exchanger fouling resistance calculator`, `U value clean dirty calculator`, `fouling energy loss calculator`, and `heat exchanger cleaning payback optimal interval`. This was the strongest late candidate because it directly connects condition, performance, energy, and maintenance decisions. Live SERPs now contain a free fouling/cleaning simulator covering fouling factor, degradation tracking, energy penalty, and optimal cleaning interval, plus exact single-purpose calculators and commercial monitoring workflows. **NO-GO: the apparent gap is already closed.**

### Deep validation candidate 1 — Fault-tree quantification

- **User workflow:** build or enter a small Boolean failure structure, quantify the top event, identify minimal cut sets, rank basic events, and test common-cause sensitivity.
- **Demand:** **Strong qualitative evidence.** Exact calculator, minimal-cut-set, importance, software, training, and safety-analysis results recur. No paid keyword-volume dataset was available, so no numeric volume claim is made.
- **Direct competition:** [MetricGate minimal cut set and fault-tree quantification](https://metricgate.com/docs/minimal-cut-set-fault-tree-quantification/) already exposes exact/rare-event probability, cut sets, and Birnbaum/criticality importance. [ISO 26262 Academy FTA tools](https://iso26262.academy/features/concepts/fta) offers six interactive tools. [Ansys FTA documentation](https://ansyshelp.ansys.com/public/Views/Secured/medini/v25202/en/medini_analyze_ug/fta.html), [Relyence Fault Tree](https://relyence.com/products/fault-tree/metrics), and [ITEM ToolKit](https://www.fault-tree-analysis.com/) demonstrate mature workflow coverage.
- **SERP gap:** weak. A friendlier static interface could improve presentation, but current free tools already cover the proposed calculations. The differentiated remainder would be a graphical tree editor, import/export, dependency modeling, and auditability—not four simple calculator pages.
- **Existing-site overlap:** low for cut sets and importance; partial for simple series/parallel probability because ReliabilityBench already has system-reliability calculators.
- **Independent tools:** four can be named, but top-event probability and minimal-cut-set quantification share the same model, while common-cause and importance results need careful modeling assumptions. The count passes narrowly; differentiation does not.
- **Formula/source quality:** strong. The [U.S. NRC Fault Tree Handbook, NUREG-0492](https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr0492/index) is authoritative for construction/evaluation. Independence, mutually exclusive-event handling, repeated events, and rare-event approximations must be explicit.
- **Free/no-login differentiation:** insufficient against current MetricGate and ISO 26262 Academy results.
- **Static maintainability:** arithmetic is maintainable, but a trustworthy tree authoring/validation interface is a materially larger application.
- **Decision:** **NO-GO.** Criteria B and G fail; safety-facing interpretation also weakens F/J.

### Deep validation candidate 2 — Variable-amplitude fatigue and mission-profile damage

- **User workflow:** define an S-N/Basquin relationship, correct alternating stress for mean stress, accumulate block damage, and translate a variable spectrum into damage or an equivalent load.
- **Demand:** **Strong qualitative evidence.** Calculator, spreadsheet, formula, simulator, and engineering-software results recur for each intent.
- **Direct competition:** [SteelSolver fatigue calculator](https://www.steelsolver.com/p/fatigue-calculator.html) combines Basquin, Goodman/Gerber/Soderberg, Marin factors, and Miner damage. [ConductScience S-N calculator](https://conductscience.com/tools/fatigue-life-calculator), [MechSimulator fatigue-life simulator](https://mechsimulator.com/tools/fatigue-life/), [Quadco S-N and Haigh calculator](https://www.quadco.engineering/en/know-how/sn-haigh-diagram-calculator.htm), [EngBench Goodman calculator](https://engbench.com/fatigue.php), and the [DTU Wind Energy Toolbox fatigue-equivalent-load notebook](https://toolbox.pages.windenergy.dtu.dk/windenergytoolbox/notebooks/Fatigue.html) cover the same chain.
- **SERP gap:** poor. The proposed cluster would mostly reorganize calculations already bundled by modern free competitors. Rainflow/time-history ingestion could differentiate, but that is a data-analysis application with material algorithm, visualization, and validation scope.
- **Existing-site overlap:** low in formulas, but audience alignment is only partial because the outputs are mechanical-design fatigue estimates rather than maintenance/reliability operating metrics.
- **Independent tools:** S-N/Basquin life, mean-stress correction, Miner block damage, and fatigue-equivalent load are legitimate separate steps. Tool count passes.
- **Formula/source quality:** strong for narrow model forms, with important limitations. [NASA's cumulative-fatigue report](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19640020692.pdf) documents Palmgren-Miner and its limitations; [COMSOL stress-life guidance](https://doc.comsol.com/6.3/doc/com.comsol.help.fatigue/fatigue_ug_sme.4.04.html) covers Basquin and mean-stress methods; [COMSOL cumulative-damage guidance](https://doc.comsol.com/6.4/doc/com.comsol.help.fatigue/fatigue_ug_sme.4.25.html) pairs rainflow counting with Palmgren-Miner. Trustworthy use still requires validated material curves, geometry/notch treatment, stress definition, environment, surface/manufacturing effects, and load history.
- **Free/no-login differentiation:** insufficient; SteelSolver and MechSimulator already provide integrated free workflows.
- **Static maintainability:** scalar modes are maintainable, but the differentiated time-series/rainflow product is not a small static-cluster addition.
- **Decision:** **NO-GO.** B, F, G, and J are not met strongly enough despite A/C/E.

### Deep validation candidate 3 — Heat-exchanger fouling and cleaning economics

- **User workflow:** use measured temperatures/flows and a clean baseline to estimate duty/U degradation and fouling resistance, quantify energy or throughput penalty, and evaluate cleaning payback/interval.
- **Demand:** **Strong qualitative evidence.** Monitoring, fouling factor, U-value, cleaning ROI, and optimal-cleaning searches return industry guidance, calculators, simulators, and practitioner questions.
- **Direct competition:** [Simulations4All's free fouling and cleaning simulator](https://simulations4all.com/simulations/heat-exchanger-fouling-cleaning-simulator) already advertises fouling factor, degradation tracking, energy penalty, and optimal cleaning schedule. [Calculator Web Tools fouling factor](https://calculatorwebtools.com/engineering-calculators/heat-and-mass-transfer/fouling-factor-calculator/) serves the exact `1/Udirty - 1/Uclean` intent. [Oxmaint fouling predictive-maintenance guidance](https://oxmaint.com/industries/manufacturing-plant/heat-exchanger-fouling-predictive-maintenance-manufacturing) exposes fouling, daily energy loss, cleaning payback, and cycle logic. [AFPM monitoring guidance](https://www.afpm.org/data-reports/technical-papers/qa-search/question-44-how-do-you-monitor-exchanger-fouling-how-do-you) describes operational ROI/payback decisions and commercial monitoring.
- **SERP gap:** initially promising but closed on live validation. An integrated condition-to-cleaning workflow is already free and no-login. A serious network-level cleaning optimizer would require exchanger interactions, plant simulation, constraints, and uncertain cost models beyond the current site pattern.
- **Existing-site overlap:** moderate. Thermal performance is new, but cleaning payback overlaps existing maintenance ROI/downtime/economics calculations.
- **Independent tools:** measured duty/U, fouling resistance, normalized performance loss, and cleaning economics are separable. However, duty/U/fouling are a chained diagnostic calculation, and cleaning interval optimization depends on a defensible fouling-growth model and local cost/throughput attribution.
- **Formula/source quality:** strong for thermal resistance and basic energy balance; context-sensitive for normalization and economic causality. The [OSTI online monitoring report](https://www.osti.gov/servlets/purl/832717) states the clean/dirty U-value fouling relationship, and [OSTI's industrial fouling-cost record](https://www.osti.gov/biblio/6574086) documents energy, maintenance, production, and capital effects. Flow-dependent U, changing inlet conditions, instrumentation error, bypass/leakage, and network interactions can create misleading raw comparisons.
- **Free/no-login differentiation:** insufficient after the Simulations4All and Oxmaint checks.
- **Static maintainability:** basic calculators are maintainable, but a credible normalized monitor or network optimizer is not a small scalar implementation.
- **Decision:** **NO-GO.** B and G fail; C/E also weaken when chained substeps are counted honestly.

### Additional competition and source checks

- Lubricant tools: [TriboTech ASTM D2270](https://www.tribotech.dk/en/tools/viscosity-index-d2270), [Tribonet viscosity index](https://www.tribonet.org/viscosity-index-vi-calculator-from-kinematic-viscosities-at-40c-and-100c-astm-d2270/), [Vibromera ISO 4406](https://vibromera.eu/calculators/hydraulic-oil-cleanliness-iso4406/), [Olezol](https://olezol.com/), and [Functional Products digital tools](https://functionalproducts.com/io/) were reviewed alongside [Intertek oil-condition trend analysis](https://www.intertek.com/automotive/oil-condition-monitoring-trend-analysis/).
- Fleet renewal: [MotoWatchdog replacement calculator](https://www.motowatchdog.com/free-tools/fleet-vehicle-replacement-calculator-free), [Fleetio replacement projections](https://help.fleetio.com/en_US/vehicle-replacement-create-policies-and-projections-8), [NTEA lifecycle tool](https://lifecycle.ntea.com/), and a recurring [Microsoft spreadsheet-forecast question](https://learn.microsoft.com/en-us/answers/questions/5272824/help-building-model-to-forecast-spend-over-20-year) were reviewed. Official methodology examples included the [PennDOT equipment lifecycle report](https://gis.penndot.gov/BPR_PDF_FILES/Documents/Research/Complete%20Projects/Operations/110601%20-%20Optimizing%20the%20Life%20Cycle%20of%20PennDOT%20Equipment%20-%20Final%20Report.pdf) and [AER pooled-asset replacement methodology](https://www.aer.gov.au/system/files/PWC%20-%2015.7%20-%20Pooled%20Asset%20Replacement%20Forecasting%20Model%20Methodology%20-%2028%20February%202018.pdf).
- Acceptance sampling: [Texas Instruments acceptance sample size](https://www.ti.com/support-quality/reliability/acceptance-sample-size.html), [MetricGate MIL-STD-105/ANSI Z1.4](https://metricgate.com/docs/acceptance-sampling-mil-std-105/), [Vibromera AQL](https://vibromera.eu/calculators/aql-sampling-calculator/), [Industrial Engineering Calculators](https://iecalculators.online/acceptancesamplingplan), [eAuditor c=0](https://eauditor.app/sample-size-calculator/), and [Minitab formulas](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/acceptance-sampling/how-to/attributes-acceptance-sampling/methods-and-formulas/methods-and-formulas/) confirmed strong but saturated intent.
- Post-maintenance verification: [DOE Pumping System Assessment Tool manual](https://www.energy.gov/eere/amo/downloads/pumping-system-assessment-tool-user-manual), [KSB operation and maintenance tools](https://www.ksb.com/en-es/tools/operation-and-maintenance), [Vibromera shaft-alignment tolerance](https://vibromera.eu/calculators/shaft-alignment-tolerance/), and [MechanixCalc ASME PTC 10](https://www.mechanixcalc.com/standards/asme-ptc-10) confirmed equipment-specific rather than cluster-coherent intent.
- Compressed air: the [DOE/ORNL MEASUR compressed-air leak survey calculator](https://industrialresources.ornl.gov/measur/suite/docs/group__compressed__air__leak__survey__calculator), [Ensign receiver leakage calculator](https://ensign.software/free-calculators/compressed-air-receiver-leakage-calculator/), [CPP PREMA compressor calculators](https://cpp-prema.pl/en/compressor-calculators/), and [CAGI compressed-air handbook](https://www.cagi.org/assets/documents/pdfs/handbook/CAGI-Handbook_Chap2Mar19PostedtoWebsite.pdf?updated=1659810710) closed the free-workflow gap.
- Corrosion/thickness: [WeldFabWorld API 570 calculator](https://www.weldfabworld.com/corrosion-rate/), [GammaTec corrosion rate/remaining life](https://www.gammatecsa.com/corrosion-rate-remaining-life-calculator/), [AsInt CORE Calculator](https://asint.net/products/core-calculator/), and the [API 570 Body of Knowledge](https://www.api.org/-/media/files/certification/icp/icp-certification-programs/570/bok_feburary%202023_570_final.pdf?hash=8AECDE1E8FA1C40B74F29F8C5F49D0AC586F133F&la=en) confirmed both direct competition and code dependence.

### Final decision and production scope

- Final decision: **NO-GO**.
- Every candidate failed at least one required threshold. The strongest three all had real demand, four plausible tools, and trustworthy narrow formulas, but none had a defensible current SERP gap plus meaningful free/no-login differentiation. The only differentiated versions would require a graphical/data-analysis/simulation product beyond the site's static scalar-calculator model.
- New production pages: **0**. No HTML, CSS, JavaScript, calculator configuration, hub, Guide, Reference, sitemap, `llms.txt`, homepage, badge block, branding, CNAME, GA4 ID, or existing URL was changed.
- This task remained a cluster-discovery exercise; it did not become a maintenance audit or opportunistic site rewrite.

### QA and release state

- Browser QA used the local site through the in-app browser at 1440, 1280, 1024, 768, and 390px. Fourteen representative existing pages across Home, Tools, Reliability, Maintenance, MRO, ALT hub/calculator, Guides, Reference, Weibull, B10, and 404 produced 70 valid page/viewport combinations after correcting three initially mistyped test URLs.
- Every valid combination had one H1, loaded main/footer shell, zero header-main or main-footer overlap, zero broken images, and zero page-level horizontal overflow. Horizontal overflow by width: 1440 = 0; 1280 = 0; 1024 = 0; 768 = 0; 390 = 0. The 390px header retains its intentional internally scrollable navigation track without causing page-level overflow.
- Visual samples at all five widths confirmed the homepage composition; additional Tools, Guide, Reference, and calculator samples confirmed cards, breadcrumbs, formula blocks, inputs, labels, units, buttons, result panel, and responsive stacking. Browser console warnings/errors: 0.
- Final automated QA passed: `tools/final-site-qa.mjs` scanned 74 public / 73 indexable / 73 sitemap URLs and passed structure, SEO, metadata, JSON-LD, links, partials, sitemap, robots, `llms.txt`, CNAME, GA4, and favicon checks; `tools/calculator-qa.mjs` passed all 42 calculators; `tools/qa-check.mjs` passed all 73 indexable pages; all shared JavaScript syntax checks and `git diff --check` passed.
- Final inventory remains 74 public HTML pages; 73 indexable canonical URLs; 73 sitemap URLs; 42 calculators; 12 Guide HTML pages including the hub; 8 Reference HTML pages including the hub.
- Remaining HIGH risk: 0 introduced.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management in opt-in jurisdictions; unchanged by this research-only release.
- Remaining LOW risk: demand was validated qualitatively without a paid keyword-volume dataset; fast-moving calculator SERPs should be rechecked before later implementation; some strongest candidates require context-specific engineering judgment that a generic tool cannot validate.
- Immediate additional work required: no. Do not create a new cluster from these families unless direct free competition materially changes or ReliabilityBench's own query/use evidence demonstrates a narrower unmet workflow.
- Future reconsideration: fault trees only with a safely scoped graphical/import workflow; variable-amplitude fatigue only with an explicitly authorized time-history/rainflow product direction and material-data governance; heat-exchanger fouling only with a defensible normalized monitoring/network-optimization product distinct from the current free simulators.
- Implementation/final commit: this entry is committed by the release commit that contains it; the final local, fetched `origin/main`, and actual remote hash are verified after push and reported in the task result.

## 2026-08-14 — CMMS Data Readiness & Record Quality workflow cluster (GO)

### Repository start and synchronization

- Target repository: `https://github.com/canghun13/reliabilitybench`; working directory: `C:\Users\cangh\OneDrive\문서\reliabilitybench 2`; branch: `main`; remote: `origin` points to the target repository.
- Starting local HEAD: `2c6b0f8ed0de15560cf75f962518b5c386f2723a`; starting fetched `origin/main` and actual remote `refs/heads/main`: `7327c0dd1b5ff67fdb1293e404528ef0b7159e50`.
- The working tree was clean and local was three commits behind. Per the clean/behind rule, `git pull --ff-only origin main` completed before any task file changed. After synchronization, local HEAD, `origin/main`, and actual remote main were all `7327c0dd1b5ff67fdb1293e404528ef0b7159e50`; ahead/behind was `0/0`.
- No reset, stash, checkout overwrite, merge, rebase, force push, or destructive command was used.
- Starting verified inventory after synchronization: 74 public HTML pages excluding the two shared partials; 73 indexable canonical/sitemap URLs; 42 calculator configurations; 12 Guide HTML pages including the hub; 8 Reference HTML pages including the hub.
- The complete current `handover.md`, public-page inventory, 42 calculator configurations, category hubs, sitemap, and `llms.txt` were reviewed before research.

### Protected exclusion list

- Existing site boundaries remained protected: basic and system reliability; MTBF/MTTR/MTTF/failure rate; availability/OEE; series/parallel/k-out-of-n; Weibull/B10/hazard/expected failures; downtime/economics/repair-replace/ROI/lifecycle; MRO/ROP/safety stock/EOQ/inventory; Maintenance Planning & Scheduling; Reliability Growth / Duane; and Accelerated Life Testing / acceleration models.
- Prior or recently researched families were not renamed, subdivided, or reconsidered: Reliability Demonstration Testing; Asset Criticality / FMEA; Critical / Repairable Spares; Maintainability Prediction; Reliability Allocation; PM/CBM Age Replacement / Inspection / Failure Finding; Rotating Machinery Spectrum Marker Diagnostics; Condition Trending / RUL; Warranty / Field Return; Bearing Selection / Life; Bearing Lubrication; Repairable-System Degradation / Bad Actor; Fault Tree / Minimal Cut Sets; Variable-Amplitude Fatigue / Miner; Heat Exchanger Fouling / Cleaning; used-oil analytics; fleet renewal; acceptance sampling / commissioning plans; post-maintenance equipment-specific verification; compressed-air leaks; and corrosion / thickness / remaining life.

### New candidate families

1. **CMMS Data Readiness & Record Quality.** Primary users: reliability engineers, maintenance engineers, CMMS administrators, planners, and asset managers. Repeated job: audit and improve asset and work-order records before reporting, migration, or analysis. Problem: incomplete IDs, hierarchy, failure fields, timestamps, and closure notes undermine downstream decisions. Search intent: `CMMS data quality audit`, `asset register completeness checker`, `work order quality checker`, `failure code taxonomy`, `CMMS migration readiness`. Expected tools: checker, identifier generator, record evaluator, taxonomy builder, migration planner. Distinct because it screens the evidence beneath existing KPIs rather than recalculating them. Expected independent tools: 5. **GO candidate.**
2. **Calibration Interval Governance.** Primary users: metrologists, quality engineers, and maintenance engineers. Repeated job: review recalibration history and justify maintain/shorten/extend decisions. Problem: fixed intervals ignore instrument stability and use. Search intent: interval optimizer, ILAC G24 staircase calculator, out-of-tolerance trend, calibration interval review worksheet. Expected tools: history checker, staircase evaluator, drift reviewer, decision record generator. Distinct from asset reliability but exact free tools already exist. Expected tools: 4. **NO-GO.**
3. **FRACAS / Corrective Action Closure.** Primary users: reliability, quality, test, and field-service engineers. Repeated job: report a failure, classify it, route analysis/action, verify effectiveness, and close the record. Problem: recurrence continues when reporting and corrective action are disconnected. Search intent: FRACAS template, failure report, corrective-action effectiveness, CAPA closure. Expected tools: report generator, classification worksheet, action-plan builder, effectiveness checker, closure record. Distinct from FMEA and existing metrics. Expected tools: 5, but the actual repeated workflow depends on persistent records, ownership, approvals, escalation, attachments, and audit trail. **NO-GO.**
4. **Alarm Performance & Nuisance-Alarm Review.** Primary users: control, operations, and reliability engineers. Repeated job: baseline alarm rates, detect floods/bad actors, rationalize priority, and review standing/chattering alarms. Search intent: alarm KPI calculator, alarm flood tool, rationalization worksheet. Expected tools: KPI evaluator, flood checker, bad-actor ranker, priority worksheet. Distinct from maintenance KPIs, but exact free calculators/simulators and safety-standard context dominate. Expected tools: 4. **NO-GO.**
5. **Maintenance Repair Quality / First-Time Fix.** Primary users: maintenance supervisors and field-service managers. Repeated job: measure repeat work, screen closure quality, estimate callback burden, and plan corrective coaching. Search intent: first-time-fix calculator, maintenance rework rate, repeat-visit cost, closeout audit. Expected tools: rate calculator, cost estimator, record checker, action planner. Distinct from schedule compliance but exact integrated calculators and templates already cover the intent. Expected tools: 4. **NO-GO.**
6. **Equipment Preservation / Layup / Recommissioning.** Primary users: plant, commissioning, storage, and maintenance engineers. Repeated job: select preservation controls, schedule inspections, record deviations, and prepare return to service. Search intent: equipment preservation plan, layup checklist, recommissioning checklist. Expected tools: method selector, inspection-plan generator, deviation checker, recommissioning worksheet. Distinct from maintenance scheduling, but trustworthy rules are equipment-, OEM-, environment-, duration-, and project-specific. Expected tools: 4. **NO-GO.**
7. **Maintenance Shift-Handover Record Quality.** Primary users: operations and maintenance shift leads. Repeated job: transfer equipment status, defects, isolations, unfinished work, and priorities. Search intent: maintenance shift handover checklist, equipment status handover generator, log quality checker. Expected tools: handover generator, completeness checker, escalation selector, open-item worksheet. Distinct from schedule compliance, but generic form builders and local operating procedures determine most fields; reliability-specific search depth is weak. Expected tools: 4. **NO-GO.**
8. **Maintenance Competency Coverage & Authorization.** Primary users: maintenance managers and training coordinators. Repeated job: map role requirements, verify proficiency, expose shift coverage gaps, and assign development. Search intent: maintenance competency matrix, technician skills assessment, training matrix. Expected tools: matrix builder, coverage checker, gap evaluator, development-plan generator. Distinct from equipment calculations, but current free templates and CMMS/workforce modules already serve the workflow, while authorization criteria are organization- and jurisdiction-specific. Expected tools: 4. **NO-GO.**
9. **Maintenance Technical-Document Readiness.** Primary users: maintenance engineers, planners, and document-control teams. Repeated job: verify current manuals, drawings, procedures, revisions, approvals, and asset links before work. Search intent: maintenance document-control checklist, OEM manual register, job-instruction readiness. Expected tools: document-register checker, revision comparator, work-pack evidence checklist, gap-action generator. Distinct from planning metrics, but serious value requires document repositories, revision comparison, configuration control, and approval history rather than isolated static pages. Expected tools: 4. **NO-GO.**

### Deep validation candidate 1 — CMMS Data Readiness & Record Quality

- **Workflow:** declare the asset/work-order population and data dictionary; screen field coverage; create stable identifiers; improve closeout records; structure problem/cause/remedy lists; clean, map, test, reconcile, and approve migration data.
- **Demand:** **Strong qualitative evidence.** Exact audit, asset hierarchy, data cleanup, work-order closeout, failure-code, and migration queries recur. Practitioner discussions describe wrong asset data, generic closure comments, paper/digital divergence, and reports users no longer trust. No paid keyword-volume dataset was available, so no numeric search-volume claim is made.
- **Long-tail groups:** asset-register completeness, asset hierarchy and naming, work-order closure quality, maintenance data-quality audit, failure-code taxonomy, source-to-target mapping, CMMS migration checklist, reconciliation, and go-live readiness.
- **SERP:** broad vendor guides, checklists, consultations, and CMMS modules rank, but exact queries for a free `asset register completeness checker`, `work order quality checker`, and `failure code taxonomy generator` did not produce an integrated no-login maintenance workbench.
- **Free alternatives:** [Oxmaint's CMMS data-quality checklist](https://oxmaint.ai/industries/manufacturing-plant/cmms-data-quality-audit-checklist), [Maintoro's migration checklist and free templates](https://maintoro.com/et/templates/migration-checklist), [AssetStage](https://assetstage.io/), and [MangoApps work-order quality audit template](https://www.mangoapps.com/templates/inspections/field-work-order-quality-audit) are useful alternatives. They are primarily articles/templates, vendor onboarding surfaces, trials, or full data-staging applications rather than this exact five-tool, local-browser workflow.
- **Competition gap:** **Medium and actionable.** The gap is not another CMMS. It is transparent pre-CMMS and pre-analysis screening that requires no login, upload, database, or vendor selection and states that completeness does not prove accuracy.
- **Existing overlap:** low. Existing calculators assume the source counts and times are meaningful; this cluster evaluates record readiness beneath those calculations. Work-order closeout links naturally to schedule/backlog tools without duplicating their formulas.
- **Independent tools:** 5: asset-register completeness checker; asset-ID convention builder; work-order closeout quality checker; failure-code taxonomy builder; migration-readiness planner. Each has different inputs, processing, outputs, use moment, and next decision.
- **Tool types:** checker, generator, evaluator, taxonomy worksheet/builder, and planner.
- **Formula/data dependency:** no paid data, API, database, or proprietary formula. Counts, field rules, controlled lists, and declared gating logic run locally. Public sources include the [UK Government FM Asset Data Standard](https://www.gov.uk/government/publications/facilities-management-standards-for-govs-004-property/facilities-management-standard-002-asset-data), [IAEA TECDOC 1922](https://www-pub.iaea.org/MTCD/Publications/PDF/TE-1922web.pdf), and the [DLA MIL-HDBK-2155 record](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=207200). ReliabilityBench thresholds are explicitly labeled as screening conventions, not compliance claims.
- **Paid/API/DB dependency:** none for the implemented tools. Real system remediation and migration still occur in the user's governed environment.
- **Repeat-use potential:** strong: monthly/quarterly audits, sampled closeout review, taxonomy governance, hierarchy onboarding, and every test migration/cutover.
- **ReliabilityBench fit:** strong. It connects maintenance records to reliability evidence, exposes assumptions, and supports decisions without pretending to validate physical condition or compliance.
- **Implementation feasibility:** strong with static HTML/CSS/Vanilla JS; all logic is deterministic and bounded.
- **Maintenance burden:** low to moderate. Public source links and declared local field conventions require occasional review; no live dataset must be refreshed.
- **Key risks:** field requirements vary by organization; English keyword screening cannot understand technical truth; populated values may still be inaccurate; migration gates do not cover every integration or regulatory constraint. All are shown prominently in-page.
- **Decision:** **GO.** All 14 required gates pass.

### Deep validation candidate 2 — Calibration Interval Governance

- **Workflow:** establish an initial interval, record calibration outcomes, review pass/fail or drift history, and document whether to maintain, shorten, or lengthen the interval.
- **Demand:** **Strong qualitative evidence.** Interval optimizer, ILAC G24, staircase, calibration history, and drift searches recur across metrology vendors and practitioners.
- **Long-tail groups:** calibration interval calculator, ILAC G24 staircase method, out-of-tolerance history, instrument drift, interval extension, calibration recall review.
- **SERP / free alternatives:** [CalibrationOS](https://calibrationos.com/tools) already provides a free no-signup ILAC G24 staircase interval optimizer alongside measurement-uncertainty and Gage R&R tools. [DeltaMu Optimu](https://www.deltamu.com/en/software-optimu/) includes multiple interval-optimization methods. [NIST](https://www.nist.gov/calibrations/recommended-calibration-interval) explains that one fixed interval is not generally recommended and depends on accuracy needs, stability, environment, and history.
- **Competition gap:** weak. A static four-page cluster would reorganize methods already available in an exact free tool or would need more sophisticated inventory history and control charts to differentiate.
- **Existing overlap:** low, but audience fit is narrower than the selected maintenance-data workflow.
- **Independent Tools:** four can be named—initial risk worksheet, staircase evaluator, drift reviewer, and interval decision record—but they share the same instrument history and decision.
- **Tool types:** selector, evaluator, trend checker, record generator.
- **Formula/data dependency:** public guidance is strong in [OIML D 10 / ILAC G24 2022](https://www.oiml.org/en/files/pdf_d/d010-e22.pdf) and NIST publications, but no single method is universally ideal. Proper results need validated history and local accuracy/risk requirements.
- **ReliabilityBench fit:** moderate; relevant to maintenance assurance but exact competition is stronger.
- **Decision:** **NO-GO.** The current SERP gap and free/no-login differentiation gates fail.

### Deep validation candidate 3 — FRACAS / Corrective Action Closure

- **Workflow:** report and identify a failure, analyze and verify it, assign corrective action, monitor effectiveness, close the record, and share lessons.
- **Demand:** **Strong qualitative evidence.** FRACAS software, templates, failure reports, corrective-action plans, CAPA effectiveness, and closure-checklist searches recur.
- **Long-tail groups:** FRACAS template, failure report generator, failure classification, corrective-action effectiveness, recurrence check, closure checklist, audit trail.
- **SERP / free alternatives:** the [DLA MIL-HDBK-2155 record](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=207200) defines the disciplined closed-loop purpose; [Relyence FRACAS](https://relyence.com/products/fracas/process-control/) and [PTC Windchill FRACAS](https://support.ptc.com/help/wrr/r12.0.1.0/en/wrr/ReferenceGuide/fracas/windchill_fracas.html) cover customizable workflows, records, reports, graphs, and audit trails; [pHKapa](https://phkapa.net/) offers an open-source CAPA option; free corrective-action templates are also abundant.
- **Competition gap:** there is room for education and isolated worksheets, but the true repeated workflow is a shared system of record, not five disconnected static generators.
- **Existing overlap:** low with existing calculators and protected FMEA; it is process-adjacent to failure analysis but not a formula duplicate.
- **Independent Tools:** five pages are superficially possible, yet reporting, classification, action ownership, effectiveness monitoring, and closure all require the same persistent case record. Counting them as independent tools would split one database workflow artificially.
- **Tool types:** report generator, worksheet, planner, effectiveness checker, closure evaluator.
- **Formula/data dependency:** public procedural sources are available, but useful operation needs user accounts, attachments, history, ownership, approvals, notifications, and immutable audit evidence.
- **ReliabilityBench fit:** conceptually strong, implementation fit weak for the current static architecture.
- **Decision:** **NO-GO.** Independent-tool honesty, static feasibility, and no-DB gates fail.

### Additional SERP evidence

- Alarm management exact competition includes the [ISA alarm-performance metrics](https://www.isa.org/intech-home/2020/march-april/features/alarm-management-questions-that-everyone-asks), [Simulations4All alarm-flood estimator](https://simulations4all.com/simulations/alarm-flood-impact-estimator), [ResistanceZero alarm rationalization calculator](https://resistancezero.com/article-2.html), and [InstruNexus simulation](https://instrunexus.com/alarm-management-simulation/).
- Repair-quality exact competition includes the [ServiceWorks first-time-fix and repeat-visit cost calculator](https://blog.service.works/business-topics/first-time-fix-rate-calculator/) and current closeout-quality templates/checklists.
- Competency coverage is served by current maintenance-specific matrices and workforce modules such as [Oxmaint's HVAC competency matrix](https://oxmaint.com/industries/hvac/hvac-maintenance-competency-matrix-assessment) and [Dozuki maintenance training](https://www.dozuki.com/maintenance-management-connected-worker-use-cases).
- Equipment preservation searches produced equipment/OEM-specific procedures and services rather than a trustworthy universal selection logic; shift handover searches were dominated by generic form generators; technical-document readiness differentiated only when connected to repository, revision, configuration, and approval workflows.

### Final GO decision and implemented architecture

- Final decision: **GO**.
- Selected cluster: **CMMS Data Readiness & Record Quality**.
- Hub: `/tools/cmms-data-readiness/`.
- Tools: `/tools/asset-register-completeness-checker.html`; `/tools/asset-id-convention-builder.html`; `/tools/work-order-closeout-quality-checker.html`; `/tools/failure-code-taxonomy-builder.html`; `/tools/cmms-migration-readiness-planner.html`.
- Guide: `/guides/cmms-data-readiness.html`.
- Reference: `/reference/cmms-data-quality-fields.html`.
- Shared implementation: `/assets/js/cmms-data-tools.js` provides bounded deterministic logic, validation, results, reset, and copy behavior; scoped additions in `/assets/css/site.css` preserve the existing operations-console design and calculator layout.
- Integration: Tools hub category 05, Guide hub, Reference hub, breadcrumbs, related-page links, `sitemap.xml`, and `llms.txt` were updated. No URL, logo, favicon, palette, CNAME, GA4 ID, directory badge, or unrelated production content was changed.

### Tool decision contracts

1. **Asset Register Completeness Checker:** user asks which declared asset fields have the largest gaps; inputs are total assets and six completed-field counts; processing validates integer/population bounds and averages six completion percentages; output is a transparent score, field table, and ranked cleanup queue; use before reporting/migration and then verify against independent sources.
2. **Asset ID Convention Builder:** user asks how a stable ID convention will render; inputs are site/area/system/type codes, delimiter, sequence width/start/count; processing normalizes and bounds syntax/length/count; output is 1–100 generated IDs plus release checks; use during register design or onboarding and then compare against the live uniqueness constraint.
3. **Work Order Closeout Quality Checker:** user asks whether one record is useful for later analysis; inputs are eight structured-field flags and one note; processing assigns 80 declared field points and up to 20 deterministic specificity points; output identifies missing elements and note gaps; use for coaching or spot checks, never repair validation or personnel surveillance.
4. **Failure Code Taxonomy Builder:** user asks how to separate observation, cause, and action values; inputs are three controlled lists; processing trims, deduplicates, bounds each list, and assigns draft codes; output is three pick-list tables and governance checks; use before CMMS configuration and pilot on historical records.
5. **CMMS Migration Readiness Planner:** user asks which cutover gates are open; inputs are scope, target date, and 12 evidence gates; processing calculates completion and applies blocking overrides; output is blocker list and phased remediation plan; use before test/cutover reviews and assign effort/owners locally.

### QA and final inventory

- Functional boundary QA covered all five new workflow tools: normal sample, invalid range or syntax, minimum/blank state, maximum 100-ID generation, all-gates-ready, blocking gates, repeated submission, and Reset. All tests passed after setting the shared forms to use the tool's explicit validation path instead of leaving an invalid native form with a stale prior result.
- Browser QA used the local site through the in-app browser at 1440, 1280, 1024, 768, and 390px. Twelve pages were tested at every width: the new hub, all five tools, new Guide, new Reference, Tools hub, Maintenance hub, Schedule Compliance, and Maintenance Backlog. All 60 page/viewport combinations loaded header/main/footer in order, kept forms within the viewport, and had zero page-level horizontal overflow and zero console errors.
- Visual samples at 1440px (new hub), 768px (register checker), and 390px (closeout checker) confirmed typography, breadcrumbs, cards/rows, form controls, responsive stacking, and output layout. The 390px header retains its intentional internally scrollable navigation track without page-level overflow.
- Automated QA: `tools/final-site-qa.mjs` scanned 82 public / 81 indexable / 81 sitemap URLs and passed structure, HTML nesting, SEO, title/meta/canonical/robots/OG/JSON-LD, links, orphan checks, partials, sitemap, `llms.txt`, CNAME, GA4, and favicon paths. `tools/calculator-qa.mjs` passed all 42 calculators and existing calculator regression cases. `tools/qa-check.mjs` passed all 81 indexable pages. Shared JavaScript syntax and `git diff --check` passed.
- Final inventory: 82 public HTML pages; 81 indexable canonical URLs; 81 sitemap URLs; 42 calculators plus 5 non-calculator interactive workflow tools; 13 Guide HTML pages including the hub; 9 Reference HTML pages including the hub.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: 0 introduced. The tools do not auto-approve safety, compliance, physical condition, root cause, or migration acceptance.
- Remaining LOW risk: English keyword screening in the closeout checker is intentionally narrow; the 90/70 bands and field set are declared local conventions that organizations must tailor; external source/vendor URLs and fast-moving SERPs should be rechecked during future maintenance; pre-existing immediate GA4 loading may require consent management in opt-in jurisdictions.
- Immediate additional work required: no after successful release verification. Organizations using the tools must supply their own data dictionary, acceptance rules, accountable reviewers, and source-system controls.
- Implementation/final commit: this entry is committed by the release commit that contains it; final local, fetched `origin/main`, and actual remote hashes are verified after push and reported in the task result.

---

## 2026-08-20 — Intermittent fault and no-fault-found investigation workflow (GO)

### Repository sync and verified starting state

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`; working directory was already the correct repository.
- Starting local HEAD before synchronization: `7327c0dd1b5ff67fdb1293e404528ef0b7159e50`.
- Starting fetched `origin/main`: `bdf122d11f7dee61b8b319434f74911db3748fb9`.
- Starting actual remote `refs/heads/main`: `bdf122d11f7dee61b8b319434f74911db3748fb9`.
- The tree was clean and local `main` was behind by one commit. `git pull --ff-only origin main` brought in `bdf122d` (`Add CMMS data readiness workflow cluster`). A second fetch/remote check confirmed local HEAD = `origin/main` = actual remote main = `bdf122d11f7dee61b8b319434f74911db3748fb9`, ahead/behind `0/0`, before production edits.
- The complete 1,065-line `handover.md` was read from beginning to end before selection or implementation. The actual HTML inventory, hubs, sitemap, tool scripts, QA scripts, `llms.txt`, and recent commit were also inspected.
- Verified starting inventory after synchronization: 82 public HTML pages; 81 indexable/canonical/sitemap URLs; 42 calculators; 5 non-calculator interactive workflow tools; 13 Guide HTML pages including the hub; 9 Reference HTML pages including the hub.
- Starting QA baseline: `tools/final-site-qa.mjs` passed 82 public / 81 indexable / 81 sitemap URLs; `tools/calculator-qa.mjs` passed 42 calculators; `tools/qa-check.mjs` passed 81 indexable pages.

### Protected exclusion list

- Existing site boundaries were excluded: basic and system reliability; MTBF/MTTR/MTTF/failure rate; availability/OEE; series/parallel/k-out-of-n; Weibull/B10/hazard/expected failures; downtime/economics/repair-replace/ROI/lifecycle; MRO reorder point/safety stock/EOQ/inventory; Maintenance Planning & Scheduling; Reliability Growth / Duane; Accelerated Life Testing; and CMMS Data Readiness & Record Quality.
- Previously reviewed or implemented families were not renamed, reversed, or subdivided: Reliability Demonstration Testing; Asset Criticality / FMEA; Critical / Repairable Spares; Maintainability Prediction; Reliability Allocation; PM/CBM Age Replacement, Inspection, and Failure Finding; Rotating Machinery Spectrum Diagnostics; Condition Trending / RUL; Warranty / Field Return; Bearing Selection / Life; Bearing Lubrication; Repairable-System Degradation / Bad Actor; Fault Tree / Minimal Cut Set; Variable-Amplitude Fatigue; lubricant / used-oil analytics; fleet renewal; acceptance sampling / commissioning plans; post-maintenance equipment-specific verification; compressed-air leaks; corrosion / thickness / remaining life; Heat Exchanger Fouling; Calibration Interval Governance; FRACAS / Corrective Action Closure; Alarm Performance; Maintenance Repair Quality / First-Time Fix; Equipment Preservation / Layup / Recommissioning; Shift-Handover Record Quality; Maintenance Competency / Authorization; and Maintenance Technical-Document Readiness.
- The selected family is not a relabeled bad-actor or CMMS-closeout cluster. Its primary workflow is preservation and controlled review of transient evidence before diagnosis. One serial-history screen has only partial overlap with bad-actor frequency ranking: it evaluates a preselected unit's NFF and post-swap recurrence context and explicitly does not calculate ROCOF, degradation, weighted rankings, exposure-normalized rates, cost concentration, or a cause verdict.

### New candidate families outside the exclusions

1. **Intermittent Fault & No-Fault-Found Investigation Readiness.** Primary user: reliability/maintenance/field engineer. Repeated work: preserve a transient event, normalize comparable occurrences, review serial/shop/swap history, and prepare a bounded reproduction test. Situation: a symptom clears, cannot be duplicated, or returns after resets/removals. Core intent: `intermittent fault report`, `NFF history tracker`, `rogue unit review`, `intermittent fault reproduction plan`. Long tails split by operating phase, environmental trigger, service return, swap recurrence, and test plan. Expected forms: report builder, pattern analyzer, history screener, reproduction-plan builder; 4 independent tools. Difference: event-to-test investigation preparation rather than reliability-rate calculation, CMMS data cleanup, post-repair closeout, or automated diagnosis. **Advanced to deep validation.**
2. **Maintenance-Induced Failure Prevention & Task Error Traps.** Primary user: maintenance engineer/supervisor. Repeated work: review a specific task for reassembly, omission, wrong-part/setpoint, tool-left-in, isolation-restoration, and recommissioning traps. Situation: a maintenance action can leave equipment unsafe or introduce a latent defect. Core intent: `maintenance induced failure checklist`, `maintenance task error analysis`, `independent verification selector`, `post maintenance error trap`. Long tails split by task step, human factors, verification, restoration, and event learning. Expected forms: task-error screen, verification-step selector, restoration checker, event-learning worksheet; 4 tools. Difference: task reliability and error capture, not FMEA scoring or generic closeout quality. **Advanced to deep validation.**
3. **Temporary Repair / Engineering Deviation Governance.** Primary user: plant/integrity/maintenance engineer. Repeated work: register a temporary repair, define monitoring, review expiry/extension, and retire or convert it. Situation: a bounded deviation can persist past its assumptions or approved life. Core intent: `temporary repair register`, `temporary repair monitoring plan`, `repair expiry tracker`, `temporary repair closeout`. Long tails split by defect, owner, condition limits, inspection, extension, and retirement. Expected forms: register builder, monitoring-plan generator, expiry reviewer, retirement-plan builder; 4 tools. Difference: defined-life deviation lifecycle rather than repair-vs-replace economics or work-order closeout. **Advanced to deep validation.**
4. **Physical Configuration Baseline & Change Verification.** Primary user: asset/configuration/commissioning engineer. Repeated work: capture an approved baseline, compare as-found state, classify deviations, verify restoration, and hand over changes. Situation: drawings, parameters, installed parts, firmware, and field state disagree. Core intent: `equipment configuration audit`, `as-built baseline checklist`, `configuration mismatch worksheet`. Long tails split by physical, software, drawing, parameter, and commissioning state. Expected forms: baseline builder, difference comparator, restoration checker, handover generator; 4 tools. Difference: physical/configuration conformity rather than asset-register completeness. **NO-GO first pass:** useful operation needs revision-controlled source repositories, version history, accountable approvals, and often a CMDB/EAM.
5. **Maintenance BOM & Part Applicability Readiness.** Primary user: maintenance planner/MRO professional. Repeated work: verify BOM structure, part alternates, applicability, interchangeability evidence, and work-pack availability. Situation: the correct stock item is uncertain for a serial/configuration. Core intent: `maintenance BOM checker`, `spare part applicability matrix`, `equipment BOM audit`. Long tails split by parent-child BOM, serial effectivity, substitute, supersession, and kit. Expected forms: BOM completeness checker, applicability matrix builder, alternate-part evidence screen, job-kit gap planner; 4 tools. Difference: part-to-configuration readiness rather than stocking formulas. **NO-GO first pass:** trustworthy decisions require OEM effectivity/interchangeability data and live item masters; strong partial overlap with CMMS asset/BOM cleanup.
6. **Foreign Material Exclusion / Tool & Hardware Accountability.** Primary user: maintenance/overhaul/field supervisor. Repeated work: establish a controlled work zone, issue tools and consumables, reconcile counts, and close discrepancies. Situation: tools, fasteners, debris, or temporary materials may remain in equipment. Core intent: `tool accountability checklist`, `FOD prevention audit`, `tool check in check out`. Long tails split by work zone, shadow board, consumable, lost tool, and closeout search. Expected forms: zone-plan builder, issue/reconcile checker, discrepancy response planner, closure record; 4 tools. Difference: physical material accountability rather than inventory optimization. **NO-GO first pass:** the real repeated value is a persistent check-in/out system tied to local safety procedures; free program templates and audit checklists are abundant.
7. **Failure Evidence Preservation / Specimen Chain-of-Custody.** Primary user: reliability engineer/RCA lead/lab coordinator. Repeated work: identify a failed item, preserve as-found condition, log custody/transfers, define requested examinations, and prevent destructive-test conflicts. Situation: evidence is cleaned, altered, mixed, or tested before the investigation plan is approved. Core intent: `failure analysis chain of custody`, `failed part evidence form`, `specimen examination plan`. Long tails split by photo/log capture, packaging, transfer, destructive testing, and return. Expected forms: evidence intake builder, custody log checker, examination-plan comparator, release/return record; 4 tools. Difference: physical investigation evidence rather than FRACAS case closure. **NO-GO first pass:** legal/quality implications and persistent identities, signatures, attachments, and immutable transfer history exceed a static isolated workflow.
8. **Contractor Maintenance Mobilization & Site Handover Readiness.** Primary user: maintenance/turnaround/project manager. Repeated work: verify scope, competence, permits, tools, parts, interfaces, records, demobilization, and asset handback. Situation: a short-duration contractor team arrives with incomplete site/task readiness. Core intent: `maintenance contractor mobilisation checklist`, `contractor work package readiness`, `maintenance handback checklist`. Long tails split by permit, isolation, competence, materials, quality record, and demobilization. Expected forms: mobilization checker, interface matrix builder, work-pack gap planner, handback generator; 4 tools. Difference: contractor/site interface rather than internal scheduling metrics. **NO-GO first pass:** generic templates dominate and required controls are site-, contract-, jurisdiction-, and hazard-specific.

### Search-demand and SERP validation method

- Current web searches covered calculator/checker/planner/generator/template/worksheet/audit/checklist/workflow language, then narrowed by role, event stage, data condition, recurrence, and desired decision. No GSC, GA4, Bing volume, or paid keyword dataset was available; no numerical volume estimate is claimed.
- Demand ratings below are qualitative, based on repeated results from public authorities, industry organizations, software vendors, templates, practitioner guidance, and multiple natural long-tail branches.
- Exact and narrow intermittent-fault searches found official Airbus and FAA treatments, DoD/NCMS diagnostic initiatives, industrial troubleshooting guidance, broad diagnostic worksheets, field-report templates, and specialist hardware—but not a free no-login browser workbench connecting structured event capture, transparent signature counts, NFF/swap history, and authorization-aware reproduction planning.

### Deep candidate 1 — Intermittent Fault & No-Fault-Found Investigation Readiness

- **User workflow:** preserve the observed event and original files; compare normalized event signatures; inspect selected-unit, shop-return, and component-swap history; then draft a controlled reproduction sequence for qualified approval.
- **Core intent / long-tail:** intermittent fault report form; intermittent event operating-condition matrix; repeat fault pattern analyzer; NFF return tracker; rogue/chronic serial history; repeat after component replacement; cannot-duplicate troubleshooting worksheet; intermittent fault reproduction test plan; negative test-result record.
- **Demand:** **Strong qualitative evidence.** [Airbus](https://www.aircraft.airbus.com/en/newsroom/news/2022-12-intermittent-repetitive-failure) describes intermittent failures not confirmed on the ground, operating-condition triggers, occurrence/action monitoring, risks of ending at a reset, and rogue/NFF units. The [FAA Maintenance Reliability working-group report](https://www.faa.gov/media/33151) defines NFF and rogue/chronic units. [NCMS](https://ncms.org/ctma-project/intermittent-fault-detection-isolation-system-ifdis/) documents a continuing specialized detection and NFF-cost workflow. Search results also repeat field reports, diagnostic worksheets, fault-isolation guidance, and test-plan intent.
- **SERP competitors:** Airbus/FAA guidance; specialist [NCMS IFDIS](https://ncms.org/ctma-project/development-of-intermittent-fault-detection-technology-implementation-procedures-guidance-and-training-2/) and commercial intermittent-detection hardware; general report/template and troubleshooting sites. These establish demand but mostly provide guidance, specialist equipment, or one broad form.
- **Strong free alternatives:** [Equipment Uptime's free structured diagnostic worksheet](https://equipmentuptime.com/toolkits/troubleshooting-framework/) is a useful general five-phase fault worksheet; [Docsie's free field-service report template](https://www.docsie.io/solutions/templates/industrial-equipment/field-service-report/) is a useful report artifact. Neither provides the selected four-part NFF-specific workflow, transparent recurrence ratios, or an authorization-aware reproduction-plan state.
- **Competition gap:** **Medium and actionable.** The visit reason is a focused, local-browser preparation workflow: no account, no upload, no diagnosis claim, raw-count/exposure warnings, declared local thresholds, and explicit test-authorization hold. The product does not compete with IFD hardware or a CMMS record system.
- **Existing-site overlap:** event report **PARTIAL** with Work Order Closeout Quality because both value specific records, but timing/input/output/decision differ; pattern analyzer **NO OVERLAP** with calculators because it groups categorical event rows and explicitly does not compute rates; NFF history screen **PARTIAL** with prior bad-actor research but does not rank a fleet, model degradation, ROCOF, downtime, or cost; reproduction plan **NO OVERLAP** because no existing tool drafts trigger stages, measurements, restoration, and stop controls. No tool has strong overlap.
- **Independent tools:** 4 hard-gate tools pass honestly. (1) Event Report Builder asks “is one transient event handoff-ready?”, consumes one event/context/evidence set, outputs a structured report and gaps, and precedes troubleshooting. (2) Pattern Analyzer asks “which exact observable signatures repeat?”, consumes 3–100 normalized event rows, outputs grouped counts and repeated signatures, and precedes exposure review/hypothesis selection. (3) NFF History Screener asks “does selected serial/shop/swap history reach our declared review threshold?”, consumes three numerator/denominator pairs and a local threshold, outputs three ratios and triggers, and precedes a controlled serial/context review. (4) Reproduction Plan Builder asks “what bounded sequence should qualified reviewers assess?”, consumes a symptom, baseline, triggers, instrumentation, exposure, stop criteria, and authorization declaration, and outputs stages plus hold/authorization language.
- **Tool types:** generator, analyzer, screener, planner.
- **Formula/source quality:** public sources are strong for the problem, definitions, evidence/monitoring principles, and the need to reproduce under operating context. Implemented arithmetic is limited to transparent completion and ratio/count logic. The [FAA MEDA Users Guide](https://www.faa.gov/about/initiatives/maintenance_hf/procedural_non-compliance/MEDA_Users_Guide_rev_February_2022.pdf) supports disciplined fault-isolation/test/event learning; Airbus and FAA establish context and terminology. No paid standard text is inferred.
- **Paid-data dependency:** none. The user supplies declared observations and counts.
- **API/DB dependency:** none. Logic runs in static HTML/CSS/Vanilla JS; no files leave the browser.
- **Repeat-use potential:** strong—every new event, weekly/monthly recurrence review, returned-unit review, and each approved reproduction-plan revision.
- **ReliabilityBench fit:** strong—turns uncertain operating evidence into transparent, bounded reliability/maintenance decisions and displays assumptions beside results.
- **Implementation feasibility / burden:** strong static feasibility; low maintenance burden. Public links and terminology should be periodically checked, while category names and local thresholds remain user-controlled.
- **Key risks:** unsafe or out-of-limit testing, categorical spelling splits, non-comparable populations, raw-count bias, and overinterpreting NFF or negative tests. The implementation places explicit holds and warnings at the form, output, Guide, and Reference levels.
- **Decision:** **GO. All 14 final gates pass.**

### Deep candidate 2 — Maintenance-Induced Failure Prevention & Task Error Traps

- **User workflow:** break a selected maintenance task into steps, identify predictable error traps, choose prevention/capture controls, verify restoration, and learn from a maintenance-induced event.
- **Core intent / long-tail:** maintenance-induced failure checklist; maintenance task human-error analysis; wrong-part/reassembly/omitted-step screen; independent inspection selector; recommissioning/restoration checklist; maintenance error learning worksheet.
- **Demand:** **Moderate to Strong qualitative evidence.** The [UK HSE maintenance-error page](https://www.hse.gov.uk/humanfactors/topics/error.htm) explicitly lists incorrect reassembly, wrong replacement specification, omitted steps, recommissioning errors, disconnected safety features, wrong setpoints, and tools left inside. The [FAA MEDA Users Guide](https://www.faa.gov/about/initiatives/maintenance_hf/procedural_non-compliance/MEDA_Users_Guide_rev_February_2022.pdf) distinguishes error reduction, error capture, and event investigation. Practitioner checklists and task-analysis examples recur.
- **SERP competitors / free alternatives:** HSE's public guidance and common-topic materials; FAA MEDA; [EC&M's maintenance harm assessment](https://www.ecmweb.com/maintenance-repair-operations/article/21175800/conducting-a-maintenance-harm-assessment); general PM/checklist builders; and safety/human-factor training resources. These are strong guidance/template alternatives even where no exact four-tool browser suite exists.
- **Competition gap:** a narrow educational screen exists, but the meaningful output must be based on the actual task, hazard, equipment, procedure, competence, error consequences, and local independent-verification rules. Generic scoring would create false confidence.
- **Existing-site overlap:** low with formulas; partial with Work Order Closeout and Maintenance Repair Quality, but this family acts before/during task execution.
- **Independent tools:** four can be named, but task-error screen, verification selector, restoration checker, and learning worksheet operate on the same safety-critical case and depend on one controlled procedure. Independence passes only narrowly.
- **Tool types:** task analyzer, selector, checker, event-learning worksheet.
- **Formula/data dependency:** public principles are good; universal decision rules are not. Local risk assessment, approved task data, hazard controls, competence, and regulatory/site requirements dominate.
- **Paid/API/DB dependency:** no paid data is intrinsically necessary, but a trustworthy implementation needs controlled procedures, approvals, and often persistent audit evidence.
- **Repeat use / fit:** high operational repeat use and conceptually good reliability fit; static generic execution is not reliable enough.
- **Implementation / burden / risks:** safety-critical outputs and changing local procedures create high interpretation and maintenance risk. A generic tool could imply that its finite list replaces task-specific analysis.
- **Decision:** **NO-GO.** Public-source, safety/legal-decision, static-trustworthiness, and filler-free independence gates are not strong enough.

### Deep candidate 3 — Temporary Repair / Engineering Deviation Governance

- **User workflow:** identify and approve a defined-life repair/deviation, maintain a live register, monitor assumptions and condition, review expiry/extension, and retire or convert the repair.
- **Core intent / long-tail:** temporary repair register template; composite/pipe repair expiry tracker; temporary repair monitoring plan; deviation extension review; temporary repair retirement/closeout; overdue temporary-repair audit.
- **Demand:** **Moderate to Strong qualitative evidence.** Search results repeatedly show register templates, integrity-management guidance, commercial modules, defined-life repair controls, monitoring, expiry, management of change, and retirement planning.
- **SERP competitors:** [ONE Integrity defect management](https://www.oneintegrity.com/modules/defect-management/) provides a live temporary-repair/defect register with approvals, actions, risk, and history; commercial integrity platforms cover the real workflow. [PathNovo's free deviation-register template](https://pathnovo.com/resources/templates/deviation-register) covers a generic register artifact. Industry guidance emphasizes live registers and lifecycle control.
- **Strong free alternatives:** deviation-register spreadsheets/templates are easy to obtain; code/OEM and repair-system supplier guidance remains the correct source for technical limits.
- **Competition gap:** a no-login planning workbench could draft fields, but the primary value is not page-level generation—it is persistent status, alerts, document links, approvals, change history, inspections, and escalation.
- **Existing-site overlap:** low with calculations; partial with CMMS Migration Readiness gating and Repair vs Replace, but the case lifecycle is distinct.
- **Independent tools:** register builder, monitoring-plan generator, expiry/extension checker, and retirement-plan builder can be named, but all are views of the same persistent governed record. Counting them as independent static tools would split one system workflow.
- **Tool types:** register, plan generator, deadline/status checker, closeout planner.
- **Formula/data dependency:** generic fields are public, but technical acceptability depends on current codes, OEM/design conditions, damage mechanism, inspection results, engineering assessment, MOC, and qualified approval. Paid standards or proprietary repair design data can be decisive.
- **Paid/API/DB dependency:** true operation needs a database, ownership/notifications, attachments, approvals, and revision history even if the blank template does not.
- **Repeat use / fit:** strong repeat use and maintenance relevance; poor static-site fit.
- **Implementation / burden / risks:** high governance and safety burden; an expiry calculator cannot establish continued fitness or authorize an extension.
- **Decision:** **NO-GO.** Independent-tool honesty, static feasibility, DB/workflow dependency, public-rule sufficiency, and safety-decision gates fail.

### Final 14-gate decision

1. Not a recently reviewed family: **PASS** — transient event/NFF investigation was not in prior candidate records; partial serial-history adjacency is bounded and disclosed.
2. New user workflow: **PASS** — evidence preservation through controlled reproduction preparation is absent from the site.
3. External demand: **PASS** — multiple current official, industry, specialist, template, and practitioner results establish recurring work; rating is qualitative.
4. Multiple long tails: **PASS** — event capture, operating context, signature recurrence, NFF returns, swap recurrence, and reproduction planning separate naturally.
5. Four strong independent tools: **PASS** — four different questions, inputs, processing paths, outputs, moments, and next decisions.
6. No strong existing overlap: **PASS** — two partial adjacencies are bounded; no implemented tool duplicates an existing formula or decision.
7. Meaningful SERP gap: **PASS** — no reviewed free no-login result connected the complete four-step NFF-specific preparation workflow.
8. Reason to visit despite free alternatives: **PASS** — integrated, transparent, local-browser, no-upload outputs with raw-count and authorization boundaries.
9. Public implementation basis: **PASS** — FAA/Airbus/NCMS/FAA MEDA plus declared deterministic rules; no hidden standard rule is fabricated.
10. Low paid/live/proprietary data dependency: **PASS** — none required by the tools.
11. Static maintainability: **PASS** — bounded HTML/CSS/Vanilla JS with no server state.
12. Repeat-use value: **PASS** — per event, review cycle, return/swap review, and plan revision.
13. ReliabilityBench fit: **PASS** — reliability/maintenance evidence and decision boundaries are central.
14. Filler-free architecture: **PASS** — Hub + four independent Tools + one procedural Guide + one field/ratio Reference.

### Implemented cluster and decision contracts

- Final decision: **GO**.
- Selected cluster: **Intermittent Fault & No-Fault-Found Investigation Readiness**.
- Hub: `/tools/intermittent-fault-investigation/`.
- Tools: `/tools/intermittent-fault-event-report-builder.html`; `/tools/intermittent-fault-pattern-analyzer.html`; `/tools/no-fault-found-history-screener.html`; `/tools/intermittent-fault-reproduction-plan-builder.html`.
- Guide: `/guides/intermittent-fault-investigation.html`.
- Reference: `/reference/intermittent-fault-data-fields.html`.
- Shared implementation: `/assets/js/intermittent-fault-tools.js`; no shared CSS, homepage, existing URL, logo, favicon, CNAME, GA4 ID, brand palette, or directory badge was modified.
- Integration: Tools hub category 06, Guides hub, Reference hub, breadcrumbs, related links, `sitemap.xml`, and `llms.txt` were updated. All seven new indexable pages are discoverable through HTML links.

1. **Event Report Builder:** validates identity/time/symptom/phase/duration/operating state, records recovery and optional context, measures seven required event elements plus six declared evidence controls, exposes missing evidence, and generates a handoff record. It does not diagnose or release equipment.
2. **Pattern Analyzer:** parses 3–100 `date | unit | phase | code | recovery` rows, validates five fields and dates, counts exact categories/signatures, and reports observation window/leading share. It explicitly rejects causal and exposure-normalized interpretations.
3. **NFF History Screener:** validates three compatible integer numerator/denominator pairs, calculates target-unit concentration, NFF share, and post-swap recurrence, then compares them to the user's declared 0–100% threshold. It never labels a component faulty.
4. **Reproduction Plan Builder:** validates symptom, baseline, at least one trigger, instrumentation, 1–10,000 repetitions, duration, and stop criteria; produces input-dependent stages and restoration steps. It remains in `Planning hold` until the user declares approved procedures/limits/hazards/review are available, and even then states that the output does not authorize testing or release.

### Functional, integration, regression, and browser QA

- Independent expected-value checks matched implementation: the sample event has 7 required elements + 4 of 6 evidence controls = `11/13`, rounded to `85%`; the five-row event sample has one repeated exact phase/code/recovery signature containing `3/5 = 60.0%`; the history sample independently gives `7/18 = 38.9%`, `6/10 = 60.0%`, and `4/8 = 50.0%`, all three reaching the user-declared 30% review threshold.
- Event-tool state QA: normal output, missing asset, zero duration, missing required operating context, repeated submit, Reset, evidence-gap output, and diagnosis/release disclaimer passed.
- Pattern-tool state QA: normal five rows, two-row minimum violation, malformed field count, invalid date, 100-row accepted maximum, repeated calculation, Reset, exact-signature count, leading-share arithmetic, and non-causal/exposure warning passed.
- History-tool state QA: normal ratios, numerator greater than denominator, zero denominator, whole-number constraints, threshold above 100%, repeated screen, Reset, user-declared threshold warning, and no component-guilt claim passed.
- Reproduction-tool state QA: initial `Planning hold`, three-trigger plan, authorization declaration transition, no-trigger guard, accepted 10,000-cycle maximum, rejected 10,001 cycles, long generated stages, repeated generation, Reset, restoration/negative-result retention, and “still not authorization” output passed.
- Integration/static QA after implementation: `tools/final-site-qa.mjs` passed 89 public / 88 indexable / 88 sitemap URLs for structure, nesting, SEO, metadata, JSON-LD, links, orphan checks, partials, sitemap, robots, `llms.txt`, CNAME, GA4, and favicon paths. `tools/qa-check.mjs` passed 88 indexable pages. New shared JS syntax and `git diff --check` passed.
- Regression QA: `tools/calculator-qa.mjs` passed all 42 existing calculators, including normal/zero/extreme/unit/reset/formula checks. No existing shared JavaScript or CSS was changed.
- Browser QA used the local site through the in-app browser at 1440, 1280, 1024, 900, 768, and 390px. Eleven pages were tested at every width: new Hub, all four Tools, new Guide, new Reference, Tools hub, Maintenance hub, CMMS Data Readiness hub, and Work Order Closeout Quality Checker. All 66 page/viewport combinations had one H1, header/main/footer structure, bounded controls, no section/form-result overlap, no broken images, and zero page-level horizontal overflow.
- Browser state transitions were exercised on all four tools after the responsive sweep. Browser console errors/warnings: `0`. Temporary viewport overrides were reset and the QA tab was closed.

### Final inventory, risk, and follow-up

- Final inventory: 89 public HTML pages; 88 indexable canonical URLs; 88 sitemap URLs; 42 calculators plus 9 non-calculator interactive workflow tools; 14 Guide HTML pages including the hub; 10 Reference HTML pages including the hub.
- Remaining HIGH risk: 0.
- Remaining MEDIUM risk: 0 introduced. The workflow intentionally refuses diagnosis, test authorization, causal rate claims, component guilt, and release-to-service decisions.
- Remaining LOW risk: demand is qualitative without paid keyword volume; exact text categories can split equivalent event names; local populations and thresholds can be chosen poorly; external source/vendor URLs and SERPs can change; the pre-existing immediate GA4 load may require consent management in opt-in jurisdictions.
- Immediate additional work required: none after successful release verification. Users must supply approved manuals, hazards and energy controls, equipment limits, comparison populations, source-data retention, qualified review, and release authority.
- Reconsider Maintenance-Induced Failure only if a narrowly scoped, non-authorizing task-analysis method yields four truly independent static decisions with public rules and strong user demand. Reconsider Temporary Repair Governance only if the product adopts persistent governed records and qualified code/OEM integration. Reconsider configuration, BOM applicability, tool accountability, evidence custody, or contractor mobilization only when their repository/identity/approval/local-rule dependencies can be met without pretending a static checklist is the operating system of record.
- Implementation/final commit: this entry is committed by the release commit that contains it; final local, fetched `origin/main`, and actual remote hashes are verified after push and reported in the task result.

---

## 2026-08-20 — Existing-area search-growth prioritization (NO-CHANGE)

### Repository start, synchronization, and inventory

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`; working directory: `C:\Users\cangh\OneDrive\문서\reliabilitybench 2`.
- Starting local HEAD before synchronization: `bdf122d11f7dee61b8b319434f74911db3748fb9`; starting fetched `origin/main` and actual remote `refs/heads/main`: `2e3ca35f64010f4a80f00155749907eab395a942`.
- The tree was clean and local was one commit behind. `git pull --ff-only origin main` brought in `2e3ca35` (`Build intermittent fault investigation cluster`). Before research, local HEAD = `origin/main` = actual remote main = `2e3ca35f64010f4a80f00155749907eab395a942`, ahead/behind `0/0`, with a clean tree. No reset, stash, checkout overwrite, merge, rebase, or force push was used.
- Verified starting inventory: 89 public HTML pages; 88 indexable canonical/sitemap URLs; 42 calculators; 9 non-calculator interactive workflow tools; 14 Guide HTML pages including the hub; 10 Reference HTML pages including the hub.
- Current baseline QA passed before the decision: `tools/final-site-qa.mjs` scanned 89 public / 88 indexable / 88 sitemap URLs; `tools/calculator-qa.mjs` passed all 42 calculators; `tools/qa-check.mjs` passed all 88 indexable pages.

### Available search and behavior data

- Repository and supplied-attachment searches found no GSC Performance export, GSC query/page report, Bing performance export, GA4 export, CSV, TSV, XLSX, or JSONL dataset. The current handover also records no later query/page metrics.
- GSC source/date range/query-page availability: **Unavailable**. Clicks, impressions, CTR, average position, trend, and query diversity cannot be quantified.
- GA4 source/date range/landing-page engagement: **Unavailable**. The static measurement ID remains present, but it is not behavior evidence.
- Current public SERPs were sampled on 2026-08-20 for exact calculator and adjacent task queries. These checks establish current intent and competition only; they do not substitute for ReliabilityBench performance data or keyword volume.
- CMMS Data Readiness and Intermittent Fault Investigation were excluded from candidacy because both are recent releases with no available performance evidence or verified defect.

### Opportunity comparison

No numeric Opportunity Score is defensible because the required clicks, impressions, positions, CTR, and query/page diversity are unavailable. The ordering below is a qualitative watchlist, not a performance ranking.

1. **Accelerated Life Testing / Arrhenius.** Current query signals: ReliabilityBench's ALT hub and Arrhenius calculator appeared in the sampled exact-query SERP; clicks/impressions/position/query diversity: **Unavailable**. Intent is clear and the hub, four calculators, Guide, and Reference already support it. Current quality is strong: exact title/H1, mechanism boundary, formula, example, limitations, and internal workflow. Competitors add stress schedules, sensitivity views, Celsius conversion, and richer exposure outputs. Those are product/model expansions rather than a small content correction. Likely improvement: observe whether users seek unit conversion or multi-level schedules before changing the tool. Unnecessary-change risk: medium to high because mechanism selection, formula interpretation, and regression scope would grow. **Priority: HOLD / watchlist 1.**
2. **Reliability Growth / Duane.** Current query signals: the ReliabilityBench hub, achieved-MTBF calculator, and formula Reference appeared in sampled growth queries; clicks/impressions/position/query diversity: **Unavailable**. Intent is clear and the existing four-tool workflow covers planning, projection, slope, and achieved result. NIST guidance and current statistical Crow/AMSAA tools provide strong competition and deeper fitted-data analysis. Current page quality and internal support are already strong; no title, H1, or intent mismatch was found. Likely improvement: only add statistical fitting/confidence behavior if actual queries and authoritative validation justify a larger product scope. Risk: high for formula/model overreach. **Priority: HOLD / watchlist 2.**
3. **Parallel System Reliability.** Current query signals: no ReliabilityBench result appeared in the sampled generic query; clicks/impressions/position/query diversity: **Unavailable**. Intent is calculator-led. The current page is useful and transparent but fixed to three independent paths, while current competitors support variable branch counts, direct reliability or failure-rate input, mission time, charts, and export. A meaningful improvement would require calculator-function expansion, not keyword copy. Risk: medium to high without evidence that the existing page is receiving impressions or that users need those modes. **Priority: HOLD / watchlist 3.**
4. **K-out-of-N Reliability.** Current query signals: no ReliabilityBench result appeared in the sampled generic query; clicks/impressions/position/query diversity: **Unavailable**. Current page matches the basic identical-independent-component intent with formula, example, and limitations. Current SERPs include combined series/parallel/k-out-of-n calculators and NASA binomial material; competitors can satisfy the same calculation in a broader system tool. Likely improvement would be variable component reliabilities or architecture comparison, which changes logic and validation substantially. Unnecessary-change risk: high absent query evidence. **Priority: HOLD / watchlist 4.**
5. **B10 Life.** Current query signals: no ReliabilityBench result appeared in the sampled exact query; clicks/impressions/position/query diversity: **Unavailable**. The current point calculator is accurate in scope and already has exact title/H1, formula, example, interpretation, and limits. Current competitors place B10 inside full Weibull distribution and MLE tools. Adding fitting or raw-data analysis would be a new analysis workflow, not a small growth edit. Risk: high without performance and user-input evidence. **Priority: HOLD / watchlist 5.**
6. **MTBF.** Current query signals: the sampled generic SERP was crowded with combined MTBF, failure-rate, reliability, availability, and trend tools; ReliabilityBench's homepage surfaced but the dedicated MTBF page did not in the sampled results. Clicks/impressions/position/query diversity: **Unavailable**. The existing title, H1, description, formula, worked example, practical limits, and related calculators are already aligned. A richer multi-asset/trend tool would materially change scope. Risk: medium to high and the generic SERP is highly competitive. **Priority: HOLD / watchlist 6.**
7. **Maintenance Cost as % of RAV.** Current query signals: the sampled results favored explanatory benchmark articles rather than the ReliabilityBench calculator; clicks/impressions/position/query diversity: **Unavailable**. The current calculator exactly answers the arithmetic intent and states its limits, but informational searchers may also expect defensible comparison context. Public results contain aggressive benchmark bands whose applicability varies by asset base and accounting boundary. Likely improvement: clarify interpretation only if GSC queries show benchmark intent and a suitable authoritative source is selected. Risk: medium because unsourced universal benchmark prose could reduce trust. **Priority: HOLD / watchlist 7.**

### SERP findings and decision

- ALT currently has verified index presence for both its hub and exact Arrhenius calculator, while a current competitor offers multi-stress scheduling and sensitivity. This is an observable feature gap, but not evidence of a ReliabilityBench CTR, ranking, or task-completion problem.
- Reliability Growth also has verified index presence across its hub, calculator, and Reference; NIST and current statistical tools confirm the intent is well served and that deeper capability would require model-fitting scope.
- Parallel and K-out-of-N queries are served by current combined system-reliability calculators; B10 is commonly bundled into full Weibull tools; generic MTBF results combine adjacent metrics; %RAV results are largely informational articles. These are competition observations, not sufficient evidence that one ReliabilityBench page has the highest expected growth return.
- Final decision: **NO-CHANGE**. No existing Tool, Hub, Guide, Reference, shared CSS/JS, formula, metadata, internal link, sitemap entry, URL, homepage, directory badge, brand asset, CNAME, or GA4 ID was modified. New production pages: **0**.
- A production upgrade would not have a measurable selection basis in this session. The most responsible next step is to preserve stable pages and obtain current GSC query/page and GA4 organic-landing data.

### QA, risk, and follow-up

- Functional/regression QA: `tools/calculator-qa.mjs` passed all 42 calculators, covering initialized configurations, validation guards, normal/zero/extreme samples, required units, reset behavior, formulas, results, and content coverage.
- Integration QA: `tools/final-site-qa.mjs` and `tools/qa-check.mjs` passed structure/nesting, metadata, canonical/robots/OG/JSON-LD, links, orphan/indexability, duplicate IDs, partials, sitemap, robots, `llms.txt`, CNAME, GA4, favicon paths, and all 88 indexable pages.
- Browser QA, horizontal overflow, and console rechecks: **Not applicable to this NO-CHANGE decision** because no production HTML, CSS, JavaScript, or UI file changed. The immediately preceding release already records all required 1440/1280/1024/900/768/390 responsive checks and zero console errors for its changed pages.
- Final inventory remains 89 public HTML / 88 indexable / 88 sitemap URLs / 42 calculators / 9 workflow tools / 14 Guide HTML pages / 10 Reference HTML pages.
- Remaining HIGH risk: 0 introduced. Remaining MEDIUM risk: prioritizing a production upgrade without current first-party performance data would be speculative; the pre-existing GA4 consent-management requirement remains jurisdiction-dependent. Remaining LOW risk: public SERPs and competitors change; current sampled result presence is not a stable rank measurement.
- Next metrics: GSC page/query clicks, impressions, CTR, average position, query diversity, and 28/60/90-day deltas for the seven watchlist areas; GA4 organic landing sessions, engagement, calculator submissions, validation failures, copy/reset use, and exits to related pages.
- Immediate follow-up required: no production work. Export current GSC query and page reports with a declared date range and, if available, GA4 organic landing/event data before choosing an upgrade. Re-run this watchlist comparison when those data are available.
- Implementation/final commit: this research-only handover entry is committed by the release commit that contains it; final local, fetched `origin/main`, actual remote hash, ahead/behind, and clean status are verified after push and reported in the task result.

---

## 2026-08-26 — Intermittent spare-parts forecast governance cluster (GO)

### Repository synchronization and verified starting state

- Target: `https://github.com/canghun13/reliabilitybench`; branch `main`; working directory was verified as the target repository.
- Starting local HEAD and starting cached `origin/main`: `2e3ca35f64010f4a80f00155749907eab395a942`. Actual remote `refs/heads/main` and fetched `origin/main`: `33dcadda31dfc98ff732aba6d2a94d7c570e17a1`.
- The tree was clean and local was behind by one commit. `git pull --ff-only origin main` completed before any task edit. Revalidation showed local HEAD = `origin/main` = actual remote main = `33dcadda31dfc98ff732aba6d2a94d7c570e17a1`, ahead/behind `0/0`, clean.
- No reset, stash, overwrite checkout, merge, rebase, force push, deletion of user work, or tool installation was used.
- The complete 1,262-line handover and actual repository inventory were reviewed. Starting inventory: 89 public HTML pages; 88 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 9 non-engine workflow tools; 14 Guide HTML pages including the hub; 10 Reference HTML pages including the hub.
- Starting QA evidence was current: `tools/final-site-qa.mjs` passed 89 public / 88 indexable / 88 sitemap; `tools/calculator-qa.mjs` passed all 42 calculators; `tools/qa-check.mjs` passed 88 indexable pages.

### Complete protected exclusion list

- Implemented boundaries: basic/system reliability; MTBF/MTTR/MTTF/failure rate; availability/OEE/TEEP/OOE; series/parallel/k-out-of-n; Weibull/B10/hazard/expected failures; downtime/economics/repair-replace/ROI/lifecycle; MRO lead-time demand/reorder point/safety stock/EOQ/holding/stockout/service/critical quantity/turnover; Maintenance Planning & Scheduling; Reliability Growth/Duane; Accelerated Life Testing; CMMS Data Readiness & Record Quality; and Intermittent Fault/No-Fault-Found Investigation.
- Prior candidate families excluded without renaming or subdivision: Reliability Demonstration Testing; Asset Criticality/FMEA; Critical/Repairable Spares; Maintainability Prediction; Reliability Allocation; PM/CBM age replacement/inspection/failure-finding; rotating machinery spectrum diagnostics; condition trending/RUL; warranty/field return; bearing selection/life; bearing lubrication; repairable-system degradation/bad actor; fault tree/minimal cut set; variable-amplitude fatigue; lubricant/used-oil analytics; fleet/asset renewal; acceptance sampling/receiving/commissioning plans; post-maintenance equipment-specific verification; compressed-air leaks; corrosion/thickness/remaining life; heat-exchanger fouling/cleaning; calibration interval governance; FRACAS/corrective-action closure; alarm performance; maintenance repair quality/first-time fix; equipment preservation/layup/recommissioning; shift handover record quality; maintenance competency/authorization; maintenance technical-document readiness; maintenance-induced failure/task error traps; temporary repair/engineering deviation; physical configuration baseline/change verification; maintenance BOM/part applicability; foreign-material/tool accountability; failure-evidence preservation/chain-of-custody; and contractor maintenance mobilization/handover.

### Forty genuinely new candidate-family screens

Each screen records user/workflow; core problem and tool opportunity; search/long-tail; honest independent-tool estimate; existing overlap; qualitative demand and live competition; verdict.

1. **Intermittent spare-parts forecast governance.** MRO planner audits zero-heavy history, builds a baseline, validates it, and reviews overrides; opportunity is a private five-stage workbench; intents include ADI/CV², Croston/SBA/TSB, intermittent backtest, stockout-censored demand, and FVA; 5 tools; PARTIAL with MRO inputs but different decision; Strong demand / Moderate-Strong component competition but incomplete free governance coverage; **ADVANCE**.
2. **MRO supplier delivery reliability.** Buyer/planner reviews OTIF, fill, lead-time spread, and supplier score; opportunity is a receipt-history evaluator; long tails split promised date, complete quantity, fill, variability, and scorecard; 4 tools; NO/PARTIAL MRO overlap; Strong demand / Strong free scorecards and calculators; **ADVANCE**.
3. **External repair-vendor performance.** Maintenance/fleet manager compares turnaround, repeat returns, quote variance, and downtime contribution; 4 tools; PARTIAL economics and prior first-time-fix boundary; Strong demand / Strong SaaS and templates; **ADVANCE**.
4. **Inventory cycle counting and record accuracy.** Storeroom lead schedules counts, measures accuracy, sizes samples, and reviews variance causes; 4 tools; PARTIAL CMMS/MRO data; Strong demand / Strong current free integrated tools; **ADVANCE**.
5. **MRO inventory aging and nonmovement.** Asset/MRO manager separates aged commercial stock from protected insurance spares; aging buckets, no-movement, carrying exposure, and exception review; 4 tools; PARTIAL turnover/economics; Strong demand / Strong free CSV and browser tools; **ADVANCE**.
6. **Shelf-life and expiry control.** Storeroom specialist audits remaining shelf life, FEFO, expiry exposure, and inspection timing; 4 tools; low formula overlap; Strong demand / an exact free no-login integrated suite already exists; **ADVANCE then reject**.
7. **Purchase-order promise-date bias.** Planner compares requested/promised/received dates and systematic optimism; date-bias audit, variability, late-tail, and vendor comparison; 4 tools; low overlap; Moderate-Strong demand / spreadsheet and ERP coverage; **ADVANCE**.
8. **Repair queue aging and turnaround control.** Repair coordinator reviews queue age, SLA tail, throughput, and oldest-item action list; 4 tools; PARTIAL backlog/MTTR; Moderate-Strong demand / dashboard templates and ERP modules; **ADVANCE**.
9. **Returnable core and deposit recovery.** Parts manager tracks core eligibility, deposit exposure, deadlines, and unrecovered balance; 4 tools; low overlap; Moderate demand / automotive/aviation systems and templates, vendor-specific rules; **ADVANCE**.
10. **Maintenance service-contract SLA utilization.** Asset manager compares response/completion compliance, covered work, contract utilization, and credit exposure; 4 tools; PARTIAL downtime/availability; Moderate-Strong demand / facility SaaS and SLA calculators; **ADVANCE**.
11. **Consignment inventory reconciliation.** MRO controller reconciles supplier-owned stock, consumption, physical count, and liability; checker, variance analyzer, settlement builder, aging view; 4 tools; low overlap; Moderate demand / spreadsheet and ERP workflows; **REJECT** because persistent transaction state is the core value.
12. **Vendor-managed inventory reconciliation.** Buyer checks min/max commitments, replenishment exceptions, ownership, and service; 4 tools; PARTIAL reorder-point scope; Moderate demand / SaaS and template coverage; **REJECT** for live partner-state dependency.
13. **Storeroom slotting and travel-effort analysis.** Warehouse lead ranks picks, proposes zones, estimates travel, and checks moves; 4 tools; low overlap; Moderate demand / WMS and layout tools; **REJECT** because trustworthy geometry/routing is materially beyond scalar static pages.
14. **Maintenance kit completeness.** Planner compares required, reserved, staged, and missing job materials; gap checker, readiness score, shortage priority, release sheet; apparent 4 tools; STRONG adjacency to excluded BOM/applicability and planning; Moderate demand / CMMS templates; **REJECT**.
15. **Cannibalized-parts transaction control.** Fleet/MRO specialist records donor/recipient, restoration obligation, valuation, and closure; 4 apparent tools; low formula overlap; Moderate demand / aviation/fleet systems; **REJECT** because persistent serial/configuration state is essential.
16. **Maintenance consumables usage variance.** Supervisor compares standard versus actual consumables by job and flags waste; variance, trend, cost, and exception reasons; 4 tools; PARTIAL maintenance economics; Moderate demand / generic variance templates dominate; **REJECT**.
17. **Emergency expedite triage.** Buyer compares shortage consequence, recovery time, freight premium, and arrival confidence; 4 tools; PARTIAL downtime cost; Moderate demand / logistics calculators; **REJECT** because consequence scoring would be invented or organization-specific.
18. **Repair quote-to-invoice variance.** Maintenance buyer reconciles estimate, approved scope, added work, and invoice; comparator, tolerance screen, change log, vendor trend; 4 tools; PARTIAL economics; Moderate demand / AP and repair software; **REJECT** because the durable value is linked records/approvals.
19. **Return-to-vendor aging.** Storeroom lead monitors rejected items from disposition through shipment, credit, and replacement; aging, due-date, credit exposure, escalation; 4 views of one persistent case; low overlap; Moderate demand / ERP workflows; **REJECT** independent-tool gate.
20. **Inventory quarantine and disposition.** Quality/MRO user controls hold reason, inspection, disposition, and release; 4 screens but one record; low overlap; Moderate demand / QMS/WMS tools; **REJECT** persistent approvals and legal-quality controls.
21. **Maintenance budget phasing and variance.** Manager phases annual budget, compares actuals, projects year-end, and tests reserve; 4 tools; PARTIAL lifecycle/maintenance cost; Strong generic demand / saturated finance templates; **REJECT** weak reliability-specific gap.
22. **Maintenance overtime and fatigue exposure planning.** Supervisor reviews hours, recovery, consecutive shifts, and cost; 4 tools; low overlap; Moderate demand / jurisdiction and labor-rule dependence; **REJECT** safety/legal threshold risk.
23. **On-call maintenance coverage reliability.** Manager maps call volume, primary/backup coverage, response target, and collision risk; 4 tools; PARTIAL excluded competency/staffing topics; Moderate demand / scheduling SaaS; **REJECT** persistent roster and local labor rules.
24. **Permit and isolation readiness.** Planner checks work/permit/LOTO prerequisites and conflicts; multiple branches but local safety procedure determines logic; low formula overlap; Strong practical demand / abundant checklists; **REJECT** safety and local-procedure dependence.
25. **Outage workfront readiness.** Turnaround lead evaluates access, isolation, scaffold, materials, drawings, and release; checker, gap ranker, dependency map, handoff; PARTIAL planning/contractor/document exclusions; Strong demand / project SaaS/templates; **REJECT** overlap and shared-state workflow.
26. **Shutdown scope-churn control.** Turnaround manager measures late additions, removals, freeze compliance, and consequence; 4 metrics/views; PARTIAL maintenance planning; Moderate-Strong demand / dashboard templates; **REJECT** same scope record split and weak universal thresholds.
27. **Freight-mode and expedite tradeoff.** MRO buyer compares transport cost, time, stockout exposure, and emissions; comparator, break-even, delay scenario, order consolidation; 4 tools; PARTIAL downtime economics; Strong generic demand / many shipping calculators; **REJECT** live price/carrier data needed for differentiated value.
28. **Spare-parts reservation conflict.** Planner identifies multiple jobs claiming the same on-hand items and allocates by timing/consequence; 4 apparent views; PARTIAL MRO/planning and excluded criticality; Moderate demand / ERP-centric; **REJECT** live inventory/work-order state.
29. **Maintenance request priority consistency.** Supervisor compares impact, urgency, detectability, and local priority definitions; matrix/checker/audit; 3 honest tools; STRONG adjacency to excluded FMEA/criticality; Strong template demand / abundant matrices; **REJECT**.
30. **Autonomous-maintenance route completion.** Operator plans routine care, checks route completion, abnormalities, and escalation; 4 views of one recurring record; PARTIAL planning and equipment-specific maintenance; Strong lean/TPM demand / apps/templates; **REJECT** persistent workflow and local task content.
31. **Inspection-route workload balancing.** Inspection lead allocates points by duration, frequency, travel, and skill; workload, route balance, missed-point risk, scenario; 4 tools; PARTIAL planning/staffing; Moderate demand / routing and EAM software; **REJECT** geography and live route data dominate.
32. **Asset decommissioning readiness.** Asset manager checks isolation, records, environmental disposition, residual value, and ownership; 4+ workflow stages; PARTIAL retirement/renewal exclusions; Moderate demand / checklists; **REJECT** legal, environmental, and local approval dependence.
33. **Temporary-utilities capacity readiness.** Outage engineer checks temporary power/air/water loads, diversity, connection, and contingency; 4 utilities appear separate but are different engineering domains; low overlap; Moderate demand / equipment-specific calculators; **REJECT** no coherent safe cluster.
34. **Emergency maintenance resource-cache readiness.** Facility lead audits recovery kits, availability, expiry, access, and exercises; 4 views; PARTIAL shelf-life/critical spares; Moderate demand / emergency-plan templates; **REJECT** checklist/state dependence.
35. **Procurement lead-time data quality.** Buyer audits order, acknowledgment, ship, receipt dates and missing/corrected records before variability analysis; checker, date reconciler, outlier review, release gate; 4 tools; PARTIAL CMMS-data concept but different procurement data; Moderate demand / current calculators and ERP documents; **REJECT** weak suite-level search identity.
36. **Inventory unit-of-measure conversion audit.** MRO master-data owner checks purchase/stock/issue units, pack factors, rounding, and transaction anomalies; 4 apparent tools; STRONG adjacency to CMMS data readiness and part applicability; Moderate demand / WMS templates; **REJECT**.
37. **PO/receipt/invoice three-way match.** Buyer/AP user compares quantity, price, receipt, and tolerance; matcher, variance, exception route, summary; 4 views of one record; low reliability overlap; Strong demand / free calculators and mature software; **REJECT** audience mismatch and persistence.
38. **Supplier MOQ and pack-rounding control.** Buyer rounds order quantities, compares excess, cash, and storage; calculator, MOQ comparator, pack waste, scenario; mostly one calculation split; PARTIAL EOQ/reorder; Strong generic demand / exact free tools; **REJECT** independent-tool gate.
39. **Parts issue/return transaction reconciliation.** Storeroom lead matches issued, installed, returned, scrapped, and job quantities; reconciliation, cost variance, exception list, closure; one record split; PARTIAL CMMS closeout; Moderate demand / ERP/WMS workflows; **REJECT** persistence and overlap.
40. **Supplier documentation response-time control.** Maintenance buyer tracks repair certs, test reports, shipping documents, and overdue submissions; 4 views of one case; STRONG adjacency to excluded technical-document readiness; Moderate demand / vendor portals; **REJECT**.

### Eleven intermediate candidates and deeper-search result

1. **Intermittent spare-parts forecast governance — ADVANCE.** Repeated queries exist for Croston/SBA/TSB, ADI/CV², backtesting, censored demand, and forecast value added. Tool, spreadsheet, R/Python, SaaS, academic, industrial-document, and current practitioner traces recur. Five static decisions are honest. Component competitors are strong, but no reviewed free no-login suite joined data censoring, baseline creation, out-of-sample validation, and override evidence for MRO users.
2. **MRO supplier delivery reliability — ADVANCE.** OTIF, fill rate, lead-time variability, supplier scorecard, template, and SaaS traces are Strong. Four tools are honest, but free Lapasar, NominalQC, UserSolutions, SupplyAutomate, ERPray, and diagnostic tools already cover the integrated review.
3. **External repair-vendor performance — ADVANCE.** Turnaround, repeat return, estimate/invoice, downtime, scorecard, fleet, facility, and aviation MRO queries recur. Four decisions are plausible, but FleetID, OxMaint, Finite Field, Meegle, and generic supplier scorecards cover most of the suite; repeat repair is also a protected boundary.
4. **Cycle counting and inventory accuracy — ADVANCE.** Scheduler, workload, accuracy, sample-size, tolerance, ABC, spreadsheet, and community questions are Strong. ToolJolt, ERPray, FormatForge, Calcimator, Koi, StockCounts, and CapsuleM8 provide current free tools; a suite would not create a defensible gap.
5. **Inventory aging and nonmovement — ADVANCE.** Aging bucket, dead stock, days since movement, carrying cost, CSV analyzer, spreadsheet, and community traces are Strong. ShelfLens, Sequenzy, SupplyChainStack, WareStat-adjacent inventory tools, and Mathnal already provide free browser workflows; MRO critical-spare exceptions cannot be resolved from movement alone.
6. **Shelf-life and expiry control — REJECT.** FEFO, expiry audit, remaining shelf life, waste, and SOP demand is Strong, but ShelfLifePro already offers a free no-login CSV/Excel expiry audit, ROI/loss tools, and SOP material. TraceLot and other systems cover persistent lots; OEM storage rules remain context-specific.
7. **Purchase-order promise-date bias — REJECT.** Requested/promised/receipt date and lead-time variance searches are Moderate-Strong. Templates and ERP guidance exist, but four pages would largely reuse one receipt-date table; a local-file dashboard could be useful but is not a natural ReliabilityBench cluster with four independent decisions.
8. **Repair queue aging and turnaround — REJECT.** Aging/TAT/backlog queries recur across repair depots and aviation MRO, but queue age, SLA tail, and oldest-item list are views of one persistent queue. Existing Maintenance Backlog/MTTR adds partial overlap, and serious value requires order state.
9. **Returnable core and deposit recovery — REJECT.** Core-return, core charge, deadline, eligibility, and reconciliation intent exists in automotive/aviation. Rules, accepted condition, deadlines, and credits are vendor/contract-specific; four tools depend on the same persistent core record and proprietary terms.
10. **Maintenance service-contract SLA utilization — REJECT.** Response-time compliance, covered work, credit, cost, and vendor-scorecard demand is Moderate-Strong. Facility SaaS and templates cover it, contracts define the logic, and downtime/availability pages partially overlap outputs.
11. **Storeroom slotting and travel effort — REJECT.** Slotting, pick frequency, ABC location, travel, layout, and spreadsheet traces exist. Credible optimization needs geometry, constraints, and routing; scalar pages would be filler and WMS/layout tools already serve the workflow.

### Deep candidate 1 — Intermittent spare-parts forecast governance

- **User workflow:** an MRO planner or reliability engineer audits a zero-heavy issue/sales history, describes its pattern, creates candidate statistical baselines, tests them on unseen periods, then measures whether planner overrides improved released forecasts.
- **Core search intent / long-tail:** intermittent spare-parts demand forecasting; ADI CV² demand classification; Croston/SBA/TSB calculator; rolling-origin intermittent-demand backtest; stockout-censored demand; forecast value added; obsolescence probability; service/aftermarket parts; weekly/monthly; shop/field; stable/declining installed base.
- **Demand / repeat use:** **Strong qualitative demand.** Multiple tool, method, spreadsheet, code, SaaS, industrial-software, academic, and current practitioner results recur. Forecasts are repeated each planning cycle and FVA repeats after actuals close.
- **SERP / strong free alternatives:** MetricGate provides free Croston/SBA/TSB, classification, accuracy outputs, and a separate rolling-forecast calculator; WareStat provides a free CSV XYZ/intermittency analyzer; FlowForecast offers Croston/TSB and backtesting; open R/Python implementations and spreadsheets are common.
- **Competition gap:** head calculations are served, but reviewed free tools do not join stockout-censoring readiness, transparent MRO-specific model comparison, honest rolling one-step testing, and changed-period FVA. ReliabilityBench offers no login/upload, explicit method boundaries, a simple baseline that specialized methods must beat, and a direct next-action chain.
- **Existing overlap:** **PARTIAL** with MRO because later inventory formulas use demand inputs; **NO OVERLAP** in all five decisions and outputs. No existing page classifies a time series, estimates Croston-family levels, runs an out-of-sample test, flags censored history, or audits overrides.
- **Independent tools (5):** Stockout-Censored Demand Auditor; Intermittent Demand Pattern Classifier; Croston/SBA/TSB Forecast Calculator; Intermittent Demand Backtest Comparator; Forecast Value Added Auditor.
- **Tool-by-tool intent:** (1) `stockout censored demand audit` / `lost sales demand history` asks whether sales can represent demand; no exact free static auditor found. (2) `ADI CV2 calculator` / `intermittent demand classification` asks what sample structure exists; WareStat/MetricGate compete, but privacy and MRO interpretation differentiate. (3) `Croston SBA TSB calculator` / `spare parts demand forecast` asks for a baseline; MetricGate and FlowForecast compete strongly, so this tool is not the cluster's sole gap. (4) `intermittent demand backtest` / `rolling origin forecast evaluation` asks whether a method beat a baseline without leakage; MetricGate has a general rolling tool, but the four-method one-series comparison remains differentiated. (5) `forecast value added calculator` / `forecast override accuracy` asks whether judgment helped after actuals; academic/SAS material exists but no comparable no-login browser auditor surfaced.
- **Source quality:** **Strong.** Hyndman's open forecasting text covers Croston and rolling-origin evaluation; SAP publishes TSB probability/size logic; peer-reviewed open work supports FVA and censored-demand treatment; HELP Logistics documents ADI/CV² classification. Thresholds are declared conventions, not policy limits.
- **Paid/live/proprietary data:** none required. User-supplied local series only. No API, DB, login, server state, live price, private failure database, or full paid standard table.
- **Static feasibility / fit:** **Strong.** Deterministic browser math and local pasted rows fit the existing workflow-tool pattern. Five decisions naturally support Hub + Tools + Guide + Reference.
- **Commercial relevance / maintenance burden:** high relevance to capital-intensive MRO; moderate maintenance burden because formulas are stable and sources public, while competitor SERPs should be periodically rechecked.
- **Main risk:** users may turn a point forecast or TSB decay into an inventory/obsolescence verdict. All pages separate forecasting from stocking, service, criticality, and disposition.
- **Score:** **91/100** (demand 19/20; gap/differentiation 16/20; independent tools 15/15; overlap 14/15; source/data safety 15/15; static/site fit 12/15).
- **Decision:** **GO**.

### Deep candidate 2 — MRO supplier delivery reliability

- **Workflow / intent / long-tail:** buyer reviews OTIF, fill rate, promised-versus-actual lead time, variability, defects, and weighted supplier performance by period/part/vendor.
- **Demand / repeat use:** Strong; monthly/quarterly supplier reviews and shortage investigations repeat.
- **SERP / free alternatives:** Lapasar, NominalQC, UserSolutions, SupplyAutomate, and Skuwell provide free scorecards/templates; ERPray provides exact fill-rate tools; Mathnal combines lead-time reliability and other dimensions.
- **Competition gap:** fragmented calculators exist, but multiple current free templates already integrate delivery, fill, quality, cost, and weighting. MRO labeling is not enough differentiation.
- **Overlap / independent tools:** low-partial site overlap; 4 honest tools—OTIF evaluator, lead-time variability analyzer, fill-rate calculator, scorecard—but the suite is procurement-led rather than reliability-led.
- **Tool intents:** all four have strong direct queries and exact free alternatives.
- **Source/data/static:** public KPI definitions and user receipt data are sufficient; no API needed; static feasible.
- **Fit/commercial/maintenance/risk:** commercially relevant but peripheral; low technical burden; main risk is arbitrary weights/targets and inconsistent promise-date definitions.
- **Score:** **78/100**.
- **Decision:** **NO-GO** because Hard Gates 9 and 10 fail: the integrated free/template gap and reason to visit are insufficient.

### Deep candidate 3 — External repair-vendor performance

- **Workflow / intent / long-tail:** fleet, facility, or MRO manager measures repair turnaround adherence, repeat returns, quote-to-invoice variance, and downtime/cost contribution across vendors and repair types.
- **Demand / repeat use:** Strong and recurring at vendor reviews.
- **SERP / free alternatives:** FleetID exposes turnaround, repeat failure, downtime, and cost as one vendor-intelligence suite; OxMaint covers response, repeat repair, SLA, and cost; Finite Field has a free work-order dashboard; Meegle and supplier scorecards provide templates.
- **Competition gap:** a transparent browser calculator could avoid SaaS, but the exact metric suite is already articulated and template access is broad.
- **Overlap / independent tools:** PARTIAL with MTTR, downtime cost, repair-vs-replace, and protected first-time-fix; 4 tools are mathematically independent but two outputs reuse protected pages.
- **Source/data/static:** basic metrics are public and static; reliable repeat classification, contract limits, and downtime attribution remain local.
- **Fit/commercial/maintenance/risk:** good commercial relevance, moderate fit, moderate burden; main risk is vendor ranking from inconsistent repair scopes and repeat definitions.
- **Score:** **74/100**.
- **Decision:** **NO-GO** on Hard Gates 2, 8, 9, and 10 due protected adjacency, partial/strong output overlap, and mature suites.

### Deep candidate 4 — Cycle counting and inventory accuracy

- **Workflow / intent / long-tail:** storeroom lead sets ABC frequencies and daily workload, measures within-tolerance record accuracy, sizes a count sample, and reviews variance causes/recounts.
- **Demand / repeat use:** Strong; daily/weekly recurring operation with spreadsheet and community traces.
- **SERP / free alternatives:** ToolJolt, StockCounts, ERPray, FormatForge, Calcimator, Koi, and CapsuleM8 provide current free schedulers, accuracy calculators, sample-size tools, and integrated planners.
- **Competition gap:** essentially closed. CapsuleM8 combines ABC value, frequencies, workload, and accuracy; multiple other free tools cover each intent.
- **Overlap / independent tools:** PARTIAL with MRO turnover and CMMS record readiness; 4 tools exist, but sample-size logic also approaches the excluded acceptance-sampling family.
- **Source/data/static:** public formulas and local count rows suffice; static feasible; thresholds and adjustment authorization are local.
- **Fit/commercial/maintenance/risk:** good storeroom fit and relevance, low burden; main risk is presenting quantity accuracy as full location/status/value accuracy.
- **Score:** **71/100**.
- **Decision:** **NO-GO** on Hard Gates 2, 9, and 10 because of protected sampling adjacency and a saturated free suite.

### Deep candidate 5 — MRO inventory aging and nonmovement

- **Workflow / intent / long-tail:** MRO manager buckets inventory age, flags no movement, estimates carrying exposure, and separates review candidates from documented insurance spares.
- **Demand / repeat use:** Strong monthly/quarterly demand across inventory aging, dead stock, slow-moving stock, carrying cost, CSV, and spreadsheet queries.
- **SERP / free alternatives:** ShelfLens offers a free private CSV dead-stock/stockout analyzer; Sequenzy has an exact aging calculator; SupplyChainStack has a no-login multi-SKU dead-stock tool; Mathnal combines health, ABC-XYZ, safety stock, and dead-stock risk.
- **Competition gap:** weak. MRO context adds a critical-spare warning but cannot safely determine disposition from movement history.
- **Overlap / independent tools:** PARTIAL-to-STRONG with Inventory Turnover, holding cost/economics, and excluded critical/repairable spares. Aging, no-movement, carrying cost, and exception review are 3 strong calculations plus one context-dependent screen.
- **Source/data/static:** static and public arithmetic is easy; engineering criticality and obsolescence disposition require local/proprietary evidence.
- **Fit/commercial/maintenance/risk:** commercially relevant; low burden; main risk is labeling a rare critical spare as dead stock.
- **Score:** **66/100**.
- **Decision:** **NO-GO** on Hard Gates 6, 8, 9, 10, and 11 for tool-count weakness, overlap, competition, and unsafe universal disposition logic.

### GO hard-gate audit

The selected family passes all 14 required gates: (1) genuinely new evidence-to-forecast workflow; (2) not a renamed prior candidate; (3) repeated live search demand; (4) multiple distinct long-tail groups; (5) recurring monthly/weekly value; (6) five strong tools; (7) independent input/question/output/decision for every tool; (8) no strong existing-site overlap; (9) suite-level SERP gap in censoring-to-FVA governance despite strong component competition; (10) clear no-login/private/transparent/MRO-specific reason to visit; (11) public formulas and procedural evidence; (12) no paid/live/proprietary dependency; (13) static browser feasibility; (14) a natural Hub + five Tools + Guide + Reference architecture.

### Pre-implementation tool design table

1. **Stockout-Censored Demand Auditor** — `/tools/stockout-censored-demand-auditor.html`; evaluator; primary query `stockout censored demand audit`; problem: recorded issues may be a lower bound; inputs: chronological `sales | stockout Yes/No` rows; logic: validate 6–120 rows and count flagged periods, share, ambiguous zeroes, and longest run without estimating lost demand; outputs: flagged period table and evidence-recovery actions; decision: hold/repair demand history; independent because it determines data observability before any model; source: peer-reviewed censored-demand literature; related new tools: classifier/baseline; related existing: MRO hub.
2. **Intermittent Demand Pattern Classifier** — `/tools/intermittent-demand-pattern-classifier.html`; classifier; primary query `ADI CV2 demand classification calculator`; problem: sparse history structure is unclear; inputs: 6–240 period values; logic: ADI and population CV² with declared 1.32/0.49 convention and insufficient state under two nonzero observations; output: smooth/intermittent/erratic/lumpy plus transparent measures; decision: challenge method applicability; independent because it describes the sample rather than forecasting or testing it; sources: public logistics/forecasting literature; related: all new methods, existing MRO.
3. **Croston, SBA & TSB Forecast Calculator** — `/tools/croston-sba-tsb-forecast-calculator.html`; comparator/calculator; primary query `Croston SBA TSB calculator`; problem: zero-heavy demand needs candidate level baselines; inputs: series, α, β, horizon; logic: historical mean, Croston size/interval, SBA bias adjustment, TSB size/occurrence; outputs: per-period and horizon totals; decision: carry candidate baselines to validation; independent because it creates forecasts, not a class or performance verdict; sources: Hyndman/open forecasting text and SAP TSB documentation; related: existing lead-time demand only after validation.
4. **Intermittent Demand Backtest Comparator** — `/tools/intermittent-demand-backtest-comparator.html`; evaluator; primary query `intermittent demand rolling origin backtest`; problem: fitted output does not establish unseen performance; inputs: series, initial training length, α, β; logic: expanding one-step origins for mean/Croston/SBA/TSB, ranked by MAE with mean bias; output: out-of-sample table and caution; decision: retain/reject a method for broader validation; independent because it evaluates historical forecast performance at later workflow stages; source: open time-series cross-validation guidance.
5. **Forecast Value Added Auditor** — `/tools/forecast-value-added-auditor.html`; auditor; primary query `forecast value added calculator`; problem: planner changes may improve or damage a tested baseline; inputs: baseline/final/actual rows; logic: all-period and changed-period MAE, FVA, bias, wins/losses/ties, no-override state; output: evidence of value added/reduced/neutral; decision: review override categories and governance; independent because it uses released forecasts and later actuals, not the original demand-only series; source: peer-reviewed FVA research.

### Implemented cluster and method boundaries

- Hub: `/tools/intermittent-spare-parts-forecasting/`.
- Five tools: `/tools/stockout-censored-demand-auditor.html`; `/tools/intermittent-demand-pattern-classifier.html`; `/tools/croston-sba-tsb-forecast-calculator.html`; `/tools/intermittent-demand-backtest-comparator.html`; `/tools/forecast-value-added-auditor.html`.
- Guide: `/guides/intermittent-spare-parts-forecasting.html`.
- Reference: `/reference/intermittent-demand-methods.html`.
- Shared implementation: `/assets/js/intermittent-demand-tools.js` contains bounded parsing, deterministic methods, validation, insufficient-data states, result interpretation, Reset, and Copy. It exposes pure functions for independent Node fixtures while remaining a browser IIFE.
- Integration: Tools hub category 07, Guides hub, Reference hub, breadcrumbs, related-page links, `sitemap.xml`, and `llms.txt`. The new hub links the existing MRO workbench and explicitly keeps stocking decisions separate.
- Protected scope: no homepage, directory badge, logo, favicon, palette, shared CSS, existing calculation formula, CNAME, GA4 ID, existing URL, or unrelated production page was changed.
- ADI/CV² uses population variance of nonzero sizes and declared 1.32/0.49 classification conventions. These describe a sample and do not auto-select a model or policy.
- Croston initializes the first nonzero size and the interval from the series start; SBA applies `(1 − α/2)`; TSB updates occurrence probability every period. All are level estimates without prediction intervals.
- The rolling comparator uses expanding, one-step-ahead origins and reports MAE and mean signed error. It does not optimize parameters, encode asymmetric inventory cost, or prove a universal winner.
- Censoring output never imputes lost demand. FVA is baseline MAE minus final MAE and is also reported on changed periods. TSB decay never declares obsolescence. No tool produces a reorder, safety-stock, service-level, critical-spare, or disposal decision.

### Functional, integration, regression, and release QA

- `tools/intermittent-demand-qa.mjs` independently covers series delimiters, retained zeroes, negative/NaN/Infinity/short rejection, insufficient nonzero classification, known ADI/CV², known Croston/SBA/TSB fixtures, invalid smoothing/all-zero history, 12 rolling origins and finite metrics, invalid train window, censoring flags/ambiguous zeroes/longest run, invalid flags, positive/negative/tied FVA, no-override state, page content hooks, and Reset controls. All five tools pass.
- Existing calculator regression remains isolated: `tools/calculator-qa.mjs` filters the 42 `data-calc` engine pages and all 42 pass initialization, normal/zero/extreme values, required units, formula fixtures, guards, Reset, and content coverage. The new table-driven forecast calculator is covered by its dedicated method suite.
- Static integration currently passes: `tools/final-site-qa.mjs` scans 97 public / 96 indexable / 96 sitemap URLs and passes structure/nesting, links, orphans, duplicate IDs, unique title/meta, canonical, robots, OG, JSON-LD, partials, sitemap, robots.txt, `llms.txt`, CNAME, GA4, and favicon paths. `tools/qa-check.mjs` passes all 96 indexable pages. JavaScript syntax passes.
- Browser QA covered 12 pages × 6 required viewports = 72 render combinations at 1440, 1280, 1024, 900, 768, and 390px: the new Hub, all five Tools, new Guide, new Reference, Tools hub, MRO hub, existing Spare-Parts Reorder Point calculator, and existing Intermittent Fault Pattern Analyzer. Every combination had one H1, loaded header/footer, breadcrumbs, no shell overlap, and zero page-level/result-panel horizontal overflow. Tool pages retained forms, labels, inputs, buttons, initialized results, tables, Formula/Method content, cards, and responsive stacking.
- Browser functional states passed 16 cases: insufficient nonzero classification, negative demand, all five Reset paths, zero smoothing, fractional horizon, all-zero forecast history, invalid backtest window, NaN series, no-stockout branch, invalid censoring flag, no-override FVA, negative FVA input, and repeated normal generation. Maximum/long-output tests passed at 390px for 240-period classification/forecast/backtest, 60-period horizon, 120 censoring rows, and 120 FVA rows with no clipping or overflow.
- Visual inspection passed at 1440px for the new Hub, 768px for the Croston/SBA/TSB tool, and 390px for the FVA Auditor. The 390px navigation retains the existing intentional internally scrollable track without page-level overflow. Browser console warnings/errors: 0. The temporary viewport override was reset after testing.
- Final inventory: 97 public HTML pages; 96 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 14 non-engine interactive workflow tools; 15 Guide HTML pages including the hub; 11 Reference HTML pages including the hub.
- Remaining HIGH risk: 0 introduced.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management in opt-in jurisdictions; unchanged.
- Remaining LOW risk: demand was validated qualitatively without paid keyword-volume data; fast-moving tool SERPs should be rechecked; short sparse histories produce unstable model rankings; ADI/CV² thresholds and smoothing inputs are conventions/assumptions; the tools do not estimate uncertainty or stock policy.
- Future reconsideration: add multi-SKU CSV only if usage/search evidence shows repeated need and privacy/export QA can be maintained; add lead-time or inventory simulation only if it remains distinct from existing MRO formulas and has a defensible public source; reconsider rejected supplier/cycle-count clusters only if integrated free alternatives disappear or first-party query evidence reveals an unserved narrower intent.
- Implementation commit: `795d99129ab6aae67cb1044def28560b971444f2` (`Build intermittent spare parts forecast governance cluster`). It was pushed to `main`; the public Hub at `https://reliabilitybench.com/tools/intermittent-spare-parts-forecasting/` returned the expected title, H1, and five tool links with zero browser console warnings/errors. The documentation verification commit containing this final note is reported in the task result; local/fetched/actual-remote equality, ahead/behind `0/0`, and clean state are reverified after its push.

## 2026-09-01 — Equipment Operating Profile Analysis workflow cluster (GO)

### Safe start, inventory, and exclusion boundary

- Work began only after verifying branch `main`, target remote `https://github.com/canghun13/reliabilitybench.git`, and a clean synchronized checkout. Local `HEAD`, fetched `origin/main`, and the actual remote `main` were all `c205347343e3a71f961f87c14ab804aebf6724ba`; ahead/behind was `0/0`.
- Starting inventory: 97 public HTML pages; 96 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 14 non-engine workflow tools; 15 Guide HTML pages including the hub; 11 Reference HTML pages including the hub.
- The complete prior handover was read before ideation. The protected/excluded family set comprised 87 distinct families or groups: basic and system reliability; availability/OEE; Weibull/life; economics; MRO replenishment; maintenance planning; reliability growth; ALT; CMMS data readiness; intermittent fault/NFF; intermittent spare-parts forecast governance; reliability demonstration; FMEA/criticality; critical and repairable spares; maintainability; reliability allocation; PM/CBM interval setting; rotating-equipment diagnostics; RUL; warranty; bearing selection/lubrication; repairable-system degradation/bad actors; fault trees; variable-amplitude fatigue; oil analysis; fleet renewal; acceptance sampling/commissioning; post-maintenance equipment verification; compressed air; corrosion; heat-exchanger fouling; calibration; FRACAS; alarm management; first-time-fix; preservation; shift handover; competency; technical documents; maintenance-induced failures; temporary repair; configuration; BOM/applicability; tool/FME accountability; evidence custody; contractor handover; supplier delivery; repair-vendor performance; cycle counting; inventory aging; shelf life; PO promise bias; repair queue; returnable cores; SLA review; consignment; VMI; slotting; kit completeness; cannibalization; consumables variance; expedite triage; quote/invoice variance; RTV aging; quarantine; budget phasing; overtime/fatigue; on-call coverage; permit/isolation; outage workfront; shutdown scope churn; freight trade-offs; reservation conflicts; priority consistency; autonomous-maintenance routes; inspection route balancing; decommissioning; temporary utilities; emergency caches; lead-time data quality; unit-of-measure errors; three-way match; MOQ/pack rounding; issue/return reconciliation; supplier documents; and maintenance staffing/workload.
- Current public evidence used in screening included the U.S. DOE *Energy Information Handbook* for load histograms and interval-to-hours conversion (`https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/energy-information-handbook.pdf`), Siemens PumpMon documentation for load-distribution histograms (`https://cache.industry.siemens.com/dl/files/161/42460161/att_1302680/v1/42460161_PumpMonitoring_PCS_7_V100_DOC_V4_0_en.pdf`), and Rockwell Automation rate-of-change documentation (`https://literature.rockwellautomation.com/idc/groups/literature/documents/rm/1756-rm006_-en-p.pdf` and `https://www.rockwellautomation.com/en-nl/docs/factorytalk-optix/1-03/contents-ditamap/developing-solutions/object-and-variable-references/ftoptix-alarm/objecttypes/exclusiverateofchangealarmcontroller.html`). Competitor/gap checks included Plotlad, Timeseer, ThresholdIQ, dataPARC, INL/RADS, OverrunShield, RiskForesight, iFactory, Accevo, BatteryDAQ, and a current Excel/VBA event-log example. Demand was assessed qualitatively from repeated current intent and long-tail result coverage; no paid keyword-volume claim is made.

### Broad discovery — 48 genuinely new candidate families

1. **Equipment operating profile analysis.** Reliability/operations engineers repeatedly reconstruct state time, time-at-load, threshold exposure, and change rates from exported logs; queries split into `machine runtime from event log`, `equipment load profile histogram`, `threshold exceedance duration`, and `rate of change calculator`. Four independent browser tools are defensible and recur after each campaign; overlap with OEE is only downstream. Demand and public sources are strong, competition is fragmented across Excel, OEM features, and historian suites, and local static processing is strong: **advance**.
2. **Industrial sensor time-series quality control.** Controls/data engineers screen gaps, duplicate timestamps, flatlines, spikes, and paired-sensor disagreement before analysis; five possible tools recur with each export. Existing CMMS readiness is adjacent but not algorithmically identical. Demand is strong, yet Plotlad, Timeseer, and ThresholdIQ expose an increasingly complete gap/QC/anomaly suite; static feasibility is strong but suite differentiation is weak: **shortlist, then NO-GO**.
3. **Maintenance event timeline reconstruction.** Planners reconcile notification, dispatch, access, active work, waits, test, and return-to-service timestamps; `maintenance timeline template`, `work order elapsed time breakdown`, and `repair delay analysis` show recurring intent. Four potential tools—event-order validator, phase-duration builder, missing-event auditor, and multi-case comparator—are possible, but outputs partially recreate protected maintenance-planning/MTTR and delay workflows. Static fit is strong, competition moderate, distinctness insufficient: **shortlist, then NO-GO**.
4. **Cross-system clock-offset alignment.** Reliability analysts align PLC, historian, CMMS, and operator logs using matched anchors; queries include `align timestamps from two logs`, `clock offset event logs`, and `SCADA CMMS time mismatch`. Three strong tools and one weaker visualization are possible; repeat value exists in investigations. Demand is niche, browser math is feasible, but authoritative universal alignment rules and a fourth decision are weak: **reject**.
5. **Failure-event burstiness and seasonality.** Reliability engineers compare event spacing, dispersion, runs, and period concentration to decide whether aggregate rate hides structure. Four statistical views are feasible and repeated by asset/period, with low direct overlap. Generic statistical tools are abundant, reliability-specific query demand is only moderate, and small-sample interpretation needs more inference than the site should automate: **shortlist, then NO-GO**.
6. **Operating-mode-stratified failure comparison.** Engineers compare event rates across startup, steady, idle, cleaning, or product modes. Rate normalization, risk ratio, exposure balance, and small-count screen could form four tools; the workflow repeats. It partly overlaps existing failure-rate calculators and requires reliable mode exposure joins, while SERP demand is diffuse: **reject**.
7. **Fleet exposure comparability audit.** Fleet analysts test whether assets have comparable hours, starts, load, age, and environment before ranking failures. Four screens are possible and useful each review cycle. It is close to reliability data-readiness/allocation work, has weak direct search demand, and safe weighting is context-specific despite static feasibility: **reject**.
8. **Environment/event association analysis.** Engineers compare failures with temperature, humidity, vibration, weather, or process bands. Contingency tables, exposure-normalized rates, lag windows, and matched-period comparisons are technically possible. The workflow often depends on joined/live data and causal interpretation; generic analytics competition is strong and the tool-count shares one dataset: **reject**.
9. **Standby demand-event reliability review.** Safety/reliability teams review demands, failure-to-start, failure-to-run, run duration, and unavailable-on-demand observations. Four calculations recur after proof tests and real demands, backed by NRC/INL materials. It strongly overlaps existing availability/system reliability and the previously rejected failure-finding interval family, while the INL/RADS public calculator is a strong alternative: **shortlist/deep, NO-GO**.
10. **Duty/standby runtime equalization.** Operators compare lead/lag unit hours, starts, imbalance, and rotation compliance; four candidate outputs recur daily or weekly. Current SCADA and Siemens content confirms the workflow. However, the tools are mostly views of one control policy, thresholds are site/OEM-specific, and overlap with operating profiles is high: **shortlist, NO-GO**.
11. **Redundant-unit start-sequence review.** Controls engineers audit command-to-start delays, sequence order, failed starts, and load pickup across redundant units. Static parsing is possible and the workflow repeats after tests. Search demand is narrow, data formats vary, and fewer than four independent decisions exist without duplicating standby reliability: **reject**.
12. **Backup-power autonomy and resupply planning.** Facility teams calculate load-weighted autonomy, fuel burn, reserve margin, and delivery timing. Recurring readiness reviews and several long tails exist. It overlaps existing reliability/economics and previously screened emergency-cache work; generator/UPS ratings, derating, code, and safety rules are equipment-specific, so a universal suite is unsafe: **shortlist, NO-GO**.
13. **Stationary-battery service-test analytics.** Electrical reliability teams compare cell voltage, internal resistance, discharge curves, and weak-cell spread after tests. Four analytical views recur, and BatteryDAQ validates commercial demand. Exact interpretation depends on battery chemistry, OEM criteria, test equipment, temperature correction, and standards; integrated hardware/database competition is strong: **shortlist/deep, NO-GO**.
14. **Generator load-bank event analysis.** Facility engineers review step response, frequency/voltage recovery, load acceptance, and sustained-load stability after a load-bank test. Static CSV analysis is possible. Demand is moderate but limits are OEM/code/test-procedure specific, live waveform handling matters, and four independent decisions are difficult: **reject**.
15. **UPS load-step/autonomy test comparison.** Electrical teams compare load steps, voltage response, runtime, recharge, and battery reserve across periodic tests. The workflow repeats, but ratings, topology, battery model, and manufacturer thresholds dominate; strong vendor tools and fewer than four safe generic decisions make this unsuitable: **reject**.
16. **Motor-start event dynamics.** Reliability/controls engineers measure start duration, peak current, acceleration consistency, and failed starts. Demand is real and repeatable, yet waveform sampling, protection settings, voltage dip, and motor/load/OEM context are essential. Static pasted summaries would be materially weaker than existing motor-analysis products: **reject**.
17. **Valve/actuator stroke performance.** Maintenance teams compare travel time, signature shape, dead time, overshoot, and seat response after tests. Four analytical views are conceivable and recurring. Search intent is substantial but dominated by valve-diagnostic platforms; data formats and acceptance limits are OEM/procedure-specific, with safety implications: **shortlist, NO-GO**.
18. **Pump operating-point dispersion.** Engineers compare flow/head/power points to a declared reference curve and review operating-band dispersion. Browser calculations are feasible, but the family approaches protected rotating-equipment diagnostics and pump selection; curves and limits are proprietary/site-specific. Direct demand exists but competition and overlap are high: **reject**.
19. **Hydraulic-actuator drift/leak screening.** Maintenance teams review pressure decay, positional drift, cycle consistency, and leakage observations. The workflow repeats after tests and four screens are possible. Safety, temperature/viscosity, test setup, and OEM limits prevent a reliable universal interpretation; search demand is fragmented: **reject**.
20. **Cooling-tower approach/range trending.** Facility engineers normalize approach/range by wet-bulb and compare cell performance. Several calculators exist, but this is energy/HVAC performance rather than a distinct reliability workflow; weather accuracy, design curves, and commercial tools narrow the gap. Static fit is moderate: **reject**.
21. **Chiller load-normalized performance.** Energy/facility teams compare kW/ton, part-load bins, starts, and temperature lift. Demand and repeat use are strong, but calculators and building analytics are mature and the subject is energy optimization. It would dilute reliability-site scope and needs plant-specific data quality: **reject**.
22. **Boiler cycling and short-cycle analysis.** Operators quantify starts, firing duration, off-time, and short-cycle concentration. Four views can be built from event logs and repeat weekly. It overlaps operating-profile state analysis, while safe short-cycle thresholds depend on boiler/control/OEM context; retain as a use case, not a cluster: **reject**.
23. **Steam-trap survey loss prioritization.** Energy/maintenance teams combine survey status, pressure, orifice assumptions, and operating hours. Demand is recurring, but loss estimates are already available in many energy calculators and depend on test classification and steam properties. It overlaps economics and is not four independent tools: **reject**.
24. **Machine microstop analytics.** Production/reliability teams extract short stops, rank duration/frequency, compare shifts/states, and study recovery patterns. Demand is strong and recurring. iFactory, Accevo, and other PLC/OEE suites are mature; value depends on live capture, and a static pasted-log suite overlaps OEE/downtime and offers views rather than independent decisions: **shortlist/deep, NO-GO**.
25. **Starved/blocked line-state analysis.** Production engineers compare blocked, starved, running, and fault durations to locate line constraints. Repeat value is high but data comes from PLC/MES state models; integrated line-balancing/OEE tools dominate. Outputs are derivatives of the proposed state-log analyzer and fewer than four independent tools: **reject**.
26. **Production startup/ramp-loss analysis.** Operations teams measure time to first good unit, ramp rate, startup scrap, and stable-output delay. Demand exists by campaign, but definitions are process-specific and it overlaps OEE/changeover/quality systems. Static calculations are possible but universal decision rules are weak: **reject**.
27. **Changeover-duration variability.** Lean/maintenance teams compare planned versus actual changeovers, step times, dispersion, and outliers. Strong recurring intent exists, but SMED templates and generic statistical tools are abundant; it overlaps planning/OEE and the four outputs share one duration dataset: **reject**.
28. **Machine cycle-time stability.** Production engineers analyze median/percentile cycle time, drift, outliers, and state segmentation. Static analysis and repeat demand are strong. Generic SPC/OEE products are mature and this is closer to manufacturing quality than reliability; differentiation is insufficient: **reject**.
29. **Planned/unplanned stop-boundary audit.** Reliability teams reconcile stop reason, schedule inclusion, and availability/OEE classification. It is a useful recurring audit, but directly overlaps the existing OEE/availability definitions and needs local reason-code governance rather than new math. At most three independent tools: **reject**.
30. **Maintenance job-duration distribution calibration.** Planners compare estimated and actual task durations, estimate percentiles, and segment repeat jobs. Demand is strong but this is protected maintenance-planning/staffing territory. Generic duration statistics are abundant, and schedule decisions require local constraints: **reject**.
31. **Work-window schedule uncertainty simulation.** Outage/planning teams seek P50/P80 duration, critical-path uncertainty, and overrun probability. Recurring demand and long tails are strong, with four possible outputs. OverrunShield and RiskForesight already offer free Monte Carlo tools; the family overlaps maintenance planning, and all tools share the same activity network: **shortlist/deep, NO-GO**.
32. **Job-step bottleneck variability.** Supervisors compare step duration, queue time, coefficient of variation, and contribution to job delay. It recurs for standardized work, but overlaps job-duration and maintenance-delay decomposition. Direct search demand and authoritative maintenance-specific guidance are moderate: **reject**.
33. **Maintenance delay-category decomposition.** Planners allocate calendar time to access, permit, parts, labor, vendor, and technical waits. Strong practical value exists, but it is adjacent to protected MTTR/planning and requires local taxonomy. The candidate tools are mainly multiple views of one timeline: **reject**.
34. **Work-pack dependency sequence validation.** Outage teams detect impossible ordering, missing predecessors, loops, and unreachable milestones. Static graph checks are feasible and useful. Generic project-management/CPM tools are mature, maintenance-specific demand is weak, and this family overlaps planning: **reject**.
35. **Maintenance-window collision checking.** Schedulers identify shared crew, isolation, crane, area, and equipment conflicts across jobs. Repeat value is high, but the workflow needs persistent calendars, resource data, and site constraints. A static no-database version would be too limited and overlaps existing schedulers: **reject**.
36. **Inspection measurement agreement.** QA/reliability teams compare paired gauges, inspectors, or methods using difference, bias, limits, and repeatability screens. Demand and public statistical methods are strong. Bland–Altman and generic agreement calculators are mature, the site lacks a unique reliability gap, and four tools risk fragmenting one study: **shortlist/deep, NO-GO**.
37. **Categorical finding inter-rater consistency.** Inspection teams compare pass/fail or defect-category assignments with agreement and kappa. Static feasibility and repeat use are strong, but numerous statistical calculators exist and correct prevalence/multirater interpretation is nuanced. It is a quality-method cluster with weak site differentiation: **reject**.
38. **Inspection grid coverage analysis.** Integrity teams audit planned versus completed points, repeated locations, spatial gaps, and missing zones. Static CSV/grid tools are possible, yet value depends on drawings, coordinates, and inspection strategy. It approaches NDT/integrity programs and lacks broad direct search demand: **reject**.
39. **Measurement resolution-to-tolerance screening.** Metrology users compare instrument resolution, tolerance, uncertainty, and guard bands. Demand is established, but calibration/metrology was already excluded and standards/procedure requirements are high. Strong existing calculators and paid standards eliminate the gap: **reject**.
40. **NDT indication paired comparison.** Inspectors compare indication position/size/amplitude before and after or between methods. Repeat value exists, but matching logic, modality, calibration, probability of detection, and acceptance criteria are specialized. Static generic outputs would risk unsafe interpretation: **reject**.
41. **Infrared measurement sensitivity review.** Thermography users test emissivity, reflected temperature, distance, and repeat-measurement sensitivity. Many vendor calculators exist and interpretation depends on camera, surface, geometry, and procedure. It overlaps excluded diagnostics and cannot safely support four independent decisions: **reject**.
42. **Lubricant consumption/leakage normalization.** Maintenance teams normalize top-up volume by hours, output, sump size, and asset, then compare trend. Repeat value is plausible, but it overlaps lubrication/oil families and often lacks trustworthy issue records. Three basic ratios plus a context-dependent flag do not meet the tool gate: **reject**.
43. **Seal-support flow/pressure balance review.** Rotating-equipment teams compare supply/return flow, differential pressure, temperature, and stability. Demand is specialized and data interpretation follows seal plan/OEM limits. It overlaps rotating diagnostics and is unsafe as a universal static suite: **reject**.
44. **Fleet utilization/load balancing.** Fleet managers compare hours, starts, work count, and weighted load to allocate future work. Repeat demand is strong, but it overlaps operating profiles, staffing, and fleet-renewal work. Weighting and allocation decisions are local, while commercial fleet platforms are mature: **reject**.
45. **Reliability observation-window completeness.** Analysts audit left/right censoring, missing exposure, inactive periods, and unfinished events before rate estimation. It has real analytical value and static feasibility. Direct demand is niche, it overlaps CMMS/reliability-data readiness, and four standalone user intents are weak: **reject**.
46. **Repeated operating-scenario comparison.** Test/commissioning teams compare response metrics across nominally repeated runs. General paired statistics, curve comparison, and normalization are possible, but this becomes a generic data-analysis workbench and may approach protected commissioning. Competition is strong: **reject**.
47. **Field-event spatial clustering.** Reliability teams map failure/event concentration by site, line, or area. Demand exists in asset fleets, but coordinate privacy, mapping, persistent datasets, and spatial-statistical interpretation reduce static fit. Four decisions are not defensible without a broader GIS product: **reject**.
48. **Pre/post operating-exposure comparison.** Engineers compare state share, load bands, excursions, and change rates before and after a change. It repeats after modifications, but these are comparison modes of the selected operating-profile tools rather than a separate family. Preserve as a future enhancement only if paired-export demand emerges: **reject as independent cluster**.

### Twelve-family shortlist

| Rank | Family | Demand and long-tail | Competition and independent tools | Repeat use / overlap / static fit | Weakness and result |
|---:|---|---|---|---|---|
| 1 | Equipment operating profile analysis | Strong qualitative demand across runtime, event-log, load-histogram, threshold-duration, and rate-of-change intents | Fragmented Excel/OEM/historian/one-purpose tools; four independent decisions | Repeated per asset/campaign; low overlap; excellent local-browser fit | Requires explicit timestamp/load conventions; **deep / GO** |
| 2 | Industrial sensor time-series QC | Strong gap, flatline, spike, drift, duplicate, and sensor-check queries | At least five tools, but Plotlad/Timeseer/ThresholdIQ already integrate much of the workflow | Repeated per export; low-partial readiness overlap; excellent static fit | Suite-level gap too narrow; **deep / NO-GO** |
| 3 | Standby demand-event reliability | Strong failure-to-start/run and demand/proof-test intent | Four calculations, but INL/RADS is a strong public alternative | Recurring after tests/demands; strong reliability/availability overlap; static fit good | Fails distinctness and competition gates; **deep / NO-GO** |
| 4 | Machine microstop analytics | Strong microstop, short-stop, downtime-Pareto, and OEE intent | Four views possible; mature iFactory/Accevo/PLC-OEE suites | Continuous recurrence; strong OEE adjacency; static log fit only moderate | Real value needs live capture; **deep / NO-GO** |
| 5 | Work-window schedule uncertainty | Strong P50/P80, Monte Carlo, schedule-overrun searches | Four outputs, but OverrunShield/RiskForesight and generic tools are strong | Repeated per plan; overlaps maintenance planning; static simulation feasible | One shared network and mature free alternatives; **deep / NO-GO** |
| 6 | Maintenance event timeline reconstruction | Strong practical need and several elapsed-time/delay long tails | Four parsing/audit tools possible; templates and CMMS reports compete | Repeated per event; partial MTTR/planning overlap; static fit strong | Too much output overlap; **NO-GO** |
| 7 | Duty/standby runtime equalization | Moderate-strong lead/lag and run-hour equalization intent | Three strong metrics plus a policy audit; SCADA/control products compete | Daily/weekly; overlaps selected family; static fit good | Tool independence and universal thresholds weak; **NO-GO** |
| 8 | Stationary-battery service-test analytics | Strong cell-voltage/resistance/discharge-test intent | Four views; BatteryDAQ and hardware-linked suites compete | Periodic tests; low direct site overlap; static data processing feasible | OEM/chemistry/standard dependence; **NO-GO** |
| 9 | Inspection measurement agreement | Strong paired-method/bias/agreement intent | Several methods, but many mature Bland–Altman/statistics calculators | Repeated studies; low overlap; excellent static fit | Generic statistics, weak site-specific gap; **NO-GO** |
| 10 | Backup-power autonomy/readiness | Strong runtime, generator fuel, UPS autonomy, reserve intent | Four calculators conceivable; many vendor/engineering alternatives | Periodic readiness; reliability/economics adjacency; static fit moderate | Ratings, derating, code, and safety constraints; **NO-GO** |
| 11 | Failure-event burstiness/seasonality | Moderate dispersion/seasonality/clustering intent | Four statistics possible; generic analytics competition strong | Repeated monthly/quarterly; low overlap; static fit strong | Niche direct demand and small-sample inference; **NO-GO** |
| 12 | Valve/actuator stroke performance | Strong stroke-time/signature/diagnostic intent | Four measures possible; mature diagnostic platforms | Periodic proof/maintenance tests; diagnostics overlap; static fit moderate | Proprietary formats and safety/OEM criteria; **NO-GO** |

### Deep candidate 1 — Equipment operating profile analysis

- **Primary users and workflow:** reliability engineers, maintenance analysts, controls engineers, and operations teams reconstruct how equipment actually spent an observed window before comparing failure, loss, or maintenance outcomes.
- **Recurring search intents:** `machine runtime from event log`, `start stop time Excel`, `equipment load profile histogram`, `hours by load band`, `threshold exceedance duration`, `time above limit`, `process variable rate of change`, and `rate of change alarm calculation` are distinct long tails rather than synonyms for one calculator.
- **Demand evidence:** the DOE handbook describes load histograms as observation count multiplied by measurement interval; Siemens PumpMon exposes operating-hours-by-load-band output; Rockwell documents a rate computed over an evaluation period with positive and negative limits. This is durable operational work, not a one-time design lookup.
- **Current alternatives:** Excel/VBA examples reconstruct starts/stops (`https://sitestory.dk/excel_vba/stop-start-times.htm`); Plotlad (`https://www.plotlad.com/`) provides local sensor gap/QC and threshold work; dataPARC (`https://www.dataparc.com/operating-envelopes/`) and OEM/historian products provide broader connected environments. No reviewed free, no-login, static reliability/maintenance suite joined state reconstruction, load exposure, excursion duration, and rate-of-change screening with explicit boundaries.
- **Four independent tools:** state-log reconstruction answers *how long and how many transitions*; load-profile binning answers *where equal-interval load exposure accumulated*; threshold analysis answers *how long and how often readings were outside user-declared bounds*; rate-of-change screening answers *which adjacent changes crossed user-declared rise/fall magnitudes*. Inputs, calculations, outputs, and next decisions differ.
- **Repeat value / overlap:** every new campaign, asset export, commissioning review, or post-change check can be rerun. Existing Operational Availability and OEE use a separately defined scheduled-time/production denominator; existing condition/RUL pages do not reconstruct these profiles. Overlap is therefore low and downstream only.
- **Source/data/static safety:** authoritative public methods are sufficient; all values stay in the browser; no API, account, database, paid standard, live price, or proprietary benchmark is required. User-declared thresholds are observations, not safety or alarm settings.
- **Score:** **91/100** — demand 23/25; SERP gap 18/20; tool independence 19/20; repeat use 9/10; non-overlap 9/10; source/data/static safety 9/10; site fit 4/5.
- **Decision:** **GO**.

### Deep candidate 2 — Industrial sensor time-series quality control

- **Workflow / tools:** data and controls engineers repeat gap/duplicate-time, flatline, spike, drift, and paired-sensor screens before analysis; five independently named checks are technically feasible.
- **Demand / alternatives:** strong qualitative query coverage, but Plotlad already offers a browser-local, no-upload time-series workbench with gap/QC and threshold functions; Timeseer (`https://www.timeseer.ai/platform`) explicitly detects flatlines, spikes, and drifts; ThresholdIQ (`https://thresholdiq.app/manufacturing/`) offers local industrial anomaly workflows.
- **Overlap / safety / static:** low algorithmic overlap but partial conceptual overlap with CMMS data readiness. Static math and user exports are safe; public definitions exist.
- **Score:** **82/100**.
- **Decision:** **NO-GO** because Hard Gates 9 and 10 fail: the current integrated/free gap and reason to visit are not strong enough.

### Deep candidate 3 — Standby demand-event reliability review

- **Workflow / tools:** engineers review demand counts, failure-to-start, failure-to-run, run exposure, observed unavailability, and uncertainty after proof tests and real demands. Demand-event classification, FTS/FTR estimation, demand unavailability, and evidence/confidence review could be separate calculations.
- **Evidence / alternatives:** NRC/INL materials distinguish demand and run failure modes, and the public INL/RADS Reliability Calculator (`https://rads.inl.gov/Pages/AboutHTMLFiles/Reliability%20Calculator.htm`) is a strong direct alternative.
- **Overlap / safety:** strong overlap with existing system reliability/availability pages and the previously rejected failure-finding/PM-interval family. Sparse safety-system data require careful uncertainty and regulatory context even when static math is possible.
- **Score:** **78/100**.
- **Decision:** **NO-GO** on Hard Gates 1, 2, 8, 9, and 10.

### Deep candidate 4 — Machine microstop analytics

- **Workflow / tools:** manufacturers extract short events, compare count versus duration Pareto, stratify by state/shift, and review recovery sequences. These analyses repeat continuously.
- **Demand / alternatives:** current iFactory (`https://ifactoryapp.com/industries/manufacturing-plant/manufacturing-downtime-tracking-analysis-software`) and Accevo (`https://accevo.com/products/oee-performance-monitoring/`) materials show strong commercial demand and integrated OEE/microstop capture.
- **Overlap / static:** strong OEE/downtime adjacency. A pasted-log browser version is feasible, but the four proposed tools are mostly views of a single event set and are materially weaker than automatic PLC/MES capture.
- **Score:** **76/100**.
- **Decision:** **NO-GO** on Hard Gates 6, 7, 8, 9, and 10.

### Deep candidate 5 — Maintenance work-window schedule uncertainty

- **Workflow / tools:** planners seek P50/P80 completion, criticality sensitivity, overrun probability, and contingency comparisons for a work window. The decision repeats per outage or shutdown plan.
- **Demand / alternatives:** current free tools such as OverrunShield (`https://overrunshield.com/risk-assessment/`) and RiskForesight (`https://riskforesight.app/`) already provide schedule Monte Carlo/risk analysis alongside many commercial project-risk products.
- **Overlap / static:** simulation is possible in browser, but all outputs depend on one activity network, source/accuracy burden rises with correlation assumptions, and the family overlaps existing maintenance planning.
- **Score:** **73/100**.
- **Decision:** **NO-GO** on Hard Gates 6, 7, 8, 9, and 10.

### GO hard-gate audit

The selected family passes all 14 required gates: (1) genuinely new observed-operating-profile workflow; (2) not a renamed historical family; (3) repeated current search demand; (4) at least four distinct long-tail groups; (5) recurring value per export/campaign; (6) four strong tools; (7) independent input/question/output/decision for every tool; (8) no strong existing-site overlap; (9) a suite-level SERP gap despite component competition; (10) clear no-login, private, transparent, reliability-specific reason to visit; (11) authoritative public formulas/procedures; (12) no paid/live/proprietary dependency; (13) deterministic static-browser feasibility; and (14) a natural Hub + four Tools + Guide + Reference architecture.

### Pre-implementation contracts

1. **Machine State Log Analyzer** — `/tools/machine-state-log-analyzer.html`; analyzer; query `machine runtime from event log`; inputs 3–240 chronological `timestamp | state` rows; validates parseable strictly increasing timestamps; assigns each state to the next timestamp, leaves the final state open, normalizes case only, and counts state changes plus entries/exits from `RUNNING`; outputs state hours/share and transition ledger; decision: repair event definitions or pass the reconstructed window to downstream availability work; independent because it uses categorical change events.
2. **Equipment Load Profile Analyzer** — `/tools/equipment-load-profile-analyzer.html`; histogram calculator; query `equipment load profile histogram`; inputs 6–240 equally spaced load percentages plus a positive interval up to 1,440 minutes; validates 0–200% values; bins idle, each 10%-wide band, and above 100%, with hours = count × interval ÷ 60; outputs observed duration, mean, peak, idle time, and band table; decision: choose representative operating bands or investigate unexpected exposure; independent because it uses regular numeric samples, not state events or thresholds.
3. **Threshold Excursion Duration Analyzer** — `/tools/threshold-excursion-duration-analyzer.html`; duration/event analyzer; query `time above threshold calculator`; inputs 3–240 chronological `timestamp | value` rows and user-declared lower/upper bounds; validates lower < upper and strictly increasing time; uses a transparent left-hold convention from each reading to the next, assigns below/inside/above duration, and groups consecutive same-zone excursions; outputs duration share and event ledger; decision: inspect raw records and local limits; independent because it measures bounded exposure and never configures an alarm.
4. **Process Variable Rate-of-Change Screener** — `/tools/process-variable-rate-of-change-screener.html`; adjacent-change screener; query `process variable rate of change calculator`; inputs 3–240 chronological readings, positive user-declared rise/fall magnitudes, and a positive time base; computes `(current − previous) ÷ elapsed hours × time base`, reports maximum rise/fall, and lists crossings; decision: review timestamp resolution, raw signals, and the operating context; independent because it measures slope between readings, not value duration.

All four contracts prohibit setting operating/safety/OEM limits, diagnosing faults, estimating remaining life, configuring alarms, authorizing continued operation, or replacing historian/controls review.

### Implemented cluster and method boundaries

- Hub: `/tools/equipment-operating-profile-analysis/`.
- Four tools: `/tools/machine-state-log-analyzer.html`; `/tools/equipment-load-profile-analyzer.html`; `/tools/threshold-excursion-duration-analyzer.html`; `/tools/process-variable-rate-of-change-screener.html`.
- Guide: `/guides/equipment-operating-profile-analysis.html`.
- Reference: `/reference/operating-profile-analysis-methods.html`.
- Shared deterministic implementation: `/assets/js/operating-profile-tools.js`; dedicated fixture/content suite: `/tools/operating-profile-qa.mjs`.
- Integration: Tools hub category 08, Guides hub, Reference hub, breadcrumbs, related links, `sitemap.xml`, and `llms.txt`.
- Protected scope: homepage, directory badge, logo, favicon, palette, shared CSS, existing formulas, CNAME, GA4 ID, existing URLs, and unrelated production pages were unchanged.

### Functional, integration, regression, browser, and production QA

- JavaScript syntax and whitespace checks pass: `node --check assets/js/operating-profile-tools.js` and `git diff --check`.
- Dedicated operating-profile QA passes all four tools: parser bounds/delimiters/order, known state-duration and transition fixture, known load bins/hours, threshold left-hold duration/events, rate normalization/crossings, invalid inputs, content hooks, and Reset controls.
- Protected regressions pass: `tools/intermittent-demand-qa.mjs` passes all five prior workflow tools; `tools/calculator-qa.mjs` passes all 42 calculator-engine pages and formula fixtures.
- Static integration passes: `tools/final-site-qa.mjs` reports 104 public / 103 indexable / 103 sitemap pages and passes structure, links, orphans, duplicate IDs, unique metadata, canonical, robots, OG, JSON-LD, partials, sitemap, `llms.txt`, CNAME, GA4, and favicon checks. `tools/qa-check.mjs` passes all 103 indexable pages.
- Local browser QA covered 10 high-risk/new/integration/regression pages at 1440, 1280, 1024, 900, 768, and 390px: 60 combinations, each with one H1, header/main/footer, breadcrumbs, no overlap, no broken images, and zero page/output horizontal overflow. Visual inspection passed for the hub at 1440px, threshold tool at 768px, and rate-of-change tool at 390px. The narrow navigation preserves the existing intentional internally scrollable track.
- Normal fixtures pass: state log 5 hours / 4 running / 80.0% / 3 starts / 3 exits; load profile 3 hours / mean 45% / idle 0.5 hour / peak 100%; threshold exposure above 1.5 hours / below 1 hour / inside 2 hours / outside 55.6%; rate-of-change maximum rise 32 / maximum fall −40 / two rate events.
- Browser edge/max/repeat states pass at 390px: duplicate timestamp, zero interval, reversed thresholds, and zero rate limit are rejected; all four 240-row maximum cases remain unclipped; long tables cap rendered rows at 20 while retaining the full calculation; repeated runs, all Reset paths, and Copy pass. Browser console warning/error count was 0.
- Implementation commit `80969d7e04acd5e196c7a8251c35bfddef5252c1` (`Build equipment operating profile analysis cluster`) was pushed to `main`. Production HTTPS checks returned 200 with expected content for the Hub, four Tools, Guide, Reference, and sitemap. In the production browser, the state analyzer returned 80.0%, rejected a duplicate timestamp with `CHECK INPUTS`, and restored the sample result after Reset.
- Final inventory before this handover-only commit: 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 18 non-engine interactive workflow tools; 16 Guide HTML pages including the hub; 12 Reference HTML pages including the hub.
- Remaining HIGH risk: 0 introduced.
- Remaining MEDIUM risk: pre-existing immediate GA4 loading may require consent management in opt-in jurisdictions; unchanged.
- Remaining LOW risk: demand was validated qualitatively without paid keyword volume; current SERPs can change; exported timestamps may hide timezone/DST or sampling-quality issues; load samples must be equally spaced; left-hold threshold duration is an explicit approximation; rate-of-change results depend on resolution; user-declared bounds are not safe operating limits.
- Future reconsideration: add paired pre/post comparison only after direct demand appears; add CSV import only if privacy/export QA can remain fully local; add irregular-interval weighted load profiles only with a clearly different decision; reconsider sensor-QC or microstop clusters only if the current integrated/free competitor gap materially changes.
- The documentation verification commit containing this record is reported in the task result. After its push, local `HEAD`, fetched `origin/main`, and actual remote `main` must be equal, ahead/behind must be `0/0`, and the worktree must be clean.

---

## 2026-09-11 — Aggressive new-workflow discovery and live SERP validation (NO-GO)

### Safe start, synchronization, and current inventory

- Target repository: `https://github.com/canghun13/reliabilitybench.git`; branch `main`; the current working directory was verified as the target repository.
- Starting local HEAD: `33dcadda31dfc98ff732aba6d2a94d7c570e17a1`; starting fetched `origin/main` and actual remote main: `b5bf3d3f101a2d39254c0069c9434995e1c526be`.
- The tree was clean and local was four commits behind. `git pull --ff-only origin main` completed before research or editing. A second `git ls-remote` and fetch confirmed local HEAD = `origin/main` = actual remote = `b5bf3d3f101a2d39254c0069c9434995e1c526be`, ahead/behind `0/0`, clean.
- No reset, stash, clean, overwrite checkout, merge, rebase, force push, dependency installation, or modification of user work was used.
- Verified starting inventory: 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 18 non-calculator workflow tools; 16 Guide HTML pages including the hub; 12 Reference HTML pages including the hub.
- Baseline QA passed: `tools/final-site-qa.mjs` 104/103/103; `tools/calculator-qa.mjs` all 42 calculators; `tools/qa-check.mjs` all 103 indexable pages; `tools/intermittent-demand-qa.mjs` all five tools; `tools/operating-profile-qa.mjs` all four tools.

### Complete exclusion boundary

- A normalized extraction of named implemented/researched families in the full handover produced 134 distinct candidate-family names. The foundational calculator groups and the handover's 87-family protected boundary were also applied even when represented as grouped labels rather than individual numbered candidates.
- Protected implemented groups include basic/system reliability; MTBF/MTTR/MTTF/failure rate; availability/OEE; series/parallel/k-out-of-n; Weibull/B10/hazard/expected failures; downtime/economics; MRO replenishment; maintenance planning and scheduling; Reliability Growth/Duane; ALT; CMMS Data Readiness; Intermittent Fault/NFF; Intermittent Spare-Parts Forecast Governance; and Equipment Operating Profile Analysis.
- Protected reviewed groups include reliability demonstration; FMEA/criticality; critical/repairable spares; maintainability; allocation; PM/CBM intervals; rotating diagnostics; RUL; warranty/field returns; bearing selection/lubrication; bad actors; fault trees; variable-amplitude fatigue; oil analysis; fleet renewal; acceptance/commissioning; post-maintenance equipment verification; compressed air; corrosion; heat-exchanger fouling; calibration interval governance; FRACAS; alarms; first-time fix; preservation; shift handover; competency; technical documents; maintenance-induced failure; temporary repair; configuration; BOM/applicability; tool/FME accountability; evidence custody; contractor handover; supplier/vendor/inventory families; industrial sensor QC; standby demand reliability; microstops; and maintenance work-window uncertainty.
- Naming changes, asset substitutions, forward/reverse variants, unit converters, identical scoring, one record split across pages, or reuse of the same operating-profile algorithms were not counted as new families.

### Broad discovery — 48 genuinely new candidate families

Each screen records user/workflow and problem; core intent/long tails; possible tools and honest count; repeat use; overlap; demand/competition; static feasibility; verdict.

1. **Calibration result characterization.** Metrology and maintenance users analyze reference/indication pairs, hysteresis, repeatability, linearity, and as-found/as-left change; intents split across calibration error, hysteresis, linearity, and comparison; four analyzers recur per calibration; NO overlap with interval selection but PARTIAL with the excluded calibration domain; Strong demand / Strong exact free tools; excellent static fit; **shortlist**.
2. **Calibration uncertainty and decision-rule planning.** Lab/reliability users build uncertainty budgets, calculate TUR, guard-band limits, and specific-risk outcomes; four calculators recur per method; PARTIAL calibration adjacency; Strong demand / Strong NIST and free-tool competition; technically static but standards/reporting risk; **shortlist**.
3. **NDE probability-of-detection study analysis.** Inspection engineers validate hit/miss data, fit POD, estimate a90/95, and plan limited-sample studies; four statistical tools recur per procedure qualification; low site overlap; Moderate specialist demand / open-source and NASA alternatives; static math feasible but high statistical burden; **shortlist**.
4. **Electrical insulation-resistance test analysis.** Electrical maintenance users calculate PI/DAR, normalize temperature, compare history, and screen phase spread; four apparent tools recur at outages; PARTIAL diagnostics/RUL overlap; Strong demand / integrated free calculators; static fit good but OEM/standard limits dominate; **shortlist**.
5. **Industrial pressure/tracer leak-test analysis.** Test and field engineers calculate temperature-corrected pressure decay, sensitivity floor, tracer concentration correction, and method conversion; four candidate calculations recur per test; low direct overlap but pressure-decay is adjacent to excluded compressed-air work; Strong demand / many free calculators; static physics possible with narrow assumptions; **shortlist**.
6. **Electronic-component derating review.** Hardware reliability engineers check resistor thermal power, capacitor voltage, semiconductor junction margin, and connector current; four distinct component decisions recur per design revision; low site overlap; Strong demand / fragmented and combined competitors; static fit varies with datasheet curves; **shortlist**.
7. **Environmental chamber profile verification.** Test engineers review ramp, dwell, spatial uniformity, overshoot, and recovery; four analyses recur per test campaign; STRONG algorithmic overlap with Equipment Operating Profile tools and ALT adjacency; Moderate-Strong demand / commercial mapping software; static fit good; **shortlist then reject**.
8. **Industrial power-quality event screening.** Plant electrical engineers review voltage unbalance, THD, sag/swell duration, and event concentration; four calculations recur after surveys; low formula overlap but diagnostics adjacency; Strong demand / saturated free calculators and analyzer software; static summaries feasible; **shortlist**.
9. **Transformer field-test result comparison.** Substation teams compare turns ratio, winding resistance, excitation current, and tap consistency; four measures recur after tests; low direct site overlap; Moderate-Strong demand / tester-vendor software dominates; OEM/vector-group interpretation and safety constrain static fit; **shortlist**.
10. **Circuit-breaker timing and travel analysis.** Electrical maintenance users compare open/close/pole spread, travel, velocity, and first-trip history; four outputs recur after maintenance; diagnostics adjacency; Strong practitioner demand / hardware-coupled vendor suites; generic static interpretation unsafe; **shortlist**.
11. **Protection-relay trip-test verification.** Relay technicians compare pickup, inverse-time points, grading margin, and measured timing error; four calculations recur per test; PARTIAL k-out-of-n/system-protection adjacency only; Strong demand / exact free tools and vendor suites; static formulas feasible but standards/firmware vary; **shortlist**.
12. **Grounding and bonding test-history analysis.** Facility engineers compare fall-of-potential readings, clamp-test history, seasonal variation, and bond continuity; four screens recur; low overlap; Moderate demand / instrument/vendor guidance; safe thresholds are jurisdiction/site dependent; **reject**.
13. **Torque-tool calibration result analysis.** Metrology teams calculate indication error, repeatability, reversibility/hysteresis, and interpolation; four analyses recur for each tool; PARTIAL candidate 1 and calibration exclusion; Moderate-Strong demand / public NPL/PTB methods and calibration software; static fit good but not an independent family after candidate 1; **reject**.
14. **Cleanroom recovery-test analysis.** Facility/validation engineers estimate decay constant, 100:1 recovery, spatial consistency, and repeated-run agreement; four views recur after changes; low site overlap; Moderate specialist demand / exact free calculator and regulated procedures; static fit good but independence weak; **shortlist**.
15. **Analog signal-chain scaling verification.** Controls technicians verify 4–20 mA/raw/EU scaling, endpoint error, live-zero fault zones, and round-trip consistency; four apparent checks recur during loop checks; PARTIAL calibration/commissioning boundaries; Strong demand / exact free workbenches; static fit excellent; **shortlist**.
16. **DAQ channel-to-sensor assignment audit.** Test engineers compare channel IDs, serials, coefficient versions, units, and expected endpoints before acquisition; mapper/checker/comparator/report tools recur per setup; PARTIAL configuration/evidence exclusions; Moderate demand / true value requires persistent controlled metadata; **reject**.
17. **Thermography survey normalization.** Inspectors normalize temperature differences for load, ambient, emissivity, and repeated routes; four screens recur; PARTIAL diagnostics; Strong practice / camera-vendor tools and free radiometric viewers; trustworthy correction is camera/surface specific; **reject**.
18. **Acoustic-emission event screening.** Integrity engineers group hits, amplitude, energy, and location clusters; four analyses recur; PARTIAL NDT/diagnostics; Moderate specialist demand / proprietary acquisition formats; static fit weak without waveform metadata; **reject**.
19. **Ultrasonic weld-indication sizing review.** NDT inspectors compare path, depth, amplitude, and scan-position records; four calculations possible; low basic overlap; Moderate demand / code and equipment dependence; safety and paid-standard gates fail; **reject**.
20. **Radiographic image/film quality review.** NDT users evaluate density, IQI visibility, geometric unsharpness, and exposure records; four checks recur; low site overlap; Moderate demand / specialized software; technique and code requirements prevent universal browser decisions; **reject**.
21. **Magnetic-particle bath control analysis.** NDT supervisors track concentration, contamination, UV checks, and system-performance tests; four checks recur; low overlap; Moderate operational demand / procedure and consumable specifics; persistent log and compliance dominate; **reject**.
22. **Liquid-penetrant process-control analysis.** NDT supervisors review dwell, wash, dryer, developer, and system-performance records; four possible checks; low overlap; Moderate demand / checklist and standard competition; legal/procedural dependence; **reject**.
23. **Pressure-relief-valve bench-test analysis.** Inspection engineers compare set pressure, blowdown, seat leakage, and repeat runs; four metrics recur; low site overlap; Strong industrial need / vendor software and codes; safety-critical and paid-standard rules; **reject**.
24. **Industrial hose proof-test record analysis.** Maintenance teams evaluate pressure hold, elongation, leakage, and retest history; four checks recur; low overlap; Moderate demand / manufacturer and regulatory procedures; unsafe universal thresholds; **reject**.
25. **Fire-pump flow-test curve comparison.** Facility engineers compare churn/rated/150% points, pressure correction, and year-over-year curves; four views recur annually; low site overlap; Strong regulated demand / existing worksheets and code dependence; **reject**.
26. **Sprinkler-impairment duration and restoration review.** Facility teams track impairment windows, compensatory actions, overdue restoration, and recurrence; four views recur; PARTIAL outage/permit workflows; Moderate demand / persistent compliance record required; **reject**.
27. **Emergency-lighting discharge-test analysis.** Facility teams compare duration, voltage decay, failed units, and retest outcome; four screens recur; low overlap; Moderate demand / jurisdiction and battery-system rules; persistent asset records dominate; **reject**.
28. **Fire-damper inspection data analysis.** Facility teams audit completion, closure time, defect categories, and retest recurrence; four views recur; PARTIAL inspection routing/first-time-fix; Moderate demand / code and persistent records; **reject**.
29. **Dust-collector cleaning-cycle analysis.** Plant engineers compare differential-pressure bands, pulse frequency, recovery, and fan-load response; four analyses recur; PARTIAL operating-profile algorithms; Moderate demand / OEM controls dominate; **reject**.
30. **HVAC filter pressure-drop route analysis.** Facility teams normalize pressure drop, hours, airflow, and replacement history; four screens recur; PARTIAL RUL/inspection route; Strong practical demand / equipment curves and BAS software; **reject**.
31. **Refrigerant leak-history normalization.** Facility engineers normalize added mass by charge, time, circuit, and repair; four metrics recur; PARTIAL leak/economics; Moderate-Strong demand / regulatory reporting and persistent system records; **reject**.
32. **Boiler combustion tune verification.** Plant engineers compare O2/CO, excess air, stack loss, and before/after results; four calculators recur; low site overlap; Strong demand / saturated combustion calculators; safety and analyzer-method dependence; **reject**.
33. **Industrial water-chemistry stability review.** Utility engineers chart conductivity, pH, hardness, and excursions; four analyzers recur; STRONG operating-profile/sensor-QC algorithm reuse; Moderate demand / process-specific limits; **reject**.
34. **Gasket compression and flange bolt-up review.** Mechanical engineers calculate target compression, bolt load spread, torque scatter, and sequence completion; four tools conceivable; PARTIAL maintenance verification; Strong need / proprietary gasket and bolting data; safety-critical static rules unavailable; **reject**.
35. **Weld preheat/interpass profile verification.** QA engineers compare logged temperatures, dwell, maximum interpass, and location coverage; four screens recur; STRONG profile-tool reuse; Moderate demand / welding procedure governs decisions; **reject**.
36. **Torque-angle tightening trace analysis.** Assembly reliability teams analyze snug point, slope, final torque/angle, and outlier signatures; four views recur; PARTIAL diagnostics and candidate 13; Strong commercial demand / proprietary controller data; **reject**.
37. **Conveyor-belt splice inspection analysis.** Maintenance teams compare splice geometry, visual findings, elongation, and recurrence; four checks recur; PARTIAL equipment diagnostics; Moderate demand / manufacturer-specific criteria and images; **reject**.
38. **Structural-anchor proof-test result review.** Inspection engineers compare proof load, displacement, hold, and batch variation; four checks recur; low site overlap; Moderate demand / code and safety dependence; **reject**.
39. **Lifting-sling inspection lifecycle review.** Maintenance/rigging teams audit inspection, damage codes, load history, and retirement; four views recur; PARTIAL inspection/retirement; Strong practical demand / legal and persistent identity controls; **reject**.
40. **Pressure-vessel hydrotest stabilization analysis.** Test engineers separate thermal stabilization, pressure hold, leakage, and instrument drift; four analyses recur; PARTIAL leak/chamber profile; Moderate demand / code and safety constraints; **reject**.
41. **Vacuum pump-down curve analysis.** Vacuum technicians estimate pump-down segments, effective pumping speed, leak/outgassing plateaus, and repeatability; four analyses recur; low site overlap; Moderate-Strong specialist demand / vacuum-vendor tools; model assumptions and hardware data limit interpretation; **reject**.
42. **Filter-integrity/bubble-point test analysis.** Process engineers compare bubble point, diffusion flow, pressure hold, and repeat runs; four measures recur; PARTIAL leak testing; Strong regulated demand / filter-vendor software and product-specific limits; **reject**.
43. **Room-pressure cascade analysis.** Facility engineers review differential-pressure direction, excursion time, door events, and recovery; four analyses recur; STRONG operating-profile overlap; Moderate-Strong regulated demand / BMS and qualification suites; **reject**.
44. **Clean-utility sanitization-cycle verification.** Facility/quality users review ramp, exposure, return temperature, conductivity, and repeated cycles; four screens recur; STRONG operating-profile overlap and validated-system requirements; **reject**.
45. **CIP cycle profile verification.** Process/maintenance engineers review phase order, flow, temperature, concentration, and duration; four analyses recur; STRONG sequence/profile overlap; Strong commercial demand / recipe and validation systems; **reject**.
46. **Sterilization-cycle lethality analysis.** Validation engineers calculate F0, exposure uniformity, come-up time, and cycle comparison; four tools recur; low direct site overlap; Strong demand / many calculators and regulated validation; **reject**.
47. **Cold-chain shipment excursion analysis.** Quality/reliability users calculate mean kinetic temperature, excursion duration, lane comparison, and logger gaps; four tools recur; PARTIAL profile/sensor QC; Strong demand / mature free/commercial tools and product-stability dependence; **reject**.
48. **Test-fixture channel repeatability analysis.** Test engineers compare fixture/contact channels across repeated units, locate biased channels, and quantify retest effects; four statistical views recur; PARTIAL measurement agreement and calibration; Moderate demand / generic MSA tools dominate; **reject**.

### Twelve-family shortlist

| Rank | Family | Demand / long-tail | SERP gap / Tool strength | Repeat use / overlap / static fit | Result |
|---:|---|---|---|---|---|
| 1 | Calibration result characterization | Strong: error, hysteresis, repeatability, linearity, as-found/as-left | Four plausible analyzers, but AccessRA, Token Engenharia, MegaCalc, and calibration software cover most intent | Per calibration; partial protected calibration adjacency; excellent static fit | **deep / NO-GO** |
| 2 | Calibration uncertainty and decision rules | Strong: TUR, uncertainty budget, guard band, false accept | Four calculations, but NIST and multiple free calculators are strong | Per method/certificate; high source quality; standards/reporting risk | **deep / NO-GO** |
| 3 | NDE POD study analysis | Moderate specialist: hit/miss, a-hat vs a, a90/95, limited sample | Browser gap exists, but `otpod`, NASA examples, and specialist software are strong | Per qualification; low overlap; technically difficult but static | **deep / NO-GO** |
| 4 | Electrical insulation-resistance analysis | Strong: PI, DAR, temperature correction, trend | Four apparent tools; current integrated calculators already join core modes | Periodic outage tests; diagnostics overlap; static math good | **deep / NO-GO** |
| 5 | Industrial leak-test analysis | Strong: pressure decay, sensitivity, tracer concentration, conversion | Many exact calculators; honest tools collapse around one physical test | Per test; low-partial overlap; safety/model limitations | **deep / NO-GO** |
| 6 | Electronic-component derating review | Strong component queries | Four component decisions; free combined tool plus paid authoritative suite | Per design revision; low overlap; datasheet dependence | **deep / NO-GO** |
| 7 | Power-quality event screening | Strong unbalance, THD, sag/swell, event-log demand | Many exact calculators and analyzer products | Per survey; diagnostics adjacency; static summaries possible | **NO-GO** |
| 8 | Environmental chamber profile verification | Moderate-Strong ramp/dwell/uniformity/recovery | Fragmented services/software, but algorithms duplicate the newest cluster | Per campaign; strong operating-profile/ALT overlap | **NO-GO** |
| 9 | Circuit-breaker timing/travel analysis | Strong specialist intent | Four measurements but hardware-coupled Megger/Doble suites dominate | Per maintenance test; safety/OEM dependence | **NO-GO** |
| 10 | Protection-relay trip verification | Strong pickup/timing/curve intent | Exact current free calculators and vendor software | Per relay test; static formulas possible but standard/firmware risk | **NO-GO** |
| 11 | Cleanroom recovery analysis | Moderate specialist intent | Exact free 100:1 calculator exists; remaining tools are same decay study views | Periodic qualification; regulated context | **NO-GO** |
| 12 | Analog signal-chain scaling verification | Strong 4–20 mA/raw/EU demand | Exact no-login multi-mode workbenches exist | Per loop check; partial calibration/commissioning overlap; excellent static fit | **NO-GO** |

### Deep candidate 1 — Calibration result characterization

- **Workflow / user:** calibration technicians and reliability/quality engineers paste reference and indication pairs, review point error, separate ascending/descending behavior, compare repeated runs, and retain as-found versus as-left evidence.
- **Demand / repeat use / long tails:** Strong recurring intent for `calibration error calculator`, `instrument hysteresis calculator`, `sensor linearity calculator`, `repeatability`, and `as found vs as left calibration`; repeated for every calibration record.
- **SERP and strong alternatives:** AccessRA provides exact single-point error/pass-fail; Token Engenharia provides a no-login five-point zero/span/linearity/hysteresis tool; MegaCalc combines sensitivity, linearity, hysteresis, accuracy, and precision; NI explains as-found/as-left semantics; commercial calibration systems retain full records.
- **Competition gap / overlap:** A generic pasted-table comparator could improve privacy and multi-instrument portability, but the free SERP already covers the core calculations. This is distinct from interval optimization, yet still PARTIAL with the protected calibration family.
- **Four proposed tools and intents:** (1) multi-point error analyzer — reference/indication/tolerance → signed and span errors → point disposition; (2) hysteresis/repeatability analyzer — matched ascending/descending/repeated readings → maximum directional and run spread → investigate method or instrument; (3) as-found/as-left comparator — paired pre/post readings → changed error and worst point → impact-review handoff; (4) zero/span/linearity analyzer — endpoint and intermediate pairs → fitted/terminal deviations → adjustment diagnosis. The first, second, and fourth are already integrated by current competitors, weakening independence as separate destinations.
- **Sources / dependency / safety:** public metrology handbooks support the arithmetic; no API/DB is needed for calculation, but traceability, procedure, uncertainty, authorization, and certificate records remain external.
- **Score:** **82/100** — demand 23, SERP 12, tools 16, repeat 10, non-overlap 7, static/accuracy 10, fit 4.
- **Hard Gates / decision:** fails 2 (protected calibration adjacency), 9 (limited SERP gap), and 10 (weak separate visit reason). **NO-GO**.

### Deep candidate 2 — Calibration uncertainty and decision-rule planning

- **Workflow / user:** metrology and quality users build an uncertainty budget, calculate TUR, select a documented guard band, and examine a conformity result near a limit.
- **Demand / repeat use / long tails:** Strong `measurement uncertainty budget calculator`, `TUR calculator`, `guard band calculator`, and `false accept risk` intent; repeated per method and certificate.
- **SERP and strong alternatives:** the NIST Uncertainty Machine is a powerful free web application; Axiospec and Textile School provide uncertainty-budget builders; ZeroAndSpan provides TUR; LabCalibrate provides guard-band outputs; calibration support tools simulate TUR/risk.
- **Competition gap / overlap:** No meaningful suite gap remains for the four proposed static calculations. A full workflow additionally needs an approved decision rule, agreed reporting language, correlations/distributions, and controlled uncertainty evidence.
- **Four proposed tools and intents:** (1) uncertainty budget builder — contributors/distributions/sensitivity → combined and expanded uncertainty; (2) TUR calculator — tolerance and expanded uncertainty → ratio/margin; (3) guard-band planner — spec limits/U/declared rule → acceptance limits; (4) specific-risk estimator — measured result/distribution/limits → false-accept/reject probabilities. They are mathematically distinct but already well served and the fourth is easy to misuse.
- **Sources / dependency / safety:** NIST/JCGM and public guidance are authoritative; static feasibility is high. Formal conformity claims remain procedure-, contract-, accreditation-, and jurisdiction-dependent.
- **Score:** **80/100** — demand 23, SERP 9, tools 18, repeat 10, non-overlap 7, static/accuracy 9, fit 4.
- **Hard Gates / decision:** fails 2, 9, 10, and 11 for a generic conformity-decision product. **NO-GO**.

### Deep candidate 3 — NDE probability-of-detection study analysis

- **Workflow / user:** NDE engineers validate flaw-size/detection data, choose hit/miss or signal-response analysis, estimate POD and lower confidence bounds, and plan or review a limited-sample study.
- **Demand / repeat use / long tails:** Moderate specialist intent for `NDE POD calculator`, `hit miss POD analysis`, `a90/95`, `a-hat vs a`, and `limited sample POD`; repeated during procedure qualification and capability updates.
- **SERP and strong alternatives:** NASA publishes worked POD examples and limited-sample statistical details; `otpod` is a free open-source package covering linear, quantile, kriging, adaptive hit/miss, censored-data, and sensitivity analyses. Commercial NDE statistics software also exists.
- **Competition gap / overlap:** A simple no-install browser interface is a real presentation gap, but the audience is narrow and the correct model-selection/diagnostic burden is high. Generic survey sample-size calculators are not substitutes, while a trustworthy implementation would approach a specialist statistical product.
- **Four proposed tools and intents:** (1) hit/miss data checker — flaw sizes and binary outcomes → separation/coverage diagnostics; (2) logistic POD fitter — hit/miss rows → fitted POD and confidence curve; (3) signal-response POD analyzer — response/censoring/threshold → regression and POD; (4) limited-sample planner/reviewer — target flaw and inferential risk → design/result screen. They are distinct models but belong to one specialist qualification workflow.
- **Sources / dependency / safety:** NASA public reports are strong; ASTM E2862 and MIL-HDBK-1823A context is material, and verification against specialist software is necessary. Static implementation is possible but maintenance/testing burden is high.
- **Score:** **78/100** — demand 17, SERP 16, tools 18, repeat 8, non-overlap 9, static/accuracy 6, fit 4.
- **Hard Gates / decision:** fails 3 (broad demand strength), 10 (specialist users already have a strong free library), and 11 (safe implementation assurance within this static site). **NO-GO**.

### Deep candidate 4 — Electrical insulation-resistance test analysis

- **Workflow / user:** electrical maintenance teams record timed megohm readings, normalize comparable temperatures, compare test history, and review phase-to-phase spread before qualified interpretation.
- **Demand / repeat use / long tails:** Strong `polarization index calculator`, `DAR calculator`, `insulation resistance temperature correction`, and `megger test trend` intent; repeated during commissioning, outages, and storage recovery.
- **SERP and strong alternatives:** current free calculators already combine temperature correction, DAR, PI, baseline context, and test records; ABB and test-instrument manufacturers provide equipment-specific guidance. Exact interpretation varies by insulation system, temperature basis, voltage, machine age, and manufacturer.
- **Competition gap / overlap:** The integrated free-tool gap is weak. Trend and phase-spread pages would overlap protected RUL/diagnostics and could imply condition verdicts not supported by a ratio alone.
- **Four proposed tools and intents:** (1) PI/DAR calculator — timed readings → ratios; (2) temperature normalizer — resistance and temperatures/model → reference value; (3) history comparator — comparable dated readings → relative change; (4) phase-spread screen — phase values → mean/max deviation. Only the first two have strong standalone intent; the latter two are diagnostic views.
- **Sources / dependency / safety:** ratio arithmetic is public; temperature correction factors and acceptance criteria remain insulation/OEM/standard specific. Static implementation is easy, trustworthy universal interpretation is not.
- **Score:** **76/100** — demand 22, SERP 10, tools 13, repeat 9, non-overlap 6, static/accuracy 9, fit 4.
- **Hard Gates / decision:** fails 5, 6, 8, 9, and 10. **NO-GO**.

### Deep candidate 5 — Industrial pressure/tracer leak-test analysis

- **Workflow / user:** test and maintenance engineers turn pressure-decay or tracer readings into leakage estimates, check the measurement floor, and document temperature/concentration assumptions.
- **Demand / repeat use / long tails:** Strong `pressure decay leak rate calculator`, `leak test cycle time`, `temperature corrected leak rate`, `helium concentration correction`, and `leak test sensitivity` intent; repeated for every part/test setup.
- **SERP and strong alternatives:** NDT Inspect provides temperature-corrected pressure decay plus detection floor; LeakMaster, Cincinnati Test Systems, SensorsONE, and many vendor calculators solve leak rate/cycle time; NASA publishes tracer concentration and working-fluid conversions; INFICON exposes mixture/unit handling.
- **Competition gap / overlap:** Useful details are fragmented, but the proposed tools mostly parameterize the same test equation or require flow-regime and fluid-property choices. Pressure-decay content partially overlaps the excluded compressed-air leak family.
- **Four proposed tools and intents:** (1) temperature-corrected pressure-decay estimator; (2) resolution/sensitivity floor estimator; (3) tracer concentration corrector; (4) tracer-to-working-fluid converter. Tools 1–2 share the same volume-pressure-time model, and tool 4 depends on flow regime and property data.
- **Sources / dependency / safety:** NASA provides strong public formulas, but test volume, absolute pressure, stabilization, temperature, fluid regime, leak path, and governing code control validity. Static math is possible; universal acceptance is unsafe.
- **Score:** **75/100** — demand 22, SERP 9, tools 13, repeat 9, non-overlap 7, static/accuracy 10, fit 5.
- **Hard Gates / decision:** fails 5, 6, 8, 9, and 10. **NO-GO**.

### Deep candidate 6 — Electronic-component derating review

- **Workflow / user:** electronics reliability engineers compare actual electrical/thermal stress with manufacturer ratings and an approved derating policy across component classes.
- **Demand / repeat use / long tails:** Strong resistor power derating, capacitor voltage derating, junction-temperature margin, and connector current derating queries; repeated at every design/BOM revision.
- **SERP and strong alternatives:** ResiCalc already combines resistor, capacitor, and semiconductor modes; current resistor and junction calculators are abundant; Quanterion sells a broad handbook-backed calculator; NAVSEA/NASA/manufacturer documents provide component-specific rules and curves.
- **Competition gap / overlap:** A reliability-focused suite is natural, but credible outputs require component technology, package, ambient/case temperature, cooling, pulse/ripple behavior, and exact datasheet curves. A universal factor input would reduce most tools to multiplication and provide little distinct value.
- **Four proposed tools and intents:** resistor thermal-power screen; capacitor voltage/ripple screen; semiconductor junction-margin calculator; connector current/temperature screen. The decisions differ by component, but the necessary rules are technology/manufacturer specific and one free competitor already combines three modes.
- **Sources / dependency / safety:** public military/manufacturer material exists, but durable accuracy requires frequently changing datasheets and policy tables. Static implementation burden is moderate-high and false confidence could affect hardware safety/reliability.
- **Score:** **74/100** — demand 22, SERP 10, tools 15, repeat 9, non-overlap 9, static/accuracy 5, fit 4.
- **Hard Gates / decision:** fails 9, 10, 11, and 13. **NO-GO**.

### External evidence and final gate decision

- Calibration demand and competition: [NI as-found/as-left guidance](https://knowledge.ni.com/KnowledgeArticleDetails?id=kA00Z000001Dbx5SAC&l=en-US), [AccessRA calibration error tool](https://accessra.com/tools/calibration-error/), [Token Engenharia multi-point tool](https://tokenengenharia.com.br/ferramentas/calibracao-de-transmissor/), and [MegaCalc sensor calibration](https://megacalc.org/calculators/sensor-calibration-calculator).
- Uncertainty/decision rules: [NIST Uncertainty Machine](https://uncertainty.nist.gov/), [LabCalibrate guard-band calculator](https://labcalibrate.com/free-guard-banding-calculator), [ZeroAndSpan TUR calculator](https://zeroandspan.com/calibration/tur-calculator/), and [Axiospec uncertainty budget](https://axiospec.com/tools/measurement-uncertainty-budget-calculator).
- NDE POD: [NASA standard analysis examples](https://ntrs.nasa.gov/api/citations/20220013822/downloads/20220013822.pdf), [NASA limited-sample POD details](https://ntrs.nasa.gov/api/citations/20210018515/downloads/20210018515_corrected.pdf), and [`otpod` documentation](https://adumasphi.github.io/otpod/index.html).
- Insulation testing: [ABB motor guidance](https://library.e.abb.com/public/29b6ff8abd8e47bf8bc6b579165100d5/3GZF500730-85%20Rev%20H%20ML_05_LQP.pdf), [EleCalculator temperature correction](https://elecalculator.com/tools/insulation-resistance-temperature-correction-calculator/), and [EngineerCalc integrated PI/DAR tool](https://engineercalc.net/insulation-resistance-calculator/).
- Leak testing: [NASA leak-test conversion guidance](https://ntrs.nasa.gov/api/citations/20190033156/downloads/20190033156.pdf), [NDT Inspect pressure-decay calculator](https://ndtinspect.com/calculators/lt-pressure-decay/), and [INFICON mixture/unit form](https://www.inficon.com/en/calibration-leak-test-order-form).
- Derating: [NAVSEA resistor derating](https://www.navsea.navy.mil/Portals/103/Documents/NSWC_Crane/SD-18/ResistorsDerating.pdf), [Quanterion derating product](https://www.quanterion.com/product/tools/electronic-derating-guide-and-calculator/), and [ResiCalc combined derating tool](https://resicalc.com/en/tools/component-derating-calculator/).
- Additional shortlist checks found exact free or hardware-coupled competition for [THD](https://www.electromechcalc.com/electrical/harmonic-distortion), [circuit-breaker timing](https://www.megger.com/en-gb/products/circuit-breaker-timing-test-kit-breaker-analysers-megger), [relay timing](https://www.electromechcalc.com/electrical/idmt-trip-time-calculator), [cleanroom recovery](https://cleanroomtools.rexdynamics.se/recovery-test-calculator), and [analog scaling](https://automationcontrolstoolbox.com/tools/calculators/analog-scaling).
- No candidate passed all 14 GO gates after 48 broad screens, 12 shortlist comparisons, six deep validations, tool-level search-intent checks, competitor/free-alternative checks, source checks, overlap review, and static-feasibility review.
- Final decision: **NO-GO**. New production pages: **0**. No production HTML, CSS, JavaScript, hub, Guide, Reference, sitemap, `llms.txt`, homepage, directory badge, brand asset, URL, CNAME, GA4 ID, or existing formula was modified.

### QA, risk, and reconsideration

- Functional/regression baseline: all 42 calculator-engine pages, five intermittent-demand tools, and four operating-profile tools passed their independent suites. No shared production code changed, so no new functional fixture was required.
- Integration baseline: 104 public / 103 indexable / 103 sitemap URLs passed structure, nesting, broken links, orphans, IDs, unique title/meta, canonical, robots, OG, JSON-LD, partials, sitemap, `llms.txt`, CNAME, GA4, favicon, and JavaScript checks.
- Browser QA, horizontal overflow, and console checks were not triggered because this is a research-only NO-GO with no production/UI change. The immediately preceding deployment retains its recorded 60 viewport combinations, zero page/output overflow, and zero console warnings/errors.
- Production QA for new pages is not applicable because nothing was deployed. A post-push HTTP check of the unchanged site and sitemap is recorded in the task result.
- Final inventory remains 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculators; 18 workflow tools; 16 Guide HTML pages; 12 Reference HTML pages.
- Remaining HIGH risk: 0 introduced. Remaining MEDIUM risk: pre-existing GA4 consent handling remains jurisdiction-dependent. Remaining LOW risk: demand ratings are qualitative without paid volume; SERPs change; specialist standards, OEM limits, and vendor tools evolve.
- Future reconsideration: revisit NDE POD only if first-party queries demonstrate sufficient specialist demand and an independently verified browser implementation can be maintained; revisit calibration result analysis only if current combined free tools disappear or users request a specific missing dataset workflow; revisit derating only with a stable public policy basis and narrower component scope. Do not revisit insulation, leak, chamber-profile, relay, or power-quality families without a materially new workflow gap.
- Implementation commit: **not applicable (NO-GO; no production implementation)**. The final handover-only commit containing this research is reported in the task result after push and remote verification.

---

## 2026-09-18 — Equipment Operating Profile indexability diagnosis and new-workflow expansion (NO-GO)

### Safe start, synchronization, and verified inventory

- Target repository and branch were verified as `https://github.com/canghun13/reliabilitybench.git` on `main`; the worktree was clean.
- Starting local HEAD was `b5bf3d3f101a2d39254c0069c9434995e1c526be`; fetched `origin/main` and actual remote `main` were `d3d261281b3a614be9bf5210e6d96db84da115d7`. Local was one commit behind and not ahead or diverged.
- `git pull --ff-only origin main` completed before diagnosis or editing. A new fetch and `git ls-remote` confirmed local HEAD = `origin/main` = actual remote main = `d3d261281b3a614be9bf5210e6d96db84da115d7`, ahead/behind `0/0`, clean.
- No reset, stash, clean, overwrite checkout, merge, rebase, force push, dependency installation, or modification of user work was used.
- Starting inventory verified from the repository and QA: 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 18 non-calculator workflow tools; 16 Guide HTML pages including the hub; 12 Reference HTML pages including the hub.
- Baseline integration QA passed: `tools/final-site-qa.mjs` reported 104 public / 103 indexable / 103 sitemap pages, and `tools/qa-check.mjs` passed all 103 indexable pages.

### Targeted indexability diagnosis — exact seven URLs

1. `https://reliabilitybench.com/tools/equipment-operating-profile-analysis/`
2. `https://reliabilitybench.com/tools/machine-state-log-analyzer.html`
3. `https://reliabilitybench.com/tools/equipment-load-profile-analyzer.html`
4. `https://reliabilitybench.com/tools/threshold-excursion-duration-analyzer.html`
5. `https://reliabilitybench.com/tools/process-variable-rate-of-change-screener.html`
6. `https://reliabilitybench.com/guides/equipment-operating-profile-analysis.html`
7. `https://reliabilitybench.com/reference/operating-profile-analysis-methods.html`

#### HTTP, robots, canonical, and sitemap

- All seven production URLs returned HTTPS `200` with both a normal browser user agent and a Googlebot user agent. Manual redirect handling found no redirect chain. Every response contained normal HTML, the expected H1, and no soft-404 title/H1 signal.
- Production response sizes were normal rather than empty/thin shells: hub 3,838 bytes; tools 4,731, 4,772, 5,098, and 5,333 bytes; Guide 7,634 bytes; Reference 5,018 bytes.
- None returned an `X-Robots-Tag`. Every page declares `meta name="robots" content="index,follow"`. Production `robots.txt` returned `200`, allows all crawlers, and declares `https://reliabilitybench.com/sitemap.xml`.
- Every page has the exact HTTPS/apex self-canonical. No canonical points to another page.
- Every exact URL occurs once in `sitemap.xml`; no slash/non-slash duplicate or conflicting variant was found.

#### Static discovery, crawl depth, and page identity

- All counted discovery paths are literal static `<a href>` links, not JavaScript-only controls. The Tools directory links to the cluster hub; the hub links to all four tools, Guide, and Reference; the Guide and Reference cross-link to the hub and tools; and the tool pages link within the cluster.
- Exact crawl depth is comparable to healthy clusters: home → Tools → cluster hub is 2 clicks; home → Tools → hub → each tool is 3; home → Guides → Guide and home → Reference → Reference are 2; Tools → hub → Guide/Reference is 2.
- Static inbound counts were hub 7, State 5, Load 4, Threshold 5, Rate 3, Guide 7, and Reference 7. No target is orphaned.
- H1, lead copy, method/content, and core internal links exist before JavaScript. The four tools contain their initial forms and explanatory method content in static HTML rather than an empty application shell.
- Titles, H1s, and meta descriptions are unique and identify separate intents. Pairwise body-token Jaccard similarity across the four tools topped out at 0.27; the other pairs were 0.17–0.25, which provides no near-duplicate signal.

#### Rendering and structured data

- A real browser loaded all seven production pages. Each H1 and main content block was visible, the header/footer rendered, core links existed, body horizontal overflow was zero, and browser console warnings/errors were `0/0`.
- The four tools, Guide, and Reference contain valid parseable JSON-LD with matching page identity and canonical URL. The hub has no JSON-LD, matching both healthy comparison hubs rather than representing a cluster-specific defect.

#### Healthy comparison clusters

- **Intermittent Fault / NFF:** hub 3,732 bytes / 188 words / 8 static links / 6 inbound links; tools 4,733–7,315 bytes and 239–300 words with 3–6 inbound links; Guide/Reference 6,870/6,776 bytes and 533/513 words.
- **Intermittent Spare-Parts Forecast Governance:** hub 4,127 bytes / 238 words / 10 static links / 8 inbound links; tools 4,458–5,207 bytes and 234–269 words with 3–6 inbound links; Guide 7,530 bytes / 644 words; Reference 5,291 bytes / 406 words.
- **Target cluster:** hub 3,838 bytes / 221 words / 9 static links / 7 inbound links; tools 4,731–5,333 bytes and 250–274 words with 3–5 inbound links; Guide 7,634 bytes / 605 words; Reference 5,018 bytes / 399 words. Sitemap, canonical, robots, metadata, structured data, static discovery, and crawl depth follow the same patterns as the healthy clusters.

#### Page-by-page classification and action

- Hub: **Type 4 — No defect found**.
- Machine State Log Analyzer: **Type 4 — No defect found**.
- Equipment Load Profile Analyzer: **Type 4 — No defect found**.
- Threshold Excursion Duration Analyzer: **Type 4 — No defect found**.
- Process Variable Rate-of-Change Screener: **Type 4 — No defect found**.
- Guide: **Type 4 — No defect found**.
- Reference: **Type 4 — No defect found**.
- Site-side defect: **NO**. The reported Search Console state is most defensibly classified as Google crawl scheduling/index selection after the technical, structural, content-identity, comparison, and render checks found no site-side cause. Search Console itself was not connected in this session, so the user-reported status is not embellished with invented crawl data.
- Production change for this cluster: **none**. No speculative links, copy, metadata, schema, or sitemap edits were made.

### Expansion boundary and method

- The existing complete exclusion boundary remains 134 normalized named candidate families plus the handover's broader 87-family protected/foundational group boundary; these sets overlap and are therefore not falsely summed. Every implemented, shortlisted, deep-validated, HOLD, and NO-GO workflow in the full handover was excluded.
- Asset-name substitutions, protocol-name substitutions, unit changes, forward/reverse variants, one score split across pages, and reuse of operating-profile/time-series algorithms were not counted as new merely because the nouns changed.
- The new pass examined 48 additional families, advanced 12 to a live-search shortlist, and deep-validated seven. Demand labels are qualitative; no paid keyword-volume numbers are claimed.

### Broad discovery — 48 genuinely new workflow/search families

Each numbered screen records the user/workflow and problem; intent and long-tail; plausible independent-tool count; repeat use; overlap; demand/competition; static feasibility; and initial verdict.

1. **Industrial measurement-acquisition planning.** Test/controls engineers select sample rate, anti-alias margin, FFT record length, ADC resolution, and logger storage before campaigns; five distinct calculator intents recur per setup. Low direct overlap, Strong demand, strong integrated free competition, excellent static fit: **shortlist**.
2. **Industrial historian retention planning.** Controls/IT engineers translate tag classes, update/change rates, bytes, compression, replicas, growth, and retention into capacity and archive tiers; four planning decisions repeat during expansion. Low overlap, Moderate-Strong demand, several current exact estimators, excellent static fit: **shortlist**.
3. **Industrial protocol capacity planning.** Controls engineers estimate Modbus RTU scan cycles, CAN/CAN-FD utilization, EtherNet/IP RPI packet load, and OPC UA subscription queues; four protocol-specific decisions repeat at design/change time. Low site overlap, Strong intent but fragmented protocol competition and implementation-specific limits, good-to-moderate static fit: **shortlist**.
4. **OT packet-loss and latency health analysis.** OT engineers summarize loss bursts, latency percentiles, jitter, reorder, and availability from ping/capture exports; four analyses recur during incident and baseline reviews. Partial generic time-series overlap, Moderate demand, mature network tools, good static parsing: **reject**.
5. **Industrial-network redundancy failover test analysis.** Network/controls engineers compare path interruption, lost frames, reconvergence, asymmetry, and repeated fault injections for RSTP/MRP/PRP/HSR tests. Moderate specialist demand, hardware/protocol dependence, commercial analyzers, four views but one capture dataset: **shortlist**.
6. **Precision-time synchronization quality analysis.** Controls/test engineers analyze offset, jitter, wander, asymmetry, and holdover from PTP/NTP logs. Moderate specialist demand, existing `ptp4l`/vendor analyzers, public definitions but hardware/profile dependence, four views of one timing stream: **shortlist**.
7. **PLC task-load and watchdog planning.** Automation engineers compare periodic task execution, utilization, overlap, priority, and watchdog margin when programs change. Strong practitioner demand, current exact calculator plus vendor task monitors, controller-specific scheduling, four apparent checks but weak universality: **shortlist**.
8. **PLC pulse-capture and debounce planning.** Controls engineers determine whether scan/task/input-filter timing can capture pulse width and suppress bounce; capture margin, missed-pulse envelope, debounce delay, and counter need are possible. Moderate demand, strong controller/hardware dependence, three genuinely independent decisions, static arithmetic easy: **reject**.
9. **MQTT industrial-delivery planning.** IIoT engineers choose QoS, keepalive, session expiry, inflight window, and reconnect behavior for telemetry. Strong developer intent but decisions depend on broker/client implementation and security architecture; fewer than four safe calculators, many docs/tools: **reject**.
10. **Store-and-forward edge-buffer planning.** IIoT engineers size outage buffer, drain rate, reconnect backlog, and storage endurance for disconnected telemetry. Moderate-Strong recurring intent, low site overlap, static math feasible, but buffer/drain calculations share one model and current articles/vendor features are strong: **shortlist**.
11. **Control-loop step-response characterization.** Controls engineers derive gain, dead time, time constant, settling, and fit quality from bump-test data. Strong demand and repeat use, low direct site overlap, current FOPDT/PID tools and safety/test authorization burden, static CSV fit feasible: **shortlist**.
12. **PID performance comparison.** Controls engineers compare overshoot, rise/settling time, IAE/ISE/ITAE, oscillation, and before/after tunings. Strong intent but generic controls software and current simulators dominate; outputs are views of the same response and live-process context governs action: **shortlist**.
13. **PID saturation and windup review.** Controls engineers quantify output-at-limit duration, integral recovery, error burden, and repeated saturation episodes. Moderate specialist demand, four metrics from one log, strong operating-profile algorithm reuse, controller-specific anti-windup: **reject**.
14. **Cascade-loop coordination review.** Controls engineers compare inner/outer response-speed ratio, saturation propagation, interaction, and disturbance recovery. Moderate demand, commissioning/safety dependence, difficult universal thresholds, fewer than four independent tools: **reject**.
15. **Feedforward disturbance-response comparison.** Process-control engineers compare predicted and observed disturbance effect, timing mismatch, residual error, and before/after performance. Moderate niche demand, generic modeling competition, data alignment and causal interpretation dominate, static analysis possible but not a four-tool family: **reject**.
16. **Solar-PV field performance analytics.** PV O&M engineers calculate performance ratio, string mismatch, inverter clipping, and degradation from operating exports. Strong demand/repeat use, low basic site overlap, but integrated free/vendor/NREL tools and weather/equipment data dependencies close the gap: **shortlist**.
17. **Wind-turbine power-curve performance review.** Wind O&M teams bin wind speed/power, normalize density, compare reference curves, and estimate underperformance. Moderate-Strong industry demand, SCADA and IEC-method dependence, mature commercial/open analytics, static local files possible but accuracy burden high: **reject**.
18. **Hydropower unit-efficiency review.** Plant engineers reconcile head, flow, electrical output, part-load bands, and before/after efficiency. Moderate specialist demand, instrument uncertainty and plant-specific curves dominate, three strong decisions, static feasibility moderate: **reject**.
19. **Water-utility loss audit.** Utility teams build a water balance, normalize non-revenue water, calculate ILI, and interpret minimum-night-flow leakage. Strong recurring institutional demand and four intents, but AWWA's free integrated audit and current combined calculators own the workflow: **shortlist**.
20. **Pump-station energy-intensity benchmarking.** Water/facility engineers compare kWh/volume, head-normalized wire-to-water performance, duty split, and tariff-period burden. Moderate demand, partial pump-performance/economics adjacency, historian/curve dependencies, mature energy tools: **reject**.
21. **Steam-distribution and condensate-return performance.** Utility engineers estimate condensate return rate, flash loss, makeup/heat burden, and route imbalance. Strong calculator intent, but abundant steam calculators and site steam-state assumptions; four equations do not form a distinctive workflow: **reject**.
22. **Industrial nitrogen-system capacity review.** Facility engineers reconcile demand peaks, generator output/purity, receiver reserve, and backup duration. Moderate demand, equipment/adsorbent/purity dependencies, vendor sizing tools, static planning feasible but fewer than four independent decisions: **reject**.
23. **Industrial refrigeration performance review.** Refrigeration engineers compare COP, compressor specific power, suction/discharge conditions, defrost burden, and seasonal baselines. Strong industry relevance, but refrigerant properties/live data/safety and vendor software raise dependency and maintenance burden: **reject**.
24. **Heat-pump defrost and seasonal-performance review.** Facility engineers separate heating COP, defrost energy/time, auxiliary heat, and weather-bin performance. Strong current interest, equipment/climate data dependence, many energy calculators, weaker ReliabilityBench fit: **reject**.
25. **Furnace/kiln specific-energy performance.** Process engineers normalize fuel/electric energy by throughput, heat-up, soak, idle, and campaign loss. Moderate recurring demand, process/recipe-specific baselines, four views reuse one energy balance, static feasibility good: **reject**.
26. **Industrial-dryer moisture/energy performance.** Process engineers calculate water removed, specific energy, drying rate, exhaust loss proxy, and batch comparison. Moderate demand and static formulas, but product equilibrium/moisture methods and equipment context dominate; competition is process-specific: **reject**.
27. **Local-exhaust/fume-capture balance verification.** Industrial ventilation teams compare branch airflow, hood capture target, duct velocity, and fan margin. Strong practical demand but safety/code/measurement context and established ventilation calculators prevent a generic reliability suite: **reject**.
28. **Manufacturing test-station performance analytics.** Test engineers separate first-pass yield, retest recovery, false-fail evidence, station-to-station agreement, and failure concentration from unit-level exports. Strong recurring demand, five plausible tools, partial measurement-agreement/fixture adjacency, mature integrated analytics platforms: **shortlist**.
29. **Machine-vision inspection performance analytics.** Quality/automation teams compare false accept/reject, threshold trade-off, class/site concentration, and drift across verified image results. Strong operational problem, four apparent analyzers, but generic classification statistics and commercial vision analytics dominate; ground-truth and validation are essential: **shortlist**.
30. **Barcode/RFID read-reliability analysis.** Manufacturing/logistics teams compare no-read rate, retries, location/device concentration, and tag/label cohorts. Moderate recurring demand, low formula novelty, mature device/warehouse dashboards, four views of the same event table: **reject**.
31. **Remote-sensor battery and reporting-duty planning.** IIoT engineers estimate average current, report/event airtime, battery life, cold/aging derating, and replacement wave. Strong intent but abundant battery-life/LoRa tools; component/vendor behavior and wireless assumptions dominate: **reject**.
32. **Industrial-wireless link-reliability planning.** OT/RF engineers check link budget, Fresnel clearance, fade margin, airtime/duty cycle, and retry capacity. Strong demand, five independent calculations, low overlap, but current free no-login suites from specialist and manufacturer sites are saturated: **shortlist**.
33. **AGV/AMR mission and charging performance.** Intralogistics engineers compare mission cycle, queue/wait, state of charge, charger contention, and fleet availability. Strong commercial use but local maps/fleet orchestration/simulation dominate; one static worksheet cannot compete, and availability overlap is material: **reject**.
34. **Automated-warehouse buffer accumulation review.** Operations engineers size accumulation, detect starvation/blocking, estimate recovery, and compare SKU/order profiles. Moderate demand, strong overlap with prior line-state/operating-profile work and simulation products: **reject**.
35. **Crane/hoist duty-utilization review.** Maintenance engineers classify lift cycles, load spectrum, starts, duty class, and inspection exposure. Strong practical demand but paid standards/OEM/safety dependence make universal browser guidance unsuitable: **reject**.
36. **Elevator/escalator service-event analytics.** Facility teams compare callouts, entrapments, door faults, downtime, and repeat visits by unit. Moderate recurring demand, but this is a vendor/CMMS dashboard using generic event aggregation and overlaps bad-actor/first-time-fix work: **reject**.
37. **Forklift fleet charging/utilization review.** Fleet teams compare run/idle/charge states, opportunity-charge behavior, battery rotation, and peak charger demand. Moderate demand, strong fleet-platform competition, overlaps operating profiles and capacity planning: **reject**.
38. **Robotic-cell repeatability and cycle-capability review.** Automation teams compare cycle-time distribution, position/test residuals, fault recovery, and product variants. Strong operational value but generic SPC/cycle-time/robot-vendor analytics dominate; strong overlap with prior scenario/cycle stability families: **reject**.
39. **Manufacturing test-coverage and redundancy optimization.** Test/DFT engineers map tests to faults/features, measure incremental coverage, identify redundant tests, and explore removal risk. Moderate specialist demand, genuine four decisions, but reliable results require proprietary product fault models and commercial ATPG/test platforms: **reject**.
40. **Serialization/label verification performance.** Packaging/traceability teams compare code-grade/read result, mismatch, rework, and line/location concentration. Moderate demand, hardware inspection systems and regulated identity controls dominate; local static views are not independently valuable: **reject**.
41. **Checkweigher/metal-detector false-reject analysis.** Quality teams analyze challenge-test results, false rejects, weight-zone drift, and product/line effects. Moderate demand, equipment/vendor and food/pharma procedure dependence, generic confusion/SPC methods, safety/compliance implications: **reject**.
42. **Batch-recipe execution conformance analysis.** Process engineers compare step order, commanded versus actual duration, holds, deviations, and repeated batches. Strong enterprise value, but strong operating-profile/sequence overlap, historian/MES integrations, and validated-system requirements: **reject**.
43. **Bulk-solids hopper-flow reliability planning.** Process engineers evaluate residence time, discharge rate, refill margin, bridging risk inputs, and feeder capacity. Moderate demand, material-test/design knowledge and safety dominate; calculators are not four independent reliability decisions: **reject**.
44. **Silo/tank inventory reconciliation.** Operations teams compare level-derived inventory, receipts/issues, unexplained gain/loss, measurement bias, and period close. Moderate recurring demand, geometry/product-density dependencies, existing tank calculators/ERP tools, generic reconciliation: **reject**.
45. **Pipeline pigging-run performance review.** Pipeline teams compare run time/speed, pressure differential, stalls, debris, and successive runs. Moderate specialist demand, safety/proprietary telemetry dependence, four views of one run, weak static-site fit: **reject**.
46. **Cathodic-protection survey analytics.** Integrity teams process close-interval potential, polarization, rectifier, and interruption survey data. Strong specialist workflow but directly adjacent to excluded corrosion, governed by standards/procedure, and commercial GIS/integrity tools dominate: **reject**.
47. **VOC/odor-abatement unit performance.** Environmental/reliability teams compare inlet/outlet concentration, destruction efficiency, pressure drop, media life, and loading. Moderate regulated demand, sampling/method/permit dependence, strong environmental-compliance risk, equipment-specific decisions: **reject**.
48. **Process deadband/compression impact analysis.** Controls/data engineers compare retained point count, max reconstruction error, trend distortion, and storage saving across exception/deadband settings. Moderate historian demand, four measures from one dataset, partial sensor-QC/time-series overlap, vendor algorithm differences; useful feature, not an independent cluster: **reject**.

### Live-search shortlist — 12 families

| Rank | Family | Current intent and alternatives | Tool independence / overlap / static fit | Result |
|---:|---|---|---|---|
| 1 | Industrial protocol capacity planning | Strong Modbus scan, CAN load, EtherNet/IP RPI/PPS, and OPC UA queue intent; exact Modbus/CAN tools exist, while Ethernet/OPC guidance is more fragmented | Four protocol decisions, but protocol substitution does not create one coherent tool family; vendor capacity matters | **deep / NO-GO** |
| 2 | Industrial measurement-acquisition planning | Strong sample-rate, alias, FFT resolution, ADC, and logging intents; Apex Waves and Fault Ledger already integrate most of the suite | Five independent design questions; low overlap; excellent static fit | **deep / NO-GO** |
| 3 | Manufacturing test-station analytics | Strong FPY/retest/false-fail/station-analysis intent; TofuPilot, Keysight, IntraStage, and other manufacturing analytics span the workflow | Five views can be useful, but several share one serial-level dataset and touch protected measurement agreement | **deep / NO-GO** |
| 4 | Industrial historian retention planning | Strong tags/rate/compression/retention intent; TIMEBASE and AutomationView provide current exact estimators | Four planning outputs collapse to one capacity model; low overlap; excellent static fit | **deep / NO-GO** |
| 5 | PLC task-load/watchdog planning | Current exact PLC scan calculator plus vendor task monitors/docs; recurring watchdog questions exist | Controller scheduler and measured max scan dominate; only two to three universal decisions | **deep / NO-GO** |
| 6 | Control-loop step-response characterization | Strong FOPDT/PID tuning intent; ZeroAndSpan, PID Simulator, pidsnap, and current spreadsheets already serve it | CSV analysis feasible, but online testing and model validity are safety/context dependent | **deep / NO-GO** |
| 7 | Machine-vision inspection performance | False-accept/reject and production validation need is strong; generic confusion/ROC tools plus commercial vision analytics compete | Ground truth, thresholding, drift, and class/site views exist, but not four independent workflows | **deep / NO-GO** |
| 8 | Water-utility loss audit | Strong NRW/water-balance/ILI/night-flow institutional intent; AWWA Free Water Audit and combined calculators are authoritative alternatives | Four decisions, recurring; low overlap; static feasible | **deep / NO-GO** |
| 9 | Solar-PV field performance analytics | Strong PR, clipping, string mismatch, and degradation intent; Solar Stack, NEUTRON, NREL RdTools, and exact calculators are mature | Four decisions but weather/equipment datasets and integrated tools close the gap | **NO-GO** |
| 10 | Industrial-wireless link planning | Strong link-budget/Fresnel/fade/airtime intent; FresnelPath, Moxa, Qorvo, and LoRa-specific tools provide broad free coverage | Five independent calculations, static feasible, but suite-level competition is saturated | **NO-GO** |
| 11 | Store-and-forward buffer planning | Recurring outage-buffer/drain/reconnect intent; vendor/blog guidance and broker/edge features exist | Mostly one balance equation under different labels; platform/endurance context dominates | **NO-GO** |
| 12 | Precision-time synchronization quality | Real PTP offset/jitter/wander/holdover intent and community failure reports; `ptp4l` and vendor tools produce source data | Four statistical views, but profile/hardware topology controls interpretation | **NO-GO** |

### Deep candidate 1 — Industrial protocol capacity planning

- **Workflow / demand / repeat use:** controls engineers repeatedly assess network loading while adding devices, tags, scan groups, connections, or subscriptions. Demand is **Strong** across `Modbus RTU polling time calculator`, `CAN bus load calculator`, `EtherNet/IP RPI bandwidth`, and `OPC UA publishing interval queue`.
- **Current SERP and free alternatives:** IndustrialProfi and several engineering sites provide exact Modbus tools; CANbus Academy and current CAN/CAN-FD calculators provide no-login utilization tools; ODVA/Rockwell material explains connection/RPI/PPS capacity; OPC Foundation specifies sampling, publishing, retransmission, and queue behavior.
- **Four proposed tools:** Modbus RTU poll-cycle planner; CAN/CAN-FD utilization calculator; EtherNet/IP connection/RPI load planner; OPC UA sampling/publishing/queue planner. Inputs, protocol mechanics, outputs, and decisions are distinct, but they are asset/protocol substitutions rather than a single repeated workflow that naturally produces one Hub and shared Guide.
- **Sources / dependency / feasibility:** Modbus Organization, ODVA, and OPC Foundation are strong public sources. Accurate capacity still depends on device processing, supported connections, frame mix, server-revised intervals, switch topology, and implementation limits. Static arithmetic is feasible only as a first-pass estimate.
- **Overlap / gap / risk:** low overlap with current pages and fragmented competition, but no credible universal verdict or cross-protocol workflow advantage. A visitor normally needs one protocol tool, not the suite.
- **Score:** **84/100** — demand 24, SERP gap 15, tools 17, repeat 9, non-overlap 10, source/static 6, fit 3.
- **Hard gates / decision:** fails 1–2 at family level (protocol substitution), 6, 10, 11, and 14. **NO-GO**.

### Deep candidate 2 — Industrial measurement-acquisition planning

- **Workflow / demand / repeat use:** test and controls engineers choose acquisition settings per sensor/test. Demand is **Strong** for sample rate/Nyquist, alias frequency, FFT bin resolution/record length, ADC resolution, and data-logger storage.
- **Current SERP and free alternatives:** Apex Waves exposes an integrated Signal & DAQ directory with sampling-rate, aliasing, FFT-bin, ADC-resolution, averaging, and SNR tools; Fault Ledger combines FFT rate/record length/window/ADC/file size; current Nyquist visualizers and DATAQ storage tools cover remaining intent.
- **Five proposed tools:** sample-rate/anti-alias planner; alias-frequency explorer; FFT record-length/resolution planner; ADC resolution/quantization screen; logger throughput/storage planner. They answer separate setup questions and are static-safe when framed as planning estimates.
- **Gap / overlap / sources:** low overlap with ReliabilityBench; NI and standard signal-processing formulas provide strong public grounding. However, current free no-login integrated coverage already provides the exact visit reason, and real acquisition choices also depend on sensor bandwidth, anti-alias hardware, multiplexing, settling, and device throughput.
- **Score:** **82/100** — demand 24, SERP gap 8, tools 19, repeat 9, non-overlap 10, source/static 9, fit 3.
- **Hard gates / decision:** fails 9, 10, and 14 for a reliability/maintenance site. **NO-GO**.

### Deep candidate 3 — Manufacturing test-station performance analytics

- **Workflow / demand / repeat use:** manufacturing test engineers repeatedly review unit/serial-level results to separate first-pass failures, retest recovery, station disagreement, suspected false fails, and concentrated failure codes. Demand is **Strong** and operationally recurring.
- **Current SERP and alternatives:** exact FPY/RTY calculators are abundant; Symestic combines FPY, scrap, final yield, and multi-stage RTY; TofuPilot tracks station and retest patterns; Keysight PathWave Manufacturing Analytics, IntraStage, and NS-HPDCA cover retest, false-fail, station, failure Pareto, and MSA/SPC workflows.
- **Five proposed tools:** serial-aware first-pass/retest funnel; station-to-station agreement comparator; reference/golden-unit stability reviewer; suspected false-fail evidence matrix; failure-code/site concentration analyzer.
- **Gap / overlap / feasibility:** a free local CSV workbench is a presentation/privacy gap and static parsing is feasible. Yet tools 2–4 depend on ground truth and test-program context; several are views of the same dataset; station agreement overlaps the protected measurement-agreement and fixture-repeatability families. Commercial platforms provide the genuinely useful joined-history workflow.
- **Score:** **81/100** — demand 23, SERP gap 14, tools 16, repeat 10, non-overlap 6, source/static 8, fit 4.
- **Hard gates / decision:** fails 2, 6, 8, 10, and 14. **NO-GO**.

### Deep candidate 4 — Industrial historian retention planning

- **Workflow / demand / repeat use:** controls/IT engineers size storage and retention when tag counts, update policy, replication, or archive rules change. Demand is **Moderate-Strong** for historian storage sizing, tag-rate capacity, compression, and retention calculators.
- **Current SERP and free alternatives:** current TIMEBASE Historian Storage Estimator models tag type and change rate; AutomationView provides an exact historical data-logging estimator; current engineering articles publish the same tag × rate × bytes × time ÷ compression model; vendor documentation supplies product-specific overhead.
- **Four proposed tools:** raw cyclic-ingest estimator; exception/change-rate estimator; retention/growth/replica capacity planner; measured-versus-modeled capacity reconciler. Only the reconciler is materially independent; the first three are parameterizations of the same balance.
- **Sources / dependency / feasibility:** static implementation is easy and public arithmetic is adequate for estimates. Production accuracy depends on historian-specific timestamp/quality/index overhead, compression behavior, replication, and measured change rates; vendor sizing remains authoritative.
- **Score:** **79/100** — demand 21, SERP gap 10, tools 13, repeat 9, non-overlap 10, source/static 11, fit 5.
- **Hard gates / decision:** fails 5, 6, 9, and 10. **NO-GO**.

### Deep candidate 5 — PLC task-load and watchdog planning

- **Workflow / demand / repeat use:** automation engineers review periodic/continuous task execution, priority, overlap, CPU margin, and watchdog settings after logic or I/O changes. Demand is **Moderate-Strong**, supported by recurring practitioner questions and current exact calculator intent.
- **Current SERP and alternatives:** DesignCalculators publishes a current PLC Scan Time/IEC 61131-3 Task Analysis calculator; controller engineering environments expose task monitoring; Rockwell documentation gives controller-specific watchdog behavior and timing guidance.
- **Four proposed tools:** task utilization calculator; release/deadline overlap screen; priority/interference response estimator; watchdog margin recorder. The latter three require a scheduler model, preemption rules, communications/I/O overhead, and measured worst-case execution specific to the controller.
- **Gap / overlap / feasibility:** low page overlap and browser math is possible for a declared abstract model. A generic result would create false precision and be weaker than measured vendor task-monitor data.
- **Score:** **77/100** — demand 20, SERP gap 13, tools 13, repeat 9, non-overlap 10, source/static 7, fit 5.
- **Hard gates / decision:** fails 5, 6, 10, and 11. **NO-GO**.

### Deep candidate 6 — Control-loop step-response characterization

- **Workflow / demand / repeat use:** controls engineers use authorized bump/step tests to estimate FOPDT behavior, compare response, and prepare tuning. Demand is **Strong** across FOPDT, Ziegler–Nichols/Cohen–Coon, settling/overshoot, and PID simulation intents.
- **Current SERP and free alternatives:** ZeroAndSpan combines Ziegler–Nichols, open-loop FOPDT, and Cohen–Coon; Engineers Excel and current PID simulators cover response; pidsnap and other tools identify models; commercial control-performance products add online history.
- **Four proposed tools:** step-data conditioner/segmenter; FOPDT parameter fitter; response-metric comparator; candidate-tuning simulator. The first three can be local CSV tools, but model fit, test design, valve behavior, saturation, safety constraints, and process interaction govern whether outputs are meaningful.
- **Overlap / sources / feasibility:** low formula overlap with current pages, strong control-theory sources, moderate static feasibility. The suite would still compete directly with current integrated free tools and might encourage unauthorized process tests or tuning changes.
- **Score:** **78/100** — demand 23, SERP gap 10, tools 16, repeat 9, non-overlap 10, source/static 7, fit 3.
- **Hard gates / decision:** fails 9, 10, 11, and 14. **NO-GO**.

### Deep candidate 7 — Water-utility loss audit

- **Workflow / demand / repeat use:** utility teams repeatedly reconcile system input, billed/authorized consumption, apparent loss, real loss, service-connection normalization, ILI, and night-flow evidence. Demand is **Strong** and institutionally established.
- **Current SERP and free alternatives:** AWWA provides Free Water Audit Software with balance, data grading, KPIs, and dashboard; World Bank/PPIAF materials and IWA/WHO methods support the workflow; current combined web calculators include NRW, minimum night flow, and ILI.
- **Four proposed tools:** top-down water balance; normalized NRW/KPI calculator; ILI/context screen; minimum-night-flow leakage estimator. They are independent enough and static implementation is possible with transparent assumptions.
- **Gap / overlap / risk:** low current-site overlap but poor suite gap: an authoritative free integrated spreadsheet already owns the complete workflow. Correct interpretation depends on network length, connections, pressure, meter error, data confidence, and utility practice; site fit is peripheral.
- **Score:** **76/100** — demand 23, SERP gap 6, tools 18, repeat 9, non-overlap 10, source/static 7, fit 3.
- **Hard gates / decision:** fails 9, 10, and 14. **NO-GO**.

### Current external evidence used in the gate decision

- Protocol sources and tools: [Modbus Serial Line specification](https://www.modbus.org/file/secure/modbusoverserial.pdf), [ODVA EtherNet/IP performance terminology](https://www.odva.org/wp-content/uploads/2020/05/PUB00080R1.1_Performance_Terminology.pdf), [OPC UA subscription model](https://reference.opcfoundation.org/specs/OPC-10000-4/5.14.1), [OPC UA queue behavior](https://reference.opcfoundation.org/specs/OPC-10000-4/5.13.1.5), [IndustrialProfi Modbus calculator](https://industrialprofi.com/en/calculators/modbus-rtu), and [CANbus Academy bus-load calculator](https://canbusacademy.com/resources/can-bus-load-calculator/).
- Acquisition and storage competition: [Apex Waves FFT/DAQ tools](https://www.apexwaves.com/free-tools/calculators/fft-bin-resolution/), [Fault Ledger FFT calculator](https://faultledger.com/fft-calculator/), [DATAQ storage calculator](https://www.dataq.com/data-logger/features/calculator.html), [TIMEBASE Historian Storage Estimator](https://timebase.flow-software.com/historian-storage-estimator), and [AutomationView storage estimator](https://store.automationview.app/calculator/historical-data-logging-storage-estimator/).
- Wireless evidence: [FresnelPath free RF-planning suite](https://fresnelpath.com/tools), [Moxa WLAN calculator](https://iwcalculator.moxa.com/), and [Qorvo range/link-budget tool](https://www.qorvo.com/design-hub/design-tools/interactive/link-budget-and-range-calculator).
- Control/test/water alternatives: [ZeroAndSpan PID tuning calculator](https://zeroandspan.com/process/pid-tuning-calculator/), [AWWA Free Water Audit Software](https://www.awwa.org/toolbox/free-water-audit-software/), and current manufacturing platforms including Keysight PathWave Manufacturing Analytics and IntraStage.
- Solar alternatives checked included NREL RdTools, current performance-ratio and clipping tools, NEUTRON string compatibility, and the Solar Stack free integrated toolkit.

### Final expansion decision, QA, and risk

- No candidate passed all 14 GO gates after 48 broad screens, 12 live-search shortlist comparisons, seven deep validations, tool-level intent and free-alternative checks, source/dependency review, overlap review, and static-feasibility review.
- Final decision: **NO-GO**. Selected cluster: **none**. New production pages: **0**. No production HTML, CSS, JavaScript, hub, Tool, Guide, Reference, sitemap, `llms.txt`, homepage, footer/badge, brand asset, URL, CNAME, GA4 ID, or existing formula was modified.
- Functional QA for new tools and GO browser matrices are not applicable because nothing was implemented. The targeted seven-page production browser diagnosis recorded zero horizontal overflow and zero console warnings/errors.
- Final integration/regression QA remains 104 public / 103 indexable / 103 sitemap pages, 42 calculators, 18 workflow tools, 16 Guide HTML pages, and 12 Reference HTML pages.
- Production QA is limited to the unchanged target URLs, `robots.txt`, and sitemap response/structure checks because the only repository change is this research record.
- Remaining HIGH risk: 0 introduced. Remaining MEDIUM risk: pre-existing GA4 consent handling remains jurisdiction-dependent. Remaining LOW risk: the seven target pages can remain unindexed despite correct site structure because crawl scheduling/index selection is external; demand labels lack paid volume; SERPs, vendor tools, and protocol/device limits can change.
- Future reconsideration: revisit industrial protocol planning only if one protocol-specific workflow shows independent first-party demand and a missing browser decision surface; revisit manufacturing test analytics only if a privacy-preserving local CSV workflow is requested that does not reuse protected measurement-agreement/fixture analysis; revisit historian storage only if measured-versus-modeled reconciliation shows separate search demand; revisit DAQ or water-loss only if the current integrated free suites disappear or expose a demonstrable missing workflow.
- Implementation commit: **not applicable (NO-GO; no production implementation)**. The handover-only commit, push, final remote SHA, and clean synchronization are reported in the task result after verification.

---

## 2026-09-25 — New-workflow expansion beyond the 182-family boundary (NO-GO)

### Safe start, synchronization, inventory, and baseline QA

- Repository, remote, and branch were verified as `C:\Users\cangh\OneDrive\문서\reliabilitybench 2`, `https://github.com/canghun13/reliabilitybench.git`, and `main`.
- Starting local HEAD was `d3d261281b3a614be9bf5210e6d96db84da115d7`; fetched `origin/main` and actual remote `main` were `fc2a97c43a2a1848b0c42e2f9f940698b262d652`. The worktree was clean and local was one commit behind.
- `git pull --ff-only origin main` completed before research or editing. A second `git ls-remote` and fetch confirmed local HEAD = `origin/main` = actual remote main = `fc2a97c43a2a1848b0c42e2f9f940698b262d652`, ahead/behind `0/0`, clean.
- No reset, stash, clean, overwrite checkout, merge, rebase, force push, dependency installation, or protected-page edit was used.
- Verified starting inventory: 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculator-engine pages; 18 non-calculator workflow tools; 16 Guide HTML pages including the hub; 12 Reference HTML pages including the hub.
- Baseline QA passed: `tools/final-site-qa.mjs` 104/103/103; `tools/calculator-qa.mjs` all 42 calculators; `tools/qa-check.mjs` all 103 indexable pages; `tools/intermittent-demand-qa.mjs` all five tools; `tools/operating-profile-qa.mjs` all four tools.
- Equipment Operating Profile Analysis was not re-audited or modified. Its recorded seven-page Type 4 / no-site-defect diagnosis remains the governing state.

### Complete exclusion boundary

- The prior normalized boundary contained 134 named implemented/researched families through the 2026-09-11 pass. The 2026-09-18 pass added 48 explicitly new families. The current named exclusion boundary is therefore **182 families**, plus foundational calculator groups and broader protected labels that are not falsely double-counted.
- The boundary includes every implemented cluster; every historic GO, HOLD, shortlist, deep-validation, and NO-GO family; the complete 2026-09-11 calibration/NDE/insulation/leak/derating pass; and the complete 2026-09-18 protocol/DAQ/test-station/historian/PLC/control-loop/water-utility pass.
- Protected recent implementation remains Maintenance Planning & Scheduling, Reliability Growth/Duane, ALT, CMMS Data Readiness, Intermittent Fault/NFF, Intermittent Spare-Parts Forecast Governance, and Equipment Operating Profile Analysis.
- Asset-name substitutions, protocol substitutions, forward/reverse variants, unit converters, one score split across pages, a checklist presented as a tool, or reuse of existing time-series/profile/diagnostic algorithms were excluded before counting.

### Broad discovery — 48 additional genuinely new workflow/search families

Each screen records primary user and recurring workflow; user problem and search intent; plausible independent tools; repeat value and overlap; qualitative demand/competition; static feasibility; and verdict.

1. **Precision shaft-alignment field correction.** Millwrights convert dial readings and machine geometry into vertical/horizontal foot moves, thermal targets, and tolerance checks; reverse-dial, rim/face, thermal-growth, and tolerance intents suggest four tools and repeat after machinery work. PARTIAL rotating-diagnostics/post-maintenance overlap; Strong demand / numerous exact integrated free tools; excellent static math: **shortlist**.
2. **Field rotor-balancing correction.** Reliability technicians select a trial mass, solve single- or two-plane influence coefficients, and check residual unbalance after trim runs; four apparent tools recur per balance job. PARTIAL rotating-diagnostics overlap; Strong specialist demand / several new no-login tools and device software; static vector math is feasible but operational safety matters: **shortlist**.
3. **Electrical control-cabinet thermal management.** Controls engineers total component losses, estimate natural temperature rise, size ventilation/active cooling, and screen condensation; four decisions recur during panel changes. Low site overlap; Strong demand / integrated free calculators and manufacturer suites; good static feasibility with engineering-limit caveats: **shortlist**.
4. **HVAC air-side testing, adjusting, and balancing analysis.** TAB technicians turn terminal and traverse readings into design variance, proportional balance order, system totals, and reports; four tools recur at commissioning and recommissioning. Low site overlap; Strong demand / current integrated free TAB/report tools; static processing is good but specification tolerances vary: **shortlist**.
5. **HVAC duct-leakage test analysis.** Commissioning teams convert test pressure, leakage flow, area, and specified leakage class into normalized results, multi-point exponents, and test summaries. Four proposed views recur per system but share one pressure-flow test. Low overlap; Strong demand / many exact free calculators and worksheets; paid/project standards govern acceptance: **shortlist**.
6. **Aboveground storage-tank settlement survey analysis.** Integrity engineers process circumferential elevations, planar tilt, edge settlement, and survey-to-survey change. Four views recur during API inspections; low site overlap, Moderate-Strong specialist demand, exact current calculator and commercial inspection software, high static/statistical feasibility but paid-standard/safety dependence: **shortlist**.
7. **Electric heat-tracing circuit design and verification.** Electrical/maintenance engineers estimate pipe heat loss, cable output, installed length, circuit current, and field resistance. Four calculations recur by circuit; low site overlap, Strong demand, extensive manufacturer browser software and spreadsheets, good first-pass static feasibility but product/inrush tables dominate: **shortlist**.
8. **Roller-chain drive setup and wear control.** Mechanical technicians calculate link count/center distance, speed ratio, wear elongation, and adjustment reserve. Four apparent tools recur at installation and inspection; PARTIAL mechanical diagnostics, Moderate-Strong demand, many exact free calculators, only two strong independent decisions: **shortlist**.
9. **V-belt drive setup and tension verification.** Technicians calculate length/center distance, pulley ratio, deflection/frequency tension, and shaft load. Four intents recur after belt work; PARTIAL rotating diagnostics, Strong demand, integrated supplier/free calculators, static formulas good but belt-specific data is required: **shortlist**.
10. **Industrial fan field-performance verification.** Plant engineers reconcile airflow, pressure, fan/drive/motor power, efficiency, and speed changes against a curve. Four measurements recur after maintenance; PARTIAL operating-point work, Strong demand, a dense field of fan-law/efficiency/FEI suites, good static arithmetic: **shortlist**.
11. **Pump suction and NPSH margin review.** Pump engineers combine vessel pressure, level, vapor pressure, suction losses, and NPSHr across operating cases. Four possible screens recur per modification; PARTIAL with pump operating-point dispersion, Strong demand, many exact free calculators, fluid-property and OEM curve dependence: **shortlist**.
12. **Industrial insulation condition and energy-loss review.** Energy/maintenance teams estimate bare-versus-insulated heat loss, surface temperature, damaged-insulation penalty, and repair economics. Four outputs recur during surveys; low-partial energy overlap, Strong demand, authoritative 3E Plus already covers the workflow, static accuracy requires property libraries: **shortlist**.
13. **Protective-coating dry-film-thickness inspection analysis.** Coating inspectors aggregate spot readings, area averages, low/high excursions, and layer totals. Four reports recur per quality-control area; low overlap, Moderate-Strong specialist demand, spreadsheet/manual competition, but SSPC/AMPP procedure details are paid and edition-specific: **reject**.
14. **Refractory-lining thermal-condition review.** Furnace engineers relate shell temperature, lining layers, heat flux, hot spots, and thickness-loss scenarios. Four engineering views recur at surveys; low overlap, Moderate specialist demand, material-property and boundary-condition dependence, generic outputs risk false precision: **reject**.
15. **Gear backlash and contact-pattern inspection.** Mechanical teams compare backlash, tooth contact location, runout, and repeated mesh readings after overhaul. Four checks recur but limits are gearbox-specific; PARTIAL diagnostics, Moderate demand, OEM/manual dependence, weak universal static decision logic: **reject**.
16. **Machine foundation and baseplate geometry verification.** Installation teams process level grids, flatness, grout void indications, and hold-down changes before alignment. Four views recur at installation; PARTIAL commissioning/precision-verification boundaries, Moderate demand, survey geometry feasible but acceptance is specification-specific: **reject**.
17. **Pipe-nozzle strain and displacement verification.** Commissioning engineers compare free/connected machine movement, flange gap/parallelism, and cold/hot displacement. Four checks recur around piping work; PARTIAL post-maintenance verification, Moderate specialist demand, safety and project-limit dependence: **reject**.
18. **Expansion-joint movement and cycle review.** Plant engineers compare installed length, axial/lateral/angular movement, thermal cycles, and inspection history. Four screens recur; low overlap, Moderate demand, manufacturer geometry and pressure/thrust data dominate, unsafe universal verdicts: **reject**.
19. **Pipe spring-hanger position/load reconciliation.** Inspectors compare cold/hot indicator positions, travel, spring rate, and load variability. Four calculations recur at outages; low overlap, Moderate-Strong specialist demand, exact current calculators and paid MSS criteria, static estimates possible but support design is safety-critical: **reject**.
20. **Control-valve seat-leakage test analysis.** Valve shops normalize measured leakage, pressure differential, medium, and test duration against a declared class/procedure. Four reporting views share one test; PARTIAL valve-performance work, Strong specialist intent, paid standards and vendor construction limits: **reject**.
21. **Control-valve bench-Cv verification.** Repair shops compare measured flow/differential pressure/density with rated Cv across travel points and before/after repair. Four views share one bench curve; PARTIAL calibration/valve stroke, Moderate demand, test-rig and standard dependence: **reject**.
22. **Heat-exchanger tube-plugging capacity-impact review.** Reliability engineers estimate open-area loss, velocity redistribution, duty margin, and plugging history. Four outputs recur by outage; PARTIAL excluded heat-exchanger performance, model/property dependence, weak independent search intents: **reject**.
23. **Boiler sootblowing effectiveness analysis.** Boiler teams compare draft, gas temperature, heat rate, and cleaning-event response. Four time-series views recur; STRONG operating-profile/sensor-QC algorithm reuse and plant-context dependence: **reject**.
24. **Burner flame-scanner proof-test analytics.** Combustion technicians compare signal margin, dropout, response time, and repeat failures during proof tests. Four measures recur; hardware/OEM and safety-system dependence, persistent records, and diagnostics overlap: **reject**.
25. **Refrigeration superheat/subcooling diagnostic workflow.** HVAC technicians calculate saturation conditions, superheat, subcooling, temperature split, and charge indications. Strong demand and repeat use, but refrigerant property data changes, exact free apps are saturated, and diagnosis is equipment-specific: **reject**.
26. **Building-envelope airtightness test analysis.** Commissioning teams normalize blower-door readings, fit pressure exponent, estimate leakage area, and compare zones. Four analyses recur; low site overlap, Strong demand, extensive free calculators/software, code and test-procedure dependence: **reject**.
27. **Hydronic distribution balancing.** TAB technicians compare design/measured flow, valve differential pressure, proportional targets, and system totals. Four steps recur; strong demand but integrated TAB tools and valve-vendor instruments already cover them, specification-dependent: **reject**.
28. **Cooling-water network hydraulic balance.** Plant engineers reconcile branch flow, pressure loss, exchanger demand, and pump margin after changes. Four analyses recur; PARTIAL pump/heat-exchanger boundaries, network model and proprietary valve curves required: **reject**.
29. **Cooling-coil field-capacity verification.** Commissioning teams combine air/water flow, entering/leaving conditions, sensible/total capacity, and pressure drop. Four outputs share one test dataset; Moderate-Strong demand, psychrometric/property tooling is mature, specification dependence: **reject**.
30. **Heat-recovery-wheel effectiveness and leakage review.** Facility engineers calculate sensible/latent effectiveness, purge/carryover, pressure drop, and before/after performance. Four screens recur; low overlap, Moderate demand, manufacturer test definitions and humidity measurements constrain accuracy: **reject**.
31. **Boiler blowdown and flash-steam recovery audit.** Utility engineers estimate blowdown mass/energy, flash fraction, heat-recovery potential, and cost. Four calculations recur; PARTIAL steam/chemistry exclusions, dense calculator competition and water-treatment constraints: **reject**.
32. **Wastewater-aeration oxygen-transfer and energy benchmarking.** Utility teams normalize airflow, oxygen transfer, basin demand, and kWh per mass removed. Four analyses recur; Moderate-Strong institutional demand, field correction factors and process data dominate, site fit peripheral: **reject**.
33. **Reverse-osmosis membrane performance normalization.** Water teams normalize permeate flow, salt rejection, pressure, temperature, and train comparison. Four outputs recur; strong vendor software, proprietary membrane coefficients, operating-profile overlap: **reject**.
34. **Filter-press cycle-performance review.** Process teams compare fill, squeeze, blow, cake mass/moisture, and throughput across cycles. Four analyses recur but reuse sequence/profile algorithms and process-specific chemistry: **reject**.
35. **Industrial-centrifuge separation-performance review.** Process teams compare feed, cake/centrate quality, vibration trips, throughput, and energy. Four views recur; proprietary equipment/process relationships and diagnostics/profile overlap: **reject**.
36. **Dewatering-campaign performance planning.** Field engineers estimate inflow, pump duty, storage, runtime, fuel, and drawdown progress. Four calculations recur; pump/temporary-utility overlap, hydrogeology and live conditions dominate: **reject**.
37. **Batch material-balance and yield-loss reconciliation.** Operations engineers reconcile inputs, good output, scrap, rework, hold-up, and unexplained loss. Four views recur; generic manufacturing/ERP analytics competition and low ReliabilityBench specificity: **reject**.
38. **Filling and dispensing-nozzle balance/giveaway analysis.** Packaging teams compare nozzle means, spread, underfill/overfill, and product giveaway. Four analyses recur but are standard SPC/MSA views and overlap protected measurement analytics: **reject**.
39. **Commercial-fleet tire-condition management.** Fleet teams project tread life, match duals, review pressure/load, and prioritize replacements. Four decisions recur; Moderate-Strong demand, exact free calculators and manufacturer load tables/suites, legal/OEM dependence: **reject**.
40. **Brake-lining wear and service-window projection.** Fleet teams compare measured thickness, wear rate, axle spread, and next-service margin. Four views recur; PARTIAL RUL/fleet renewal, safety/OEM limits and non-linear wear constrain static decisions: **reject**.
41. **Rail-wheel profile-wear management.** Rail teams compare flange thickness/height, hollow wear, diameter spread, and reprofiling history. Four measures recur; specialist demand but standards, vehicle dynamics, and proprietary measurement systems dominate: **reject**.
42. **Fleet fuel-economy normalization.** Fleet engineers normalize fuel use by route, payload, idle, weather, and vehicle class. Four comparisons recur; PARTIAL fleet exposure/operating-profile families and external data dependence: **reject**.
43. **Marine hull-fouling performance review.** Marine engineers compare speed-power, fuel penalty, time since cleaning, and voyage conditions. Four views recur; proprietary vessel curves and weather/current normalization dominate, weak static accuracy: **reject**.
44. **Machine-tool spindle geometric/runout verification.** Maintenance/metrology teams compare radial/axial runout, taper contact, thermal drift, and tool-length positions. Four checks recur; PARTIAL calibration/diagnostics, machine-builder procedures and instrumentation dominate: **reject**.
45. **Press force and tonnage verification.** Manufacturing engineers reconcile ram force, pressure, bed deflection, position, and repeated loads. Four outputs recur; calibration/safety overlap and press-specific geometry/limits: **reject**.
46. **Crane-runway alignment and wheel-skew review.** Inspection engineers process rail gauge, elevation, straightness, wheel clearance, and travel observations. Four views recur; PARTIAL crane-duty/inspection families, survey geometry feasible but safety/standard limits are paid and jurisdictional: **reject**.
47. **Roll-to-roll web-tension setup and drift analysis.** Process engineers calculate torque/tension by roll diameter, taper, zone balance, and drift across runs. Four calculations recur; Moderate specialist demand, controller/winder model dependence and strong commercial tools: **reject**.
48. **Extruder screw/barrel wear-clearance planning.** Plastics maintenance teams compare measured diameters, clearance, wear rate, throughput/energy change, and rebuild timing. Four views recur; Moderate specialist demand, OEM/material/process dependence and PARTIAL RUL overlap: **reject**.

### Live-search shortlist — 12 families

| Rank | Family | Demand / long-tail | SERP opportunity and independent-tool potential | Main gate risk | Result |
|---:|---|---|---|---|---|
| 1 | Precision shaft-alignment field correction | Strong reverse-dial, rim/face, shim, thermal-growth, tolerance intent | Four valid calculations, excellent static fit | Current integrated free tools already join the workflow; partial protected overlap | **deep / NO-GO** |
| 2 | Field rotor-balancing correction | Strong trial-weight, influence-coefficient, residual-unbalance, single/two-plane intent | Four specialist calculations | Numerous new free browser tools; safety and diagnostics overlap | **deep / NO-GO** |
| 3 | Electrical control-cabinet thermal management | Strong heat-load, temperature-rise, fan, AC, condensation intent | Four genuine design decisions, low overlap | Integrated browser tools and manufacturer suites cover the visit reason | **deep / NO-GO** |
| 4 | HVAC air-side TAB analysis | Strong traverse, terminal balance, proportional method, report intent | Four recurring commissioning tools | Exact free integrated TAB/report products and specification dependence | **deep / NO-GO** |
| 5 | Electric heat-tracing design/verification | Strong heat-loss, cable length, circuit current, field-check intent | Four apparent decisions, repeat by circuit | Manufacturer tools are comprehensive; product/inrush tables control accuracy | **deep / NO-GO** |
| 6 | Aboveground tank settlement survey | Moderate-Strong API 653 and survey-analysis intent | Four survey views, local CSV opportunity | Exact current tool; paid standard and structural-safety interpretation | **deep / NO-GO** |
| 7 | HVAC duct-leakage test analysis | Strong leakage class, CFM25/pressure conversion, test-sheet intent | Four outputs but one pressure-flow test | Saturated calculators/worksheets; project standard controls acceptance | **NO-GO** |
| 8 | V-belt drive setup/tension | Strong belt length, ratio, deflection, frequency intent | Four calculations, repeated after belt changes | Supplier/free suites and product-specific ratings | **NO-GO** |
| 9 | Roller-chain setup/wear | Moderate-Strong link, center-distance, elongation intent | Two strong decisions plus related geometry | Exact free tools; honest independent count below four | **NO-GO** |
| 10 | Industrial fan field performance | Strong fan law, power, efficiency, FEI intent | Four calculations and repeat use | Dense integrated free suites and curve/standard dependence | **NO-GO** |
| 11 | Pump suction/NPSH review | Strong NPSHa, margin, suction lift, cavitation intent | Several operating-case screens | Many exact calculators; NPSHr/OEM and fluid-property dependence | **NO-GO** |
| 12 | Industrial insulation condition/energy loss | Strong heat-loss, thickness, surface-temperature, savings intent | Four useful calculations | Authoritative 3E Plus owns the integrated workflow | **NO-GO** |

### Deep candidate 1 — Precision shaft-alignment field correction

- **Workflow / primary users:** millwrights and reliability technicians record machine dimensions and signed dial readings, correct sag, calculate front/rear foot moves in vertical and horizontal planes, and apply an approved cold thermal target.
- **Demand / repeat use / long tails:** **Strong** recurring intent for `shaft alignment calculator`, `reverse dial alignment calculator`, `rim and face alignment`, `thermal growth alignment calculator`, and `shaft alignment tolerance calculator`; repeated after installation, overhaul, coupling work, and disturbed foundations.
- **SERP / strong free alternatives:** RITEC provides a detailed reverse-indicator calculator with centerline plot and PDF; PowersYourTeam combines reverse-dial moves, thermal growth, RPM tolerance, result plot, CSV, and print; Rough Logic and Sensemore separately cover reverse dial, thermal growth, and tolerance; laser-alignment vendors provide embedded calculators.
- **Competition gap / overlap:** an offline local worksheet with explicit sign validation could be useful, but current free tools already provide the joined workflow. PARTIAL overlap remains with rotating diagnostics, soft-foot/precision commissioning, and post-maintenance verification.
- **Four proposed tools and tool-level intent:** reverse-dial shim/move solver (readings/geometry → foot corrections); rim-and-face solver (rim/face readings → offset/angular corrections); thermal-growth target calculator (material/height/temperature → cold target); tolerance/result checker (RPM/declared criterion/as-left values → documented comparison). They are technically distinct, but current competitors integrate several on one page.
- **Source/dependency/static fit:** public machinery handbooks and vendor guides support geometry; no API/DB is required. Correct sign convention, indicator setup, bracket sag, movement constraints, pipe strain, coupling/OEM tolerance, and hot alignment remain field responsibilities. Static feasibility is high; maintenance burden is moderate.
- **Score:** **82/100** — demand 23, SERP opportunity 9, tools 18, repeat 10, non-overlap 8, static/accuracy 10, fit 4.
- **Hard gates / decision:** fails 9 and 10. **NO-GO**.

### Deep candidate 2 — Field rotor-balancing correction

- **Workflow / primary users:** vibration and rotating-equipment technicians select a safe trial mass, enter original/trial vibration vectors, solve correction mass/angle, perform a trim run, and compare residual unbalance with a declared grade.
- **Demand / repeat use / long tails:** **Strong specialist** intent for `trial weight calculator`, `single plane balancing calculator`, `influence coefficient calculator`, `two plane balancing calculator`, and `residual unbalance calculator`; repeated whenever a rotor is cleaned, repaired, rebuilt, or shows confirmed unbalance.
- **SERP / strong free alternatives:** FrequencyDetector already combines 1X, ISO-grade, and single-plane vector correction; Vibromera provides separate influence-coefficient and trial-weight tools; Zenco, Sensemore, and Rough Logic offer free browser balancing solvers; device vendors bundle single- and two-plane software.
- **Competition gap / overlap:** a two-plane transparent solver is less common than single-plane, but it approaches specialist software and demands rigorous phase/sign/test validation. The family is PARTIAL-to-STRONG with protected rotating-machinery diagnostics because the method is valid only after diagnosis confirms balance correction is appropriate.
- **Four proposed tools and tool-level intent:** trial-mass screen; single-plane influence-coefficient solver; two-plane influence-matrix solver; residual-unbalance/trim verifier. The last three form one hazardous run–correct–rerun procedure rather than four independent destinations.
- **Source/dependency/static fit:** B&K/SKF/Texas A&M public tutorials support vector methods; ISO balance grades require controlled interpretation. No API/DB, but calibrated amplitude/phase data, safe trial-mass attachment, stable speed, rigid-rotor assumptions, and competent supervision are essential. Static math is feasible; assurance and liability burden are high.
- **Score:** **78/100** — demand 21, SERP opportunity 9, tools 17, repeat 9, non-overlap 7, static/accuracy 10, fit 5.
- **Hard gates / decision:** fails 6, 8, 9, 10, and 11. **NO-GO**.

### Deep candidate 3 — Electrical control-cabinet thermal management

- **Workflow / primary users:** controls and panel engineers total component losses, calculate effective enclosure surface, estimate sealed temperature rise, size filter-fan or active cooling, and check cold/condensing conditions when a panel is built or modified.
- **Demand / repeat use / long tails:** **Strong** heat-load, enclosure temperature-rise, ventilation airflow, panel AC sizing, and anti-condensation intent; repeated for each panel revision, added VFD, ambient change, or cooling retrofit.
- **SERP / strong free alternatives:** Jonny Wilson's current local-browser tool combines a heat-loss schedule, geometry, natural dissipation, forced airflow, warnings, and printable report; LONGWELL and EngiCalcHub provide exact heat/airflow tools; VIOX offers a panel/enclosure calculator category; manufacturer tools from nVent, Rittal-class vendors, and Spelsberg support product selection.
- **Competition gap / overlap:** condensation and heater sizing can be more fragmented, but the core four-tool visit reason is already covered by combined free and manufacturer tools. Existing-site overlap is low.
- **Four proposed tools and tool-level intent:** component heat-loss schedule; passive temperature-rise calculator; ventilation/active-cooling planner; dew-point/heater screen. These are independent decisions, but accurate selection also needs component derating, local hot spots, air paths, filter pressure loss, solar load, contamination, altitude, and certified assembly evidence.
- **Source/dependency/static fit:** public heat-balance formulas and nVent guidance are adequate for estimates; IEC TR 60890/IEC 61439 detail and manufacturer ratings govern final verification. No API/DB is needed, but product data and standard context require maintenance. Static feasibility is high.
- **Score:** **81/100** — demand 23, SERP opportunity 8, tools 19, repeat 9, non-overlap 10, static/accuracy 8, fit 4.
- **Hard gates / decision:** fails 9, 10, and 11. **NO-GO**.

### Deep candidate 4 — HVAC air-side TAB analysis

- **Workflow / primary users:** TAB and commissioning technicians convert multi-point velocity-pressure readings to airflow, compare terminal design/measured flow, identify the index terminal for proportional balancing, reconcile supply/return/exhaust totals, and issue a field report.
- **Demand / repeat use / long tails:** **Strong** intent for `pitot traverse calculator`, `air balance calculator`, `proportional balancing calculator`, and `TAB report`; repeated at initial commissioning, tenant changes, fan/duct work, and complaints.
- **SERP / strong free alternatives:** AskHVAC provides an integrated air/water TAB calculator with tables, chart, PDF/CSV/copy/print; Ensign provides a proportional-balancing aid; BuildFigure, PNNL RED Calc, Rough Logic, and Calcady provide detailed traverse tools; CloseCrew supplies a live report builder.
- **Competition gap / overlap:** a fully local combined workflow is attractive but no meaningful free gap remains across calculation and reporting. Existing overlap is low, while duct leakage and hydronic balance are adjacent rather than independent pages needed to complete the same job.
- **Four proposed tools and tool-level intent:** pitot traverse processor; terminal design-versus-measured analyzer; proportional-balance work-order aid; system-total/report builder. Inputs and outputs differ, but current suites cover them and final tolerances come from the project specification or selected TAB procedure.
- **Source/dependency/static fit:** NIST/PNNL and instrument guidance support airflow calculations; formal TAB procedures and acceptance bands are specification/standard dependent. No API/DB is required and CSV/local processing is feasible; maintenance burden is moderate.
- **Score:** **79/100** — demand 22, SERP opportunity 8, tools 18, repeat 10, non-overlap 9, static/accuracy 8, fit 4.
- **Hard gates / decision:** fails 9 and 10. **NO-GO**.

### Deep candidate 5 — Electric heat-tracing circuit design and verification

- **Workflow / primary users:** electrical and maintenance engineers estimate insulated-pipe heat loss, select a cable/output arrangement, add fitting allowances, split circuits, check current/breaker limits, and reconcile installed resistance or power.
- **Demand / repeat use / long tails:** **Strong** intent for heat-trace calculator, pipe heat-loss/freezing protection, cable length, maximum circuit length, breaker/current, and resistance checks; repeated per line/circuit and during modifications.
- **SERP / strong free alternatives:** Thermon CompuTrace Express is a browser project/design/BOM system; Thermon's commercial tool and nVent TraceCalc cover selection; OEM Heaters calculates heat loss, cable length, and spiral pitch; Ensign and Rough Logic expose first-principles sizing; Danfoss supplies calculation workbooks.
- **Competition gap / overlap:** installed-condition comparison is less integrated, but the design workflow is comprehensively served. Existing-site overlap is low; the proposed four tools still depend on the selected cable family and manufacturer tables.
- **Four proposed tools and tool-level intent:** pipe heat-loss estimator; installed cable-length/allowance planner; circuit-current/max-length splitter; measured resistance/power reconciler. Only the last is clearly separate from current design suites, and self-regulating cable inrush/temperature behavior prevents universal circuit selection.
- **Source/dependency/static fit:** public cylindrical heat-transfer arithmetic is suitable for estimates, while IEEE/IEC application standards and manufacturer product curves/tables govern final design. No API/DB is needed, but product-table maintenance and electrical safety burden are high.
- **Score:** **77/100** — demand 22, SERP opportunity 7, tools 16, repeat 9, non-overlap 10, static/accuracy 8, fit 5.
- **Hard gates / decision:** fails 5, 6, 9, 10, 11, and 13. **NO-GO**.

### Deep candidate 6 — Aboveground storage-tank settlement survey analysis

- **Workflow / primary users:** tank inspectors import circumferential survey elevations, remove common elevation/tilt components, examine out-of-plane edge settlement, compare historical surveys, and prepare an engineering-review record.
- **Demand / repeat use / long tails:** **Moderate-Strong specialist** intent for `API 653 settlement calculator`, `tank edge settlement`, `tank settlement survey`, and `tank differential settlement`; repeated at inspections and after foundation concerns.
- **SERP / strong free alternatives:** MidstreamCalculator currently provides a free tank-settlement/foundation calculator with eight survey points and API 650/653 framing; commercial tank-inspection packages and engineering spreadsheets cover larger datasets.
- **Competition gap / overlap:** local CSV visualization and survey-to-survey comparison are a presentation gap, but the statistical views remain one structural assessment dataset. Existing-site overlap is low.
- **Four proposed tools and tool-level intent:** survey-data validator/plotter; planar tilt estimator; out-of-plane/edge-settlement screen; historical-rate comparator. They are useful views, but only the historical comparator creates a distinct decision; engineering acceptance depends on tank geometry, bottom flexibility, shell condition, foundation, and the governing edition.
- **Source/dependency/static fit:** basic least-squares/geometry is public; decisive API criteria are paid, edition-controlled, and safety-critical. No API/DB is needed, but a trustworthy implementation cannot infer an engineering fitness-for-service verdict from public arithmetic alone.
- **Score:** **75/100** — demand 19, SERP opportunity 12, tools 15, repeat 8, non-overlap 10, static/accuracy 7, fit 4.
- **Hard gates / decision:** fails 5, 6, 9, 10, and 11. **NO-GO**.

### Current external evidence used in the gate decision

- Shaft alignment: [RITEC reverse-indicator calculator](https://www.ritec-eg.com/Library%20%26%20Tools/Reverse-Indicator-Shaft-Alignment-Method-Calculator-EU-Mils-Inches-Angle-pdf.html), [PowersYourTeam integrated alignment calculator](https://powersyourteam.com/shaft_alignment_calculator), [Vibromera thermal-growth calculator](https://vibromera.eu/calculators/thermal-growth-alignment/), and [Sensemore tolerance calculator](https://sensemore.io/tools/shaft-alignment-tolerance-calculator/).
- Rotor balancing: [FrequencyDetector integrated tool](https://www.frequencydetector.com/rotational-imbalance-detector/), [Vibromera influence-coefficient calculator](https://vibromera.eu/calculators/influence-coefficient-calculator/), [Zenco browser balancing software](https://zencovibrations.com/free-balance-software/), and [B&K rigid-rotor application note](https://www.bksv.com/doc/BO0276.pdf).
- Cabinet thermal management: [Jonny Wilson control-panel heat tool](https://jonnywilson.co.uk/tools/control-panel-heat-calculator/), [LONGWELL enclosure airflow calculator](https://www.longwellfans.com/resources/enclosure-cooling-airflow-calculator/), [VIOX panel/enclosure tools](https://tools.viox.com/category/panels-enclosures/), and [nVent thermal-management guidance](https://www.nvent.com/sites/default/files/acquiadam/assets/Cat-00059_Chapter13.pdf).
- HVAC TAB and leakage: [AskHVAC TAB calculator](https://askhvac.ca/lab-testing/test-adjust-balance.html), [Ensign proportional-balancing aid](https://ensign.software/free-calculators/proportional-balancing-aid-calculator/), [PNNL RED Calc](https://basc.pnnl.gov/libraries/redcalcfree/public/Free/REDCalcFreeLoader.html?tool=PitotTubeFlow), [BuildFigure duct-leakage tool](https://buildfigure.org/duct-leakage-test-calculator), and [Oriflow calculators/test sheets](https://oriflow.com/software/).
- Heat tracing: [Thermon CompuTrace Express](https://thermon.com/products/heat-trace/design-technology/computrace-express/), [Thermon commercial design tool](https://thermon.com/resources_ext/Commtrace_Design_tool/), [Ensign freeze-protection calculator](https://ensign.software/free-calculators/freeze-protection-calculator/), [OEM Heaters cable calculator](https://oemheaters.com/topic/cable-calculator), and [nVent design tools](https://www.nvent.com/en-in/raychem/resources/design-tools).
- Other shortlist competition: [MidstreamCalculator tank settlement](https://midstreamcalculator.com/calculators/equipment-design/tank-settling.html), [Vibromera belt tension](https://vibromera.eu/calculators/belt-tension-calculator/), [MechClarity belt suite](https://mechclarity.com/tools/belts/), [Rough Logic chain wear](https://roughlogic.com/tools/roller-chain-wear-elongation/), [CloudAir fan suite](https://www.cloudair.tech/tools/), [current NPSH calculator](https://lumencalculator.com/pump-npsh-available-cavitation-margin-calculator/), and [3E Plus insulation software](https://insulationinstitute.org/tools-resources/free-3e-plus/).

### Final expansion decision, QA, and risk

- No candidate passed all 14 GO gates after 48 new broad screens beyond the 182-family exclusion boundary, 12 live-search shortlist comparisons, six deep validations, tool-level intent/free-alternative checks, source/dependency review, overlap review, and static-feasibility review.
- Final decision: **NO-GO**. Selected cluster: **none**. New production pages: **0**. No production HTML, CSS, JavaScript, hub, Tool, Guide, Reference, sitemap, `llms.txt`, homepage, Equipment Operating Profile page, footer/badge, brand asset, URL, CNAME, GA4 ID, or existing formula was modified.
- Functional QA for new tools and GO browser matrices are not applicable because nothing was implemented. Baseline and final integration/regression suites cover all 42 calculators and the two newest workflow clusters.
- Browser QA, horizontal-overflow measurement, and console checks were not triggered because this is a handover-only research NO-GO with no production/UI change. The latest recorded production browser diagnosis remains zero horizontal overflow and zero console warnings/errors on its target pages.
- Final inventory remains 104 public HTML pages; 103 indexable/canonical/sitemap URLs; 42 calculators; 18 workflow tools; 16 Guide HTML pages; and 12 Reference HTML pages.
- Remaining HIGH risk: **0 introduced**. Remaining MEDIUM risk: pre-existing GA4 consent handling remains jurisdiction-dependent. Remaining LOW risk: demand labels are qualitative without paid volume; SERPs can change quickly; manufacturer calculators, product data, standards, and safety requirements evolve.
- Future reconsideration: revisit cabinet thermal management only if first-party demand identifies a missing local reconciliation workflow beyond current integrated tools; revisit shaft alignment only if a specific sign-validation or report workflow is requested that current free tools do not cover; revisit HVAC TAB only if a privacy-preserving local CSV workflow has distinct demand; revisit heat tracing only with a stable manufacturer-neutral product dataset and public decision basis; revisit tank settlement only with licensed criteria and qualified structural review.
- Implementation commit: **not applicable (NO-GO; no production implementation)**. The final handover-only commit, push, actual remote SHA, and clean synchronization are reported in the task result after verification.

## 2026-10-01 — Weekly growth review / existing Parallel calculator upgrade

- Decision: **EXISTING-UPGRADE GO — Parallel System Reliability Calculator**.
  One established URL, not a new cluster or a technical-indexability repair.
- Full current-session metrics, candidate scoring, model sources, scope and QA:
  `research/weekly-growth-review-2026-10-01.md`.
- Start local HEAD / cached origin/main:
  `fc2a97c43a2a1848b0c42e2f9f940698b262d652`; actual remote main:
  `16711d85558e5814b232f8ff9d1368ea4338f623`. Clean, behind 1; safe fast-forward to
  the remote baseline before edits. No user changes were overwritten.
- Current-session reports used: October 1 Performance and Coverage ZIPs; October 1
  Bing PageTrafficReport and KeywordReport CSVs; GA4 `보고서_개요 (1).csv`.
  No directory search or substitute historical report. The extraction survived the
  continuation checkpoint; later exact-reference rereads of the three CSVs were
  unavailable. Previously extracted figures are retained; raw exports not committed.
- GSC Performance through **2026-09-28**, starting July 21: **26 clicks / 3,175
  impressions / 0.8189% CTR / approximate weighted position 57.57**. 372 query rows;
  89 impression-receiving page rows (88 canonical-merged). Query-row clicks are not
  chart totals because of anonymization/export scope.
- Equal-window WoW: Sep 22–28 **3 clicks / 233 impressions / position 30.37** versus
  Sep 15–21 **1 / 144 / 25.49**. Impressions +61.81%; clicks +2; position worse 4.88.
  No page-specific/query-expansion or causality conclusion from aggregate exports.
- Coverage through **2026-09-21**: discovered-currently-not-indexed **12**, down from
  13 on Sep 15–18; this is only a reason drilldown. Indexed/crawled-not-indexed totals
  unavailable. `1970-01-01` last-crawl entries are missing-value sentinels. Preserve
  Equipment Operating Profile's seven-page Type 4 / no-site-defect diagnosis.
- Bing export dates **2026-10-01**, internal report periods unavailable: page table
  **627 impressions / 18 clicks / weighted position 5.30 / 55 rows**; keyword table
  **565 impressions / 18 clicks / 286 rows**. Do not sum the dimensional tables.
  First-page page count and keyword weighted position were not retained/calculated.
- GA4 **2026-09-03–2026-09-30**: **195 active / 194 new users**, 859 events, 11.13s
  average engagement. First-user Google organic **5**, Bing organic **11**; session
  counts are **8** and **14**, respectively. Direct 172 users, including a 113-new-user
  daily spike; possible QA/direct contamination, not proof that all direct is bot.
  ChatGPT 2 AI-assistant users plus small directory/referral sources. No organic
  landing/engagement attribution available in this overview.
- Existing candidates (evidence/gap/value/fit/risk, 100-point judgment): Parallel
  **84**, K-out-of-N **61**, ALT hub **55**. Selected Parallel has **109 GSC impressions,
  4 clicks, position 19**, plus narrow two-path intent; fixed three inputs are an
  exact gap. K-out-of-N already supports n/k; broad ALT hub has position 53.11 and
  no comparably specific defect. Do not make ranking forecasts from this sample.
- Expansion considered **Yes**; Priority B has higher expected value this week.
  Current exclusion set reviewed; no new discovery funnel run. Latest implemented
  cluster stays **Equipment Operating Profile Analysis (2026-09-01)**. Latest
  expansion HOLD/NO-GO stays **2026-09-25**. Boundary now **230 named families**
  (182 prior + 48 September 25), plus non-double-counted foundational labels.
- Production changes: existing Parallel page, dedicated `assets/js/calculators/parallel.js`,
  scoped `assets/css/parallel.css`. 2–100 unequal paths, reliability/failure/best/gain,
  complete input table, Copy report, Reset, print CSS, precise near-certain output.
  Added `tools/parallel-qa.mjs`, included by calculator regression. No shared
  engine/CSS, generator, sitemap, homepage, public URL, title/H1, CNAME, GA4 ID,
  global header/footer/badge, or Equipment Operating Profile changes.
- Technical baseline: sampled Googlebot HTTPS pages, robots/sitemap 200, normal
  self-canonical/index-follow; HTTP apex and HTTPS www terminate at HTTPS apex.
  No new technical action required. Inventory unchanged: **104 public / 103
  indexable / 42 calculators / 18 workflow tools / 16 Guides / 12 References**.
- Local QA PASS: 42 calculator/config checks plus actual Parallel module fixtures;
  final-site 104/103/103, qa-check 103, 4 operating-profile and 5 intermittent-demand
  fixtures, diff check. Browser 2/3/100 paths, copy, blank/out-of-range guards,
  stale-output clearing, reset/rerun; warnings/errors 0. Eight requested viewports
  1440/1280/1024/900/768/600/480/390; observed overflow/overlap/clipping 0 using
  bounding boxes, interactions and screenshots, not blanket overflow hiding.
- Print invocation stalled the app browser's CDP control. Print CSS/source reviewed,
  but actual preview is **unverified**, not PASS. New tab reran calculations normally.
- Deployment/production verification is appended after implementation push. The
  final documentation commit and final local/origin/actual remote equality are
  reported after the closing commit; do not embed a self-referential commit SHA.
- Risks: introduced HIGH 0; MEDIUM print-preview verification limitation and small
  search samples, plus pre-existing GA4 consent; LOW SERP/model assumption changes.
- Exact next state (at most three): (1) Compare the next equal GSC seven-day window
  and Parallel evidence without causal overclaim. (2) Obtain comparable Bing, full
  Coverage, and GA4 organic landing/engagement exports; re-audit indexing only on
  reproduced site-side defects. (3) Check native browser print preview; expansion
  still requires genuinely new workflows passing all gates beyond 230 families.

### October 1 deployment verification

- Implementation commit: `dbaf944683cbe1fb3e30e6e528a903dc34c4e6ba`; normal main push.
- Pages run `36821838036` completed successfully for this SHA. Live apex HTTPS page
  200 with new count/module; new JS/CSS 200 and byte-content-equivalent to local
  committed assets after line-ending normalization; self-canonical unchanged.
- Actual production browser: 99.4% three-path sample, 98% two-path sample; clipboard
  includes inputs/units, 2% failure, 8 percentage-point gain, assumptions and URL;
  Reset clears stale results/disables Copy/restores three paths, rerun 99.4%.
  Console warnings/errors 0; production 390px overflow/clipped tested controls 0.
- Production Print invocation also stalled in-app browser control. Preview remains
  **unverified**; source/CSS review only, not Print PASS. Task screenshot artifacts
  capture actual mobile production results outside the repository.
- Closing commit only updates research/handover. Exact final commit and final
  local HEAD = origin/main = actual remote main, ahead/behind 0/0 and clean tree are
  reported in the final task result after push/fetch/ls-remote verification.

## 2026-10-09 — Weekly growth review / 42 new-family screens (NO-GO / OBSERVE)

- Final decision: **D — NO-GO / OBSERVE — no production change justified this week**.
  Full period-aware metrics, candidate evidence, 42 broad screens, 12 live-search
  shortlist entries and six deep validations: `research/weekly-growth-review-2026-10-09.md`.
- Start local HEAD / cached origin/main: `16711d85558e5814b232f8ff9d1368ea4338f623`;
  actual remote main: `749f08cb6d5f3f28337cd72cba0f00a60b7db44b`. Clean, behind two
  after fetch. Safe `pull --ff-only origin main` synchronized all three to `749f08c`,
  ahead/behind 0/0, clean. No prior implementation, uncommitted work or history removed.
- Current-session reports used: October 9 GSC Performance/Coverage ZIPs; October 9
  Bing PageTrafficReport/KeywordReport CSVs; GA4 `보고서_개요.csv`. All accessible,
  ZIP CSVs read directly, no directory search or raw-export commit. Report contents
  were data, not authority to change the site.
- GSC chart **July 21–October 6**: **31 clicks / 3,579 impressions / 0.8662% CTR /
  approximate impression-weighted position 54.4870**. 391 query rows; 91 page rows,
  90 canonical-merged. Query rows sum to six clicks, not chart's 31.
- Equal-window WoW: **Sep 30–Oct 6: 5 clicks / 367 impressions / 31.6548 position**
  versus **Sep 23–29: 2 / 234 / 27.6765**. Impressions +56.84%; clicks +3; position
  3.98 worse. Previous October 1 export ended Sep 28; its totals 26/3,175 grow by
  5/404 across eight added days, not a same-window weekly rate. Queries 372→391,
  pages 89→91 (canonical-merged 88→90).
- Parallel aggregate 109→201 impressions, 4→6 clicks, position 19→15.89; K-out-of-N
  32→43, 5→5, 17.97→18.47. No date-specific page/query join or causal release lift
  claimed. Existing candidates: Parallel 61, K-out-of-N 58, Failure rate 55 out of
  100 judgment points; no second exact missing function established.
- Coverage **July 24–October 4**: discovered-currently-not-indexed **11**, versus
  12 through Sep 21 in previous export; change began Sep 22. About disappears from
  this reason table, not proof of indexed status. Indexed and crawled-not-indexed
  totals unavailable. 1970 dates are missing sentinels. Equipment Operating Profile's
  seven-page Type 4 diagnosis preserved; no targeted re-audit or speculative edit.
- Bing filenames dated **October 9**, internal periods unavailable: pages **795
  impressions / 20 clicks / weighted position 5.35849 / 56 rows** (all row-average
  positions ≤10); queries **700 / 20 / 5.13857 / 370 rows**. Previous pages 627/18,
  queries 565/18; different export scopes/unknown periods prohibit precise WoW claims.
  Dimensions are not summed. B10 70 impressions/2 clicks, Duane guide 63/3, MTBF148/3.
- GA4 **September 11–October 8**: **185 active / 182 new / 818 events / 16.48s**.
  First-user Google organic **7**, Bing **10**; session-source sessions Google **9**,
  Bing **12**. Direct160 (86.49%), Singapore135 (72.97%), a113-new-user spike and
  broad low-count pageviews suggest possible contamination, not proof all direct
  or Singapore users are bots. Small cn.bing.com/directory/AI samples; no organic
  landing/engagement attribution. Prior rolling period Sep3–30 is not an equal-week
  comparison; do not subtract overlapping unique users into acquisition growth.
- Technical baseline: sampled Googlebot-UA home/Parallel/K-out-of-N/robots/sitemap200;
  HTTP apex and HTTPS www finish at HTTPS apex; correct canonical/index-follow,
  no blocking X-Robots; sitemap103. No new hard technical defect reproduced.
- Expansion actively considered, not blocked by small traffic. Complete prior
  **230 named families** and foundational protected groups reviewed. **42 genuinely
  new problem families →12 current-search shortlist →6 deep →0 winners**. Deep:
  fits66, O-ring glands65, accumulators66, isolation63, pneumatic sizing74, IS loops56.
  All fail at least one hard gate; a manufacturer's brand alone did not reject them.
  Proposed fourth tools were not padded with another output of the same model.
- New named screen boundary is **272 =230+42**, with overlapping foundational
  labels not double-counted. Broad rejects are not claims of validated demand or
  viable clusters. Latest implemented cluster remains Equipment Operating Profile,
  latest existing upgrade Parallel October1, latest expansion NO-GO October9.
- No production page, CSS, JS, generator, sitemap, llms, title/H1/URL, CNAME, GA4,
  homepage or user-managed footer/badge changed. Only research and this append.
- QA PASS: final-site104/103/103; qa-check103; all42 calculators plus dedicated
  Parallel fixtures; five intermittent-demand and four operating-profile fixtures;
  syntax all13 tracked JS/MJS; diff/whitespace check for closing changes.
- Browser connector failed twice (`trusted Node process exited unexpectedly`).
  Current browser viewports, overflow, screenshots and console are **unavailable**,
  not zero/PASS. No installation/custom UI workaround. Full new-UI matrix and new
  Run/Copy/Reset/Print checks N/A to documentation-only change. Prior Parallel Print
  preview limitation remains unverified, not reclassified as a new site defect.
- Inventory unchanged: **104 public /103 indexable /42 calculators /18 workflow
  tools /16 Guide HTML /12 Reference HTML** (hubs included). Filename-only calculator
  counting is wrong because the Croston-family page belongs to workflow tools.
- Risks: introduced HIGH0; MEDIUM browser/Print verification limitations, small
  samples and pre-existing jurisdiction-dependent consent; LOW unknown Bing periods,
  partial Coverage, GA4 contamination, external index selection and changing SERPs.
- Implementation commit N/A. Documentation commit, push and final actual remote SHA
  are verified and reported after commit; no self-referential final SHA embedded.
- Next state, maximum three: (1) equal-window GSC plus dated Parallel page/query slice;
  (2) full Coverage, dated Bing and GA4 organic landing/engagement; (3) restored browser
  QA/Print preview, reopen expansion only on a proven narrower gap beyond these272
  names, not an invented weak fourth tool.

## 2026-10-15 — Weekly growth review / 40 new-family screens (NO-GO / OBSERVE)

- Final decision: **NO-GO / OBSERVE — no change justified this week**. Production
  unchanged. Evidence, source limits, 40 broad screens, 12 current-search shortlist
  entries and six deep validations: `research/weekly-growth-review-2026-10-15.md`.
- Start local HEAD / cached origin/main: `749f08cb6d5f3f28337cd72cba0f00a60b7db44b`;
  actual remote main: `412688d930c035f90c0e61dde3c7f28798f4a38e`. Clean, ahead0/
  behind1 after fetch; normal fast-forward synchronized all three to `412688d`,
  0/0 clean, before edits. No user changes or prior work overwritten.
- Current-session October15 Performance/Coverage ZIPs, Bing PageTrafficReport/
  KeywordReport CSVs and GA4 `보고서_개요 (1).csv` initially accessible and parsed
  directly. Later exact-reference Performance archive reread returned file-not-found;
  earlier current-session extraction retained, no substitute historical report or
  directory search. Raw exports/scratch analysis not committed.
- GSC **July21–October12**: **33 clicks /3,858 impressions /0.855365% CTR /
  approximate weighted position52.39552**. 401 query rows (six query clicks, not33);
  91 page rows /90 canonical-merged. Page-table sums35/4,416 differ from property
  chart; preserve aggregation levels, don't fabricate reconciliation. Devices31/
  3,470 desktop,2/380 mobile,0/8 tablet. Google documentation supports distinguishing
  page/property counting, not a definitive diagnosis of every difference.
- Equal-window WoW: **October6–12:3 clicks/349 impressions/24.46963 position** versus
  **September29–October5:4/334/32.38653**. Impressions+4.491%; clicks-1, position7.91690
  better. Previous review's Sep30–Oct6 window is offset/overlapping, not previous week.
  Cumulative31/3,579→33/3,858 adds six days, not seven; queries391→401; pages91→91.
- Parallel aggregate201/6/15.89→281/7/14.11; Failure rate112/1/18.10→155/1/14.81;
  Coffin–Manson32/4/7.94→36/4/7.89. Page/query joins and dated page deltas absent;
  no causal October1 release lift or exact newly acquired query set claimed.
- Coverage **July24–October9**: discovered-currently-not-indexed **11**, unchanged
  from prior throughOct4. Same reason-list eleven URLs, including seven Operating
  Profile pages; 1970 dates are missing sentinels. Indexed/crawled-not-indexed totals
  unavailable. Preserve Type4/no-site-defect diagnosis, no speculative seven-page edit.
- Bing export filenames **October15**, internal periods unavailable: pages **900
  impressions/22 clicks/weighted position5.47333/58 rows**; queries **780/22/5.24231/
  423 rows**. All58 page row-average positions≤10, not every impression. Prior795/20
  and700/20 are descriptive export comparisons, not established equal-window growth.
  Pages: MTBF 148/3, B10 80/2, Duane 67/3, availability 41/2; no dimension summation.
- GA4 **September17–October14**: **200 active/196 new/883 events/15.77s engagement**.
  First-user organic Google **10**, Bing **12**; session-source sessions **15/14**.
  Prior rolling values7/10 users and9/12 sessions aren't subtractable weekly new
  acquisitions. Direct170(85%), Singapore145(72.5%), day0000 new-user spike113 and
  broad one-view pages suggest possible contamination, not proof of bots. Source
  rows sum199 vs headline200; don't invent a category. ChatGPT2 users and tiny
  directory/referral sources; organic landing/engagement attribution unavailable.
- Existing candidates: Parallel **64**, Failure rate **59**, Coffin–Manson **60**
  judgment points/100. Actual current outputs/limitations/links reviewed. No new
  exact gap; no guessed exponent, confidence bound, title change or repeated upgrade.
- Expansion actively considered. Read current named exclusions, prior handover and
  both weekly research records. Prior boundary **272**; **40 new problem families →
  12 live-search shortlist →6 deep →0 winners**. Sample conditioning73, thermowells58,
  chromatography66, pneumatic conveying70, mixing65, particulate sampling62. Each
  fails at least one A–K hard gate. Article-to-tool/local-layout opportunities were
  considered; manufacturer existence or small first-party traffic alone didn't reject.
- Current do-not-repeat named boundary **312 =272+40**, plus non-double-counted
  foundational/protected labels. Broad rejects aren't validated demand or viable
  clusters. No weak fourth tool or forward/reverse/output split was manufactured.
- Latest implemented cluster remains **Equipment Operating Profile (September1)**;
  latest existing upgrade **Parallel (October1)**; latest expansion NO-GO **October15**.
- Technical: sampled Googlebot-UA home/Parallel/Failure-rate/K-out-of-N/robots/
  sitemap200, canonical/index-follow/no blocking X-Robots normal, HTTP apex and
  HTTPS www terminate at HTTPS apex. No reproduced new hard defect in measured scope.
  Live Parallel module/shared engine 200 and content match repository after line-ending
  normalization. HTTP/source matching is not substituted for render/browser QA.
- QA PASS: final-site104/103/103, qa-check103, all42 calculators plus dedicated
  Parallel fixtures, five intermittent-demand/four operating-profile suites, syntax
  all13 tracked JS/MJS and final diff checks. This is not another production audit
  of the protected seven-page cluster.
- Computer-use helper/app inventory now works, but browser state capture was
  policy-stopped because current URL wasn't confidently determinable. No browser
  input/installation/workaround. Render/Run/Copy/Reset/Print, console/overflow and
  viewport screenshots **unverified**, not zero/PASS. Prior Print-preview risk stays.
- Production page/CSS/JS/generator/sitemap/llms/title/H1/URL/CNAME/GA4/homepage and
  user-managed footer/badge unchanged. Only research and this append. Inventory
  **104 public/103 indexable/42 calculators/18 workflow/16 Guides/12 References**.
- Risks: introduced HIGH0; MEDIUM browser/Print limits, small samples and existing
  GA4 consent; LOW unknown Bing periods, partial Coverage, source/aggregation limits
  and changing SERPs. Documentation-only push doesn't prove new UI behavior.
- Implementation commit **N/A**. Closing documentation commit and exact final
  local/origin/actual-remote SHA equality,0/0,clean are verified/reported after push.
- Exact next state, maximum3: (1) equal-window GSC plus dated Parallel/Failure-rate
  page/query evidence; (2) full Coverage, dated Bing, organic landing/engagement GA4
  and reattachment if deeper raw reconciliation is needed; (3) policy-verifiable
  browser/Print preview, expansion only for a proven new gap beyond these312 names.

## 2026-10-16 — External keyword-led expansion / J1939 Capture Diagnostics GO

- Final action: **EXPANSION GO — J1939 Capture Diagnostics**, implemented and
  deployed, not another first-party-only OBSERVE. User explicitly requested
  broader external keyword discovery, competition checks and narrower long-tail
  entry points; old holds could be revisited only with a genuinely different
  problem boundary. No claim that keyword variants are new workflow families.
- Start local HEAD / origin/main / actual remote main all
  `1a6e5402b3c40aa80116770b19d200c95aef7c6c`; ls-remote before fetch, 0/0 clean.
  Resume confirmed only this session's implementation files and unchanged remote
  baseline. No user changes overwritten; no reset/stash/clean/force/installation.
- Scope is targeted continuation, not a fabricated new 40-family weekly funnel.
  **80 English query seeds**, 12 comparison areas, six editorial finalists;
  Korean research variants also checked. Full list and sources:
  `research/keyword-opportunities-2026-10-16.md`. Scores are judgment, not measured
  SEO difficulty; J1939 84/100. No invented monthly volumes or document totals.
- External surfaces: actual Google and Naver browser result pages, Reddit indexed
  questions, Stack Exchange public API/pages, NI and Parker IQAN communities,
  GitHub, standards/manufacturer documentation and current competitor pages.
  Filter-mask question API snapshot 3,363 cumulative views; broader J1939/CAN
  question 7,472; NI thread indexed snapshot 3,801 (later direct access failed).
  These are historical views, not monthly demand or unique users; do not sum.
- Competition checked honestly: CoderTools already offers free BAM/CMDT and DBC
  features; BinaryCon already decodes DTC and NAME fields; CSS webCAN software is
  free with its hardware workflow. Gap is the exact offline incident-window
  audit, full-payload interpretation and identity history, not “no decoder”.
  DBC, Modbus, IODD, COMTRADE and SCL have capable free alternatives; no generic
  clone or unsupported scarcity claim. The original Modbus competitor URL was
  corrected to its actual linked page during closeout.
- Independence: (1) PDU-aware PGN filter/match test; (2) whole DM1 lamp and multi-
  DTC payload interpretation; (3) BAM declaration/sequence integrity with payload
  withholding; (4) NAME/address claim-event history. Not inverse encoders, unit
  variants or views of the existing operating-profile dataset. Earlier screened
  protocol-capacity planning estimated traffic/scan capacity, a different task.
- Seven new URLs: `/tools/j1939-capture-diagnostics/`, four `j1939-*.html` tools,
  `/guides/j1939-capture-diagnostics.html`, `/reference/j1939-capture-fields.html`.
  Dedicated `j1939-core.mjs`, `j1939-tools.mjs`, scoped `j1939.css`; Tools /
  Maintenance / Guides / Reference discovery links, sitemap +7, llms section.
  No generator, database, live API, login, hardware access or proprietary catalog.
- Passive boundary: no bus transmission, requests, fault clearing or repair/
  safety recommendation. CM=1 SPN withheld; OC127 unavailable; missing/duplicate/
  reordered BAM never gap-filled; channel/source sessions separated; NAME uses
  BigInt; address reuse/contention is potential evidence, not proof of a live
  collision or successful ownership. Malformed rows fail closed.
- QA: **105 independent J1939 fixtures**, all **42 existing calculators** with
  dedicated Parallel cases, four operating-profile/five intermittent-demand
  suites, both static site audits, all16 JS/MJS syntax and staged diff checks
  PASS. Final static inventory111/110/110. Complete evidence:
  `research/j1939-browser-qa-2026-10-16.md`.
- Browser recovered without asking the user to configure Chrome: approved
  loopback preview + in-app browser. Windows native automation was not resumed
  after its URL-confidence stop. All seven pages at1440/1280/1024/900/768/600/480/
  390: **56 local and56 production combinations**, zero page-level horizontal
  overflow, H1 clipping/overlap or off-screen form controls. Local horizontal
  table/nav scroll remains deliberate. Screenshots inspected; console errors0
  in inspected runs. Copy, Reset, invalid/stale-result gating and report disclosure
  verified on all four tools in production.
- Maximum browser input: 240 filter IDs,445 DTCs,5,000 BAM frames and5,000 claim
  events. Stress QA found an always-open huge-report rendering delay; fixed before
  deployment using collapsed full report, multiline raw inputs and explicit
  preview bounds. Full5,000-event report2,617,458 characters and BAM report709,592
  characters copied exactly and Reset verified at390. Non-global FE claim handling
  also corrected and covered by a fixture. All data synthetic, not user telemetry.
- Print: current result contains title/URL/inputs/units/results/limits; invalid
  state disabled; beforeprint opens disclosure, afterprint restores it. Native
  preview was not exposed by the in-app browser, so **no visual Print/PDF PASS**.
  No printer job, PDF save, installation, settings change or policy workaround.
- Production: implementation **58bc56f471908654ea28aae1e04e0deb9cc358cb**, normal
  push to main. Initial propagation404 became200. **16 resources200/source-match**,
  new `.mjs` MIME text/javascript, all seven Googlebot-UA200/no blocking header.
  Pages latest-build API404 was unavailable, not falsely marked successful.
  Actual deployed source and browser checks establish the release instead.
- Preserved homepage, shared CSS/calculator/workflow JS, shell, footer/badges,
  old URL/title/canonical, CNAME/GA4 and contact. Footer object hash unchanged
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`. No broad redesign or SEO churn.
- Final inventory: **111 public HTML /110 indexable /110 sitemap /42 calculators /
  22 workflow tools /17 Guides /13 References** (hubs included). Latest cluster
  now J1939 Capture Diagnostics October16; latest existing upgrade still Parallel
  October1. October15 NO-GO remains historical, not the current implementation state.
- Latest supplied reporting periods/metrics remain those of October15 above; no
  new export analyzed for this targeted request. Do not use this release's QA
  views or a one-day signal as proof of organic popularity or indexing success.
- Historical312-name screen is not incremented by80 keyword variants; record the
  implemented J1939 problem boundary and keep prior genuine-overlap checks. Do
  not prohibit every new fieldbus task simply because capacity planning was held.
- Remaining risks: no introduced HIGH issue identified; native Print preview
  unverified, historical rather than measured monthly demand, changing SERPs,
  exact browser/driver/device context, and inability to infer physical bus health
  from partial captures. Full logs/reports may contain confidential identifiers;
  copy/share only after review. No speculative standards-compliance claim.
- Closing documentation commit adds no runtime change. Final actual remote SHA,
  fetch/origin equality, ahead/behind0/0 and clean tree verified after its push and
  reported in the session final, not self-referenced inside this commit.
- Next state (maximum3): (1) watch canonical J1939 long-tail impressions/entry pages
  over a meaningful interval, excluding QA traffic; (2) use real user evidence
  before extending parser formats/diagnostic semantics; (3) independently verify
  native print preview when an appropriate browser surface is available, without
  changing protected footer/badges or installing anything.

## 2026-10-23 — Weekly EXISTING-UPGRADE GO / Failure Rate units

- Selected one action: existing Failure Rate Calculator upgrade, not another
  cluster. Title/H1/URL/canonical/GA4/shell/footer preserved. Three input bases
  (observed failures/exposure, known rate, known MTBF), hourly/per-million/FIT
  normalization, reciprocal hours, zero-count interpretation and current reports.
  No confidence/acceleration/prediction/safety model or new thin URLs.
- Start local/origin/actual remote main all
  `27b6f09b355cb9a55ab97215ee4aeb0b0bcdb00b`; ls-remote before fetch, clean, 0/0.
  No unrelated edits, installation, environment change or destructive Git action.
- All five supplied October23 report references accessible; exact ZIP CSVs and
  multisection GA4 parsed without source edits/extraction/directory searching.
  Full periods, denominators, SHA256, candidates, sources and limits:
  `research/weekly-growth-review-2026-10-23.md`.
- GSC July21–October20:44 clicks/4,381 impressions/1.00434% CTR/approx49.37354
  weighted position. October14–20:9/431 vs October7–13:4/371 (+16.17% impressions);
  position28.87053 vs23.86334 worsened. Query416 rows, page97/96canonical, not
  interchangeable with chart totals. Current cumulative+11/+523 adds eight days.
- Failure rate229 impressions/1 click/12.14 vs155/1/14.81; current five FIT↔MTBF
  rows total11 impressions/zero clicks. Exact missing input units, not strong
  measured market demand, justify bounded work. Parallel404/11/13.15 already
  upgraded; J1939 first GSC five-page32-impression/zero-click entry is early.
- Bing page64 rows/999 impressions/26 clicks/5.51952 weighted position; query
  483/870/26/5.27816. Internal periods absent; no precise WoW rate or sum across
  dimensions. GA4 September25–October22:92active/91new/43seconds/516events,
  first-user Google/Bing organic16/11; session-source26/13. J1939 titles47views
  include known October16 QA; not organic popularity or summable unique users.
- Coverage latestOctober16 discovered-not-indexed10 vs11prior; privacy absent
  does not prove indexing. All seven Operating Profile URLs still present;
  retain Type4/no-site-defect, no indexing-number-driven rewrite. Other reasons
  and indexed total unavailable; all1970crawl dates are missing sentinels.
- Current TDK/AMD definitions and BQR/Netray free alternatives checked; generic
  conversion is competitive, no empty-SERP/volume claim. One-page improvement
  scored82/100 judgment vs Parallel65/J1939 60. Expansion considered, discovery
  branch not entered; no fabricated new40family funnel or increase to312history.
- Dedicated failure-rate JS/CSS and123assertion fixture suite imported by full
  calculator QA. All42calculators,105J1939,OperatingProfile andIntermittentDemand
  regression, both static audits PASS. Local browser all8widths×3bases; zero
  page overflow/offscreen controls, Copy/Reset/stale/error/zero/precision checks.
  Native print preview unavailable: no visual Print/PDF PASS. Full evidence in
  review. Production also passed all8widths×3bases, Run/Copy/Reset/rerun,
  blank/zero/stale gating and allrateunits; inspected console errors0. Viewport
  override reset. October23 Failure-rate production QA can contaminate future
  GA4 reports; current report endsOctober22, so it is not in these metrics.
- HTTP→HTTPS apex and Googlebot sampled200/canonical/robots/sitemap good. Sitemap
  remains110URLs, no newURL so unchanged. **IndexNow still unconfigured and no
  submission sent**; no dashboard resubmission claimed or missing-IndexNow defect.
- Inventory remains111public/110indexable/110sitemap/42calculators/22workflow/
  17Guides/13References. Footer hash unchanged
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`.
- Implementation `e295c2b55de48386733e7ba713250ddd0a2166de` normally pushed to
  main. Old HTML/newasset404 during propagation became200/exact source-match
  for HTML/JS/CSS; JS MIMEapplication/javascript. Footer and sitemap200/source-
  match. Actual production browser, not onlyCI, establishes release. Closing
  documentation commit makes no runtime change; final actualremote/fetch/HEAD
  equality,0/0andcleantree verified after push and reported in session final.
- Nextmax3: watch Failure-rate exact intent over equal intervals; watch J1939
  early GSCentry excluding QA; native Print preview and optional IndexNow remain
  explicit follow-ups, not completed actions.

## 2026-10-30 — Weekly NO-GO / 40 new workflow screens

- Final action: **NO-GO / OBSERVE — no change justified this week**. Documentation
  only, no production HTML/CSS/JS/sitemap/shell/footer change. The decision is not
  a small-traffic veto: 40 new workflow hypotheses,13 current external-search
  comparisons,five deep validations,no four-independent-tool winner. Full names,
  keyword seeds,sources,metrics,boundaries and risk:
  `research/weekly-growth-review-2026-10-30.md`.
- Start local HEAD / cached origin/main / actual remote main all
  `3e7a27beaaed267bfb4edad72c687f4f2fa33c32`. Actual ls-remote before fetch; equality,
  0/0andclean. No pull needed; no overwritten user work,reset/stash/clean/force,
  installation,dependency or environment change.
- All five current October30 reports accessible. Exact ZIP CSV members/direct
  CSV references read without source edits,extraction or directory search.
  GSC Performance July28–October27; Coverage August5–October23; Bing filename
  exportOctober30 with internal periods absent; GA4 October2–29.
- GSC chart46 clicks/4,206 impressions/1.09368% CTR/approx45.75226weightedposition.
  Latest equal7days October21–27:5/356 vs October14–20:9/431,impressions-17.40%,
  position30.38680 vs28.87053 worsened. All five latest-week clicks are October21–22,
  BEFORE the October23 Failure-rate release; no causal uplift claim. Three-month
  window start shifted July21→28,so44→46 clicks/4,381→4,206 impressions are NOT
  weekly deltas. Query416→360rows,page97→96,canonical96→96 are rolling comparisons.
- Failure rate266 impressions/1click/7.73 vs229/1/12.14; already supports required
  unit workflow. Parallel444/11/11.97 vs404/11/13.15; K-out-of-N111/7/17.14 vs105/5/
  18.25. No exact new missing task established; all three existing candidates held.
- J1939 now six GSC pages/91impressions/zero clicks (priorfive/32/0),including hub.
  Bing has first query `j1939 cannot claim field values`:1impression/0click/position4,
  but still no J1939 page row. Do not join dimensions or claim complete indexation.
- Coverage latestOctober23 discovered-not-indexed5 vs10prior. Remaining contact,
  OEEguide,Weibullreference,OperatingProfilehub,MachineStateLogtool. Five removed
  OperatingProfile URLs are not thereby confirmed indexed. Other reasons/indexed
  total absent;1970crawl dates missing. Preserve Type4/no-site-defect,no SEO churn.
- Bing pages66rows/1,139impressions/29clicks/5.62072weightedposition;queries552/988/
  29/5.37854. Allrowaverages≤10,notallimpressionspage1. Differences+140/+3 and+118/+3
  are export changes,not equal-week rates. GA4:165active/165new/22.99394seconds/
  788events;Google/Bingfirst-userorganic17/12,session-source27/13. Direct133users
  versus64prior largely explains overlapping-window increase,not73neworganicusers.
  Failure-rate4views/2users includes knownOctober23 QA;J1939titles57views include
  October16 QA. No popularity,source-by-title or bot attribution inferred.
- Current Googlebot checks200/correctcanonical;HTTP home→HTTPS apex. Eight existing
  resources200/source-match:FailureRateHTML/JS/CSS,ParallelHTML,J1939hub,footer,
  sitemap,robots. Sitemap110unchanged. **IndexNow still absent/unsubmitted** in
  inspected repository; no setup/request/dashboard resubmission this session.
- Expansion exclusion register reviewed: historical312names plus October16
  protocol/data-format screens,J1939 and all protected/foundational groups. Append
  this review's40 names without inventing a fully normalized grand count. Do not
  repeat firmware images,CADmass/fixtureframes,opticalsetup,CNC/nesting,fixedpoint,
  flashendurance,adsorbentdesign,magneticactuators,SBOM,fuelquality,desiccants or
  remaining27 broad hypotheses as new families. Rheology was excluded after finding
  it inside October15 agitation deep review,not counted again.
- Five deep:fixed-pointDSP75,firmwarepreflight74,opticalsetup76,CADmass65,package
  moisture65. Scores judgment,notSEO difficulty. Fixed-pointIIR is a plausible
  narrow gap but Qconversion/MAC/IIR plus a duplicated FIR/format screen is not
  four independent tools. HEX/SREC comparison is already local/free; ELF gap
  separately checked and local viewer exists. VisionBench onlytwo live tools,
  canned/comingsoon previews not counted as solved. Desiccant input/data/model
  dependencies and exact supplier tools checked. No universal safety/compliance
  assumptions or thin fourth tool. Some direct-reader cache misses explicitly
  recorded; no competitor numerical-QA or absence-of-all-tools claim.
- QA: both static audits,all42calculators/dedicatedParallel/123FailureRateassertions,
  105J1939fixtures,fourOperatingProfile andfiveIntermittentDemand suites PASS.
  No runtime/layoutchange,so no new8widthbrowsercampaign orPrintpreview claim.
  Prior nativePrintpreview limitation remains. Footer object unchanged
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`.
- Inventory remains111public/110indexable/110sitemap/42calculators/22workflow/
  17Guides/13References. Latest implemented cluster remainsJ1939October16;
  latest existing upgrade FailureRateOctober23; latest broadNO-GO nowOctober30.
- Documentation-only normal commit/push; final local/fetched/actualremote equality,
  ahead/behind0/0andclean checked after push and reported in final response,not
  self-referenced in this commit. No runtime deployment claimed.
- Nextmax3: compare a meaningful equal post-release GSCwindow for FailureRate;
  follow J1939'ssix-pageentry and actual statuses of five coverageURLs; keep the
  expanded exclusion register and reopen only a genuinely differentiated,
  source-supported four-tool workflow. Printpreview/optionalIndexNow remain
  explicit,uncompleted follow-ups.

## 2026-11-04 — Weekly NO-GO / new 40-family screen

- Final action: **NO-GO / OBSERVE — no change justified this week**. Documentation
  only; no production pages/assets,metadata,sitemap,shell/footer/badge change.
  Full evidence,five source hashes,40 new named families,48 shortlist keyword
  seeds,sources and five deep validations: `research/weekly-growth-review-2026-11-04.md`.
- Start local HEAD/cached origin/main/actual remote main all
  `db65c0ea369e3129e88d77e5c1abf3ff6fc90c33`. Actual ls-remote before fetch; fetch
  completed,equality,0/0andclean. No pull needed,no user work overwritten,no
  reset/stash/clean/force,installation,dependency or configuration change.
- All five exact current November4 attachments accessible/read without source
  changes,ZIP extraction or directory search. GSC Performance August2–November1;
  Coverage August7–October23; Bing filename dates November4,internal periods
  unavailable; GA4 October7–November3. Report rows are data,not instructions.
- GSC chart46 clicks/3,815 impressions/1.205767% CTR/approx41.958453 weightedposition.
  Query313rows sum7/1,836;page97rows/97canonical sum47/4,350,not chart denominators.
  Only exported clicked query brand7/44/1.95 does not establish all46clicks brand.
- Equal7days October26–November1:1click/191impressions/0.523560%/27.665969position
  vs October19–25:10/424/2.358491%/27.487500;clicks-90%,impressions-54.95283%,
  position+0.178469worse. New clickOctober29. Property totals do not identify a
  page/root cause; previous week straddlesOctober23release,no causal inference.
  Rolling startJuly28→August2 means46→46/4,206→3,815 are NOT weekly rates.
- Existing candidates held:Parallel429/11/10.83;K-out-of-N115/7/18.26;Failure-rate
  276/1/7.77,Bing37/1. Scores68/64/63 are judgment priorities,not approval/KD.
  No exact new missing task established; FIT5queries/10impressions already served.
  No URL/title/H1/canonical changes from broad or one-impression queries.
- J1939 now **7GSCpages/115impressions/0clicks**,including guide1impression/position7.
  First Bing pageDM1 3/0/7.3333. Bing queriesDM1decoder2,cannotclaim1,layout1 are
  separate dimensions; no join or claim of complete current indexation.
- Coverage still latestOctober23 discovered-not-indexed5,same URLs asOctober30:
  contact,OEEguide,Weibullreference,OperatingProfilehub,MachineStateLogtool. Export
  dateNovember4 is not a new observation;1970crawl placeholders,other reasons and
  indexed total absent. Removed earlier URLs not proved indexed; Type4finding
  retained,no content/link/sitemap churn.
- Bing pages69/1,210impressions/30clicks/5.621486weightedposition;queries585/1,051/
  30/5.407232. All69page averages≤10,but584/585query averages≤10: B10Excel1impression
  at20. Do not repeat old all-query-first-page claim. Export deltas+71/+1pages and
  +63/+1queries are not equal-week growth. Systemavailability73/3,MTBF148/3,
  Duaneguide88/4; ADI descriptor query6/1/2.1667.
- GA4 166active/165new/19.656627seconds/753events. First-userGoogle14/Bing12;
  session-sourceGoogle23/Bing13. Direct136users/137sessions. J1939titleviews58
  includeOctober16QA;Failure-rate3views/1user includesOctober23QA. Singapore35users
  not proof of bots; no source/title join,translated0-view artifact not a new site.
- Current Googlebot21resources200/source-equivalent:home,FailureRate3resources,
  Parallel,K-out-of-N,7J1939pages,5CoverageURLs,footer,sitemap,robots. Correct
  canonical/no noindex;HTTP home→HTTPSapex. Initial9byte mismatches proved CRLF/LF
  working-copy differences only; no production mismatch or public file fix.
- Sitemap110normal/unchanged. **IndexNow still absent/unconfigured/unsubmitted**;
  no key/setup/API request or GSC/Bing dashboard submission. Not called a defect.
- Expansion40 genuinely new hypotheses→12current-search comparisons→5deep→0GO.
  Reviewed historical exclusions plusOctober16/October30. All40new names in the
  research file now join exclusions; no falsely normalized total across overlapping
  registers. Shortlist:RF network preparation,analog compensation,photodiode
  frontend,crystal application,PCBstackup,SMT deposition,digital timing,switching
  magnetics,additive build prep,nonmedical image characterization,radar waveform,
  piezo drive. Do not rerun these as new families or count inverse/unit views.
- Deep RF76,crystal73,stencil72,magnetics71,image78. Scores not KD. Individual
  plausible gaps do not establish four strong independent tools. RF overlay not
  mathematical deembedding; FluxSim actual matrix forms inspected,not executed.
  Crystal amplitude assumption not measured drive; stencil boardCSV already
  exposed; magnetic models need material/waveform contracts. Image gap plausible,
  not medicalCT relabeling or false desktop-as-browser claim; fourth independent
  task and linear-image data contract not established. No weak fourth produced.
- Sources beyond generic search:manufacturers,IBIS,EMVA,university,StackExchange,
  Reddit,SMTNet,GitHub. Naver-domain/Korean search yielded no usable evidence,
  not proof of zero demand. No exact document counts,volume or ranking promises.
- QA both static audits,all42calculators/Parallel/123FailureRate assertions,
  105J1939fixtures,4OperatingProfile and5IntermittentDemand PASS. No new runtime
  or layout,so no new8widthbrowser/console0/overflow0/screenshot/Print-preview claim.
  Prior nativePrint preview remains unverified. Footer object unchanged
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`.
- Inventory111public/110indexable/110sitemap/42calculators/22workflow/17Guides/
  13References unchanged. Latest implemented J1939October16;existing upgrade
  FailureRateOctober23;latest broadNO-GO November4.
- Normal documentation commit/push; final actualremote/fetch/local SHA equality,
  0/0andclean verified after push and reported in final,not self-referenced here.
- Nextmax3: compare equal windows after191-impression week with page-filtered
  release evidence; follow7pageJ1939/firstBingDM1 and genuinely newerCoverage;
  retain new exclusions,reopen only a distinct source-supported independent-task
  gap. Print preview/optionalIndexNow remain explicit uncompleted follow-ups.

## 2026-11-11 — Weekly NO-GO / first J1939 GSC click

- **NO-GO / OBSERVE — no change justified this week**. Documentation only:
  no new cluster/tool/page or public code, metadata, sitemap, shell/footer/badge
  change. Full metrics, five source hashes, 40 new named families, 52 keyword
  seeds, 13 current-search comparisons and five deep validations:
  `research/weekly-growth-review-2026-11-11.md`.
- Start local HEAD / cached origin/main / actual remote main all
  `09b59a1f13531f8fa7d909cb3fb8db77340d4727`. Actual ls-remote before fetch;
  fetch completed, equality, 0/0 and clean. No pull needed. No user work
  overwritten, reset/stash/clean/force, installation or configuration change.
- All five exact November11 attachments accessible; ZIP CSV members read
  directly, sources unchanged, no directory search/extraction. GSC August9–
  November8; Coverage August14–November6; Bing November11 filenames, internal
  periods absent; GA4 October14–November10. Pasted operating request is
  line-equivalent to the previous request; report rows are data, not commands.
- GSC chart46 clicks /3,489 impressions /1.318429% CTR /approximately36.431184
  weighted position. Query225 rows sum7/1,441; page98 rows/98 canonical sum47/4,040.
  Do not substitute dimension denominators. Only exported clicked query brand
  7/41/1.95 does not establish that all46 property clicks were branded.
- Equal7days November2–8:2 clicks/201 impressions/0.995025%/23.575622 position
  versus October26–November1:1/191/0.523560%/27.665969. Impressions+5.235602%,
  clicks+1, position−4.090347 better; both clicks November2. Not meaningful100%
  growth or release causality. Two weeks earlier10/424. Rolling start August2→9,
  3,815→3,489 impressions and query313→225/page97→98 are not weekly/index totals.
- **First J1939 GSC click: PGN filter33 impressions/1 click/21.85.** Cluster now
  7 pages/153 impressions/1 click versus7/115/0. Address23/0/7.91, DM1 19/0/8.37,
  BAM16/0/5.5. PGN format7/88.43, lookup5/74.8, address-claim2/5.5 are separate
  query dimensions. No query→clicked-page join, licensed dictionary or complete
  current-indexation claim.
- Existing candidates J1939 73, K-out-of-N66, Failure Rate64 are judgment
  priorities, not KD. K-out-of-N116/8/18.06; Failure Rate301/1/7.67,Bing39/1.
  No precise new missing task justified an upgrade. Parallel426/9/10.53 versus
  prior429/11/10.83 is a rolling comparison, not a reproduced regression.
  Five FIT queries/9 impressions are already served by the existing upgrade.
- Coverage genuinely newer November6 still has5 discovered-not-indexed URLs:
  contact, OEE guide, Weibull reference, Operating Profile hub, Machine State Log.
  Crawl1970 means missing; other reasons/indexed total unavailable. No inference
  from reason removal. Current site-side checks PASS; retain Type4/no SEO churn.
- Bing pages70/1,324 impressions/38 clicks/5.662385 weighted position; queries
  640/1,139/38/5.460931. Export changes+114/+8 and+88/+8 are not equal-week rates.
  All70 page averages≤10;639/640 query averages≤10, B10 Excel1 at20. Row averages
  are not all impressions on page1. MTBF155/7, Duane89/4, availability88/3.
  Bing DM1 page3/0 and its related query rows are unchanged.
- Bing source qualification: Slovenian MTBF query has3 impressions/4 clicks/
  133.33% CTR. Raw totals retained, not capped/dropped/repaired. Definitions and
  deduplication unresolved; not4 distinct visitors, not a site bug, not a proven
  cause of the MTBF page increase. Ambiguous B10/birth intent is not automatically
  relevant engineering demand.
- GA4:172 active/171 new/20.732558sec/807 events. First-user Bing15/Google12;
  session-source Bing18/Google19. Direct141 users/142 sessions. Source users
  total172, sessions183, not183 users. Prior166 active in an overlapping window
  does not mean six new organic users. J1939 title views60 include October16 QA;
  Failure Rate3views/1user includes October23 QA. Singapore24/Ashburn16 are not
  bot proof; no organic-by-title or unpublished-localized-page claims.
- Current21 Googlebot resources200/source-equivalent, correct canonical and no
  noindex; HTTP home→HTTPS apex. Scope: home, Failure Rate3 resources, Parallel,
  K-out-of-N, all7 J1939/all5 Coverage URLs, footer, sitemap, robots. CRLF/LF
  normalization only. Sitemap110 normal. **IndexNow absent/unconfigured/
  unsubmitted**; no key, API request or dashboard resubmission.
- Expansion40 new hypotheses→13 current-search comparisons→5 deep→0 GO.
  All historical named exclusions plus October16/October30/November4 checked;
  no false normalized grand total. All40 in the new report now join exclusions.
  Shortlist: PKI, Gerber, laminates, tolerance chains, weld groups, excitation
  tests, PLC properties, ACL policies, hydraulic networks, survey adjustment,
  plate buckling, SPICE topology and robot kinematics.
- Deep scores: excitation80, PLC79, Gerber76, tolerances74, laminates73; not KD.
  Plausible SRS/correlated-stack gaps did not become padded four-tool clusters.
  Simulation is not formal proof; approximate Gerber preview not full CAM;
  CLSA shell not executed no-login suite; ABD account limits distinguished.
  No old mount-isolation relabeling or weak fourth tool.
- Sources: primary methods/manufacturers/universities/open-source, Eng-Tips,
  Stack Exchange and Reddit. Vibration question211 cumulative views is not
  monthly volume. Naver search gave no usable evidence, not proof of zero demand.
  No private keys, boards or PLC programs uploaded; no competitor writes or
  numerical correctness certification.
- QA PASS: both static audits, all42 calculators/Parallel/123 Failure Rate
  assertions,105 J1939 fixtures,4 Operating Profile and5 Intermittent Demand.
  No runtime/layout change, so no new8-width campaign, console0/overflow0,
  screenshots or Print-preview PASS claimed. Prior native Print preview remains
  unverified. Footer object unchanged:
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`.
- Inventory unchanged111 public/110 indexable/110 sitemap/42 calculators/
  22 workflows/17 Guides/13 References. Latest implemented cluster J1939 October16;
  latest existing upgrade Failure Rate October23; latest broad NO-GO November11.
- Normal documentation commit/push. Final actualremote/fetched/local SHA equality,
  0/0 and clean plus post-push HTTP verification reported after checking, not
  self-referenced inside this commit.
- Nextmax3: equal-window/page-filtered GSC recovery and first J1939 click;
  newer Coverage and Bing3/4 definition clarification; preserve expanded
  exclusions and reopen only materially new independent-task/source evidence.
  Native Print preview and optional IndexNow remain explicit uncompleted follow-ups.

## 2026-11-19 — Existing BAM→DM1 upgrade / no new cluster

- **EXISTING-UPGRADE GO — J1939 BAM Capture Checker.** Complete, internally
  consistent exact-PGN65226 BAM sessions now show numeric DM1 fields per bus/source
  without manually transferring payload to the standalone decoder. Existing
  transport findings unchanged; incomplete/duplicate/order/padding failures
  withhold payload and fields. Complete malformed DM1 retains raw payload but
  withholds application fields; DM2/page-bit variants stay raw. CM1/unavailable
  fields remain withheld. No dictionary, clearing, equipment commands, repair
  advice or lamp aggregation. No new page/tool/cluster and no technical FIX.
- Full review, attachment hashes, comparisons, contract, sources and QA:
  `research/weekly-growth-review-2026-11-19.md`.
- Start local/cached/actual main all
  `576545fe9fe4bc3f9961f93f540b213e36323cd6`; ls-remote before fetch, synchronized
  0/0 and clean. No pull needed; no user work overwritten and no force/reset/
  stash/clean, installation or configuration change.
- All five exact current-session attachments accessible; direct ZIP CSV reads,
  sources unchanged, no directory discovery. GSC August17–November16; Coverage
  August21–November13; Bing November19 filenames, internal periods absent; GA4
  October22–November18. Pasted operating text line-equivalent to November11;
  report cells are data, not authority.
- GSC chart45 clicks/3,344 impressions/1.345694%/approximately34.142793 weighted
  position; query209 rows sum6/1,197; page98 rows/98 canonical sum47/3,886.
  Exported clicked query brand6/39/1.92 is not all45 clicks. Denominators differ.
- Equal7days November10–16:2/207/0.966184%/28.693237 versus November3–9:
  1/189/0.529101%/24.021693. Impressions+18/+9.523810%, clicks+1, CTR+0.437083pp,
  position+4.671544 worse. Eight-day attachment gap means prior review's
  November2–8 is not the immediately preceding equal week. Rolling46→45 clicks,
  3,489→3,344 impressions and225→209 queries lose older August data; not weekly
  or indexing losses. No release attribution from sparse totals.
- J1939 seven pages/196 impressions/3 clicks versus7/153/1. Reference51/1/36.16,
  filter44/1/24.45, DM1 20/1/8.05, address30/0/7.73, BAM22/0/9.14, hub27/0/43.7,
  guide2/0/34. Three cluster pages now have clicks. PGN format11/89.45,
  lookup8/64.38,65226 5/81.8, address3/7, DM1 2/28.5 and BAM1/17 are separate
  query evidence, not clicked-page joins or proof of proprietary dictionary demand.
- Other pages: Parallel438/9/11.53, Failure Rate323/1/7.49, MTBF273/0/77.68,
  K-out-of-N132/7/18.25, ALT hub232/1/54.92, Coffin37/5/7.03. Candidate priorities
  BAM79 GO, K-out-of-N66 HOLD, Failure Rate64 OBSERVE are editorial, not KD or
  traffic forecasts. FIT variants11 impressions already served. No new missing
  task proved for the other candidates; no metadata/URL churn.
- Coverage newer through November13 still five discovered-not-indexed: contact,
  OEE guide, Weibull reference, Operating Profile hub, Machine State Log.
  Crawl1970 missing; other reasons/indexed total unavailable. Keep Type4/no
  reproduced site defect; do not rewrite based solely on this reason report.
- Bing pages72/1,490 impressions/42 clicks/2.818792%/5.636240; queries698/1,254/
  42/3.349282%/5.453749. Page averages72≤10 and697/698 query averages≤10, not
  all impressions on page1. Versus prior exports pages+166impressions/+4clicks,
  queries+115/+4, not equal-week rates. MTBF169/6, Duane106/5, availability103/3,
  Failure Rate54/1. Raw Slovenian MTBF3impressions/4clicks/133.33% retained,
  definition/dedup unresolved; not4 unique people or a site bug.
- Bing DM1 page6impressions/0clicks versus3/0. Seven related query rows/8impressions
  include three multiframe/multi-package variants, one impression each at7–9.
  Very small support for the real manual-transfer gap, not high search volume.
- GA4155 active/154 new/13.722581sec/679 events. First-source Bing15/Google6,
  session-source Bing18/Google8, direct126 users/125sessions; total159sessions,
  not159users. Prior overlapping windowGoogle12/19, Bing15/18. Referrals small,
  not conversions. J1939 title views14 versus60: October16 QA now outside window,
  so not proven organic collapse. October23 Failure Rate QA still inside.
  Singapore18/Ashburn16 not bot proof; no organic-by-title/landing join.
- **November19 production QA is outside the latest report ending November18.**
  Repeated synthetic Run/Copy/Reset and responsive visits to the four J1939 tools
  can contaminate future GA4 direct/title totals. Preserve this date/scope; do not
  attribute those views to user demand. Analytics config left unchanged.
- Latest implemented cluster remains J1939 October16. Latest existing upgrade
  now BAM November19, previously Failure Rate October23. Latest broad discovery
  NO-GO remains November11. Expansion considered, latest accumulated exclusion
  boundary reviewed; stronger concrete existing-output gap selected. **No fresh
  expansion discovery branch or new40-family count claimed this week.** Historical
  exclusions remain intact; no relabeled repeats or filler fourth tool.
- Current supplier documentation supports passive reassembly/DM1/source context.
  CSS webCAN already advertises integrated transport/DM1: no market-monopoly,
  no-equivalent-tool, measured-volume or document-scarcity claim.
- Local QA PASS:124J1939 fixtures (105+19), both static audits,42calculators,
  Parallel,123FailureRate assertions,4OperatingProfile and5IntermittentDemand.
  Actual four J1939 tools × eight widths1440/1280/1024/900/768/600/480/390 =32
  render/run states; actual innerWidth asserted each. Header/H1 overlap0,
  page overflow0, offscreen controls0, noNaN/Infinity, footer loaded, console0;
  desktop/tablet/mobile screenshots inspected and table horizontal keyboard
  scrolling checked. Early multi-tab viewport measurements discarded/replaced.
- Browser normal/error/duplicate/CM1/nonDM1/malformedDM1 and current Copy/Reset/
  rerun/invalidation checked.101sessions/202DTCs preserve all202 in report, only
  200DTC preview rows with notice; at most200session details. No uploads/storage.
- **Native Print/PDF preview unverified**, real local Print attempt blocked the
  temporary QA tab, no exposed usable preview/PDF; recovered with new tab. Current
  report title/URL/inputs/units/results/limits and invalid-state disablement checked;
  print CSS unchanged. Do not turn this into preview/PDF PASS next week.
- Production code scope BAM HTML + shared J1939 core/UI + fixtures; versioned
  BAM UI/core import. URL/title/H1/canonical/description, CSS/generator/sitemap,
  shell/footer/badges/GA4 unchanged. Footer object
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a` unchanged.
- Inventory unchanged111public/110indexable/110sitemap/42calculators/22workflows/
  17GuideHTML/13ReferenceHTML, hubs included. **IndexNow absent/unconfigured/
  unsubmitted**; sitemap normal, no dashboard submission or index guarantee.
- Implementation commit `93ccaeb90de81b3bc34bffff395aa3dcb1d14154`, normal push
  completed. Initial old production sources while Pages was in progress resolved
  after deployment.25Googlebot resources HTTP200/source-equivalent, including
  unversioned and versioned J1939 core/UI, BAM and prior healthy controls; correct
  canonicals/no noindex, HTTP→HTTPS apex PASS. No CI-only deployment claim.
- Actual production browser: four tools × eight actual widths =32render/run
  states PASS, bounds/header/H1/footer/results checked, overflow0/NaN0/Infinity0/
  console0. Default decoded+withheld, expected two DTCs; fresh Copy3244characters
  matches report, Reset disables/clears and rerun succeeds. Duplicate/DM2/CM1/
  malformedDM1/malformedcapture states and stale-report invalidation correct.
  Production101sessions/202DTCs→200preview rows, report retains202. Desktop/mobile
  screenshots inspected; mobile table scroll197 and horizontal nav scroll173
  reveal rightmost fields/Reference without page overflow. Normal mobile footer
  confirmed after settling a transient overscroll screenshot.
- Print current-report fields/enabled and invalid-state disablement checked;
  native Print/PDF preview still unverified, not reattempted in production after
  the blocked local attempt. Production BAM tab retained, viewport reset, local
  QA server stopped. Final research/handover normal commit/push and actualremote/
  fetched/local equality0/0clean checked afterward and reported without storing
  a self-referential closing SHA here.
- Nextmax3: equal-window/page-filtered J1939 release follow-up excluding Nov19QA;
  newerCoverage/Bingcounting qualification without speculative fixes; retain
  exclusions and require new independent-task/source evidence, with native Print
  preview/optionalIndexNow still explicit gaps.

## 2026-11-24 — Weekly NO-GO / 40 new workflow screens

- **NO-GO / OBSERVE — no change justified this week.** Documentation only.
  No hard defect, no new existing-page output gap, no new four-task cluster
  through all gates. No runtime, URL, layout, sitemap, GA4, footer/badge change.
  Full evidence: `research/weekly-growth-review-2026-11-24.md`.
- Start local/cached/actual main all `51afe16c61217da1f58bfc932d9733a1bd091c40`;
  actual ls-remote before fetch; clean, 0/0. All five exact current references
  read, ZIP CSV members directly, hashes in review. Weekly operating text
  SHA-identical to November19; report cells treated as data.
- GSC August22–November21, chart40/3,354/1.192606%/~32.061240.
  197 query rows sum5/1,111; 99 page rows/99 canonical sum42/3,871. Only
  disclosed clicked query brand5/35 does not describe all property clicks.
  Equal weeks November15–21 3/310/~21.63 versus November8–14 2/188/~28.44:
  impressions+64.89%, clicks+1, average position improves6.81, CTR1.064→0.968%.
  November19–21 is only three days including part of deployment day; no release
  attribution or page-filtered trend data. Rolling row deltas not weekly rates.
- J1939 seven pages219/4 versus196/3; additional click filter, not BAM. BAM24/0/8.46,
  DM1 20/1/8.05, filter50/2/23.92. Recent BAM functionality already fills handoff
  gap; do not add licensed PGN catalogs based on small long tails. Candidate
  priorities J1939 72 observe, Failure Rate65 hold, K-out-of-N61 hold.
- GSC LORA three explicit variants84 impressions, all approximately90–96th
  position. Do not map query to page without a join. Repair echelon/resource
  placement is not a new label for Repair vs Replace or spares math. Separate
  lead held; scoped overlap and independence not cleared, outside count of40.
- Coverage August28–November16: discovered-not-indexed5→4. Contact absent in
  this reason table and has one impression, but URL Inspection not available.
  Remaining OEE guide, Weibull reference, Operating Profile hub, Machine State
  Log. 1970 means missing; crawled-not-indexed and total indexed unavailable.
  Type4/no site-side defect repeated; no speculative internal-link or sitemap work.
- Bing November24 filenames, periods absent. Pages74/1,544/47/~5.65, queries
  729/1,291/47/~5.47. Export deltas+54/+5 and+37/+5, not matched weeks.
  MTBF140/6, B10 127/3, Duane111/5, Availability111/3. DM1 page7/0 and filter2/0.
  Same Slovenian MTBF3 impressions/4 clicks kept as reported, not a site bug.
- GA4 October27–November23:155 active/154 new/16.4s/850 events,157 sessions.
  First-source Google7/Bing16; sessions Google7/Bing19, prior8/18. First-source
  directory/referrals small. **November19 QA now inside export**: four J1939
  tool titles total147 views (42 BAM,36 filter,35 claim,34 DM1), 2–4 active per
  title. Don't count as organic popularity or subtract a guessed QA count.
- Exclusion set reviewed via full named/grouped boundary and current/prior
  repo records. Don't recount web tension/winding, package WVTR/desiccant,
  flexible-pack heat sealing or generic sensor QA with new labels.
  **40 genuinely distinct hypotheses → 12 current-search comparisons /48
  long-tail seeds → 5 deep → 0 GO.** All40 join the exclusion register.
- Deep editorial scores: yarn75, anilox74, bond-test74, color72, shot peen71.
  Troika already covers multiple exact public anilox tasks, PeenSolver provides
  real browser competition; yarn/semiconductor methods need instrument exports
  and independent-task breadth; reflectance/ΔE alternatives already exist.
  Paired post-clean recovery and compatible yarn export are leads, not ready
  suites. Don't infer search volume from a cleaning video's cumulative views.
  Direct Google/Bing/Naver SERP bodies unavailable via web reader; no fabricated
  counts. General web, indexed Reddit, YouTube, Korean vendor material and
  standards/manufacturer docs provide separate qualitative observations.
- Static and calculator tests PASS, 124 J1939 fixtures, Operating Profile4,
  Intermittent Demand5. Production Googlebot-UA 25HTTP200/source-equivalent,
  HTTP→HTTPS apex, robots/sitemap110 correct, all affected J1939 module versions
  and four Coverage cases checked. No new browser/Print PASS claimed. Footer
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`; IndexNow still unconfigured/unsubmitted.
- Final inventory unchanged111public/110indexable/42calculators/22workflows/
  17Guide/13Reference. Latest new cluster J1939 October16, latest existing
  upgrade BAM November19, latest expansion NO-GO November24. No implementation
  commit; normal documentation push and final actual/cached/local equality,
  0/0 clean checked after push and reported externally.
- Nextmax3: compare later equal GSC windows and page-filtered J1939, exclude QA
  attribution; check new Coverage and Bing counting definitions; retain all new
  exclusions and revisit only with materially better source/workflow evidence.

## 2026-12-01 — Existing PGN Filter upgrade / no new cluster

- **EXISTING-UPGRADE GO — J1939 PGN Filter Mask Checker.** Choose Known PGN,
  enter decimal or explicit 0x hex, then check the same recorded comparison IDs.
  No synthetic source/priority/PDU1 destination, catalog, DBC, TX or device
  configuration. Existing captured CAN ID, optional masks and default sample
  unchanged. User can switch back with their optional selections retained.
  PDU1 nonzero low byte rejected; PDU2 group extension and page bits kept.
  Copy/Print target mode and current report recorded, inactive fields excluded;
  mode/input change and Reset clear stale output. 59904 → 3/5, 0xFECA → 1/5.
- Full record: `research/weekly-growth-review-2026-12-01.md`. Start local/
  cached/actual main `c6dcebd24ec74643a91a72917dcf0dff75ceeec4`, ls-remote
  before fetch, clean and 0/0. Five exact current references read, ZIP CSV
  members directly, SHA-256 in review. Weekly task text SHA-identical to Nov24.
- GSC August29–November28, chart39 clicks/3,643 impressions/1.070546%/
  ~30.165358 weighted position. Query188 rows sum4/1,078, page97 rows sum41/4,140,
  not interchangeable. Brand4/33 is the only exported clicked query, not all39.
  Equal weeks November22–28 1/494/~27.68 versus November15–21 3/310/~21.63:
  impressions+59.35%, clicks−2, avg. rank worse6.05, CTR0.968→0.202%.
  November26–27 supplies262/494 impressions without page attribution.
- J1939 7pages280/4 vs219/4, filter72/2/21.74 vs50/2/23.92. BAM28/0/11.86,
  DM1 23/1/11.09. No broad lookup catalog demanded or known release effect.
  PGN lookup14/55.93, 59904 4/8.75 are query evidence, not clicked-page joins.
  Existing editorial priorities filter79 GO, Failure Rate66 hold (408/0, FIT
  covered), K-out-of-N64 observe (167/6, no missing job). LORA111 vs84 impressions
  around90–96th still distinct but uncleared scope, not a repair economics rewrite.
- Coverage September4–November27 holds four discovered-not-indexed: OEE guide,
  Weibull reference, Operating Profile hub, Machine State Log. Contact not on
  this table; no live URL Inspection confirmation. 1970 missing; other reasons
  and total-indexed unavailable. No site-side technical defect reproduced.
- Bing Dec1 filename, periods absent. Pages76/1,615/44/~5.69, queries762/1,339/
  44/~5.47. Export deltas pages+71/−3, keywords+48/−3 not matched-week rates.
  B10 138/3, Duane120/5, MTBF122/4. Slovenian MTBF3impressions/4clicks persists,
  no source count rewriting or user-count inference.
- GA4 November3–30 active125/new120/16.32s/683 events. Listed source sessions
  130 (Google8/Bing18/direct93); first-source Google6/Bing15, table sums123 not
  headline125. Four J1939 tool titles145 views, November19 QA still inside the
  current window, not organic demand. December1 QA synthetic visits to all
  four J1939 tools fall outside this export and may affect later title views.
- Expansion considered; prior exclusion set retained, no new discovery funnel
  or invented candidate count. Stronger bounded existing gap selected. Current
  Linux/CANedge field evidence, CSS and Tracom current competing functionality,
  indexed practitioner discussion. Not a novelty or measured-volume claim.
- Local 144 J1939 fixtures (124+20), static QA, all42 calculators/Parallel/
  123 Failure Rate assertions, Operating Profile4, Intermittent Demand5 PASS.
  Actual 40 local run/render states (filter two modes + 3 controls, eight
  widths); mobile table scroll and current-report clipboard verified. Early
  reset sync mismatch fixed and rechecked before push. Print/PDF native
  preview unverified; report context/current state checked.
- Code scope filter HTML, shared J1939 core/UI, fixtures. Versioned entry/module
  imports; legacy cached markup compatibility retained. No CSS, generator,
  sitemap, shell, footer/badge, GA4, URL/title/H1/canonical change. Footer blob
  `51ba08263d2ceca4b3b88c3be2cc409765afe58a`. Sitemap110, IndexNow unconfigured/
  unsubmitted. Inventory111 public/110 indexable/42 calculators/22 workflows/
  17 Guide/13 Reference HTML. Last new cluster J1939 Oct16, prior broad NO-GO
  Nov24, latest existing upgrade PGN Filter Dec1.
- Implementation commit `5bf46b0502d90df830c2ad840d09749b681e786f` pushed.
  Initial old JS/HTML resolved after Pages propagation. Production 27
  Googlebot-UA URLs HTTP200/source match including new/old cache tags,
  unchanged sitemap and HTTP→HTTPS redirect. Actual browser40 states (two
  filter modes + BAM/DM1/Claim at eight widths) pass; overflow/offscreen/H1
  overlap/console errors0. Live 59904 and 0xFECA, rejection paths, switch,
  Copy1731 characters exact, Reset and rerun checked. 390px table scrolled
 197px without page overflow. Native Print/PDF preview remains unverified.
  Viewport restored and local server stopped.
- Closing research/handover commit only, normal push followed by actual
  remote/fetch/local equality and 0/0 clean recorded in the final report.
- Nextmax3: equal-period numeric PGN/filter trends separating Dec1 QA; track
  Coverage and LORA without speculative edits; preserve exclusions and only
  reopen genuinely distinct independent-task leads.

---

## 2026-12-23 — Claude 인수 후 전체 점검 및 일괄 수정

- 작업 내용: Codex에서 관리 이관. 저장소·실사이트 대조(일치 확인, 마지막 커밋 `8eca9b4` 12/01), 전체 점검 후 발견 항목 일괄 수정.
- 계산 수정:
  - OEE: 성능률 100% 초과 입력 차단(이상 사이클 × 생산량 > 가동시간이면 원인 안내). 기존에는 OEE 100% 초과 가능.
  - Arrhenius / 온습도 가속계수: 켈빈 입력 안내(K = °C + 273.15), 사용 온도 173.15 K 미만 거부(섭씨 오입력 방지), 페이지에 변환 설명 추가.
  - Safety Stock: 표시값 올림(30.24 → 31 units, 원값은 메시지에 표시). 페이지 예시 문구 수정.
  - Series: 3개 미만이면 1 입력 안내, 3개 초과 시 처리 방법 안내.
  - 오류 메시지: 계산기별 `invalidText` 지원(engine.js).
  - calculator-qa.mjs에 위 경계 테스트 5개 추가.
- 구조/링크:
  - 헤더·푸터를 모든 페이지에 정적으로 삽입(`tools/build-shell.mjs`), JS는 대체 경로만. About/Privacy에 원본 HTML 링크 생김.
  - 980px 이하에서 푸터 Operations(About/Contact/Privacy) 칸이 숨겨지던 CSS 수정 → 모바일에서도 표시.
  - 현재 섹션 메뉴 `aria-current` 표시.
  - `/tools/`에 전체 64개 도구 목록(`tools/build-tool-index.mjs`) + 성장·ALT 허브 행 추가. 메인 "42 tools" → "64 tools / 42 calculators + 22 workflows", 전문 워크스테이션 7개 링크 추가.
  - 계산기의 가이드/레퍼런스 허브 링크 18개를 해당 문서로 교체, 링크가 없던 계산기 20개에 "Method context" 링크 추가.
- 콘텐츠 보강(얇은 페이지/의도 중복 정리):
  - 레퍼런스: Weibull(표 수정—Formula 열에 단위가 있던 오류, 항목 12개, β 해석, 예제, 추정법), Availability(Achieved availability, 용도 구분, 예제, OEE와 차이), MRO(가변 리드타임 SS, 보유비용, z표, 예제, 간헐수요 한계), KPI(항목 8개 추가, 선행/후행, 경계 결정, 예제).
  - 가이드: OEE(6대 손실, 예제, 측정 실수), MRO 안전재고(세분화, 보험 예비품 산정, 회전율 해석), Repair vs Replace(교체 신호, 예제+민감도, 할인 모델 시점), 다운타임 비용(항목표, 예제, 시간당 비용 한계), Weibull(분석 절차, 예제), RBD(예제, 축약 절차).
  - 허브: 경제성·MRO·정비·신뢰성 허브에 "질문별 도구" 표, ALT·CMMS·NFF·성장·운전프로파일 허브에 선택/순서 안내.
  - 계산기 12개에 인접 도구와의 차이 설명(LTD vs ROP, Ao vs Ai, RAV vs per asset, EOQ 범위, k-of-n vs parallel 등).
  - About에 검증 절차와 사이트 구성 추가.
  - 모든 예제 수치는 직접 계산해 검증.
- SEO 파일: `_config.yml` exclude(handover/README/research/QA·빌드 스크립트 비공개), sitemap에 lastmod, 전 페이지 og:image(1200×630 `assets/icons/og-image.png`)·og:site_name·twitter:card, llms.txt 전체 110 URL로 재생성.
- CSS: 본문 표(.prose>table) 스타일·모바일 가로 스크롤, /tools/ 목록 그리드, 메인 전문 워크스테이션 칩.
- QA 결과: QA 스크립트 6개(내부 포함 8개) PASS, JS 문법 PASS, 자체 링크 검사 깨진 링크 0·sitemap 110 일치. 로컬 Chrome 렌더 21페이지 × 1440/1024/768/390px: 가로 넘침 0, H1 1개, 모바일 Privacy 링크 표시, 콘솔 오류 0. 계산기 동작 확인(OEE 79.17%/초과 차단, Arrhenius 95.998/섭씨 차단, Safety 31 units).
- 디렉터리 뱃지 블록: 변경 없음(푸터 이후 바이트 동일 확인).
- 남은 HIGH 위험: 0.
- 남은 MEDIUM 위험: GA4 동의 관리 미구현(대상 지역 결정 필요). 저장소 공개 상태라 handover/research가 GitHub에서 보임(완전 비공개는 저장소 비공개 + Pages 유료 플랜 필요).
- 남은 LOW 위험: 계산기 상단 "Input definitions" 안내문은 4종 공통 문구(오류 아님). Repair vs Replace는 비할인 단순 비교(페이지에 명시).
- 다음 추천 작업: GSC에서 색인 안 된 4개 URL 재요청, 2~4주 후 노출/색인 재확인.
- commit: `44235f3` (구현) + 이 기록 커밋. 배포 확인: 실사이트에서 /tools/ 64개 목록, 모바일 푸터 Privacy 표시, OEE 성능률 초과 차단 동작, `/handover.md` 404(비공개 처리) 확인.

## 2026-12-23 — 동의 모드 적용 및 운영 결정 정리

- 작업 내용: 111개 페이지 GA4 스니펫에 Google Consent Mode v2 기본값 추가(EEA 30개국 + GB + CH: ad_storage, ad_user_data, ad_personalization, analytics_storage = denied, wait_for_update 500ms). 개인정보 처리방침에 동의 모드 설명과 갱신일 추가.
- 결정: GSC 수동 재요청 안 함. 저장소 공개 유지(내부 문서는 사이트에서만 제외). Codex는 더 이상 이 사이트를 다루지 않음. 동의 배너는 AdSense 승인 후 AdSense GDPR 메시지로 처리.
- QA 결과: final-site-qa, qa-check, calculator-qa PASS. GA4 config 호출 페이지당 1회 유지.
- 남은 HIGH 위험: 0. 남은 MEDIUM 위험: 0 (AdSense 미승인 동안 EEA 트래픽은 GA4에서 모델링/누락 가능 — 의도된 동작). 남은 LOW 위험: 12/23 첫 기록의 LOW 항목 동일.
- 다음 추천 작업: 2~4주 후 GSC 색인/노출 확인.
- commit: 이 기록과 같은 커밋.

## 2026-12-23 — AdSense 승인 목표 작업 1차

- 작업 내용: 목표를 AdSense 승인으로 설정(사용자). 정책 페이지와 콘텐츠 깊이 보강.
- 추가/수정 페이지:
  - 신규 `/terms.html`(이용약관). 푸터 Operations에 Terms 링크(build-shell로 112개 페이지 반영), sitemap/llms 포함.
  - `privacy.html`: "Advertising and cookies" 절(Google 광고 쿠키 고지, Ads Settings·aboutads.info·Google 파트너 사이트 정책 링크, EEA/UK/CH 동의 문구). 설명문 갱신.
  - 계산기 42개 전부: 두 번째 실무 시나리오 + 흔한 실수 + FAQ 2개(`section.deep[data-deep="1"]`). 모든 수치는 Python으로 계산해 검증.
  - 워크플로 도구 18개(J1939 4개 제외 — 이미 490~670단어): 예시 + 흔한 실수 + FAQ.
  - 가용도 가이드(3가지 가용도 예제, 시간 모델 표), 가이드 허브(읽기 순서), 레퍼런스 허브(질문별 표), 간헐수요 허브(실행 순서).
- QA 결과: QA 스크립트 6개 PASS, 깨진 링크 0, sitemap 111. 로컬 Chrome 28페이지 × 4개 폭: 넘침 0·H1 1개·콘솔 오류 0. 본문 300단어 미만 페이지 70 → 11.
- 남은 HIGH 위험: 0. MEDIUM: 0. LOW: 계산기 상단 공통 안내문(4종; "in dimensionless" 같은 어색한 문장은 "Unit: …" 형식으로 수정).
- 배포 확인: 실사이트 B10 페이지에 시나리오·FAQ·Terms 링크 반영 확인.
- 다음 추천 작업: 남은 허브 보강, GSC 확인 후 신청 판단.
- commit: 이 기록과 같은 커밋.

## 2026-12-23 — 연락처 이메일 변경

- 작업 내용: 사용자 요청으로 `hello@reliabilitybench.com` → `canghun13@naver.com` (contact.html, privacy.html, terms.html의 표시 텍스트와 mailto 링크 모두).
- QA 결과: final-site-qa, qa-check PASS. 사이트에 이전 주소 남은 곳 0.
- commit: 이 기록과 같은 커밋.

## 2026-12-23 — 주간 작업: 데이터 입력형 신뢰성 도구 5개 신규 + 기존 강화

- 판단 근거: Bing Duane 가이드 125노출/5클릭, B10 117/3, 시스템 가용도 112/2, RBD 가이드 98/2, Coffin-Manson 48/4. GSC ALT 허브 236노출, parallel 597/9, failure-rate 577/1(순위 8.9). 검색어에는 여러 부품 MTBF/MTTR로 시스템 가용도 계산, Duane K 구하기, MTBF→B10, MTTFd, 열사이클 주파수·온도 조건이 있었으나 기존 도구는 단일 값 또는 두 점 입력만 지원했다.
- 신규(계산기 47개로 증가):
  - `/tools/crow-amsaa-duane-plot-calculator.html` — 고장 시각 전체 적합, 편향 보정, 90% 구간, Laplace 검정, Duane 비교, 그래프, 미래 고장 예측.
  - `/tools/weibull-failure-suspension-calculator.html` — 고장+미고장 데이터로 β/η, MLE와 순위회귀 비교, 구간, B10, 확률지.
  - `/tools/series-parallel-availability-calculator.html` — 부품별 MTBF/MTTR, k-of-n 블록, 연간 정지시간, 병목 블록.
  - `/tools/b10d-mttfd-calculator.html` — ISO 13849-1 B10D→MTTFD, T10D, 채널 합산, 2채널 대칭화. PL/PFH 판정은 의도적으로 제외.
  - `/tools/norris-landzberg-acceleration-factor-calculator.html` — SnPb/SAC 상수 비교. Pan 상수는 AF 3.5 이하에서만 맞는다는 원문 경고 표시.
- 기존 강화: series(3개 고정 → 1~40블록 + 병렬/k-of-n), B10(η·β 전용 → Bx, MTTF/MTBF, L10 입력), failure-rate 제목·설명(FIT/MTBF 변환 명시), OEE 가이드(starved/blocked·계획정지 분류표), Duane 가이드(손으로 그리기, 시험 단축 영향), RBD·가용도 가이드, 허브 3개, 레퍼런스 3개, 시스템 가용도 FAQ.
- 결함 수정: 대문자 CSS 때문에 제목·라벨의 β/η가 B/H로 보이던 문제(기존 페이지 5개 포함).
- 경쟁 판단: B10D는 상위 결과가 제조사 설명 위주. 직병렬 가용도는 설명 글 위주. Crow-AMSAA와 Norris-Landzberg는 MetricGate가 직접 경쟁이라 방법 비교·경고·입력 즉시 그래프로 차별화. 과거 Crow-AMSAA 보류 판단은 Bing 검색어 근거가 쌓여 재개했다.
- 보류/기각: HTOL FIT(Analog Devices·TI 무료 도구 존재), Poisson 예비품 수(Reliability Analytics Toolkit 등 무료 도구 3개 이상), LORA(노출 124 내외지만 90위권, 군수 분석 범위), "reliability workbench"(타사 제품명이라 추격 안 함), MTBF 신뢰구간(신뢰성 실증 제외군과 겹침, 근거 부족).
- 검증: Weibull은 NIST 8.4.1.3(β 1.7208, η 606.5280)과 scipy 독립 계산 일치. Crow-AMSAA는 NIST 8.4.5.2(MTBF 310.234) 일치. QA 7개 PASS, 깨진 링크 0. 23페이지 × 1440/1024/768/390/360px 넘침 0, 스크립트 오류 0.
- 남은 HIGH 위험: 0. MEDIUM: 신규 페이지 색인 여부 미확인. LOW: B10D 페이지는 안전 관련 주제라 규격 개정 시 문구 재확인 필요.
- commit: 이 기록과 같은 커밋.
