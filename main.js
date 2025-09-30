const formEl = document.querySelector("form");
const divEl = document.querySelector(".gallery");
const btnEl = document.querySelector(".btn");

const BASE_URL = "https://pixabay.com/api/";
const apiKey = "52544711-ac86f62732cd477bb6afff09a";
let page = 1;
let searchQuery;

formEl.addEventListener("submit", (ev) => {
  ev.preventDefault();
  page = 1;
  searchQuery = ev.currentTarget.elements.query.value;

  searchImages(searchQuery)
    .then((response) => {
      let markup = response.hits.map(createImageMarkup).join("");
      divEl.innerHTML = markup;
    })
    .catch(() => {
      document.body.innerHTML = "<h1>Помилка</h1>";
    });

  formEl.reset();
});

btnEl.addEventListener("click", () => {
  page += 1;

  searchImages(searchQuery)
    .then((response) => {
      let markup = response.hits.map(createImageMarkup).join("");
      divEl.insertAdjacentHTML("beforeend", markup);
    })
    .catch(function () {
      document.body.innerHTML = "<h1>Помилка</h1>";
    });
});

function searchImages(query) {
  return fetch(
    `${BASE_URL}?key=${apiKey}&q=${query}&image_type=photo&per_page=9&page=${page}`
  ).then(function (res) {
    return res.json();
  });
}

function createImageMarkup(image) {
  return `
    <article>
      <img src="${image.webformatURL}" alt="${image.tags}">
      <h3>${image.tags}</h3>
    </article>
  `;
}
