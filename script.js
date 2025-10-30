const mainContainer = document.querySelector(".main-container");
//repeat n times, create a row flex container, and append it to the main container
for(let i=0; i<16; i++){
    const rowDiv = document.createElement("div");
    rowDiv.style.cssText = "display:flex; border-style: solid; border-color: #000000; flex: 1;";
    rowDiv.classList.add("row-container"); 
    mainContainer.appendChild(rowDiv);
}


