const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

// Fetch user data
async function fetchUsers() {
    userContainer.innerHTML = `<div class="loader"></div>`;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();
        userContainer.innerHTML = ""; 

        users.forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>City:</b> ${user.address.city}</p>
                <p><b>Street:</b> ${user.address.street}</p>
            `;
            userContainer.appendChild(card);
        });

    } catch (error) {
        userContainer.innerHTML = `
            <p style="color:red; text-align:center; font-size:18px;">
                ❌ Failed to load users. Check your internet.
            </p>`;
    }
}

reloadBtn.addEventListener("click", fetchUsers);

// Load data on page load
fetchUsers();
