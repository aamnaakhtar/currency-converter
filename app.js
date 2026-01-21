const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropdowns = document.querySelectorAll(".select-container select");
let btn = document.querySelector('button');
let fromDropdown = document.querySelector('.from-dropdown');
let toDropdown = document.querySelector('.to-dropdown');
let amount = document.querySelector('form input');
let msg = document.querySelector('.message');

for (let select of dropdowns) {
    for (let code in countryList) {
        let option = document.createElement('option');
        option.innerText = code;
        option.value = code;
        
        if (select.className === "from-dropdown" && code === "USD")
            option.selected = "selected";
        if (select.className === "to-dropdown" && code === "INR")
            option.selected = "selected";

        select.append(option);
    }

    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    });
}

const updateFlag = (element) => {
    let code = element.value;
    let countryCode = countryList[code];
    let imgSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    element.parentElement.querySelector('img').src = imgSrc;
}

btn.addEventListener("click", async (e) => {
    e.preventDefault();
    const URL = `${BASE_URL}/${fromDropdown.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let amtVal = amount.value;
    if (amtVal <= 0 || amtVal === "") {
        amtVal = 1;
        amount.value = "1";
    }
    let rate = data[fromDropdown.value.toLowerCase()][toDropdown.value.toLowerCase()] * amtVal;
    msg.innerText = `${amtVal} ${fromDropdown.value} = ${rate} ${toDropdown.value}`;
    msg.classList.remove('hide');
});