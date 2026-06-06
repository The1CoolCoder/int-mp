const map = document.querySelector("svg");
const countries = document.querySelectorAll("path");
const sidePanel = document.querySelector(".side-panel");
const container = document.querySelector(".side-panel .container");
const closeBtn = document.querySelector(".close-btn");
const loading = document.querySelector(".loading");
const countryNameOutput = document.querySelector(".country-name");
const countryFlagOutput = document.querySelector(".country-flag");
const cityOutput = document.querySelector(".city");
const areaOutput = document.querySelector(".area");
const currencyOutput = document.querySelector(".currency");
const languagesOutput = document.querySelector(".languages");
const zoomInBtn = document.querySelector(".zoom-in");
const zoomOutBtn = document.querySelector(".zoom-out");
const zoomValueOutput = document.querySelector(".zoom-value");

countries.forEach(country => {
    country.addEventListener("mouseenter", function () {
        const classList = [...this.classList].join(".");
        const selector = "." + classList;
        const matchingElements = document.querySelectorAll(selector);

        matchingElements.forEach(el => {
            el.style.fill = "#c99aff";
        });
    });

    country.addEventListener("mouseout", function () {
        const classList = [...this.classList].join(".");
        const selector = "." + classList;
        const matchingElements = document.querySelectorAll(selector);

        matchingElements.forEach(el => {
            el.style.fill = "#443d4b";
        });
    });

    country.addEventListener("click", function (e) {
        loading.innerText = "Loading...";
        container.classList.add("hide");
        loading.classList.remove("hide");

        let clickedCountryName;

        if (e.target.hasAttribute("name")) {
            clickedCountryName = e.target.getAttribute("name");
        } else {
            clickedCountryName = e.target.classList.value;
        }

        sidePanel.classList.add("side-panel-open");

const countryNameFixes = {
    "Laos": "Laos",
    "Lao": "Laos",
    "Lao PDR": "Laos",
    "Lao People's Democratic Republic": "Laos",
    "Russia": "Russia",
    "Russian Federation": "Russia",
    "South Korea": "South Korea",
    "North Korea": "North Korea",
    "Syria": "Syria",
    "Vietnam": "Vietnam",
    "Viet Nam": "Vietnam",
    "Iran": "Iran",
    "Tanzania": "Tanzania",
    "Moldova": "Moldova",
    "Bolivia": "Bolivia",
    "Venezuela": "Venezuela"
};

const apiCountryName = countryNameFixes[clickedCountryName] || clickedCountryName;

fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(apiCountryName)}?fullText=true`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then(data => {
                const countryData = data[0];

                countryNameOutput.innerText = countryData.name.common;
                countryFlagOutput.src = countryData.flags.png;
                cityOutput.innerText = countryData.capital?.[0] || "No capital listed";
                const formatedNumber = data[0].area.toLocaleString('de-DE');
                areaOutput.innerHTML = formatedNumber + ` km<sup>2</sup>`;
                const currencies = data[0].currencies;
                currencyOutput.innerText = "";

                Object.keys(currencies).forEach(key => {
                   currencyOutput.innerHTML += `<li>${currencies[key].name}</li>` 
                });
                const languages = data[0].languages;
                languagesOutput.innerText = "";
                Object.keys(languages).forEach(key => {
                    languagesOutput.innerHTML += `<li>${languages[key]}</li>`;
                });
                countryFlagOutput.onload = () => {
                loading.classList.add("hide");
                container.classList.remove("hide");
                };
            
            })
            .catch(error => {
                loading.innerText = "Country data not found.";
                console.error(error);
            });
    });
});

closeBtn.addEventListener("click", ()=>{
    sidePanel.classList.remove("side-panel-open");
})

let zoomValue = 100;
zoomOutBtn.disabled = true;

zoomInBtn.addEventListener("click", ()=> {
    zoomOutBtn.disabled = false;
    zoomValue += 100;

    if(zoomValue <  500){
        zoomInBtn.disabled = false;
    } else{
        zoomInBtn.disabled = true;
    }
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});

zoomOutBtn.addEventListener("click", () => {
    zoomInBtn.disabled = false;
    zoomValue -= 100;
    if(zoomValue > 100){
        zoomOutBtn.disabled = false; 
    } else{
        zoomOutBtn.disabled = true;
    }
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});