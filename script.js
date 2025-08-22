// let Adjective = [ "Crazy", "Amazing", "Fire"];
// let random1 = Math.floor(Math.random()*3);
// console.log(Adjective[random1]);
// let ShopName = [ "Engine", "Foods", "Garments",];
// let random2 = Math.floor(Math.random()*3);
// console.log(ShopName[random2]);
// let Domain = [ "Bros", "Limited", "Hub"];
// let random3 = Math.floor(Math.random()*3);
// console.log(Domain[random3]);
// console.log(`Your business name is ${Adjective[random1]} ${ShopName[random2]} ${Domain[random3]}` );






const keywords = {
    Tech: ["Solutions", "Innovations", "Systems", "Networks", "Dynamics"],
    Food: ["Bites", "Cuisine", "Kitchen", "Flavors", "Delights"],
    Fashion: ["Style", "Trends", "Designs", "Chic", "Couture"],
    Finance: ["Capital", "Wealth", "Investments", "Holdings", "Advisors"]
};

function generateName() {
    const keyword = document.getElementById("keyword").value.trim();
    const industry = document.getElementById("industry").value;
    const randomSuffix = keywords[industry][Math.floor(Math.random() * keywords[industry].length)];

    let name = "";
    if (keyword) {
        name = `${keyword} ${randomSuffix}`;
    } else {
        name = `${industry} ${randomSuffix}`;
    }

    displayResult(name);
}

function displayResult(name) {
    const nameResult = document.getElementById("nameResult");
    nameResult.innerHTML = `Generated Name: ${name} <br> <br><button onclick="saveName('${name}')">Save</button>`;
}

function saveName(name) {
    const favoritesList = document.getElementById("favoritesList");
    const listItem = document.createElement("li");
    listItem.textContent = name;
    favoritesList.appendChild(listItem);
}









