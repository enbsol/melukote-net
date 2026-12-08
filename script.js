(function () {
  "use strict";

  var config = window.MELUKOTE_CONFIG || {};
  var number = (config.whatsappNumber || "").replace(/\D/g, "");
  var form = document.getElementById("property-form");
  var setupNotice = document.getElementById("form-setup-notice");
  var status = document.getElementById("form-status");
  var chatLink = document.getElementById("floating-chat");
  var nav = document.getElementById("primary-nav");
  var menuButton = document.querySelector(".menu-toggle");
  var currentYear = document.getElementById("current-year");

  if (currentYear) currentYear.textContent = new Date().getFullYear();

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  if (number.length >= 10 && number.length <= 15) {
    var generalMessage = encodeURIComponent("Namaste, I have a question about property in Melukote.");
    chatLink.href = "https://wa.me/" + number + "?text=" + generalMessage;
    chatLink.target = "_blank";
    chatLink.rel = "noopener noreferrer";
    chatLink.setAttribute("aria-label", "Chat about Melukote property on WhatsApp");
    if (setupNotice) setupNotice.hidden = true;
  } else {
    if (form) form.hidden = true;
    if (setupNotice) setupNotice.hidden = false;
    if (chatLink) chatLink.href = form ? "#property" : "index.html#property";
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!number || number.length < 10 || number.length > 15) {
        status.textContent = "The property enquiry form is not active yet. Please check back soon.";
        return;
      }
      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var message = [
        "Melukote.net property enquiry",
        "Intent: " + data.get("intent"),
        "Name: " + data.get("name"),
        "Contact: " + data.get("contact"),
        "Property type: " + data.get("propertyType"),
        "Area: " + data.get("locality"),
        "Budget / expected price: " + (data.get("price") || "Not specified"),
        "Details: " + (data.get("details") || "Not specified")
      ].join("\n");
      var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
      var whatsappLink = document.createElement("a");
      whatsappLink.href = url;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
      whatsappLink.click();
      status.textContent = "WhatsApp opened with your enquiry. Review the message and tap Send to share it.";
    });
  }

  var formUrl = (config.googleFormUrl || "").trim();
  var embedUrl = (config.googleFormEmbedUrl || "").trim();
  var formSlot = document.getElementById("google-form-slot");
  if (formUrl && formSlot) {
    var formLink = document.getElementById("google-form-link");
    formLink.href = formUrl;
    formSlot.hidden = false;
  }
  if (embedUrl && formSlot) {
    var frame = document.getElementById("google-form-frame");
    frame.src = embedUrl;
    frame.hidden = false;
    formSlot.hidden = false;
  }
})();


(function () {
    var config = window.MELUKOTE_CONFIG || {};
    var number = (config.whatsappNumber || "").replace(/\D/g, "");
    var intro = document.querySelector(".property-intro");
    var note = intro && intro.querySelector(".property-note");
    if (!note || number.length < 10 || number.length > 15) return;

   var displayNumber = number.length === 12 && number.indexOf("91") === 0
      ? "+91 " + number.slice(2, 7) + " " + number.slice(7)
         : "+" + number;
    var contact = document.createElement("p");
    var link = document.createElement("a");
    contact.className = "contact-call";
    contact.appendChild(document.createTextNode("Prefer to call? "));
    link.href = "tel:+" + number;
    link.textContent = displayNumber;
    link.setAttribute("aria-label", "Call " + displayNumber);
    contact.appendChild(link);
    note.insertAdjacentElement("afterend", contact);
})();
