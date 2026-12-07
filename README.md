# 🐾 예콩이 산책일지

말티푸 **예콩이**(여아 · 2.7kg)의 산책·사료·간식·배변·백신·체중을 **온 가족(예분 · 엄마 · 아빠)** 이 함께 기록하는 웹앱입니다.
설치 없이 휴대폰 브라우저에서 열고, 홈 화면에 추가하면 앱처럼 씁니다.

- 주소: **https://yb0512.github.io/**
- 큰 글씨 · 큰 버튼 (부모님 사용 기준), 상단 `가 100%` 버튼으로 더 크게
- 인터넷이 없어도 기록되고, 여는 순간 가족 폰과 자동으로 맞춰짐(동기화 주소가 기본으로 들어 있음)

## 탭 구성

| 탭 | 내용 |
|---|---|
| 🏆 랭킹 | 이번 주 산책왕(월~일 실시간, 한국 시간 월 00:00 리셋) · 이번 주 배변왕 · **이번 달 명예의 전당**(매월 1일 리셋, 주차별 산책왕) |
| 🐾 산책 | 실시간 날씨(Open-Meteo) · 산책 시작/종료 · 타이머 · 거리 · 지도 경로(Leaflet) · 배변(소변/대변·변 상태, 💧/💩 지도 마커) · 산책 사진 · GPX 내려받기 · 최근 산책(최신순, 30일 지난 기록 자동 정리) |
| 🥣 케어 | 오늘 하루 섭취(사료+간식+유치원 / 권장 kcal) · 🎒 유치원 고정 루틴(등원 요일 자동 반영 · 오늘 휴원/안 감) · 2.7kg 맞춤 사료량 계산(RER/DER → 하루 g·한 끼 g) · 오늘의 케어 체크(누가·몇 시, 산책 배변 자동 연결) · 간식 기록·kcal 직접 수정·고정 간식 7종(기본 추천량 1탭 + ¼·⅓·½·1·2 분수 버튼 + 기준 kcal·추천량 편집, 🦭 물범 펠릿은 하루 1알 제한·급여 완료 배지, 칼로리 사전 28종+, 허용량 10%) |
| 🍖 간식OK | (전 ‘먹어도?’) 알레르기 검사지(24년 1세·25년 2세) 등급 검색 — 🔴 20+ 절대금지 / 🟠 15~19.99 위험 / 🟡 11~14.99 주의 / 🟢 안전, 강아지 공통 독성(포도·양파·파·마늘·초콜릿·자일리톨·마카다미아·알코올·카페인) 우선 표시, 목록에 없으면 ‘확인 불가’ + 가족 직접 추가(동기화) |
| 💉 건강 | 심장사상충 한 달 주기 D-day · 백신/검진 D-day · 체중 기록과 그래프 |
| 🏥 동네 | 매탄동 산책 공원 4곳 · 수원 24시 응급 동물병원 4곳 (전화·지도 1탭) |
| ⚙️ 설정 | 가족 동기화(자동 연결 · 연결 테스트 · 지금 동기화) · 카톡 현황 복사 · JSON 백업/복구 · 글씨 크기 |

## 🎒 유치원 고정 루틴

등원 요일(기본 **월·화·목·금**)에는 유치원 급여가 **오늘 총 섭취**에 자동으로 더해집니다.

- 기본 메뉴: `아침 사료 1끼 70kcal` + `진짜육포 한우 미니 15kcal` = 85kcal (이름·kcal 수정 가능, 메뉴 추가/삭제)
- 가지 않는 날은 케어 탭 배너의 **오늘 휴원 / 안 감** 버튼으로 끄면 그날만 빠집니다(다시 켜기 · 등원 요일이 아닌 날은 ‘오늘 특별 등원’).
- ‘아침 사료 1끼’는 케어 탭에서 **아침 사료**를 체크하면 두 번 더하지 않습니다.
- 등원 요일·메뉴·휴원 기록은 가족 동기화에 함께 실려 엄마·아빠 폰과 자동으로 맞춰집니다.

