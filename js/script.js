// Sticky Navbar

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.padding = "15px 7%";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";

    } else {

        navbar.style.padding = "20px 7%";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";

    }

});

const navLinks = document.querySelectorAll(".nav-links a");
const navSections = document.querySelectorAll("section[id]");

function setActiveNavLink() {

    let currentSection = "home";

    navSections.forEach((section) => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });

}

window.addEventListener("scroll", setActiveNavLink);
window.addEventListener("load", setActiveNavLink);

document.querySelectorAll(".gallery-item img").forEach((image) => {

    image.addEventListener("error", () => {

        const imageBox = image.closest(".gallery-item");

        image.classList.add("image-error");
        imageBox.classList.add("image-missing");
        imageBox.setAttribute("data-image-name", `${image.alt} image not found`);

    });

});
