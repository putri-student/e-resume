// Back to Top Button

const backToTop = document.getElementById("backToTop");

// Check if the button exists on the page
if (backToTop) {

    // Show button when scrolling down
    window.addEventListener("scroll", function () {
        if (window.scrollY > 0) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    // Scroll smoothly to the top when clicked
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


// BACK BUTTON

const backButton = document.getElementById("backButton");

const previousPages = {
    "about me.html": "index.html",
    "education.html": "about me.html",
    "experience.html": "education.html",
    "extra-curricular activities.html": "experience.html",
    "skills.html": "extra-curricular activities.html",
    "achievement.html": "skills.html",
    "video resume.html": "achievement.html",
    "references.html": "video resume.html",
    "student.html": "index.html"
};

if (backButton) {
    backButton.addEventListener("click", function () {

        const currentPage = decodeURIComponent(
            window.location.pathname.split("/").pop()
        );

        window.location.href = previousPages[currentPage];

    });
}


// NEXT BUTTON

const nextButton = document.getElementById("nextButton");

const nextPages = {
    "about me.html": "education.html",
    "education.html": "experience.html",
    "experience.html": "extra-curricular activities.html",
    "extra-curricular activities.html": "skills.html",
    "skills.html": "achievement.html",
    "achievement.html": "video resume.html",
    "video resume.html": "references.html"
};

if (nextButton) {
    nextButton.addEventListener("click", function () {

        const currentPage = decodeURIComponent(
            window.location.pathname.split("/").pop()
        );

        window.location.href = nextPages[currentPage];

    });
}