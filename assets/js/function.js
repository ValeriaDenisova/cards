function None(array) {
  for (let i = 0; i < array.length; i++) {
    array[i].style.display = "none";
  }
}

function ClassRemove(array, className) {
  for (let i = 0; i < array.length; i++) {
    array[i].classList.remove(`${className}`);
  }
}
