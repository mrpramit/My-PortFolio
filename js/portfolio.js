// time-date-function
  function updateDateTime() {
    const now = new Date();

    document.getElementById("year").innerText = now.getFullYear();

    document.getElementById("dateTime").innerText =
      now.toLocaleDateString() + " " + now.toLocaleTimeString();
  }

  updateDateTime();
  setInterval(updateDateTime, 1000);

// form-validation 
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const purpose = document.getElementById("purpose").value;

  if (!name || !email || !contact || !purpose) {
    alert("Please fill all fields");
    return;
  }

  const formData = new FormData();
  formData.append("name", name);
  formData.append("email", email);
  formData.append("contact", contact);
  formData.append("purpose", purpose);

  fetch("https://script.google.com/macros/s/AKfycbwpsclcgAoEmVP-BOxqB71QMFmCfp6y_HcWvLnukIJAbZ0uzqHdNT-f5kwYC9jWKy5Uag/exec", {
    method: "POST",
    body: formData
  })
  .then(() => {
    alert("Message sent successfully!");
    form.reset();
  })
  .catch(() => {
    alert("Submission failed!");
  });
});

//slider function
const track = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  index++;

  if (index >= slides.length) {
    index = 0;
  }

  const slideWidth = slides[0].offsetWidth + 40; // width + margin
  track.style.transform = `translateX(-${index * slideWidth}px)`;
}, 1500);


//faq section
const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((item, index) => {
  const btn = item.querySelector(".faq-question");

  // First FAQ open by default
  if (index === 0) {
    item.classList.add("active");
  }

  btn.addEventListener("click", () => {
    // Close all
    faqs.forEach(faq => faq.classList.remove("active"));

    // Open clicked
    item.classList.add("active");
  });
});


//popup 
const openBtn = document.getElementById("openResume");
const closeBtn = document.getElementById("closeResume");
const modal = document.getElementById("resumeModal");

openBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";

// Close on background click
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

