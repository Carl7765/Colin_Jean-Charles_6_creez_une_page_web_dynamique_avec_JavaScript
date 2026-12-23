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
        image.alt = "";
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

    const fieldset = document.createElement("fieldset");

    const legend = document.createElement("legend");
    legend.textContent = "Catégories";
    legend.classList.add("visually-hidden");

    fieldset.appendChild(legend);
    filters.appendChild(fieldset);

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

    fieldset.appendChild(inputAll);
    fieldset.appendChild(labelAll);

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

        fieldset.appendChild(input);
        fieldset.appendChild(label);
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

// Fermer la modale en cliquant à l'extérieur
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.close();
    }
});

const galleryModal = modalGallery.parentElement;
const photoInput = document.querySelector("#photo");
const photoPreview = document.querySelector("#photo-preview");
photoInput.addEventListener("change", function() {
    const file = photoInput.files[0];

    if (file) {
        photoPreview.src = URL.createObjectURL(file);
        photoPreview.style.display = "block";
    }
});
// Récupération du formulaire
const addPhotoForm = document.querySelector("#add-photo-form");

// Réinitialiser le preview à la fermeture de la modale

modal.addEventListener("close", function() {
    addPhotoForm.reset();
    photoPreview.src = "data:,";
    photoPreview.style.display = "none";
});

// Événement de validation

addPhotoForm.addEventListener("submit", async function(event) {
    event.preventDefault();


    const photo = photoInput.files[0];
    const title = document.querySelector("#title").value.trim();
    const category = document.querySelector("#category").value;


    if (!photo || !title || !category) {
        alert("Merci de remplir tous les champs !");
        return;
    }

    if (!photo.type.startsWith("image/")) {
        alert("Veuillez sélectionner une image !");
        return;
}

    const formData = new FormData();

    formData.append("image", photo);
    formData.append("title", title);
    formData.append("category", category);

    const response = await fetch("http://localhost:5678/api/works", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`
        },
        body: formData
    });

    console.log(response);
    console.log("Statut :", response.status);
    console.log("Réponse OK :", response.ok);

if (response.ok) {
    const newWork = await response.json();


    works.push(newWork);

    displayWorks(works);
    displayModalGallery();

    addPhotoForm.reset();
    

    photoPreview.src = "data:,";
    photoPreview.style.display = "none";

    modal.close();
    addPhotoModal.style.display = "none";
    galleryModal.style.display = "block";
}
else {
    alert("Une erreur est survenue lors de l'ajout du projet.");
}
});


if (token) {

    loginLink.innerHTML = '<a href="#" id="logout" style="color: black;">logout</a>';

    editButton.style.display = "block";
    editMode.style.display = "block";

// Ouvrir la modale
    editButton.addEventListener("click", function() {
    modal.showModal();
    displayModalGallery();
    closeModal.focus();
});

    closeModal.addEventListener("click", function() {
    modal.close();
});
// Afficher le formulaire d'ajout
addPhotoButton.addEventListener("click", function() {

    // Vider le formulaire
    addPhotoForm.reset();

    // Effacer l'aperçu de la photo
    photoPreview.src = "data:,";
    photoPreview.style.display = "none";

    // Afficher le formulaire
    galleryModal.style.display = "none";
    addPhotoModal.style.display = "block";

    closeModalAdd.focus();
});

// Revenir à la galerie
    backToGallery.addEventListener("click", function() {
    addPhotoModal.style.display = "none";
    galleryModal.style.display = "block";

    addPhotoButton.focus();
});

// Fermer la modale depuis le formulaire
    closeModalAdd.addEventListener("click", function() {
    modal.close();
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
const photo = document.querySelector("#photo");
const title = document.querySelector("#title");
const category = document.querySelector("#category");
const submit = document.querySelector("#submit-photo");

function checkForm() {
    const isValid =
        photo.files.length > 0 &&
        title.value.trim() !== "" &&
        category.value !== "";

    submit.disabled = !isValid;
}

photo.addEventListener("change", checkForm);
title.addEventListener("input", checkForm);
category.addEventListener("change", checkForm);

// Vérification dès le chargement
checkForm();
