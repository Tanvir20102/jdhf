gsap.registerPlugin(ScrollTrigger);
let h1Span = document.querySelectorAll(".welcome-section h1 span");

let tl1 = gsap.timeline();
tl1.from(h1Span, {
  opacity: 0,
  y: 180,
  duration: 1.56,
  stagger: 0.08,
  ease: "power4.out",
  delay: 0.5
});

gsap.from(".reveal-section .txt1", {
  x: 100,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".reveal-section .txt1",
    start: "top 60%",

  }
})
gsap.from(".reveal-section .txt3", {
  x: 100,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".reveal-section .txt3",
    start: "top 60%",

  }
})
gsap.from(".reveal-section .txt5", {
  x: 100,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".reveal-section .txt5",
    start: "top 60%",
  }
})
gsap.from(".reveal-section .txt2", {
  x: -100,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".reveal-section .txt2",
    start: "top 60%",

  }
})
gsap.from(".reveal-section .txt4", {
  x: -100,
  opacity: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".reveal-section .txt4",
    start: "top 60%",

  }
})
gsap.from(".reveal-section .line", {
  y: 100,
  opacity: 0,
  scrollTrigger: {
    trigger: ".reveal-section .line",
    start: "top 80%",
    end: "bottom 80%",
    scrub: 1.5
  }
})
gsap.from(".motive-section .name", {
  y: 100,
  opacity: 0,
  scrollTrigger: {
    trigger: ".motive-section .name",
    start: "top 80%", // Fixed percentage
    end: "bottom 80%", // Fixed percentage
    scrub: 1.5
  }
})

gsap.from(".motive-section .para", {
  x: -150,
  opacity: 0,
  scrollTrigger: {
    trigger: ".motive-section .para",
    start: "top 80%",
    end: "bottom 80%",
    scrub: 3
  }
})
gsap.from(".motive-section .wishing", {
  opacity: 0,
  scrollTrigger: {
    trigger: ".motive-section .wishing",
    start: "top 80%",
    end: "bottom 100%",
    scrub: 3
  }
})
gsap.from(".shayri h4", {
  opacity: 0,
  x: 100,
  scrollTrigger: {
    trigger: ".shayri h4",
    start: "top 80%",
    end: "bottom 80%",
    scrub: 3
  }
}, "a")
gsap.from(".shayri h2", {
  opacity: 0,
  x: -100,
  scrollTrigger: {
    trigger: ".shayri h2",
    start: "top 80%",
    end: "bottom 80%",
    scrub: 3
  }
}, "a")

gsap.from(".shayri p", {
  y: 100,
  opacity: 0,
  scrollTrigger: {
    trigger: ".shayri p",
    start: "top 80%",
    end: "bottom 80%",
    scrub: 1.5
  }
})