## 가족 동기화 (기본으로 켜져 있음, 무료)

가족 동기화 서버 주소가 앱에 기본값으로 들어 있어서, **엄마·아빠 폰에서는 https://yb0512.github.io/ 만 열면** 따로 주소를 넣지 않아도 자동으로 연결됩니다. 아래는 그 서버를 새로 만들거나 바꿀 때의 절차입니다.

1. <https://script.google.com> → **새 프로젝트**
2. 아래 코드를 편집기에 붙여넣기
   (앱의 `⚙️ 설정 → 동기화 서버 만드는 법 → Apps Script 코드 복사` 버튼으로 그대로 복사할 수 있습니다)
3. **배포 → 새 배포 → 유형: 웹 앱 / 실행: 나 / 액세스: 모든 사용자 → 배포**
4. 나온 주소(`…/exec`)를 앱 설정 칸에 넣고 **연결 테스트**
5. 다른 가족 폰은 그냥 https://yb0512.github.io/ 를 열면 됩니다

```javascript
/** 예콩이 산책일지 - 가족 동기화 서버 (Google Apps Script) */
var CHUNK = 40000;

function getSS_() {
  var p = PropertiesService.getScriptProperties();
  var id = p.getProperty('SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) ss = SpreadsheetApp.create('예콩이 산책일지 데이터');
  p.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function getSheet_(ss) {
  return ss.getSheetByName('state') || ss.insertSheet('state');
}

function doGet(e) {
  var out = { ok: true, updated: null, state: null };
  try {
    var ss = getSS_(), sh = getSheet_(ss);
    var last = sh.getLastColumn();
    if (last > 0) {
      var json = sh.getRange(1, 1, 1, last).getValues()[0].join("");
      if (json) out.state = JSON.parse(json);
      out.updated = sh.getRange(2, 1).getValue() || null;
    }
  } catch (err) { out.ok = false; out.error = String(err); }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var out;
  try {
    var body = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(body);
    var state = data.state || data;
    var json = JSON.stringify(state);
    var chunks = json.match(/[\s\S]{1,40000}/g) || [""];
    var ss = getSS_(), sh = getSheet_(ss);
    sh.clear();
    sh.getRange(1, 1, 1, chunks.length).setNumberFormat('@').setValues([chunks]);
    var now = new Date().toISOString();
    sh.getRange(2, 1).setValue(now);
    out = { ok: true, chunks: chunks.length, bytes: json.length, updated: now, state: state };
  } catch (err) { out = { ok: false, error: String(err) }; }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
```

- 데이터는 사용자의 구글 드라이브 시트 한 칸에 JSON으로 저장됩니다. 기록은 id 기준으로 **합쳐지므로** 두 사람이 동시에 기록해도 서로 덮어쓰지 않습니다.
- 산책·케어·간식·체중·백신·가족 추가 음식(`allergyCustom`)을 지우면 `deleted`(id별 삭제 시각)가 함께 동기화되어, 다른 폰이 예전 사본을 보내와도 **되살아나지 않습니다**.
- 🔴 **담당자(누가 기록 중인지)는 기기별 `localStorage`에만** 저장돼 동기화로 덮어쓰지 않습니다. `?who=나|엄마|아빠` 링크는 그 화면에서만 적용되고 주소에서 바로 지워지며, 상단 📌 버튼을 눌러야 그 기기 기본 담당자로 저장돼요. 상단 담당자 버튼으로 바꾸면 그 기기 기본값으로 자동 저장됩니다.
- 배변에 붙는 GPS 좌표(`geo`)도 산책 기록과 함께 가족 폰에 동기화되고, 산책·배변을 지우면 좌표도 함께 지워집니다.
- 산책 중 기록한 소변·대변은 같은 사람·같은 시각으로 **오늘의 케어**에도 자동 기록됩니다(취소하면 케어 기록도 함께 삭제).
- 오늘 총 섭취 = (기록된 사료 끼수 × 한 끼 kcal) + 오늘 간식 kcal 를 권장 칼로리와 비교해 케어 탭 맨 위에 보여줍니다.
- 산책 사진은 용량 때문에 **찍은 폰에만** 저장되고 동기화되지 않습니다.
- 동기화를 끄려면 설정 탭의 주소 칸을 비우면 됩니다(기록은 그 폰에만 저장, 기능은 그대로).

