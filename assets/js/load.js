let NoCards = document.getElementById("NoCards");

let visible = 9;
let cardVisible = [];
function Visible() {
  None(catalogCardsAll);
  for (let i = 0; i < visible; i++) {
    if (cardVisible[i] === undefined) {
      if (i === 0) {
        NoCards.style.display = "block";
      }
      break;
    }
    if (i === 0) {
      NoCards.style.display = "none";
    }
    cardVisible[i].style.display = "block";
  }
  if (visible >= cardVisible.length) {
    catalogLoad.style.display = "none";
  } else {
    catalogLoad.style.display = "block";
  }
}

catalogLoad.addEventListener("click", () => {
  visible += 9;
  Visible();
});
