document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("searchInput");
  const cardsContainer = document.getElementById("catalogCards");
  const cards = cardsContainer.querySelectorAll(".catalog__card");

  let cardVisibleSearch = [];

  input.addEventListener("input", () => {
    const filter = input.value.toLowerCase().trim();
    cardVisibleSearch = [];

    cards.forEach((card) => {
      visible = 9;
      const titleElement = card.querySelector(".catalog__card-title");
      const titleText = titleElement
        ? titleElement.textContent.toLowerCase()
        : "";
      if (titleText.includes(filter)) {
        if (category === "All") {
          cardVisibleSearch.push(card);
        } else if (cardsAll[category].includes(card)) {
          cardVisibleSearch.push(card);
        }
      }

      cardVisible = cardVisibleSearch;
      Visible(cardVisible);
    });
  });
});
