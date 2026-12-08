let allUsers = [];

async function getUsers() {

  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  allUsers = await response.json();

  const usersDatas = document.getElementById("usersData");

  allUsers.forEach((user) => {
    usersDatas.innerHTML +=
      `<tr id="row-${user.id}">
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>  
      <td>${user.website}</td>
      <td>
          <button id="editButton" onclick = "editRecord(${user.id})" class="bg-green-500 hover:bg-green-600 active:bg-green-800 text-white text-sm px-3 py-1.5 rounded-sm mt-1 mb-2">Edit</button>         
          <button id="deleteButton" onclick = "deleteRecord(${user.id})" class="bg-red-500 hover:bg-red-600 active:bg-red-800 text-white text-sm px-3 py-1.5 rounded-sm mt-2">Delete</button> 
      </td>
    </tr>
  `});
}

getUsers();


async function createUser() {
  let createUserData = {
    name: document.getElementById("nameInput").value,
    email: document.getElementById("emailInput").value,
    phone: document.getElementById("phoneInput").value,
    website: document.getElementById("websiteInput").value
  };

  if (!createUserData.name && !createUserData.email) {
    alert("Please fill the required fields: Name and Email.");
    return;
  }

  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(createUserData)
    });

    if (response.ok) {
      const datas = await response.json();
      const lastId = allUsers.length > 0 ? allUsers[allUsers.length - 1].id : 0;
      datas.id = lastId + 1;
      allUsers.push(datas);
      const usersDatas = document.getElementById("usersData");
      usersDatas.innerHTML += `
        <tr id="row-${datas.id}">
        <td>${datas.id}</td>
        <td>${datas.name}</td>
        <td>${datas.email}</td>
        <td>${datas.phone}</td>
        <td>${datas.website}</td>
        <td>
            <button id="editButton" onclick = "editRecord(${datas.id})" class="bg-green-500 hover:bg-green-600 active:bg-green-800 text-white text-sm px-3 py-1.5 rounded-sm mt-1 mb-2">Edit</button>         
            <button id="deleteButton" onclick = "deleteRecord(${datas.id})"class="bg-red-500 hover:bg-red-600 active:bg-red-800 text-white text-sm px-3 py-1.5 rounded-sm mt-2">Delete</button> 
        </td>
       </tr>`;

      renderfields();
    }
  } catch (error) {
    console.error("Error creating user:", error);
    alert("Failed to create user. Please try again.");
  }
}


async function deleteRecord(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      allUsers = allUsers.filter(user => user.id !== id);
      document.getElementById(`row-${id}`).remove();

      if (currentEditId === id) {
        currentEditId = null;
        document.getElementById("updateButton").classList.add("hidden");
        document.getElementById("addEmp").classList.remove("hidden");
        renderfields();
      }
    } else {
      console.log("Failed to delete the Data");
    }
  } catch {
    console.log("failed");
  }
}


let currentEditId = null;

function editRecord(id) {
  const userToEdit = allUsers.find(user => user.id === id);
  currentEditId = id;

  document.getElementById("nameInput").value = userToEdit.name;
  document.getElementById("emailInput").value = userToEdit.email;
  document.getElementById("phoneInput").value = userToEdit.phone;
  document.getElementById("websiteInput").value = userToEdit.website;
  document.getElementById("updateButton").classList.remove("hidden");
  document.getElementById("addEmp").classList.add("hidden");
}


async function updataData() {
  let updatedData = {
    id: currentEditId,
    name: document.getElementById("nameInput").value,
    email: document.getElementById("emailInput").value,
    phone: document.getElementById("phoneInput").value,
    website: document.getElementById("websiteInput").value
  };

  try {
    let finalUserData = updatedData;

    if (currentEditId <= 10) {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${currentEditId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
      });

      if (!response.ok) {
        console.log("Failed to update on server");
        return;
      }

      finalUserData = await response.json();
    }

    const index = allUsers.findIndex(user => user.id === currentEditId);
    allUsers[index] = finalUserData;

    const row = document.getElementById(`row-${currentEditId}`);
    if (row) {
      row.cells[1].textContent = finalUserData.name;
      row.cells[2].textContent = finalUserData.email;
      row.cells[3].textContent = finalUserData.phone;
      row.cells[4].textContent = finalUserData.website;
    }

    currentEditId = null;
    document.getElementById("updateButton").classList.add("hidden");
    document.getElementById("addEmp").classList.remove("hidden");
    renderfields();
  } catch (error) {
    console.error("Error updating user:", error);
    alert("Failed to update user. Please try again.");
  }
}


function renderfields() {
  document.getElementById("nameInput").value = "";
  document.getElementById("emailInput").value = "";
  document.getElementById("phoneInput").value = "";
  document.getElementById("websiteInput").value = "";
}
