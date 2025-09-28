const listEl = document.querySelector(".list");
const buttonListEl = document.querySelector(".button-list");

export const updateUi = function (data) {
    listEl.innerHTML = "";  // <- to‘g‘rilandi
    data.forEach(({ title, body }) => {
        const liEl = document.createElement("li");
        const titleEl = document.createElement("h2");
        titleEl.textContent = title;
        const descEl = document.createElement("p");
        descEl.textContent = body;

        liEl.append(titleEl, descEl);
        listEl.append(liEl);
    });
};

export const updateButtons = function(data) {
    buttonListEl.innerHTML = ""; // <- tavsiya qilinadi
    const categories = [...new Set(data.map(({ category }) => category))];

    categories.forEach((category) => {
        const liEl = document.createElement("li");
        const buttonEl = document.createElement("button");
        buttonEl.type = "button";
        buttonEl.textContent = category;
        buttonEl.addEventListener("click", () => {
            updateUi(data.filter((obj) => obj.category === category));
        });
        liEl.append(buttonEl);
        buttonListEl.append(liEl);
    });
};
