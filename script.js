const btnElem1 = document.querySelector(".btn-1");
const btnElem2 = document.querySelector(".btn-2");
const valueElem = document.querySelector(".value");

let value = 0;

btnElem1.addEventListener("click", () => {
  btnElem1.style.backgroundColor = "lightgreen";
  btnElem1.style.color = "black";
  value++;
  valueElem.textContent = value;
});

btnElem1.addEventListener("mouseleave", () => {
  btnElem1.style.backgroundColor = "white";
});
btnElem2.addEventListener("mouseleave", () => {
  btnElem2.style.backgroundColor = "grey";
});

btnElem2.addEventListener("click", () => {
  btnElem2.style.backgroundColor = "crimson";
  btnElem2.style.color = "white";
  if (value > 0) {
    value--;
    valueElem.textContent = value;
  }
});

const coordinatesElem = document.querySelector(".coordinates");
const coordinatesValue = document.querySelector(".value2");

coordinatesElem.addEventListener("mousemove", (event) => {
  const rect = coordinatesElem.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  coordinatesValue.textContent = `X: ${x}, Y: ${y}`;
});

coordinatesElem.addEventListener("mouseleave", () => {
  coordinatesValue.textContent = "X: 0, Y: 0";
});

const inputElem = document.querySelector(".colorInput");

inputElem.addEventListener("input", () => {
  const color = inputElem.value.trim().toLowerCase();
  document.body.style.backgroundColor = color;
  if (document.body.style.backgroundColor === "") {
    document.body.style.backgroundColor = "white";
  }
});