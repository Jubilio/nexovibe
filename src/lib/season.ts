// Christmas icon: from 1 December to 1 January (inclusive), every year, in the
// visitor's local time. The check runs in the browser, so no new deploy is needed.
export const christmasSeasonScript = `(function(){
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  if (!(m === 11 || (m === 0 && day === 1))) return;
  var root = document.documentElement;
  root.setAttribute("data-season", "natal");
  var links = document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]');
  for (var i = 0; i < links.length; i++) {
    var l = links[i];
    l.href = l.rel === "apple-touch-icon" ? "/apple-touch-icon-natal.png" : "/icon-natal.svg";
    if (l.rel !== "apple-touch-icon") l.type = "image/svg+xml";
  }
})();`;
