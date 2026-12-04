/* ========================================
   ARTICLE SECTIONS
======================================== */

const sections = document.querySelectorAll(".article-section");
const images = document.querySelectorAll(".article-image");


/* ========================================
   SECTION REVEAL
======================================== */

function revealOnScroll() {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight * 0.8) {
            section.classList.add("visible");
        }

    });

}


/* ========================================
   IMAGE REVEAL AT EYE LEVEL
======================================== */

function revealImagesAtEyeLevel() {

    // Eye-level position: 45% down the viewport
    const eyeLevel = window.innerHeight * 0.45;

    images.forEach(image => {

        const imageTop = image.getBoundingClientRect().top;

        // Once the top of the image reaches eye level,
        // increase its opacity permanently.
        if (imageTop <= eyeLevel) {
            image.classList.add("eye-level-revealed");
        }

    });

}


/* ========================================
   ACTIVE NAVIGATION
======================================== */

const navMarkers = document.querySelectorAll(
    '.section-nav a[href^="#"]'
);

function updateActiveNav() {

    const readingPosition = window.innerHeight * 0.4;

    let currentSection = sections[0];

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= readingPosition) {
            currentSection = section;
        }

    });

    navMarkers.forEach(marker => {

        marker.classList.remove("active");

        if (
            currentSection &&
            marker.getAttribute("href") === "#" + currentSection.id
        ) {
            marker.classList.add("active");
        }

    });

}


/* ========================================
   UPDATE ON SCROLL
======================================== */

function updatePage() {

    revealOnScroll();
    revealImagesAtEyeLevel();
    updateActiveNav();

}


/* ========================================
   EVENT LISTENERS
======================================== */

window.addEventListener("scroll", updatePage);
window.addEventListener("resize", updatePage);


/* ========================================
   INITIAL LOAD
======================================== */

updatePage();