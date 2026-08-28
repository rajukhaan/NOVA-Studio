// ========================================
// NOVA — PREMIUM WEBSITE JAVASCRIPT
// ========================================


// ================================
// THEME
// ================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {

    themeToggle.textContent = "☀️";

  } else {

    themeToggle.textContent = "🌙";

  }

});


// ================================
// CUSTOM CURSOR
// ================================

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  cursorDot.style.left = e.clientX + "px";
  cursorDot.style.top = e.clientY + "px";

});


// Cursor hover

const interactiveElements = document.querySelectorAll(
  "a, button, .service-card, .price-card, .testimonial"
);

interactiveElements.forEach((element) => {

  element.addEventListener("mouseenter", () => {

    cursor.style.width = "55px";
    cursor.style.height = "55px";

  });

  element.addEventListener("mouseleave", () => {

    cursor.style.width = "34px";
    cursor.style.height = "34px";

  });

});


// ================================
// MOUSE GLOW
// ================================

const glow = document.createElement("div");

glow.className = "mouse-glow";

document.body.appendChild(glow);

const glowStyle = document.createElement("style");

glowStyle.textContent = `
  .mouse-glow {
    position: fixed;
    width: 260px;
    height: 260px;
    border-radius: 50%;
    pointer-events: none;
    background: rgba(100,120,255,.07);
    filter: blur(80px);
    transform: translate(-50%, -50%);
    z-index: -1;
    transition: left .15s ease, top .15s ease;
  }
`;

document.head.appendChild(glowStyle);

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});


// ================================
// MAGNETIC BUTTONS
// ================================

const buttons = document.querySelectorAll(
  ".btn, .nav-cta, .price-btn"
);

buttons.forEach((button) => {

  button.addEventListener("mousemove", (e) => {

    const rect = button.getBoundingClientRect();

    const x =
      e.clientX -
      rect.left -
      rect.width / 2;

    const y =
      e.clientY -
      rect.top -
      rect.height / 2;

    button.style.transform =
      `translate(${x * .08}px, ${y * .08}px)`;

  });

  button.addEventListener("mouseleave", () => {

    button.style.transform = "translate(0,0)";

  });

});


// ================================
// SCROLL REVEAL
// ================================

const revealElements = document.querySelectorAll(
  ".section, .stats-section, .logo-strip, .cta-section"
);

revealElements.forEach((element) => {

  element.style.opacity = "0";
  element.style.transform = "translateY(35px)";
  element.style.transition =
    "opacity .8s ease, transform .8s ease";

});

const revealObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform =
          "translateY(0)";

        revealObserver.unobserve(entry.target);

      }

    });

  },
  {
    threshold: .12
  }
);

revealElements.forEach((element) => {

  revealObserver.observe(element);

});


// ================================
// ANIMATED STATS
// ================================

const counters = document.querySelectorAll(".counter");

let countersStarted = false;

function animateCounters() {

  if (countersStarted) return;

  countersStarted = true;

  counters.forEach((counter) => {

    const target =
      Number(counter.dataset.target);

    let current = 0;

    const duration = 1800;

    const startTime = performance.now();

    function updateCounter(time) {

      const progress =
        Math.min(
          (time - startTime) / duration,
          1
        );

      const eased =
        1 - Math.pow(1 - progress, 3);

      current =
        Math.floor(target * eased);

      counter.textContent = current;

      if (progress < 1) {

        requestAnimationFrame(updateCounter);

      } else {

        counter.textContent = target;

      }

    }

    requestAnimationFrame(updateCounter);

  });

}

const statsSection =
  document.querySelector(".stats-section");

const statsObserver = new IntersectionObserver(
  (entries) => {

    if (entries[0].isIntersecting) {

      animateCounters();

      statsObserver.disconnect();

    }

  },
  {
    threshold: .5
  }
);

statsObserver.observe(statsSection);
/* =================================
   NOVA STUDIO — WHATSAPP CONTACT
================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
      document.getElementById("clientName").value.trim();

    const phone =
      document.getElementById("clientPhone").value.trim();

    const email =
      document.getElementById("clientEmail").value.trim();

    const service =
      document.getElementById("clientService").value;

    const budget =
      document.getElementById("clientBudget").value;

    const details =
      document.getElementById("projectDetails").value.trim();


    const message =
`🚀 *NEW PROJECT ENQUIRY — NOVA STUDIO*

👤 *Name:* ${name}

📱 *WhatsApp:* ${phone}

📧 *Email:* ${email}

💻 *Service:* ${service}

💰 *Budget:* ${budget}

📝 *Project Details:*
${details}

━━━━━━━━━━━━━━
Sent from NOVA Studio Website`;


    const whatsappURL =
      "https://wa.me/918317076638?text=" +
      encodeURIComponent(message);


    window.open(
      whatsappURL,
      "_blank"
    );

  });
/* =================================
   NOVA STUDIO — STATS COUNTER
================================= */

const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {

  const target = Number(counter.dataset.target);

  const duration = 1600;

  const startTime = performance.now();

  const update = (currentTime) => {

    const progress =
      Math.min((currentTime - startTime) / duration, 1);

    const eased =
      1 - Math.pow(1 - progress, 3);

    counter.textContent =
      Math.floor(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target;
    }

  };

  requestAnimationFrame(update);
};


const statsObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        counters.forEach(startCounter);

        observer.disconnect();

      }

    });

  },

  {
    threshold: 0.4
  }

);


const statsSection =
  document.querySelector(".stats-section");

if (statsSection) {
  statsObserver.observe(statsSection);
}
}