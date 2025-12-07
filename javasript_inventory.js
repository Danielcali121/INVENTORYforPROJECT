'use strict'
document.addEventListener("DOMContentLoaded", () => {
    const tableSection = document.querySelector(".table_section");
    const moneybags = document.querySelector(".moneybags");
    const level_button = document.querySelector(".level_button");
    const mirror = document.querySelector(".mirror");

    // Table hover — show/hide moneybags
    tableSection.addEventListener("mouseenter", () => {
        moneybags.style.display = "flex";
    });
    tableSection.addEventListener("mouseleave", () => {
        moneybags.style.display = "none";
    });

    // Mirror hover — show/hide level button
    mirror.addEventListener("mouseenter", () => {
        level_button.style.opacity = "1";
        level_button.style.pointerEvents = "auto";
    });
    mirror.addEventListener("mouseleave", () => {
        level_button.style.opacity = "0";
        level_button.style.pointerEvents = "none";
    });
});
