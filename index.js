// containers
const containerAsideSectionHome = document.getElementById("container--aside_section--home");
const containerAsideSectionAbout = document.getElementById("container--aside_section--about");
const containerAsideSectionCoding = document.getElementById("container--aside_section--coding");
const containerAsideSectionWebDesign = document.getElementById("container--aside_section--web_design");
const containerAsideSectionPhotography = document.getElementById("container--aside_section--photography");
const containerAsideSectionVideoEditing = document.getElementById("container--aside_section--video_editing");

// nav links
const navLinkHome = document.getElementById("nav_link--home");
const navLinkAbout = document.getElementById("nav_link--about");
const navLinkCoding = document.getElementById("nav_link--coding");
const navLinkWebDesign = document.getElementById("nav_link--web_design");
const navLinkPhotography = document.getElementById("nav_link--photography");
const navLinkVideoEditing = document.getElementById("nav_link--video_editing");

let navLinkStatusObj = {
  containerAsideSectionHome: true,
  containerAsideSectionAbout: false,
  containerAsideSectionCoding: false,
  containerAsideSectionWebDesign: false,
  containerAsideSectionPhotography: false,
  containerAsideSectionVideoEditing: false,
}
function navFunc(container) {
  navLinkStatusObj[0] = false;
  containerAsideSectionHome.classList.add("hide");
  container.classList.remove("hide");
  navLinkStatusObj[container] = true;
}

function homeFunc(obj) {
  if (obj){}
}


navLinkAbout.addEventListener("click", () => {
  navFunc(containerAsideSectionAbout);
})

navLinkCoding.addEventListener("click", () => {
  navFunc(containerAsideSectionCoding);
})

navLinkWebDesign.addEventListener("click", () => {
  navFunc(containerAsideSectionWebDesign);
})

navLinkPhotography.addEventListener("click", () => {
  navFunc(containerAsideSectionPhotography);
})

navLinkVideoEditing.addEventListener("click", () => {
  navFunc(containerAsideSectionVideoEditing);
})

navLinkHome.addEventListener("click", () => {
  navFunc()
})
