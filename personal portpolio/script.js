// =========================================
// TYPING ANIMATION
// =========================================

const roles = [
  "AI/ML Enthusiast",
  "Data Scientist",
  "Web Developer",
  "Cybersecurity Explorer",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;

const typingText = document.getElementById("typing");

function type() {

  if (charIndex < roles[roleIndex].length) {

    typingText.textContent += roles[roleIndex].charAt(charIndex);

    charIndex++;

    setTimeout(type, 100);

  } else {

    setTimeout(erase, 1500);

  }

}

function erase() {

  if (charIndex > 0) {

    typingText.textContent =
      roles[roleIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(erase, 50);

  } else {

    roleIndex++;

    if (roleIndex >= roles.length) {
      roleIndex = 0;
    }

    setTimeout(type, 500);

  }

}

type();


// =========================================
// COUNTER ANIMATION
// =========================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target =
      +counter.getAttribute("data-target");

    const count =
      +counter.innerText;

    const increment = target / 100;

    if (count < target) {

      counter.innerText =
        `${Math.ceil(count + increment)}`;

      setTimeout(updateCounter, 20);

    } else {

      counter.innerText = target;

    }

  };

  updateCounter();

});


// =========================================
// PROJECT FILTER
// =========================================

function filterProjects(category) {

  let projects =
    document.querySelectorAll(".project-card");

  projects.forEach(project => {

    if (category === "all") {

      project.style.display = "block";

    } else {

      if (
        project.classList.contains(category)
      ) {

        project.style.display = "block";

      } else {

        project.style.display = "none";

      }

    }

  });

}


// =========================================
// ACTIVE NAVBAR
// =========================================

const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop;

    const sectionHeight =
      section.clientHeight;

    if (
      pageYOffset >=
      sectionTop - 200
    ) {

      current =
        section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (
      link.getAttribute("href")
      === "#" + current
    ) {

      link.classList.add("active");

    }

  });

});


// =========================================
// SMOOTH SCROLL
// =========================================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

  anchor.addEventListener(
    "click",
    function(e) {

      e.preventDefault();

      const target =
        document.querySelector(
          this.getAttribute("href")
        );

      target.scrollIntoView({
        behavior: "smooth"
      });

    }
  );

});


// =========================================
// SCROLL REVEAL
// =========================================

const revealElements =
document.querySelectorAll(
  ".glass, .project-card, .stat-box"
);

const observer =
new IntersectionObserver(
(entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

},
{
  threshold: 0.1
}
);

revealElements.forEach(element => {

  observer.observe(element);

});


// =========================================
// SCROLL TO TOP BUTTON
// =========================================

const topBtn =
document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#00e5ff";
topBtn.style.color = "#000";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {

    topBtn.style.display = "block";

  } else {

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

});


// =========================================
// PARTICLES BACKGROUND
// =========================================

particlesJS("particles-js", {

  particles: {

    number: {
      value: 100,
      density: {
        enable: true,
        value_area: 800
      }
    },

    color: {
      value: "#00e5ff"
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.5
    },

    size: {
      value: 3
    },

    line_linked: {
      enable: true,
      distance: 150,
      color: "#8a2be2",
      opacity: 0.4,
      width: 1
    },

    move: {
      enable: true,
      speed: 2
    }

  },

  interactivity: {

    detect_on: "canvas",

    events: {

      onhover: {
        enable: true,
        mode: "grab"
      },

      onclick: {
        enable: true,
        mode: "push"
      }

    },

    modes: {

      grab: {
        distance: 140,
        line_linked: {
          opacity: 1
        }
      },

      push: {
        particles_nb: 4
      }

    }

  },

  retina_detect: true

});


// =========================================
// CONSOLE MESSAGE
// =========================================

console.log(
  "🚀 Portfolio Developed by Rohan Bhowmik"
);