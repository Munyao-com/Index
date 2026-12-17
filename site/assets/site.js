/* Munyao Co. site script: click-to-play video and the booking form check. No cookies, no tracking. */

// Set this to the booking link (Google Calendar paid booking or Calendly) once Zikki picks the tool.
// While it is empty, the thanks page says Zikki will email a link to pick a time and pay.
var BOOKING_URL = "";

// Video: show the picture first, load YouTube only when someone presses play.
document.querySelectorAll("[data-video]").forEach(function (box) {
  var btn = box.querySelector("button");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.video + "?autoplay=1&rel=0";
    f.title = btn.getAttribute("aria-label").replace(/^Play: /, "");
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    box.replaceChildren(f);
  });
});

// Booking form: the person check and a vision of a few lines.
var form = document.querySelector("form[name=vision]");
if (form) {
  form.addEventListener("submit", function (e) {
    var ok = true;
    function fail(name, msg) { ok = false; var el = document.getElementById("err-" + name); if (el) el.textContent = msg; }
    form.querySelectorAll(".error").forEach(function (el) { el.textContent = ""; });
    if ((form.check.value || "").replace(/\D/g, "") !== "7") fail("check", "Please try again. Type the number 7.");
    if ((form.vision.value || "").trim().length < 40) fail("vision", "Please tell us a little more, in a few lines.");
    if (!form.name.value.trim()) fail("name", "Please add your name.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.value.trim())) fail("email", "Please add an email we can reach you at.");
    if (!ok) { e.preventDefault(); var first = form.querySelector(".error:not(:empty)"); if (first) first.previousElementSibling.focus(); }
  });
}

// Thanks page: show the booking button once a booking link is set.
var book = document.getElementById("book");
if (book && BOOKING_URL) {
  book.querySelector("a").href = BOOKING_URL;
  book.classList.remove("hidden");
  var wait = document.getElementById("book-wait");
  if (wait) wait.classList.add("hidden");
}
