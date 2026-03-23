const cards = document.querySelectorAll(".link-card");

cards.forEach(card => {

card.addEventListener("click", () => {

card.style.transform = "scale(0.95)";

setTimeout(() => {

card.style.transform = "scale(1.05)";

},150);

});

});