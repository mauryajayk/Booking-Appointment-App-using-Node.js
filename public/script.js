const form =
  document.getElementById("my-form");

const usersList =
  document.getElementById("users");

form.addEventListener(
  "submit",
  async (e) => {
    e.preventDefault();

    const user = {
      name:
        document.getElementById("name")
          .value,
      email:
        document.getElementById("email")
          .value,
      phone:
        document.getElementById("phone")
          .value
    };

    await fetch(
      "http://localhost:3000/users",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify(user)
      }
    );

    form.reset();
    getUsers();
  }
);

async function getUsers() {
  const response =
    await fetch(
      "http://localhost:3000/users"
    );

  const users =
    await response.json();

  usersList.innerHTML = "";

  users.forEach((user) => {
    const li =
      document.createElement("li");

    li.innerHTML = `
      ${user.name}
      ${user.email}
      ${user.phone}
      <button onclick="deleteUser(${user.id})">
        Delete
      </button>
    `;

    usersList.appendChild(li);
  });
}

async function getUsers() {
  const response = await fetch(
    "http://localhost:3000/users"
  );

  const users = await response.json();

  console.log(users);

  usersList.innerHTML = "";

  if (!Array.isArray(users)) {
    console.error(
      "API did not return an array:",
      users
    );
    return;
  }

  users.forEach((user) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${user.name}
      ${user.email}
      ${user.phone}
      <button onclick="deleteUser(${user.id})">
        Delete
      </button>
    `;

    usersList.appendChild(li);
  });
}

getUsers();