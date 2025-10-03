// GSAP Animations with Smoother Timing and Easing
gsap.from(".card", {
  duration: 1.2,
  y: -150,
  opacity: 0,
  ease: "power3.out",
  delay: 0.2
});

gsap.from("#birthday-message", {
  duration: 1.8,
  opacity: 0,
  y: 30,
  ease: "elastic.out(1, 0.7)",
  delay: 0.8
});

gsap.from(".message", {
  duration: 1.5,
  opacity: 0,
  x: 70,
  ease: "power2.out",
  delay: 1.2
});

gsap.from("#confetti-btn", {
  duration: 1.3,
  scale: 0.3,
  opacity: 0,
  ease: "back.out(1.4)",
  delay: 1.6
});

// Confetti Effect with Enhanced Smoothness
const confettiBtn = document.getElementById("confetti-btn");
confettiBtn.addEventListener("click", () => {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.5 },
    colors: ["#ff4d4d", "#4ecdc4", "#ff6b6b", "#ffd166", "#6b7280"],
    scalar: 1.2,
    drift: 0.5,
    ticks: 200
  });
  
  setTimeout(() => {
    confetti({
      particleCount: 60,
      spread: 100,
      origin: { y: 0.4 },
      angle: 45,
      colors: ["#ffd166", "#4ecdc4"]
    });
  }, 300);
  
  setTimeout(() => {
    confetti({
      particleCount: 60,
      spread: 100,
      origin: { y: 0.6 },
      angle: 135,
      colors: ["#ff4d4d", "#6b7280"]
    });
  }, 600);
});