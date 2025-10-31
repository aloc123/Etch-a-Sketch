const mainContainer = document.querySelector(".main-container");

function createGrid (size){
    //clear the main container
    const prevTiles = document.querySelectorAll(".row-container");
    console.log(prevTiles);
    prevTiles.forEach((tile) => {
        console.log('Hi');
        mainContainer.removeChild(tile);
    });
    //repeat n times, create a row flex container, and append it to the main container
    for(let i=0; i<size; i++){
        const rowDiv = document.createElement("div");
        rowDiv.style.cssText = "display:flex;  border-color: #000000; flex: 1;";
        rowDiv.classList.add("row-container"); 
        //before appending it to the main container, add n tiles
        for(let index=0; index<size; index++){
            const tile = document.createElement("div");
            tile.style.cssText = "border-style: solid; border-width: 1px; border-color: #000000; flex: 1;";
            tile.classList.add("tile");
            rowDiv.appendChild(tile);
        }
        mainContainer.appendChild(rowDiv);
    }

    const tiles = document.querySelectorAll(".tile");
    //add an event listener to each tile that changes the background color *target
    tiles.forEach((tile) => {
        //only if not already entered then change background on mouseenter
        let entered = false;
        let opacity = 0;
        if (entered === false) {
            tile.addEventListener("mouseenter", (e) => {
                entered = true;
                opacity+=0.1;
                e.target.style.cssText = `background-color: red; border-style: solid; border-width: 1px; border-color: #000000; flex: 1; opacity: ${opacity};`;
            });
        }
        //on mouseexit set entered to be false
        tile.addEventListener("mouseleave", (e) => {
            entered = false;
        });
    });
}
//at the start create 36x36 grid
createGrid(36);

//reset button
const rst = document.querySelector("button");
rst.addEventListener("click", (e) => {
    let inp = prompt(`Enter grid size.`);
    createGrid(inp);
});

