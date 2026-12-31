const read = async () => {
    const response = await fetch("http://localhost:8080/users",
        {
            method: "GET",
            headers: {
                "Accept": "application/json",
            }
        }
    )
    const data = await response.json();
    return data;
};

const usersAsJsonToHtml = (items) => {
    return items.map((item, index) => {
        return `
            <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">${item.gender === "male" ? "M." : "Mme"} ${item.firstname} ${item.surname}</h5>
                    <p class="card-text">${item.email}</p>
                    <p class="card-text">${item.phone}</p>
                    <p class="card-text">${item.address}</p>
                </div>
            </div>
        `
    });
};

async function display() {
    const users = await read();
    const usersHtml = usersAsJsonToHtml(users);
    document.getElementById("users").innerHTML = usersHtml.join("");
};

async function search() {
    const query = document.getElementById("query").value
    const users = await read();
    const filteredUsers = users.filter((user) => {
        // const firstname = user.firstname
        // const surname = user.surname
        const { firstname, surname } = user;
        return( firstname.toLowerCase().includes(query) || surname.toLowerCase().includes(query));
    });
    const usersHtml = usersAsJsonToHtml(filteredUsers);
    document.getElementById("users").innerHTML = usersHtml.join("");
};

async function sortUsers() {
    const users = await read();
    const sortedUsers = users.sort((userOne, userTwo) => {
        return userOne.firstname.toLowerCase().localeCompare(userTwo.firstname.toLowerCase())
    });
    const usersHtml = usersAsJsonToHtml(sortedUsers);
    document.getElementById("users").innerHTML = usersHtml.join("");
};