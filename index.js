// __VARIABLES__ //
//
// Nav Vars //
let tempNavContainer;
const navWrapper = document.getElementById("aside--nav_wrapper");
const homeLink = document.getElementById("container--aside_section--home");
//const httpsLinks = document.querySelectorAll('a[href^="https://"]');
const navLinks = [...document.querySelectorAll('a[href]')].filter(a => /^[a-zA-Z_-]+$/.test(a.getAttribute('href')));
let currentSection = homeLink;
let prevSection;
//
//
// Desktop Vars //
let windowSize = window.matchMedia("(min-width: 768px)");
const main = document.getElementById("main");
const asideParentSection = document.querySelector(".aside--section_wrapper")
const asideHeroWrapper = document.querySelector(".aside--hero_wrapper")
const asideSections = document.querySelectorAll('[id^="container--aside_section--"]');
//
//
// iFrame Vars //
const tictactoeIframeWrapper = document.querySelector(".aside--tictactoe_iframe_wrapper");
const tictactoeIframe = document.querySelector(".aside--tictactoe_iframe");
const calculatorIframeWrapper = document.querySelector(".aside--calculator_iframe_wrapper");
const calculatorIframe = document.querySelector(".aside--calculator_iframe");
const codingSection = document.getElementById("container--aside_section--coding");
//
//
// Share Site Vars //
const btnShare = document.getElementById("btn--share");
const shareBtnConfirmationModal = document.getElementById("dialog--share_btn_confirmation");
// Theme Switch Vars //
const btnThemeSwitch = document.getElementById("btn--theme_switch");
const root = document.querySelector(":root");
const darkModeIcon = document.getElementById("icon--dark_mode");
const lightModeIcon = document.getElementById("icon--light_mode");
const shareIcon = btnShare.querySelector("svg");
const githubIcon = document.getElementById("btn--github").querySelector("svg");
const instagramIcon = document.getElementById("btn--instagram").querySelector("svg");
const shareIconPaths = shareIcon.querySelectorAll("path");
const githubIconPaths = githubIcon.querySelectorAll("path");
const instagramIconPaths = instagramIcon.querySelectorAll("path");
let switchTheme = true;

// __Logic__ //
//
//
// iFrame Scaling //
//
//
function iFrameScale(iFrame, iFrameWrapper) {
  const scale = iFrameWrapper.offsetWidth / 1280;
  iFrame.style.transform = `scale(${scale})`;
  iFrameWrapper.style.height = `${720 * scale}px`;
}

let prevWidth = tictactoeIframeWrapper.offsetWidth;

new ResizeObserver(() => {
  if (tictactoeIframeWrapper.offsetWidth !== prevWidth) {
    prevWidth = tictactoeIframeWrapper.offsetWidth;
    iFrameScale(tictactoeIframe, tictactoeIframeWrapper)
    iFrameScale(calculatorIframe, calculatorIframeWrapper)
  }
}).observe(tictactoeIframeWrapper);
//
//
// Nav logic //
function hideNav() {
  if (main.classList.contains("hide") && homeLink.classList.contains("hide")) {
    navWrapper.classList.add("hide");
  } else {
    navWrapper.classList.remove("hide");
  }
}

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", (e) => {
    e.preventDefault();
    let hrefIndex = e.currentTarget.href.split("/").length-1;
    let href = e.currentTarget.href.split("/")[hrefIndex];
    let container = document.getElementById(`container--aside_section--${href}`);

    if (e.currentTarget.classList.contains("disabled")) {
      return;
    } else {
      currentSection.classList.toggle("hide");
      prevSection = currentSection;
      container.classList.toggle("hide");
      currentSection = container;
      hideNav();
    }

  })

}
//
//
// Desktop Layout //
function handleResponsiveness(windowSize) {
  if (windowSize.matches) {
    main.classList.remove("hide");
    navWrapper.classList.remove("hide");
    main.append(...asideSections);
  } else {
    main.classList.add("hide");
    hideNav();
    asideParentSection.prepend(...asideSections);
  }
}

windowSize.addEventListener("change", handleResponsiveness);

handleResponsiveness(windowSize);
//
//
// Share Site //
btnShare.addEventListener("click", (e) => {
  e.preventDefault();
  navigator.clipboard.writeText(window.location.href);

  shareBtnConfirmationModal.showModal();
})


shareBtnConfirmationModal.addEventListener("click", () => {
  shareBtnConfirmationModal.close()
});
//
//
// Theme Switch // 
btnThemeSwitch.addEventListener("click", () => {
  darkModeIcon.classList.toggle("hide");
  lightModeIcon.classList.toggle("hide");
  root.classList.toggle("light");
  if (switchTheme) {
    switchTheme = !switchTheme;
    shareIcon.setAttribute("color", "#171717")
    githubIcon.setAttribute("color", "#171717")
    instagramIcon.setAttribute("color", "#171717")
    shareIconPaths.forEach(i => i.setAttribute("stroke", "#171717"));
    githubIconPaths.forEach(i => i.setAttribute("stroke", "#171717"));
    instagramIconPaths.forEach(i => i.setAttribute("stroke", "#171717"));
  } else {
    switchTheme = !switchTheme;
    shareIcon.setAttribute("color", "#f7f7f7")
    githubIcon.setAttribute("color", "#f7f7f7")
    instagramIcon.setAttribute("color", "#f7f7f7")
    shareIconPaths.forEach(i => i.setAttribute("stroke", "#f7f7f7"));
    githubIconPaths.forEach(i => i.setAttribute("stroke", "#f7f7f7"));
    instagramIconPaths.forEach(i => i.setAttribute("stroke", "#f7f7f7"));
  }
})
