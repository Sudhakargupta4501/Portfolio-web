// ======================================
// Responsive navigation menu
// ======================================
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  const isOpen = mobileMenu.classList.contains("active");
  mobileMenu.setAttribute("aria-hidden", !isOpen);
});

// ======================================
// SEND CONTACT FORM TO GMAIL USING EMAILJS
// ======================================
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  form.addEventListener("submit", function (e) {
  e.preventDefault();

  const params = {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    from_phone: document.getElementById("phone").value,
    message: document.getElementById("message").value
  };

  // ✅ Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
  emailjs.send("service_ele5o9l", "template_n32nz4w", params)
    .then(() => {
      statusMsg.style.color = "green";
      statusMsg.textContent = "✅ Message sent successfully!";
      form.reset();

      setTimeout(() => { statusMsg.textContent = ""; }, 3000);
    })
    .catch((error) => {
      statusMsg.style.color = "red";
      statusMsg.textContent = "❌ Failed to send message!";
      console.log(error);
    });
  });
});

// ======================================
// Active nav link on scroll
// ======================================
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const fromTop = window.scrollY + 200;

  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);

    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

// ======================================
// Footer year
// ======================================
document.getElementById("year").textContent = new Date().getFullYear();

// ======================================
// Flow text animation
// ======================================
const textFlow = document.querySelector(".text-flow");
const roles = ["Web Designer....", "Front-End Developer...."];
let roleIndex = 0,
  charIndex = 0,
  deleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  textFlow.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 120);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 60);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 1000);
  }
}
typeEffect();

// ======================================
// FIXED THEME TOGGLE (DARK / LIGHT)
// ======================================

const themeBtn = document.getElementById("themeToggle");
const icon = themeBtn.querySelector("i");

// ✅ First load theme correctly
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("light"); // our dark mode uses .light class
  icon.classList.replace("fa-moon", "fa-sun");
} else {
  document.body.classList.remove("light"); 
  icon.classList.replace("fa-sun", "fa-moon");
}

// ✅ Toggle theme on click
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const darkMode = document.body.classList.contains("light");

  if (darkMode) {
    icon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});


// ======================================
// Certificate Download Popup
// ======================================
const modal = document.getElementById("certificateModal");
const closeModal = document.querySelector(".closeModal");

document.querySelectorAll(".certificate-box .btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const certBox = this.closest(".certificate-box");
    const imgSrc = certBox.querySelector("img").getAttribute("src");
    const fileName = imgSrc.split(".")[0];

    document.getElementById("downloadPDF").href = fileName + ".pdf";
    document.getElementById("downloadJPG").href = fileName + ".jpg";
    document.getElementById("downloadPNG").href = fileName + ".png";

    modal.style.display = "flex";
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


// Smooth scroll to Contact section
document.getElementById("goContact").addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
});

// ======================================
// FULL SCREEN CERTIFICATE VIEWER
// ======================================

const fullModal = document.getElementById("imgViewer");
const fullImg = document.getElementById("fullImg");
const closeFull = document.querySelector(".closeFull");

// ✅ Open image when clicking on certificate
document.querySelectorAll(".certificate-img").forEach(img => {
  img.addEventListener("click", () => {
    fullModal.style.display = "flex";
    fullImg.src = img.src;
  });
});

// ✅ Close viewer
closeFull.addEventListener("click", () => {
  fullModal.style.display = "none";
});

// ✅ Close by clicking outside the image
fullModal.addEventListener("click", (e) => {
  if (e.target === fullModal) {
    fullModal.style.display = "none";
  }
});

// ✅ Toggle Skill Lists
function toggleSkill(id) {
  const list = document.getElementById(id);

  // Hide all lists before opening new one
  document.querySelectorAll('.skill-list').forEach(l => {
    if (l.id !== id) l.style.display = "none";
  });

  // Toggle selected list
  list.style.display = list.style.display === "block" ? "none" : "block";
}
