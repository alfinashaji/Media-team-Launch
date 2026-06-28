// ======================================
// LOADER COUNTDOWN
// ======================================

let swiper;
// const bgMusic = document.getElementById("bgMusic");
// let started = false;

// document.addEventListener("keydown", (e) => {
//   if (e.key === "Enter" && !started) {
//     started = true;

//     bgMusic.volume = 1;

//     bgMusic.play().catch((err) => {
//       console.log(err);
//     });

//     hideLoaderAndPlayVideo();
//   }
// });

// ======================================
// CREATE SWIPER (INFINITE LOOP VARIANT)
// ======================================

function createSwiper() {
  swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    centeredSlides: true,
    slidesPerView: 3,

    loop: true,
    loopedSlides: 5,
    loopAdditionalSlides: 5,

    speed: 1200,
    grabCursor: true,
    spaceBetween: 60,

    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
      pauseOnMouseEnter: false,
      waitForTransition: false,
    },

    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 180,
      modifier: 1.5,
      scale: 0.85,
      slideShadows: false,
    },

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    observer: true,
    observeParents: true,
    watchSlidesProgress: true,
  });

  swiper.autoplay.stop();
}

// ======================================
// HIDE LOADER
// ======================================

// function hideLoaderAndPlayVideo() {
//   gsap.to("#loader", {
//     opacity: 0,
//     duration: 1,
//     ease: "power2.inOut",
//     onComplete() {
//       document.getElementById("loader").remove();
//       playIntroVideo();
//     },
//   });
// }

// ======================================
// PLAY VIDEO (RUNS ONCE)
// ======================================

function playIntroVideo() {
  const section = document.querySelector(".video-section");
  const video = document.getElementById("introVideo");

  section.style.display = "flex";

  gsap.fromTo(
    section,
    {opacity: 0},
    {opacity: 1, duration: 1, ease: "power2.out"},
  );

  video.currentTime = 0;

  // Catch browser-level autoplay blocks safely
  video.play().catch((error) => {
    console.log(
      "Autoplay restricted by browser settings. Skipping to gallery.",
      error,
    );
    handleVideoEnd(section);
  });

  video.onended = () => {
    handleVideoEnd(section);
  };
}

function handleVideoEnd(section) {
  gsap.to(section, {
    opacity: 0,
    duration: 1.2,
    ease: "power2.inOut",
    onComplete() {
      section.style.display = "none";
      showGallery();
    },
  });
}

// ======================================
// SHOW CAROUSEL (PERMANENT / INFINITE)
// ======================================

function showGallery() {
  const team = document.querySelector(".team-section");
  team.style.display = "flex";

  // Using an elegant scale-fade reveal instead of an abrupt slide-in
  gsap.fromTo(
    ".team-section",
    {opacity: 0, scale: 1.05},
    {
      opacity: 1,
      scale: 1,
      duration: 1.8,
      ease: "power3.out",
      onComplete() {
        swiper.update();
        swiper.slideToLoop(0, 0);
        swiper.autoplay.start(); // Autoplay runs infinitely now

        // NOTE: The previous setTimeout loop that forced a video restart
        // has been completely removed so the carousel spins continuously.
      },
    },
  );
}

// ======================================
// START
// ======================================

window.addEventListener("load", () => {
  createSwiper();
  playIntroVideo();
});