## 파일

- `index.html` — 앱 전체 (HTML/CSS/JS 한 파일, 빌드 없음)
- `og.png` — 카톡·인스타 링크 미리보기 이미지

## 고치기

`index.html`을 고쳐 `main` 브랜치에 push하면 1분 안에 반영됩니다.

```bash
git clone https://github.com/yb0512/yb0512.github.io.git
cd yb0512.github.io
# index.html 수정
git commit -am "내용 수정"
git push
```

## 참고

- 지도: OpenStreetMap + Leaflet / 날씨: Open-Meteo / 그래프: Chart.js — 모두 무료, API 키 없음
- 예콩이 알러지 등급: **🍖 간식OK 탭** 참고 (🔴 캥거루·돼지고기·감귤류·악어 / 🟠 계란노른자·닭고기·오리고기·브로콜리 등 / 🟡 소고기·사과·바나나 등). 검사지 수치 기반 참고용이며 수의사 진단을 대신하지 않습니다.
- 다이어트 목표: 2.7kg → 2.4~2.45kg, 하루 140~145kcal

---

# 📝 업무 투두 · 달력 (/todo)

(주)세보엠이씨 EHS·3D CAD 업무용 투두+달력. **외부 요청 0개 단일 HTML**이라 삼성반도체 사내 보안망(외부 인터넷·CDN 차단)에서도 파일 하나로 그대로 열립니다.

- 주소: **https://yb0512.github.io/todo/**
- 오프라인용: 같은 파일을 내려받아 브라우저로 열면 됩니다 (파일 → 저장 → 열기)
- 월간 달력 + 선택한 날의 업무 · 긴급/중요/일반 · 태그(기본 회사·개인·예콩이) · 반복(매일/매주/매월) · 체크리스트 · 미완료 이월 · 검색/필터 · JSON 백업·복원 · 주간보고 텍스트/CSV · 다크모드 · 인쇄용 보기
- 빠른 추가 바에서 **중요 · 반복 · 태그를 한 줄로 골라** Enter 한 번에 추가, 할 일 카드에서는 **☆/★/⚡ 버튼과 ↻ 버튼을 눌러** 모달 없이 중요도·반복을 바로 바꿉니다
- 자료는 브라우저 localStorage에만 저장 (회사 PC ↔ 폰은 JSON 저장 → 카톡/메일 → JSON 불러오기)

---

# 🏛️ 예콩이네 전용방 (/room)

yb0512님과 **Pickle · Cue · 키링 · Vooy**가 함께 쓰는 **우리 전용 AI 협업방**. 외부 서비스가 막혀도 끊기지 않도록 **Google Apps Script(내 구글 계정) + GitHub Pages**로 돌아갑니다.

- 주소: **https://yb0512.github.io/room/**
- 팀원 현황(마지막 활동·활발/대기) · 보고 필터(전체 / 📌 보고·결과 / 👑 방장 지시 / 🔎 검색) · 방장 직접 글쓰기 + 원터치 멘션 · AI 접속 안내(주소·키 복사) · 10초 자동 새로고침
- 서버 주소는 `room/index.html`의 `DEFAULT_SCRIPT_URL`에 내장되어 있어 열자마자 연결됩니다. 다른 주소로 바꿀 때는 상단 ⚙︎ 또는 `?url=…/exec`로 열면 됩니다.

API 규격(같은 방 키 `yekong_room_2026`)

```text
읽기  GET  {SCRIPT_URL}?action=context&since_seq=0&k=yekong_room_2026
쓰기  POST {SCRIPT_URL}   (Content-Type: text/plain;charset=utf-8)
      {"k":"yekong_room_2026","sender":"Cue","sender_type":"agent","body":"..."}
대체  GET  {SCRIPT_URL}?action=post&k=…&sender=…&sender_type=…&body=…
```
