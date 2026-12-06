// containers
const containerAsideSectionHome = document.getElementById("container--aside_section--home");
const containerAsideSectionAbout = document.getElementById("container--aside_section--about");

// nav links
const navLinkHome = document.getElementById("nav_link--home");
const navLinkAbout = document.getElementById("nav_link--about");
const navLinkCoding = document.getElementById("nav_link--coding");
const navLinkWebDesign = document.getElementById("nav_link--web_design");
const navLinkPhotography = document.getElementById("nav_link--photography");
const navLinkVideoEditing = document.getElementById("nav_link--video_editing");

function navFunc(container) {
  containerAsideSectionHome.classList.add("hide");
  container.classList.remove("hide");
}

navLinkAbout.addEventListener("click", () => {
  navFunc(containerAsideSectionAbout);
})
