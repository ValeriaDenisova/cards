let category = "All";
let catalogCards = document.getElementById("catalogCards");
let catalogLoad = document.getElementById("catalogLoad");
let catalogCardsAll = catalogCards.children;
const input = document.getElementById("searchInput");

cardVisible = catalogCardsAll;
Visible();

let cardsAll = {
  Marketing: [],
  Management: [],
  ["HR & Recruting"]: [],
  Design: [],
  Development: [],
};

for (let i = 0; i < catalogCardsAll.length; i++) {
  const text = catalogCardsAll[i].children[1].children[0].textContent.trim();
  cardsAll[text].push(catalogCardsAll[i]);
}

let catalogFilters = document.getElementById("catalogFilters");

catalogFilters.children[0].children[0].innerText = catalogCardsAll.length;
catalogFilters.children[1].children[0].innerText = cardsAll["Marketing"].length;

catalogFilters.children[2].children[0].innerText =
  cardsAll["Management"].length;

catalogFilters.children[3].children[0].innerText =
  cardsAll["HR & Recruting"].length;

catalogFilters.children[4].children[0].innerText = cardsAll["Design"].length;

catalogFilters.children[5].children[0].innerText =
  cardsAll["Development"].length;

for (let i = 0; i < catalogFilters.children.length; i++) {
  catalogFilters.children[i].addEventListener("click", () => {
    input.value = "";
    visible = 9;
    ClassRemove(catalogFilters.children, "catalog__filters-category_active");
    catalogFilters.children[i].classList.add(
      "catalog__filters-category_active"
    );
    const fullText = catalogFilters.children[i].textContent;
    const spanText =
      catalogFilters.children[i].querySelector("span").textContent;
    const mainText = fullText.replace(spanText, "").trim();

    if (i > 0) {
      cardVisible = cardsAll[mainText];
      category = mainText;
    } else {
      cardVisible = catalogCardsAll;
      category = "All";
    }
    Visible();
  });
}
