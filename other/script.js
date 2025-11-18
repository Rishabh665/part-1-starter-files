// const appDiv = document.getElementById('app').innerHTML = `<h1>Hello Javascript</h1>`;
// const countE1 = document.createElement(".count");
// countE1.innerHTML(<p>0</p>);

// const minusBtn = document.createElement("button");
// minusBtn.innerText("-");

// const plusBtn = document.createElement("button");
// plusBtn.innerText("+");
// const resetBtn = document.createElement("button");
// resetBtn.innerText("reset");

// appDiv.appendChild(countE1, minusBtn, plusBtn, resetBtn);

let $count = 0;
const count = document.querySelector(".count");
const minusBtn = document.querySelector(".minus-btn");
const addBtn = document.querySelector(".add-btn");
const resetBtn = document.querySelector(".reset-btn");

addBtn.addEventListener("click", () => {
  $count = $count +1;
  count.innerText = $count;
});

minusBtn.addEventListener("click", () => {
  const countValue = parseInt(count.innerText);
  count.innerText = countValue - 1;
});

resetBtn.addEventListener("click", () => {
  const countValue = parseInt(count.innerText);
  count.innerText = countValue * 0;
});