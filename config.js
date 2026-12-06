// LocalLift site settings. Edit ONLY this file to put your details on every page.
window.LOCALLIFT = {
  // Your WhatsApp Business number: country code + number, digits only. Example: "919876543210"
  whatsapp: "919810029538",
  // Your business email for customers.
  email: "sanketsadh04@gmail.com",
  // Your city or area, shown on the home page. Example: "Jaipur"
  city: "Greater Noida",
  // Payment link for the DIY Kit (Razorpay Payment Page or Instamojo link). Leave "" until you have it.
  kitPaymentLink: "",
  // Prices shown on the site (rupees).
  prices: { kit: 399, setup: 2999, setupLaunch: 1499, care: 699 }
};

// Fills elements marked with data-ll="..." on every page.
document.addEventListener("DOMContentLoaded", function () {
  var c = window.LOCALLIFT;
  var rupees = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var wa = function (text) {
    return c.whatsapp ? "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(text) : null;
  };
  document.querySelectorAll("[data-ll-price]").forEach(function (el) {
    el.textContent = rupees(c.prices[el.getAttribute("data-ll-price")]);
  });
  document.querySelectorAll("[data-ll-city]").forEach(function (el) { el.textContent = c.city; });
  document.querySelectorAll("[data-ll-email]").forEach(function (el) {
    if (c.email) { el.textContent = c.email; if (el.tagName === "A") el.href = "mailto:" + c.email; }
    else if (el.tagName === "A" && c.whatsapp) { el.href = wa("Hi LocalLift"); el.target = "_blank"; el.rel = "noopener"; }
  });
  document.querySelectorAll("[data-ll-email-wrap]").forEach(function (el) { if (!c.email) el.style.display = "none"; });
  document.querySelectorAll("[data-ll-wa]").forEach(function (el) {
    var link = wa(el.getAttribute("data-ll-wa"));
    if (link) { el.href = link; el.target = "_blank"; el.rel = "noopener"; }
    else { el.removeAttribute("href"); el.classList.add("pending"); el.title = "Add your WhatsApp number in config.js"; }
  });
  document.querySelectorAll("[data-ll-buy]").forEach(function (el) {
    if (c.kitPaymentLink) { el.href = c.kitPaymentLink; el.target = "_blank"; el.rel = "noopener"; }
    else {
      var link = wa("Hi, I want to buy the LocalLift Kit.");
      if (link) { el.href = link; el.target = "_blank"; el.rel = "noopener"; }
      else { el.removeAttribute("href"); el.classList.add("pending"); el.title = "Add your payment link in config.js"; }
    }
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
