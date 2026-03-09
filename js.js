

const cdiv = document.getElementById("container");

function get1616grid() {
    const grid = document.createElement("div");
    grid.classList.add("grid");
    for (let i = 0; i < 16; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        r = Math.floor(Math.random() * 256);
        g = Math.floor(Math.random() * 256);
        b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        grid.appendChild(cell);
    }
    cdiv.appendChild(grid);
}

get1616grid()


const btn = document.getElementById("popup");

btn.addEventListener("click", function() {
    alert("Insert the number of squres per side for the new grid!")

    const newGridSize = prompt("Enter the number of squares per side for the new grid:");
    const newGrid = document.querySelector(".grid");

    newGrid.innerHTML = "";
    newGrid.style.gridTemplateColumns = `repeat(${newGridSize}, 1fr)`;
    newGrid.style.gridTemplateRows = `repeat(${newGridSize}, 1fr)`;

    for (let i = 0; i < newGridSize * newGridSize; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        r = Math.floor(Math.random() * 256);
        g = Math.floor(Math.random() * 256);
        b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        newGrid.appendChild(cell);
        
    }
});

