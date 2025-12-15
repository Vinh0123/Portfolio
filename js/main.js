// Main JS for UI behaviors
(function () {
  // Toggle menu (used by inline onclick)
  window.toggleMenu = function (btn) {
    const menu = document.getElementById("menu");
    if (!menu) return;
    const currentDisplay = window.getComputedStyle(menu).display;
    if (
      currentDisplay === "none" ||
      (currentDisplay === "block" && menu.style.display === "block")
    ) {
      menu.style.display = "";
    } else {
      menu.style.display = "block";
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    // Typed.js initialization
    try {
      if (window.Typed) {
        new Typed(".typing", {
          strings: [
            "Software Engineer",
            "Frontend Developer",
            "Backend Developer",
          ],
          typeSpeed: 60,
          backSpeed: 40,
          loop: true,
        });
      }
    } catch (e) {
      // typed.js not available
      console.warn("Typed.js init failed", e);
    }

    // Set visitor name from URL param ?name= or default
    const params = new URLSearchParams(location.search);
    const name = params.get("name") || "friend";
    document
      .querySelectorAll("#visitor")
      .forEach((el) => (el.textContent = name));

    // Sticky header
    const header = document.getElementById("header");
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) header.classList.add("sticky");
      else header.classList.remove("sticky");

      // show back-to-top
      const topBtn = document.getElementById("top");
      if (topBtn) {
        if (window.scrollY > 300) topBtn.style.display = "block";
        else topBtn.style.display = "none";
      }
    });

    // Back to top click is handled via anchor link in HTML

    // More Skills toggle
    const moreBtn = document.getElementById("more_btn");
    const moreCard = document.getElementById("more_card");
    if (moreBtn && moreCard) {
      moreBtn.addEventListener("click", function () {
        moreCard.style.display =
          moreCard.style.display === "none" || moreCard.style.display === ""
            ? "block"
            : "none";
      });
    }

    // Contact form handling with SweetAlert (nicely degrade if not present)
    const form = document.querySelector(".cform");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        // Simple validation (HTML required attributes handle most)
        if (typeof Swal !== "undefined") {
          Swal.fire({
            icon: "success",
            title: "Message sent",
            text: "Thanks for reaching out — I will reply soon.",
          });
        } else {
          alert("Message sent — thank you!");
        }
        form.reset();
      });
    }
  });
})();
