
const gallery = document.querySelector(".gallery");
const filters = document.querySelector(".filters");

let works = [];

// Récupérer les réalisations
async function getWorks() {
    const response = await fetch("http://localhost:5678/api/works");
    works = await response.json();

    displayWorks(works);
}

// Afficher les réalisations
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

// Récupérer les catégories
async function getCategories() {
    const response = await fetch("http://localhost:5678/api/categories");
    const categories = await response.json();

    displayCategories(categories);
}

// Afficher les filtres
function displayCategories(categories) {

    filters.innerHTML = "";

    // Bouton Tous
    const inputAll = document.createElement("input");
    inputAll.type = "radio";
    inputAll.name = "filter";
    inputAll.id = "filter-all";
    inputAll.checked = true;

    const labelAll = document.createElement("label");
    labelAll.htmlFor = "filter-all";
    labelAll.textContent = "Tous";

    inputAll.addEventListener("change", function() {
        displayWorks(works);
    });

    filters.appendChild(inputAll);
    filters.appendChild(labelAll);

    // Boutons des catégories
    categories.forEach(function(category, index) {

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "filter";
        input.id = `filter-${index}`;

        const label = document.createElement("label");
        label.htmlFor = input.id;
        label.textContent = category.name;

        input.addEventListener("change", function() {
            const worksFiltered = works.filter(function(work) {
                return Number(work.categoryId) === Number(category.id);
            });

            displayWorks(worksFiltered);
        });

        filters.appendChild(input);
        filters.appendChild(label);
    });
}

// Lancer les fonctions
getWorks();
getCategories();

const token = localStorage.getItem("token");
const loginLink = document.querySelector("#login-link");
const editButton = document.querySelector("#edit-button");
const editMode = document.querySelector("#edit-mode");

if (token) {

    loginLink.innerHTML = '<a href="#" id="logout">logout</a>';

    editButton.style.display = "block";
    editMode.style.display = "block";

  const logout = document.querySelector("#logout");

    logout.addEventListener("click", function(event) {
        event.preventDefault();

        localStorage.removeItem("token");

        window.location.href = "index.html";
    });

} else {

    editButton.style.display = "none";
    editMode.style.display = "none";

}

if (token) {
    editButton.style.display = "block";
    filters.style.display = "none";
} else {
    editButton.style.display = "none";
}