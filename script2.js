let n = 0;
const span = document.getElementById("num");

document.getElementById("plus").onclick = () => {
  n++;
  span.textContent = n;
};

document.getElementById("minus").onclick = () => {
  n--;
  span.textContent = n;
};

document.getElementById("reset").onclick = () => {
  n = 0;
  span.textContent = n;
};
