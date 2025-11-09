let URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";
let coinsdata = []
async function fetchData() {
    try {
        let response = await fetch(URL);
        let data = await response.json();
        console.log(data);
        coinsdata = data;
        showData(data);
    } catch (e) {
        alert("Something went wrong, try after 2 sec");
    }
}

function showData(data) {
    let tableBody = document.getElementById("table-body");
    tableBody.innerHTML = ``;

    data.forEach((coin) => {
        let row = document.createElement("tr");
        row.innerHTML = `
      <td id="logo"><img src="${coin.image}" alt="${coin.name}" width="30"></td>
      <td id="name">${coin.name}</td>
      <td id="symbol">${coin.symbol.toUpperCase()}</td>
      <td id="current_Price">$${coin.current_price}</td>
      <td id="total_volume">$${coin.total_volume}</td>
      <td class="price_change">${coin.price_change_percentage_24h.toFixed(3)}%</td>
      <td id="market_cap">Mkt Cap: $${coin.market_cap}</td>
    `;
        tableBody.append(row);
    });

    let priceChanges = document.querySelectorAll(".price_change");

    priceChanges.forEach((cell) => {
        let value = parseFloat(cell.innerText.replace('%', ''));
        cell.style.color = value >= 0 ? "limegreen" : "red";
    });
}



let bymarketcap = document.getElementById("bymarketcap")
bymarketcap.addEventListener("click", () => {
    let sortedData = [ ...coinsdata ].sort((a, b) => b.market_cap - a.market_cap);
    showData(sortedData);
})



let bypercentage = document.getElementById("bypercentage");
bypercentage.addEventListener("click", () => {
    let sorteddata = [ ...coinsdata ].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    showData(sorteddata)
})

let searchinput=document.getElementById("search")
searchinput.addEventListener("input",()=>{
    console.log(searchinput.value);
    let filtereddata=coinsdata.filter((coin)=>{
        return(
            coin.name.toLowerCase().includes(searchinput.value.toLowerCase())||coin.symbol.toLowerCase().includes(searchinput.value.toLowerCase())
        )
    }
    )
    showData(filtereddata)
})

fetchData();
