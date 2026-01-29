gsap.registerPlugin(ScrollTrigger);

const headerFullScreen = document.querySelector(".header-full-screen");
const dataLeft = document.querySelector(".header-full-screen .data-left");
const dataRight = document.querySelector(".header-full-screen .data-right");
const titre = document.querySelector(".header-full-screen h1");
const sousTitre = document.querySelector(".header-full-screen p");
const header = document.querySelector("header");

const line1 = burger.querySelector(".line1");
const line2 = burger.querySelector(".line2");
const line3 = burger.querySelector(".line3");

const linkBurger = burgerMenu.querySelectorAll("a");

const html = document.documentElement;

let mm = gsap.matchMedia();

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: headerFullScreen,
    start: "top top",
    end: "bottom +=50%",
    scrub: 1,
    pin: true,
  },
});

tl.to(
  dataLeft,
  {
    xPercent: -100,
    scale: 1.5,
  },
  0,
);

tl.to(
  dataRight,
  {
    xPercent: 100,
    scale: 1.5,
  },
  0,
);

tl.to(
  sousTitre,
  {
    opacity: 1,
  },
  0,
);

mm.add("(min-width: 550px)", () => {
  tl.to(
    titre,
    {
      scale: 2,
    },
    0,
  );
});

gsap.to(header, {
  autoAlpha: 1,
  y: 0,
  duration: 0.5,
  scrollTrigger: {
    trigger: headerFullScreen,
    start: "70%",
    toggleActions: "play none none reverse",
  },
});

//--------------------------------------------------------------

const tl2 = gsap.timeline({ paused: true, reversed: true });

tl2.to(
  burgerMenu,
  {
    visibility: "visible",
    duration: 1,
    ease: "power3.out",
    y: 0,
  },
  0,
);

tl2.to(
  linkBurger,
  {
    delay: 0.5,
    opacity: 1,
    duration: 1,
    stagger: 0.2,
  },
  0,
);

tl2.to(
  line1,
  {
    rotate: 45,
    duration: 0.2,
    y: 13.5,
  },
  0,
);
tl2.to(
  line2,
  {
    opacity: 0,
    duration: 0.2,
  },
  0,
);
tl2.to(
  line3,
  {
    rotate: -45,
    duration: 0.2,
    y: -13.5,
  },
  0,
);

burger.addEventListener("click", () => {
  if (tl2.reversed()) {
    tl2.timeScale(1);
    tl2.play();
  } else {
    tl2.timeScale(3);
    tl2.reverse();
  }
  html.classList.toggle("no-scroll");
});

linkBurger.forEach((link) => {
  link.addEventListener("click", () => {
    if (tl2.reversed()) {
      tl2.timeScale(1);
      tl2.play();
    } else {
      tl2.timeScale(3);
      tl2.reverse();
    }
  });
});

//--------------------------------------------------------------

const graph1 = document.querySelector(".mobile-data");
const icon1 = document.querySelector("#Graph #icon1");
const icon2 = document.querySelector("#Graph #icon2");
const icon3 = document.querySelector("#Graph #icon3");
const icon4 = document.querySelector("#Graph #icon4");
const icon5 = document.querySelector("#Graph #icon5");
const icon6 = document.querySelector("#Graph #Update");
const icon7 = document.querySelector("#Graph #icon7");

const section5 = document.querySelector(".section-5");

console.log(icon6);
const tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: section5,
    start: "top 60%",
  },
});

gsap.set(graph1, {
  scale: 0,
});

gsap.set(icon1, {
  opacity: 0,
  transformOrigin: "center center",
});

gsap.set(icon2, {
  opacity: 0,
  transformOrigin: "center center",
});

gsap.set(icon3, {
  opacity: 0,
  transformOrigin: "center center",
});

gsap.set(icon4, {
  opacity: 0,
  transformOrigin: "center center",
});

gsap.set(icon5, {
  opacity: 0,
  transformOrigin: "center center",
});

gsap.set(icon6, {
  opacity: 0,
  transformOrigin: "center center",
  transformBox: "fill-box",
});

gsap.set(icon7, {
  opacity: 0,
  transformOrigin: "center center",
  transformBox: "fill-box",
});

tl3
  .to(graph1, {
    duration: 1,
    scale: 1,
    rotate: 0,
    ease: "power2.inOut",
  })
  .to(
    icon1,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon2,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon3,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon4,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon5,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon6,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  )
  .to(
    icon7,
    {
      duration: 0.5,
      opacity: 1,
      ease: "power2.inOut",
    },
    1,
  );

//--------------------------------------------------------------

const graph2 = document.querySelector(".section-6-part2");

