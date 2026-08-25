document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // 2. Filter Functionality
  const filterButtons = document.querySelectorAll(".filter-bar .filter");
  const packageCards = document.querySelectorAll(".package-grid .package-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      packageCards.forEach((card) => {
        const title = card.querySelector("h3") ? card.querySelector("h3").innerText.toLowerCase() : "";
        let category = "domestic"; // Default for Kashmir, Ladakh, Himachal, Sikkim, Kerala, Ooty

        if (title.includes("dubai") || title.includes("thailand")) {
          category = "international";
          if (title.includes("dubai")) category += " mice";
        } else if (title.includes("yatra")) {
          category = "yatra";
        } else if (title.includes("mice")) {
          category = "mice";
        }

        if (filterValue === "all" || category.includes(filterValue)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. Quick Form Submission
  const quickForm = document.getElementById("quickForm");
  if (quickForm) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("quickName").value;
      const phone = document.getElementById("quickPhone").value;
      const service = document.getElementById("quickService").value;

      const message = `Hello JP Holidays, I am ${name} (${phone}). I would like to quickly enquire about your ${service} services.`;
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, "_blank");
    });
  }

  // 4. Main Enquiry Form Submission
  const enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const email = document.getElementById("email").value;
      const service = document.getElementById("service").value;
      const destination = document.getElementById("destination").value;
      const msg = document.getElementById("message").value;

      const message = `Hello JP Holidays, I am ${name}.\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nDestination: ${destination}\nMessage: ${msg}`;
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, "_blank");
    });
  }

  // 5. Destination Tags click to populate form
  const destinationTags = document.querySelectorAll("#destinationTags span");
  const destinationInput = document.getElementById("destination");
  if (destinationTags && destinationInput) {
    destinationTags.forEach((tag) => {
      tag.addEventListener("click", () => {
        destinationInput.value = tag.innerText;
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      });
    });
  }
});

// Package Enquiry Function (Global)
window.packageEnquiry = function (packageName) {
  const message = `Hello JP Holidays, I want to enquire about the ${packageName}.`;
  window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, "_blank");
};
