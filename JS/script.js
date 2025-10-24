const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
})

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}))


if (sessionStorage.getItem("alertShownInThisSession") !== "true") {
  alert("Velkommen til nettsiden min!");

  sessionStorage.setItem("alertShownInThisSession", "true");
}



