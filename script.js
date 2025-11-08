// script.js

// Simple fade-in on scroll for videos
document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll(".video iframe");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  videos.forEach((video) => observer.observe(video));
});
