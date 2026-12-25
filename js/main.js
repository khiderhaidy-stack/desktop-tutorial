const menuBtn = document.querySelector("#menu-btn");
menuBtn.addEventListener("click", () => {
  const isOpen = document.querySelector("#nav").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});


const themeBtn = document.querySelector("#theme-btn");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
}
setTheme(localStorage.getItem("theme") === "dark");
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
});


const search = document.querySelector("#search");
if (search) {
  let type = "all";
  const filters = document.querySelectorAll(".filter");
  function showDishes() {
    const word = search.value.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll(".dish").forEach((dish) => {
      const name = dish.querySelector("h2").textContent.toLowerCase();
      const match = name.includes(word) && (type === "all" || dish.dataset.type === type);
      dish.hidden = !match;
      if (match) visible++;
    });
    document.querySelector("#no-results").hidden = visible > 0;
  }
  search.addEventListener("input", showDishes);
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      type = button.dataset.filter;
      filters.forEach((b) => b.setAttribute("aria-pressed", b === button));
      showDishes();
    });
  });
}


document.querySelectorAll(".question").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    answer.hidden = !answer.hidden;
    button.setAttribute("aria-expanded", !answer.hidden);
  });
});


const form = document.querySelector("#booking");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    const today = new Date().toLocaleDateString("en-CA"); 
    ["name", "email", "date", "guests"].forEach((id) => {
      const value = document.getElementById(id).value.trim();
      let error = "";
      if (value === "") error = "This field is required.";
      else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Enter an email like name@example.com.";
      else if (id === "date" && value < today) error = "Choose today or a later date.";
      else if (id === "guests" && (!Number.isInteger(Number(value)) || value < 1 || value > 12)) error = "Enter a number from 1 to 12.";
      document.getElementById(id + "-error").textContent = error;
      if (error) valid = false;
    });
    document.querySelector("#success").textContent = valid ? "Your table request passed all checks. Thank you!" : "";
    if (valid) form.reset();
  });
}