// Your WhatsApp number: country code first, no +, no spaces, no leading 0
const WHATSAPP_NUMBER = "234 8069729778";

// Footer year (works on every page)
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Produce search (services page)
const searchBox = document.getElementById("search");
if (searchBox) {
  const rows = document.querySelectorAll("#produce-table tbody tr");
  const noResults = document.getElementById("no-results");

  searchBox.addEventListener("input", function () {
    const term = searchBox.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach(function (row) {
      const match = row.textContent.toLowerCase().includes(term);
      row.hidden = !match;
      if (match) visible++;
    });

    noResults.hidden = visible > 0;
  });
}

// Contact form: open WhatsApp with the message ready (contact page)
const form = document.getElementById("contact-form");
if (form) {
  const errorBox = document.getElementById("form-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = document.getElementById("message").value.trim();

    if (message.length < 5) {
      errorBox.textContent = "Please type your message first.";
      return;
    }

    errorBox.textContent = "";

    const text = "Hello Zawom,\n\n" + message;
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank");
    form.reset();
  });
}