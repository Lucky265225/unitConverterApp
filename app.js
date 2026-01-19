let btnCelcius = document.querySelector("#btnCelcius");
let btnWeight = document.querySelector("#btnWeight");
let btnSpeedo = document.querySelector("#btnSpeedo");

btnCelcius.addEventListener("click", calculateTemro);
btnWeight.addEventListener("click", calculateWeight);
btnSpeedo.addEventListener("click", calculateSpeedo);


function calculateTemro(){
    let inputCelcius = document.querySelector("#celcius");
    let outputFarenhrit = document.querySelector("#farenheit")

    outputFarenhrit.value = (Number(inputCelcius.value) * 9/5) + 32
}

function calculateWeight(){
    let inputKilogram = document.querySelector("#kilogram");
    let outputPound = document.querySelector("#pound")

    outputPound.value = (Number(inputKilogram.value) * 2.205)
}

function calculateSpeedo(){
    let inputKilometer = document.querySelector("#kilometer");
    let outputMile = document.querySelector("#mile")

    outputMile.value = (Number(inputKilometer.value) / 1.609)
}
