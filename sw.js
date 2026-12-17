// 설치 가능하게만 하는 최소 서비스 워커(캐시 안 함 — 늘 최신 주소를 읽어야 해서)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
