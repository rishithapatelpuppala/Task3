const coffeeList = document.getElementById("coffee-list");

async function fetchCoffees() {
  const response = await fetch("/api/coffees");
  const coffees = await response.json();

  coffeeList.innerHTML = "";

  coffees.forEach((coffee) => {
    const div = document.createElement("div");
    div.className = "coffee-item";

    div.innerHTML = `
      <div>
        <h3>${coffee.name}</h3>
        <p>Votes: ${coffee.votes}</p>
      </div>

      <button onclick="voteCoffee('${coffee._id}')">
        Vote
      </button>
    `;

    coffeeList.appendChild(div);
  });
}

async function voteCoffee(id) {
  await fetch(`/api/coffees/${id}/vote`, {
    method: "POST",
  });

  fetchCoffees();
}

fetchCoffees();