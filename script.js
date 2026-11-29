
const container = document.querySelector(".hearts-container");

function createHeart() {
    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 900);

// Cartinhas de amor

const letters = [
    {
        title: "Uma pequena declaração ♡",
        text: "Meu Bem, eu queria que você soubesse o quanto é especial para mim. Ter você na minha vida é uma daquelas coisas que fazem os dias ficarem mais bonitos. Eu amo ter conhecido você e poder construir nossa história."
    },
    {
        title: "Você é especial 🌙",
        text: "Entre tantas pessoas e tantos caminhos que a vida poderia me apresentar, fico muito feliz por ter encontrado você. Gosto de cada momento que compartilhamos e espero que ainda tenhamos muitas lembranças lindas para construir."
    },
    {
        title: "Eu escolheria você ✨",
        text: "Se eu pudesse escolher entre infinitos universos, em cada um deles procuraria uma maneira de encontrar você. Porque, independentemente de onde a vida nos levasse, conhecer você sempre seria uma das minhas partes favoritas da história."
    }
];

function openLetter(index) {
    document.getElementById("letterTitle").textContent =
        letters[index].title;

    document.getElementById("letterText").textContent =
        letters[index].text;

    document.getElementById("letterModal").classList.add("show");
}

function closeLetter() {
    document.getElementById("letterModal").classList.remove("show");
}

// Contador do nosso relacionamento

function updateLoveCounter() {

    const startDate = new Date(2026, 9, 23, 0, 0, 0);
    const now = new Date();

    const daysElement = document.getElementById("days");

    // Só executa na página do contador
    if (!daysElement) return;

    if (now < startDate) {
        daysElement.textContent = "0";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateLoveCounter();

setInterval(updateLoveCounter, 1000);
// Surpresa secreta

function openSecret() {
    document.getElementById("secretModal").classList.add("show");
}

function closeSecret() {
    document.getElementById("secretModal").classList.remove("show");
}