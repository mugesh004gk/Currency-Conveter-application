async function ExchangeRate(from, to) {
    const API = `https://api.frankfurter.app/latest?base=${from}&symbols=${to}`;
    const response = await fetch(API);
    const data = await response.json();
    return data.rates[to]; 
}

let inputs = document.querySelector(".inputs");
let currencyselect = document.querySelector(".currencyselect");
let currencyTarget = document.querySelector(".currencyTarget");
let results = document.querySelector(".results");
let convertbtn = document.querySelector(".convertbtn");
let convertbtn2 = document.querySelector(".convertbtn2");
let errorval = document.querySelector(".errorval");

convertbtn.addEventListener("click", () => {
    let amount = inputs.value.trim();
    let from = currencyselect.value;
    let to = currencyTarget.value;

    if (amount === "") {
        errorval.innerHTML = "Enter the amount";
        return;
    }

    if (from === "" || to === "") {
        errorval.innerHTML = "Please select both currencies.";
        return;
    }

    if (from === to) {
        errorval.innerHTML = "Both currencies are the same!";
        return;
    }

    ExchangeRate(from, to).then(rate => {
        results.value = (amount * rate).toFixed(2);
        errorval.innerHTML = "";
    });
});

convertbtn2.addEventListener("click", () => {
    let val = results.value.trim();
    let right = currencyTarget.value;
    let left = currencyselect.value;

    if (val === "") {
        errorval.innerHTML = "Enter the amount";
        return;
    }

    if (right === "" || left === "") {
        errorval.innerHTML = "Please select both currencies.";
        return;
    }

    if (right === left) {
        errorval.innerHTML = "Both currencies are the same!";
        return;
    }

    ExchangeRate(right, left).then(rate => {
        inputs.value = (val * rate).toFixed(2);
        errorval.innerHTML = "";
    });
});
