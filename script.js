// ==============================
// PAGE LOADER
// ==============================

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 700);
});

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");

  const icon = menuBtn.querySelector("i");

  if (navbar.classList.contains("open")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");

    const icon = menuBtn.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// ==============================
// TYPING ANIMATION
// ==============================

const typingText = document.getElementById("typingText");

const roles = [
  "Software Developer",
  "Java Developer",
  "Web Developer",
  "Problem Solver",
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent = currentRole.substring(0, characterIndex);

  let speed = deleting ? 45 : 100;

  if (!deleting && characterIndex === currentRole.length) {
    speed = 1300;
    deleting = true;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  }

  setTimeout(typeAnimation, speed);
}

typeAnimation();

// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {
  let currentSection = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`,
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation);

// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ==============================
// 3D PROFILE CARD TILT
// ==============================

const profileCard = document.getElementById("profileCard");

if (profileCard && window.matchMedia("(hover: hover)").matches) {
  profileCard.addEventListener("mousemove", (event) => {
    const rect = profileCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    profileCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  profileCard.addEventListener("mouseleave", () => {
    profileCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

// ==============================
// MOUSE GLOW EFFECT
// ==============================

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

// ==============================
// FLOATING PARTICLES
// ==============================

const particlesContainer = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
  const particle = document.createElement("span");

  particle.classList.add("particle");

  particle.style.left = `${Math.random() * 100}%`;
  particle.style.animationDuration = `${8 + Math.random() * 15}s`;
  particle.style.animationDelay = `${Math.random() * 10}s`;

  particlesContainer.appendChild(particle);
}

// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const recipient = "shoaibakhater3300@gmail.com";

  const emailSubject = encodeURIComponent(subject);

  const emailBody = encodeURIComponent(
    `Name: ${name}\n` + `Email: ${email}\n\n` + `Message:\n${message}`,
  );

  const mailtoLink = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

  window.location.href = mailtoLink;
});

// ==============================
// AUTOMATIC COPYRIGHT YEAR
// ==============================

document.getElementById("year").textContent = new Date().getFullYear();
