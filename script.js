function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.onclick = () => removeTask(index);
    li.appendChild(btn);
    list.appendChild(li);
  });
}
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  loadTasks();
}
function removeTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
window.onload = loadTasks;

const products = [
  { name: "Laptop", category: "electronics", price: 800, rating: 4.5 },
  { name: "Shirt", category: "clothing", price: 40, rating: 4.0 },
  { name: "Headphones", category: "electronics", price: 120, rating: 4.7 },
  { name: "Jeans", category: "clothing", price: 60, rating: 3.8 }
];

function displayProducts(items) {
  const list = document.getElementById("productList");
  if (!list) return;
  list.innerHTML = "";
  items.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<h3>${p.name}</h3>
                     <p>Category: ${p.category}</p>
                     <p>Price: $${p.price}</p>
                     <p>Rating: ${p.rating}</p>`;
    list.appendChild(div);
  });
}
function filterProducts() {
  const category = document.getElementById("filter").value;
  let filtered = products;
  if (category !== "all") {
    filtered = products.filter(p => p.category === category);
  }
  displayProducts(filtered);
}
function sortProducts() {
  const sort = document.getElementById("sort").value;
  let sorted = [...products];
  if (sort === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  } else if (sort === "price") {
    sorted.sort((a, b) => a.price - b.price);
  }
  displayProducts(sorted);
}
displayProducts(products);
