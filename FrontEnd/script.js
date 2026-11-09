const gallery = document.querySelector(".gallery");
const filters = document.querySelector(".filters");



let works = [];

async function getWorks() {

    // 1. Demander les réalisations au serveur
    const response = await fetch("http://localhost:5678/api/works");

    // 2. Transformer la réponse en données JavaScript
    works = await response.json();

    // 3. Afficher les réalisations
    displayWorks(works);
    
}

function displayWorks(works) {
    gallery.innerHTML = "";

    works.forEach(function(work) {
        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = work.imageUrl;
        image.alt = work.title;
        image.style.width = "100%";
        image.style.height = "auto";
        image.style.backgroundColor = "lightgray";

        const caption = document.createElement("figcaption");
        caption.textContent = work.title;

        figure.appendChild(image);
        figure.appendChild(caption);

        gallery.appendChild(figure);
    });
}

getWorks();