// containers
//const containerAsideSectionHome = document.getElementById("container--aside_section--home");
//const containerAsideSectionAbout = document.getElementById("container--aside_section--about");
//const containerAsideSectionCoding = document.getElementById("container--aside_section--coding");
//const containerAsideSectionWebDesign = document.getElementById("container--aside_section--web_design");
//const containerAsideSectionPhotography = document.getElementById("container--aside_section--photography");
//const containerAsideSectionVideoEditing = document.getElementById("container--aside_section--video_editing");
//

const navLinks = document.querySelectorAll(`a[href]`);
const homeLink = document.getElementById("container--aside_section--home");
let tempContainer;
for (let i = 0; i < navLinks.length; i++) {

  navLinks[i].addEventListener("click", (e) => {
    e.preventDefault();
    let hrefIndex = e.target.href.split("/").length-1;
    let href = e.target.href.split("/")[hrefIndex];
    let container = document.getElementById(`container--aside_section--${href}`);
    let isHomeHidden = homeLink.classList.contains("hide");

    if (!isHomeHidden) {
      homeLink.classList.add("hide");
      container.classList.remove("hide");
      tempContainer = container;
      console.log("forward")
    } else {
      tempContainer.classList.add("hide");
      homeLink.classList.remove("hide");
      console.log("back")
    }

  })

}
