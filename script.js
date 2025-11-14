function scrollToTimeline() {
    document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
}

function showSurprise() {
    document.getElementById("surprise").classList.remove("hidden");
}

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

document.querySelectorAll(".zoomable").forEach(image => {
    image.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = image.src;
    });
});

modal.addEventListener("click", () => {
    modal.style.display = "none";
});
