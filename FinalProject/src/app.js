// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.


// READ: get all the items from the server and show them on the page
let currentItems = []; // Store the current items in a global variable

async function loadItems() {
  const response = await fetch("/api/get-items");
  const items = await response.json();
  currentItems = items; // Update the global variable with the fetched items

  const list = document.getElementById("item-list");
  list.innerHTML = "";

  if (items.length === 0) {
    list.innerHTML = `<li class="empty">No stocks yet. Add one above!</li>`;
    return;
  }

  for (const item of items) {
    list.innerHTML += `
      <li class="stock-card">
        <div class="stock-info">
          <span class="ticker">${item.ticker ?? "-"}</span>
          <span class="company">${item.title}</span>
        </div>
        <div class="actions">
          <button class="edit-btn" onclick="editItem(${item.id})">Edit</button>
          <button class="delete-btn" onclick="deleteItem(${item.id})">Delete</button>
        </div>
      </li>
    `;
  }
}


// CREATE: add a new item using the text in the input box
async function addItem() {
  const titleInput = document.getElementById("title-input");
  const tickerInput = document.getElementById("ticker-input");

  const title = titleInput.value.trim();
  const ticker = tickerInput.value.trim().toUpperCase();

  if (title === "" || ticker === "") {
    alert("Please enter both a company name and a ticker symbol.");
    return;
  }

  const response = await fetch("/api/add-item", {
    method: "POST",
    body: JSON.stringify({ title: title, ticker: ticker }),
  });

  if (!response.ok) {
    alert("Something went wrong saving that stock.");
    return;
  }

  titleInput.value = "";
  tickerInput.value = "";

  loadItems();
}

// UPDATE: ask for a new title, then save it
async function editItem(id) {
  const item = currentItems.find((i) => Number(i.id) === Number(id));

  const newTitle = prompt("Company name:", item.title);
  if (newTitle === null) return;

  const newTicker = prompt("Ticker symbol:", item.ticker ?? "");
  if (newTicker === null) return;

  if (newTitle.trim() === "" || newTicker.trim() === "") {
    alert("Company name and ticker can't be empty.");
    return;
  }

  await fetch("/api/update-item", {
    method: "POST",
    body: JSON.stringify({
      id: id,
      title: newTitle.trim(),
      ticker: newTicker.trim().toUpperCase()
    }),
  });

  loadItems();
}


// DELETE: remove an item
async function deleteItem(id) {
  if (!confirm("Remove this stock from your watchlist?")) {
    return;
  }

  await fetch("/api/delete-item", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  loadItems();
}


// Show the items as soon as the page opens
loadItems();
