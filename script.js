const mainContainer = document.querySelector(".main-container");
//repeat n times, create a row flex container, and append it to the main container
for(let i=0; i<16; i++){
    const rowDiv = document.createElement("div");
    rowDiv.style.cssText = "display:flex; border-style: solid; border-color: #000000; flex: 1;";
    rowDiv.classList.add("row-container"); 
    //before appending it to the main container, add n tiles
    for(let index=0; index<16; index++){
        const tile = document.createElement("div");
        tile.style.cssText = "border-style: solid; border-color: #000000; flex: 1;";
        tile.classList.add("tile");
        rowDiv.appendChild(tile);
    }
    mainContainer.appendChild(rowDiv);
}


