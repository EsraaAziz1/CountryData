let SearchCountry = document.querySelector('#SearchCountry');
let readData = document.querySelector('#readData');
let values = SearchCountry.value.toLowerCase();
// let countryImage = document.querySelector('.country-img');
// let countryName = document.querySelector('.counter-name');
// let countryRegion = document.querySelector('.counter-region');
// let countryRawP = document.querySelector('.p1 .num');
// let countryRawL = document.querySelector('.p2 .lan');
// let countryRawM = document.querySelector('.p3 .poun');
let countries = document.querySelector('.countries')

readData.addEventListener("click", async function () {
    countries.innerHTML=''
    countries.style.opacity = 1;
//     if(values ==''){
//         let error =document.querySelector('lable');
//         // error.innerText= "please Enter country" ;
//         // error.style.backgroundColor='red';
//       throw new Error("please Enter country");
//    }
    let country = await fetch('https://restcountries.com/v2/name/' + SearchCountry.value);
    let countryData = await country.json();
    console.log("country Data: ", countryData)
    let ele = countryData[0];
    console.log(ele.name);
    // countryImage.src = ele.flags.png;
    // countryName.innerHTML = ele.name;
    // countryRegion.innerHTML = ele.region;
    // countryRawP.innerHTML = ele.population;
    // //   console.log(ele.languages[0].name)
    // countryRawL.innerHTML = ele.languages[0].name;
    // countryRawM.innerHTML = ele.currencies[0].name;
     countries.innerHTML= `<article class="country">
                <img class="country-img" src="${ele.flags.png}" />
                <div class="counter-data">
                    <h3 class="counter-name">${ele.name}</h3>
                    <h4 class="counter-region">${ele.region}</h4>
                    <p class="country-row p1">
                        <span>🧑‍🤝‍🧑 ${ele.population}</span> People
                    </p>
                    <p class="country-row p2"><span>🗣️ ${ele.languages[0].name} </span> lang</p>
                    <p class="country-row p3"><span>💰 ${ele.currencies[0].name} </span> </p>
                </div>
            </article>`
    async function NighBorder() {
        if (ele.borders.length > 0) {
            let nighBorderCountry = await fetch('https://restcountries.com/v2/alpha/' + ele.borders[1]);
            let nighBorderCountryData = await nighBorderCountry.json()
            console.log("Border Data: ", nighBorderCountryData);
            console.log(nighBorderCountryData.name)
            countries.innerHTML += `<article class="country">
                <img class="country-img" src="${nighBorderCountryData.flags.png}" />
                <div class="counter-data">
                    <h3 class="counter-name">${nighBorderCountryData.name}</h3>
                    <h4 class="counter-region">${nighBorderCountryData.region}</h4>
                    <p class="country-row p1">
                        <span>🧑‍🤝‍🧑 ${nighBorderCountryData.population}</span> People
                    </p>
                    <p class="country-row p2"><span>🗣️ ${nighBorderCountryData.languages[0].name} </span> lang</p>
                    <p class="country-row p3"><span>💰 ${nighBorderCountryData.currencies[0].name} </span> </p>
                </div>
            </article>`
        }

    }
    NighBorder()

});

