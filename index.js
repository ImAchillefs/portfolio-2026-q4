// Nav Vars
let tempNavContainer;
const homeLink = document.getElementById("container--aside_section--home");
const httpsLinks = document.querySelectorAll('a[href^="https://"]');
const navLinks = [...document.querySelectorAll('a[href]')].filter(a => /^[a-zA-Z_-]+$/.test(a.getAttribute('href')));

// Nav logic
for (let i = 0; i < navLinks.length; i++) {

  navLinks[i].addEventListener("click", (e) => {
    e.preventDefault();
    let hrefIndex = e.target.href.split("/").length-1;
    let href = e.target.href.split("/")[hrefIndex];
    let container = document.getElementById(`container--aside_section--${href}`);
    let isHomeHidden = homeLink.classList.contains("hide");


    if (e.target.classList.contains("disabled")) {
      return;
    } else {
      if (!isHomeHidden) {
        homeLink.classList.add("hide");
        container.classList.remove("hide");
        tempNavContainer = container;
      } else {
        tempNavContainer.classList.add("hide");
        homeLink.classList.remove("hide");
      }
    }


  })

}

// Desktop Vars
let removedChildSection = new Array();
const main = document.getElementById("main");
const asideParentSection = document.querySelector(".aside--section_wrapper")
const asideHeroWrapper = document.querySelector(".aside--hero_wrapper")
const asideSections = document.querySelectorAll('[id^="container--aside_section--"]');

// Desktop Layout
//if (window.innerWidth > 768) {
//  main.classList.remove("hide");
//  for (let i=0; i < asideSections.length; i++) {
//    removedChildSection[i] = asideParentSection.removeChild(asideSections[i]);
//  }
//  main.append(...removedChildSection);
//} else if (window.innerWidth <= 768) {
//  main.classList.add("hide");
//  for (let i=0; i < asideSections.length; i++) {
//    removedChildSection[i] = main.removeChild(asideSections[i]);
//  }
//    asideParentSection.append(...removedChildSection);
//}