gsap.set(graph2, {
  opacity: 0,
});

gsap.to(graph2, {
  opacity: 1,
  duration: 1,
  ease: "power2.inOut",
  scrollTrigger: {
    trigger: graph2,
    start: "top 60%",
  },
});

//--------------------------------------------------------------

const graph3 = document.querySelector(".section-7-part2");
const petit = document.querySelector(".graph-ia-petit");
const moyen = document.querySelector(".graph-ia-moyen");
const grand = document.querySelector(".graph-ia-grand");

const graph3Titre = document.querySelector(".section-7-part2 .titre-graph");
const graph3Source = document.querySelector(".section-7-part2 .source");

console.log(graph3Titre);

gsap.set(petit, {
  opacity: 0,
  transformOrigin: "center center",
  rotate: -15,
});

gsap.set(moyen, {
  opacity: 0,
  transformOrigin: "center center",
  rotate: -35,
});

gsap.set(grand, {
  opacity: 0,
  transformOrigin: "center center",
  rotate: -45,
});

gsap.set(graph3Titre, {
  opacity: 0,
});

const tl4 = gsap.timeline({
  scrollTrigger: {
    trigger: graph3,
    start: "top 60%",
  },
});

tl4
  .to(
    petit,
    {
      opacity: 1,
      duration: 0.5,
      rotate: 0,
      ease: "power2.inOut",
    },
    0,
  )
  .to(moyen, {
    opacity: 1,
    duration: 0.5,
    rotate: 0,
    ease: "power2.inOut",
  })
  .to(grand, {
    opacity: 1,
    duration: 0.5,
    rotate: 0,
    ease: "power2.inOut",
  })
  .to(graph3Titre, {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
  });

//--------------------------------------------------------------

const animRobot = document.querySelector(".anim-robot");
const robot = document.querySelector(".anim-robot img");

const animRobot2 = document.querySelector(".anim-robot-2");
const robot2 = document.querySelector(".anim-robot-2 img");

gsap.to(robot, {
  x: () => animRobot.offsetWidth + robot.offsetWidth,
  scrollTrigger: {
    trigger: animRobot,
    start: "top 100%",
    end: "bottom 0%",
    scrub: 1,
  },
});

gsap.to(robot2, {
  x: () => -animRobot2.offsetWidth - 150,
  scrollTrigger: {
    trigger: animRobot2,
    start: "top 100%",
    end: "bottom 0%",
    scrub: 1,
  },
});

//--------------------------------------------------------------

const section9 = document.querySelector(".section-9");
const robotFin = document.querySelector(".fin-robot");
const coeurFin = document.querySelector(".fin-coeur");

const icon1Fin = document.querySelector(".fin-icon1");
const icon2Fin = document.querySelector(".fin-icon2");
const icon3Fin = document.querySelector(".fin-icon3");
const icon4Fin = document.querySelector(".fin-icon4");
const icon5Fin = document.querySelector(".fin-icon5");
const icon6Fin = document.querySelector(".fin-icon6");

gsap.set(robotFin, {
  opacity: 0,
});

gsap.set(coeurFin, {
  opacity: 0,
});

gsap.set(icon1Fin, {
  opacity: 0,
});
gsap.set(icon2Fin, {
  opacity: 0,
});
gsap.set(icon3Fin, {
  opacity: 0,
});
gsap.set(icon4Fin, {
  opacity: 0,
});
gsap.set(icon5Fin, {
  opacity: 0,
});
gsap.set(icon6Fin, {
  opacity: 0,
});

tl5 = gsap.timeline({
  scrollTrigger: {
    trigger: section9,
    start: "top 60%",
  },
});

tl5.to(
  robotFin,
  {
    opacity: 1,
    duration: 1,
    ease: "power2.inOut",
  },
  0,
);

tl5.to(
  coeurFin,
  {
    delay: 0.3,
    opacity: 1,
    duration: 1,
    ease: "power2.inOut",
  },
  0,
);

gsap.to(robotFin, {
  y: -20,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut",
  duration: 1,
});

tl6 = gsap.timeline();
tl5.add(tl6);

tl6.to(
  icon1Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
  },
  0,
);
tl6.to(
  icon2Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
    delay: 0.2,
  },
  0,
);
tl6.to(
  icon3Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
    delay: 0.4,
  },
  0,
);
tl6.to(
  icon4Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
    delay: 0.6,
  },
  0,
);
tl6.to(
  icon5Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
    delay: 0.8,
  },
  0,
);
tl6.to(
  icon6Fin,
  {
    opacity: 1,
    duration: 0.5,
    ease: "power2.inOut",
    delay: 1,
  },
  0,
);
