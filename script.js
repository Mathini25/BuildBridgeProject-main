// ── Modal helpers ──────────────────────────────────────────
function openModal(id) {
  var modal = document.getElementById(id);
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  var modal = document.getElementById(id);
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Close modal when clicking the dark backdrop
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".modal").forEach(function (modal) {
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal(modal.id);
      });
    });

  // Escape key closes any open modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal").forEach(function (m) {
        closeModal(m.id);
      });
    }
  });

  // Scroll-reveal for cards
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".prob-card, .feat-card, .step, .seg-card").forEach(function (el) {
    observer.observe(el);
  });

  // Active nav link highlight on scroll
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  });

  // Form submissions with success feedback
  ["loginForm", "freelancerForm", "jobForm"].forEach(function (id) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit], button:last-of-type");
      var original = btn.textContent;
      btn.textContent = "✓ Submitted!";
      btn.disabled = true;
      btn.style.background = "#009962";
      setTimeout(function () {
        btn.textContent = original;
        btn.disabled = false;
        btn.style.background = "";
        form.reset();
        document.querySelectorAll(".modal").forEach(function (m) {
          closeModal(m.id);
        });
      }, 1800);
    });
  });
});

// ── Named open/close (called from HTML onclick) ─────────────
function openLogin()          { openModal("loginModal"); }
function closeLogin()         { closeModal("loginModal"); }
function openFreelancerForm() { closeModal("startModal"); openModal("freelancerModal"); }
function closeFreelancerForm(){ closeModal("freelancerModal"); }
function openJobForm()        { closeModal("startModal"); openModal("jobModal"); }
function closeJobForm()       { closeModal("jobModal"); }
function openStartModal()     { openModal("startModal"); }
function closeStartModal()    { closeModal("startModal"); }
function showJobs()           { openModal("jobsModal"); }
function closeJobs()          { closeModal("jobsModal"); }
function showTalent()         { openModal("talentModal"); }
function closeTalent()        { closeModal("talentModal"); }

// ── Feature card expand/collapse ────────────────────────────
function showFeatureDetails(card) {
  var info = card.querySelector(".more-info");
  var isOpen = info.style.display === "block";
  // Close all others first
  document.querySelectorAll(".feat-card .more-info").forEach(function (el) {
    el.style.display = "none";
    el.closest(".feat-card").classList.remove("expanded");
  });
  if (!isOpen) {
    info.style.display = "block";
    card.classList.add("expanded");
  }
}

// ── Mobile menu ─────────────────────────────────────────────
function toggleMobileMenu() {
  var menu = document.getElementById("mobileMenu");
  var isOpen = menu.classList.toggle("open");
  document.querySelector(".hamburger").setAttribute("aria-expanded", String(isOpen));
}

// ── Contact modal ────────────────────────────────────────────
function openContact()  { openModal("contactModal"); }
function closeContact() { closeModal("contactModal"); }

// Wire up contact form on DOM ready (appended after main DOMContentLoaded)
document.addEventListener("DOMContentLoaded", function () {
  var contactForm = document.getElementById("contactForm");
  if (!contactForm) return;
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = contactForm.querySelector("button[type=submit]");
    var original = btn.textContent;
    btn.textContent = "✓ Message sent!";
    btn.disabled = true;
    btn.style.background = "#009962";
    setTimeout(function () {
      btn.textContent = original;
      btn.disabled = false;
      btn.style.background = "";
      contactForm.reset();
      closeContact();
    }, 1800);
  });
});