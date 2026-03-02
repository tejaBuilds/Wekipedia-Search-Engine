let searchInput = document.getElementById("searchInput");
let searchResults = document.getElementById("searchResults");
let spinner = document.getElementById("spinner");

function createAndAppend(result){
    
    let {title, link, description} = result;

    let divItem = document.createElement("div");
    divItem.classList.add("result-item");
    searchResults.appendChild(divItem);

    // Title
    let anchorTag = document.createElement("a");
    anchorTag.textContent = title;
    anchorTag.href = link;
    anchorTag.target = "_blank";
    anchorTag.classList.add("result-title");
    divItem.appendChild(anchorTag);

    divItem.appendChild(document.createElement("br"));

    // URL
    let anchorTag1 = document.createElement("a");
    anchorTag1.textContent = link;   
    anchorTag1.href = link;
    anchorTag1.target = "_blank";
    anchorTag1.classList.add("result-url");
    divItem.appendChild(anchorTag1);

    divItem.appendChild(document.createElement("br"));

    // Description
    let pELement = document.createElement("p");
    pELement.textContent = description;
    pELement.classList.add("result-description");
    divItem.appendChild(pELement);

}

function displayResults(search_results){

    spinner.classList.toggle("d-none");
    
    for(let result of search_results){

        createAndAppend(result);

    }

}

function retrieveInformation(text){

    let options = {
        method: "GET"
    }

    let url = "https://apis.ccbp.in/wiki-search?search=" + text;

    fetch(url, options)
      .then(response => {
        return response.json()
      })
      .then(jsonData => {
        let { search_results } = jsonData;
        displayResults(search_results);
      });

}

function retrieveText(event){

    if (event.key === "Enter"){

        let userText = event.target.value;   

        spinner.classList.remove("d-none");  
        searchResults.textContent = "";      

        retrieveInformation(userText);

        searchInput.value = "";              
    }
}

searchInput.addEventListener("keydown", retrieveText);