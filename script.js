
let currentPage = 0;

const pages = document.querySelectorAll(".page");
const dots = document.querySelectorAll(".dot");
const pageCount = document.getElementById("pageCount");

// CHANGE PAGE
function goToPage(pageNumber) {

    if (pageNumber < 0 || pageNumber >= pages.length) {
        return;
    }

    currentPage = pageNumber;

    pages.forEach((page, index) => {
        page.classList.toggle(
            "active",
            index === currentPage
        );
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "active",
            index === currentPage
        );
    });

    pageCount.textContent =
        String(currentPage + 1).padStart(2, "0") +
        " / " +
        String(pages.length).padStart(2, "0");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// NEXT PAGE BUTTON
function nextPage() {
    goToPage(currentPage + 1);
}

// NAVIGATION DOTS
dots.forEach((dot) => {

    dot.addEventListener("click", function() {

        const selectedPage = Number(this.dataset.page);

        goToPage(selectedPage);

    });

});

// FLOATING HEART ANIMATION
const heartContainer =
    document.getElementById("floatingHearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
        Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 16) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7500);
}

setInterval(createHeart, 1200);

// OPEN FIRST PAGE
goToPage(0);
