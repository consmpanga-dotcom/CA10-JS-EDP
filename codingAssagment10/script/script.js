// Persistent array
let loot = [];

// Get elements
const lootName = document.getElementById("lootName");
const lootValue = document.getElementById("lootValue");
const addLootBtn = document.getElementById("addLootBtn");
const lootList = document.getElementById("lootList");
const totalValue = document.getElementById("totalValue");
const message = document.getElementById("message");

// Event
addLootBtn.addEventListener("click", function () {

    let name = lootName.value.trim();
    let value = Number(lootValue.value);

    // Validation
    if (name === "") {
        message.textContent = "Loot name cannot be empty.";
        return;
    }

    if (isNaN(value) || value < 0) {
        message.textContent = "Enter a valid positive number.";
        return;
    }

    message.textContent = "";

    // Add object
    loot.push({
        name: name,
        value: value
    });

    // Display list
    lootList.innerHTML = "";

    for (let i = 0; i < loot.length; i++) {
        lootList.innerHTML += `<p>${loot[i].name} - $${loot[i].value}</p>`;
    }

    // Calculate total
    let total = 0;

    for (let i = 0; i < loot.length; i++) {
        total += loot[i].value;
    }

    totalValue.textContent = "$" + total;

    // Clear inputs
    lootName.value = "";
    lootValue.value = "";
});

/*
DEBUGGING REFLECTION:

I set a breakpoint before and after loot.push().
Before mutation, the array did not contain the new item.
After mutation, the new object was successfully added.
The UI only updated after the loops executed and the DOM was refreshed.
*/