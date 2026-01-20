// Sticky Navigation with Glassmorphism
const mainNav = document.getElementById("mainNav");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    mainNav.classList.add("scrolled");
  } else {
    mainNav.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

// Close mobile menu when clicking links
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
  });
});

// Language Selector Toggle
const langSelector = document.getElementById("langSelector");
const currentLang = document.getElementById("currentLang");

langSelector.addEventListener("click", () => {
  currentLang.textContent = currentLang.textContent === "ID" ? "EN" : "ID";
});

// Animated Counters with Intersection Observer
const counters = document.querySelectorAll(".counter");
const counterObserverOptions = {
  threshold: 0.5,
  rootMargin: "0px",
};

const animateCounter = (counter) => {
  const target = parseInt(counter.getAttribute("data-target"));
  const duration = 2000;
  const startTime = performance.now();

  const updateCounter = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOutQuad = 1 - (1 - progress) * (1 - progress);
    const currentValue = Math.floor(easeOutQuad * target);

    counter.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  };

  requestAnimationFrame(updateCounter);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, counterObserverOptions);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

// Feature Cards Staggered Animation
const featureCards = document.querySelectorAll(".feature-card");
const featureObserverOptions = {
  threshold: 0.2,
  rootMargin: "0px",
};

const featureObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, index * 150);
      featureObserver.unobserve(entry.target);
    }
  });
}, featureObserverOptions);

featureCards.forEach((card) => {
  featureObserver.observe(card);
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const navHeight = mainNav.offsetHeight;
      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset -
        navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Active Navigation Link on Scroll (HANYA untuk link hash: #section)
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

const hasHashNav = Array.from(navLinks).some((a) =>
  (a.getAttribute("href") || "").startsWith("#")
);

if (hasHashNav) {
  window.addEventListener("scroll", () => {
    let current = "";
    const navHeight = mainNav.offsetHeight;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionHeight = section.offsetHeight;

      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) return; // jangan ganggu link halaman lain

      link.classList.remove("active");
      if (href === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}


// Parallax effect for particles
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const particles = document.querySelectorAll(".particle");

  particles.forEach((particle, index) => {
    const speed = 0.1 + index * 0.05;
    particle.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const current = window.location.pathname.split("/").pop() || "index.html";

  const setActive = (selector) => {
    document.querySelectorAll(selector).forEach((a) => {
      const href = (a.getAttribute("href") || "").split("/").pop();

      // Kalau path kosong (/) anggap index.html
      if (!href) return;

      if (href === current) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });
  };

  setActive(".nav-menu a");
  setActive(".mobile-menu a");
});