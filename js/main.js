const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// This starter form prepares an email. It does not store submissions.
const contactForm = document.querySelector("#join");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent("Website enquiry - " + data.get("interest"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Interest: " + data.get("interest") + "\n\n" +
      data.get("message")
    );
    window.location.href = "mailto:hello@example.com?subject=" + subject + "&body=" + body;
  });
}
