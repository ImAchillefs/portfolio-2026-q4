let mobileWindowSize = window.matchMedia("(max-width: 768px)");

function isNavHidden(mobileWindowSize){
  if (mobileWindowSize.matches) {
    navWrapper.classList.add("hide");
  } else {
    navWrapper.classList.remove("hide");
  }
}


// Nav Vars //
let tempNavContainer;
const navWrapper = document.getElementById("aside--nav_wrapper");
const homeLink = document.getElementById("container--aside_section--home");
//const httpsLinks = document.querySelectorAll('a[href^="https://"]');
const navLinks = [...document.querySelectorAll('a[href]')].filter(a => /^[a-zA-Z_-]+$/.test(a.getAttribute('href')));
let currentSection = homeLink;
let prevSection;

// Nav logic //
for (let i = 0; i < navLinks.length; i++) {

  navLinks[i].addEventListener("click", (e) => {
    e.preventDefault();
    let hrefIndex = e.target.href.split("/").length-1;
    let href = e.target.href.split("/")[hrefIndex];
    let container = document.getElementById(`container--aside_section--${href}`);

    if (e.target.classList.contains("disabled")) {
      return;
    } else {
      currentSection.classList.toggle("hide");
      prevSection = currentSection;
      container.classList.toggle("hide");
      currentSection = container;
    }

  })

}

// Desktop Vars //
let windowSize = window.matchMedia("(min-width: 768px)");
const main = document.getElementById("main");
const asideParentSection = document.querySelector(".aside--section_wrapper")
const asideHeroWrapper = document.querySelector(".aside--hero_wrapper")
const asideSections = document.querySelectorAll('[id^="container--aside_section--"]');

// Desktop Layout //
function handleResponsiveness(windowSize) {
  if (windowSize.matches) {
    main.classList.remove("hide");
    main.append(...asideSections);
  } else {
    main.classList.add("hide");
    asideParentSection.prepend(...asideSections);
  }
}

windowSize.addEventListener("change", handleResponsiveness);

handleResponsiveness(windowSize);

