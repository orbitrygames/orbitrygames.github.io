const yearTargets = document.querySelectorAll("[data-year]");
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
const page = document.body.dataset.page;

yearTargets.forEach((node) => {
  node.textContent = new Date().getFullYear();
});

if (page && nav) {
  const pageMap = {
    home: "index.html",
    company: "company.html",
    contact: "contact.html",
    "privacy-policy": "privacy-policy.html",
    "terms-of-service": "terms-of-service.html"
  };

  [...nav.querySelectorAll("a")].forEach((link) => {
    if (link.getAttribute("href") === pageMap[page]) {
      link.classList.add("is-active");
    }
  });
}

if (nav && toggle) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
