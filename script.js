const API_URL = "https://pet-adoption-system-1-vrrp.onrender.com/api/pets";

// =====================
// LOAD ALL PETS
// =====================
async function fetchPets() {
  try {
    const res = await fetch(API_URL);
    const pets = await res.json();

    const list = document.getElementById("petList");
    list.innerHTML = "";

    // 🔥 SHOW NEWEST FIRST
    pets.reverse().forEach(pet => {
      list.innerHTML += `
        <div class="pet-card">

          <img src="https://pet-adoption-system-1-vrrp.onrender.com${pet.image}" />

          <div class="pet-info">

            <div class="text">
              <h3>${pet.name}</h3>
              <p><b>Breed:</b> ${pet.breed}</p>
              <p><b>Age:</b> ${pet.age}</p>
              <p>${pet.description}</p>
            </div>

            <div class="actions">
              <button class="update" onclick="updatePet(${pet.id})">Update</button>
              <button class="delete" onclick="deletePet(${pet.id})">Delete</button>
            </div>

          </div>

        </div>
      `;
    });

  } catch (err) {
    console.error("Fetch error:", err);
  }
}

// =====================
// ADD PET
// =====================
async function addPet() {
  try {
    const formData = new FormData();

    formData.append("name", document.getElementById("name").value);
    formData.append("breed", document.getElementById("breed").value);
    formData.append("age", document.getElementById("age").value);
    formData.append("description", document.getElementById("description").value);

    const image = document.getElementById("image").files[0];
    if (image) {
      formData.append("image", image);
    }

    await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    clearForm();
    fetchPets(); // refresh (new pet appears on top)

  } catch (err) {
    console.error("Add error:", err);
  }
}

// =====================
// DELETE PET
// =====================
async function deletePet(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    fetchPets();
  } catch (err) {
    console.error("Delete error:", err);
  }
}

// =====================
// UPDATE PET
// =====================
async function updatePet(id) {
  try {
    const name = prompt("New name (leave blank to skip):");

    const formData = new FormData();
    if (name) formData.append("name", name);

    // Ask user if they want to change image
    const changeImage = confirm("Do you want to update the image?");

    if (!changeImage) {
      // ✅ Send update immediately (name only)
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData
      });

      fetchPets();
      return;
    }

    // If user wants image
    const imageInput = document.createElement("input");
    imageInput.type = "file";
    imageInput.click();

    imageInput.onchange = async () => {
      if (imageInput.files[0]) {
        formData.append("image", imageInput.files[0]);
      }

      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData
      });

      fetchPets();
    };

  } catch (err) {
    console.error("Update error:", err);
  }
}

// =====================
// CLEAR FORM
// =====================
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("breed").value = "";
  document.getElementById("age").value = "";
  document.getElementById("description").value = "";
  document.getElementById("image").value = "";
}

// =====================
// INIT
// =====================
fetchPets();
