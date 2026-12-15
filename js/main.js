gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".beat h1").forEach(function (heading) {
  gsap.from(heading, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: heading,
      start: "center 80%",         // the heading's top meets 80% down the screen
      markers: true             // DELETE BEFORE YOU PUBLISH
    }
  });
});

const opd4 = document.querySelector("#opd4");

document.querySelector("#d4-pop-up").addEventListener("click", function () {
    opd4.showModal();
  });

document
  .querySelector("#cld4")
  .addEventListener("click", function () {
    opd4.close();
  });

 const opd6 = document.querySelector("#opd6");

document.querySelector("#d6-pop-up").addEventListener("click", function () {
    opd6.showModal();
  });

document
  .querySelector("#cld6")
  .addEventListener("click", function () {
    opd6.close();
  }); 

const openD4 = document.querySelector("#openD4");

document.querySelector("#buttonD4").addEventListener("click", function () {
    openD4.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD4")
  .addEventListener("click", function () {
    openD4.close();
  });

const openD6 = document.querySelector("#openD6");

document.querySelector("#buttonD6").addEventListener("click", function () {
    openD4.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD6")
  .addEventListener("click", function () {
    openD6.close();
  });

const openD8 = document.querySelector("#openD8");

document.querySelector("#buttonD8").addEventListener("click", function () {
    openD8.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD8")
  .addEventListener("click", function () {
    openD8.close();
  });

const openD10 = document.querySelector("#openD4");

document.querySelector("#buttonD10").addEventListener("click", function () {
    openD4.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD10")
  .addEventListener("click", function () {
    openD10.close();
  });


const openD = document.querySelector("#openD");

document.querySelector("#buttonD").addEventListener("click", function () {
    openD.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD")
  .addEventListener("click", function () {
    openD.close();
  });


const openD12 = document.querySelector("#openD4");

document.querySelector("#buttonD12").addEventListener("click", function () {
    openD12.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD12")
  .addEventListener("click", function () {
    openD12.close();
  });

const openD20 = document.querySelector("#openD20");

document.querySelector("#buttonD20").addEventListener("click", function () {
    openD20.showModal(); // opens it over the page; Esc closes it too
});

document
  .querySelector("#closeD20")
  .addEventListener("click", function () {
    openD20.close();
  });