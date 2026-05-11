let input = document.querySelector(".search__input");
let result = document.querySelector(".search__results");

let search = [
    {
        name: "ירושלים",
        time: 120
    },

    {
        name: "תל-אביב",
        time: 90
    },

    {
        name: "חיפה",
        time: 60
    },

    {
        name: "בת-ים",
        time: 90
    },

    {
        name: "אילת",
        time: 30
    },
];


input.oninput = () => {

    result.innerHTML = "";

    let filtered = search.filter((city) => {
        return city.name.includes(input.value);
    });

    filtered.forEach((city) => {
        let li = document.createElement("li");
        li.classList.add("search__city");
        li.textContent = city.name;
        result.appendChild(li);
    });

    if (input.value === "") {
        result.innerHTML = "";
    }
};

result.onclick = () => {
    selectedCity = event.target;
    if (selectedCity.classList.contains("search__city")) {
        let foundCity = search.find((city) => {
            return city.name === selectedCity.textContent;
        });

        input.value = foundCity.name;
        result.innerHTML = "";

        console.log("זמן הגעה בעיר " + foundCity.name + " הוא " + foundCity.time + " שניות");
    }
};