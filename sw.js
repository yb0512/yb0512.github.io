/* 예콩이 산책일지 — 최소 서비스워커 (캐시 없음 / network-only pass-through)
 *
 * 목적: 삼성 인터넷에서 '홈 화면에 추가' 했을 때 일반 탭이 아니라
 *       독립 앱(standalone, 주소창 없는 전체화면)으로 설치·실행되기 위한 요건 충족.
 *       (삼성 인터넷은 유효한 서비스워커가 없으면 manifest가 있어도 앱 설치를 제안하지 않음)
 *
 * 정책: 아무것도 캐시하지 않는다(Cache Storage 사용 안 함).
 *       fetch 리스너에서 respondWith를 호출하지 않으므로 모든 요청은 브라우저 기본
 *       동작(네트워크)으로 그대로 나간다.
 *       → 배포 후 업데이트가 절대 밀리지 않고, GAS 동기화·날씨 API 요청도 가로채지 않는다.
 */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
  /* 비어 있음 = 브라우저 기본 네트워크 처리. 캐시 응답 없음. */
});
