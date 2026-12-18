/* 전시장 길찾기 버튼 — 휴대폰에서는 내비 앱을 바로 엽니다 */
(function () {
  var S = { name: "메르세데스벤츠 HS효성더클래스 구리전시장", lat: 37.580774, lng: 127.128305, addr: "경기 구리시 한다리길 13" };
  var msg = document.getElementById("locMsg"); if (!msg) return;
  var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  var n = encodeURIComponent(S.name);
  function say(t) { msg.textContent = t; }
  function copy(done) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(S.addr).then(function () { say(done); }, function () { say("주소: " + S.addr); });
    else say("주소: " + S.addr);
  }
  /* 앱을 열어 보고, 1.5초 안에 화면이 넘어가지 않으면(앱 없음) 대신 fallback 실행 */
  function openApp(scheme, fallback) {
    var t = setTimeout(function () { if (!document.hidden) fallback(); }, 1500);
    document.addEventListener("visibilitychange", function () { if (document.hidden) clearTimeout(t); }, { once: true });
    location.href = scheme;
  }
  document.getElementById("locCopy").addEventListener("click", function () { copy("주소를 복사했습니다."); });
  document.getElementById("navTmap").addEventListener("click", function (e) {
    e.preventDefault();
    if (!mobile) return copy("티맵은 휴대폰에서 바로 열립니다. 주소를 복사해 두었습니다.");
    openApp("tmap://route?goalname=" + n + "&goalx=" + S.lng + "&goaly=" + S.lat, function () { copy("티맵 앱이 없어 주소를 복사했습니다."); });
  });
  document.getElementById("navKakao").addEventListener("click", function (e) {
    if (!mobile) return;               /* PC: 카카오맵 길찾기 새 창 */
    e.preventDefault(); var web = this.href;
    openApp("kakaomap://route?ep=" + S.lat + "," + S.lng + "&by=CAR", function () { location.href = web; });
  });
  document.getElementById("navNaver").addEventListener("click", function (e) {
    if (!mobile) return;               /* PC: 네이버 지도 새 창 */
    e.preventDefault(); var web = this.href;
    openApp("nmap://navigation?dlat=" + S.lat + "&dlng=" + S.lng + "&dname=" + n + "&appname=kr.starseller", function () { location.href = web; });
  });
})();
