let cities = ["ירושלים", "תל-אביב", "חיפה", "בת-ים", "אילת"];

let input = document.querySelector(".search__input");
let result = document.querySelector(".search__results");

input.oninput = function () {
    let val = input.value;

    result.innerHTML = "";

    let filtered = cities.filter(function (city) {
        return city.includes(val);
    });

    filtered.forEach(function (city) {
        let li = document.createElement("li");
        li.textContent = city;
        result.appendChild(li);
    });

    if (input.value === "") {
        result.innerHTML = ""
    } else {
        
    };
};