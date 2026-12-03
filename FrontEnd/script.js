
const gallery = document.querySelector(".gallery");
const filters = document.querySelector(".filters");
const modalGallery = document.querySelector("#modal-gallery");

let works = [];

// Récupérer les réalisations
async function getWorks() {
// 1. Demander les réalisations au serveur
    const response = await fetch("http://localhost:5678/api/works");
// 2. Transformer la réponse en données JavaScript
    works = await response.json();

 // 3. Afficher les réalisations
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

function displayModalGallery() {

    modalGallery.innerHTML = "";

    works.forEach(function(work) {

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = work.imageUrl;
        image.alt = work.title;

        const deleteButton = document.createElement("button");
        deleteButton.addEventListener("click", function() {
        deleteWork(work.id);
});
        deleteButton.classList.add("delete-button");

        const deleteIcon = document.createElement("img");
        deleteIcon.src = "./assets/icons/trash.svg";
        deleteIcon.alt = "Supprimer";

        deleteButton.appendChild(deleteIcon);

        figure.appendChild(image);
        figure.appendChild(deleteButton);

        modalGallery.appendChild(figure);

    });

}
async function deleteWork(id) {

    const response = await fetch(`http://localhost:5678/api/works/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (response.ok) {

    works = works.filter(function(work) {
        return work.id !== id;
    });

    displayWorks(works);
    displayModalGallery();

} else {
    console.log("Erreur lors de la suppression");
}

}

// 4. Lancer la récupération des réalisations
getWorks();

async function getCategories() {
    const response = await fetch("http://localhost:5678/api/categories");
    const categories = await response.json();

    displayCategories(categories);
}

// Afficher les filtres
function displayCategories(categories) {

    filters.innerHTML = "";
  const categorySelect = document.querySelector("#category");

    categorySelect.innerHTML = '<option value="">Choisir une catégorie</option>';

    categories.forEach(function(category) {
        const option = document.createElement("option");

        option.value = category.id;
        option.textContent = category.name;

        categorySelect.appendChild(option);
    });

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

getCategories();

const token = localStorage.getItem("token");
const loginLink = document.querySelector("#login-link");
const editButton = document.querySelector("#edit-button");
const modal = document.querySelector("#modal");
const closeModal = document.querySelector("#close-modal");
const editMode = document.querySelector("#edit-mode");
const addPhotoButton = document.querySelector("#add-photo");
const addPhotoModal = document.querySelector("#modal-add-photo");
const backToGallery = document.querySelector("#back-to-gallery");
const closeModalAdd = document.querySelector("#close-modal-add");
const galleryModal = modalGallery.parentElement;
const photoInput = document.querySelector("#photo");
const photoPreview = document.querySelector("#photo-preview");
// Récupération du formulaire
const addPhotoForm = document.querySelector("#add-photo-form");

if (token) {

    loginLink.innerHTML = '<a href="#" id="logout">logout</a>';

    editButton.style.display = "block";
    editMode.style.display = "block";

// Ouvrir la modale
    editButton.addEventListener("click", function() {
    modal.style.display = "flex";
    displayModalGallery();
});

    closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});
// Afficher le formulaire d'ajout
addPhotoButton.addEventListener("click", function() {

    // Vider le formulaire
    addPhotoForm.reset();

    // Effacer l'aperçu de la photo
    photoPreview.removeAttribute("src");
    photoPreview.style.display = "none";

    // Afficher le formulaire
    galleryModal.style.display = "none";
    addPhotoModal.style.display = "block";
});

// Revenir à la galerie
backToGallery.addEventListener("click", function() {
    addPhotoModal.style.display = "none";
    galleryModal.style.display = "block";
});

// Fermer la modale depuis le formulaire
closeModalAdd.addEventListener("click", function() {
    addPhotoModal.style.display = "none";
    galleryModal.style.display = "block";
    modal.style.display = "none";
});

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