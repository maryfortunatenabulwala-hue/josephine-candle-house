function showCandleInfo(type){
    let result = document.getElementById("candle-result"); 
    if(type==="church"){
        result.textContent="Explore our beautiful church and altar candles";
    }
    else if(type==="easter"){
        result.textContent="Discover our special Easter candles";
    }
    else if(type==="decorative"){
        result.textContent="Explore our elegant and decorative candles";
    }
}let whatsappNumber = "256761385571";
let whatsappLink = document.getElementById("whatsappLink");

if (whatsappLink) {
  whatsappLink.addEventListener("click", function (event) {
    event.preventDefault();
    let message = "Hello Josephine, I am interested in your candles. Please share the available designs and prices.";
    let whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    window.open(whatsappURL, "_blank");
  });
}

    
