 gsap.registerPlugin(ScrollTrigger);
  


gsap.from(".logo", {
  y: -100,
  opacity: 0,
  duration: 2,
  ease: "power2.out",
});
gsap.from(".nav-links", {
  y: -100,
  opacity: 0,
  duration: 2,
  delay: 1,
  ease: "power2.out",
});

gsap.to(".contact-btn", {
  scale: 1.2,
  duration: 1,
  ease: "power2.out",
  repeat: -1,
  yoyo: true,
});
gsap.from(".hero-content h1", {
  y: -100,
  opacity: 0,
  duration: 2,
  delay: 2,
  ease: "power2.out",
});
gsap.from(".hero-content p", {
  y: 100,
  opacity: 0,
  duration: 2,
  delay: 2.5,
  ease: "power2.out",
});
gsap.from(".hero-image img", {
  scale: 1.1,
  duration: 2,
  ease: "power2.out",
  repeat: -1,
  yoyo: true
});

gsap.to(".about .hero-heading", {
  scrollTrigger: {
    trigger: "h2",
    start: "top 40%",
    toggleActions: "play none none reverse",
  },
  scale: 1.2,
  opacity: 1,
  duration: 2,
  ease: "power2.out",
  repeat: -1,
  yoyo: true,
});

gsap.to(".projects .hero-heading", {
  scrollTrigger: {
    trigger: "h2",
    start: "top 40%",
    toggleActions: "play none none reverse",
  },
  scale: 1.2,
  opacity: 1,
  duration: 2,
  ease: "power2.out",
  repeat: -1,
  yoyo: true,
});
gsap.to(".contact .hero-heading", {
  scrollTrigger: {
    trigger: "h2",
    start: "top 40%",
    toggleActions: "play none none reverse",
  },
  scale: 1.2,
  opacity: 1,
  duration: 2,
  ease: "power2.out",
  repeat: -1,
  yoyo: true,
});
gsap.to(".services h2", {
  scrollTrigger: {
    trigger: "h2",
    start: "top 40%",
    toggleActions: "play none none reverse",
  },
  scale: 1.2,
  opacity: 1,
  duration: 2,
  ease: "power2.out",
  repeat: -1,
  yoyo: true,
});


