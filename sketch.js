class Sketch {

    constructor(sqNum=16, frameSize=960) {

        this.sqNum = sqNum;
        this.frameSize = frameSize;
        this.sqSize = frameSize/sqNum;
        this.color = "#ffffff";
        this.isCanvasSet = false;
    
        this.frame = document.getElementById("frame");
        this.frame.style.width = frameSize + "px";
        this.frame.style.height = frameSize + "px";

        this.frameRect = this.frame.getBoundingClientRect();

        this.setupCanvas();
    }

    emptyCanvas() {

        if (!this.isCanvasSet) return;

        this.isCanvasSet = false;
        
        this.frame.removeChild(document.getElementById("canvas"));
    }

    setupCanvas() {

        if (this.isCanvasSet) this.emptyCanvas();

        const canvas = document.createElement("div");
        canvas.id = "canvas";
        canvas.style.width = this.frame.style.width;
        canvas.style.height = this.frame.style.height;
        
        this.frame.appendChild(canvas);

        for (let i = 0; i < this.sqNum**2; i++) {

            const sq = document.createElement("div");
            sq.style.width = this.sqSize + "px";
            sq.style.height = this.sqSize + "px";

            canvas.appendChild(sq);
        }
        this.isCanvasSet = true;
    }

    clearCanvas() {

        this.emptyCanvas();
        this.setupCanvas();
    }

    resizeCanvas() {

        const sqNum = getUserNumber("Enter the new number of row/columns (1-200): ", 1, 200);

        if (!sqNum) return;

        this.sqNum = sqNum;
        this.sqSize = this.frameSize/sqNum;

        this.clearCanvas();
    }

    newColor() {
    
        const userInput = prompt("Enter a css-style color: ").replaceAll(" ", "");

        if (!userInput) return;

        const hex = new RegExp("^#([a-fA-F0-9]{3}){1,2}$");
        const rgb = new RegExp("^rgb\\((([0-1]?[0-9]?[0-9]?|2[0-4][0-9]|25[0-5]),){2}([0-1]?[0-9]?[0-9]?|2[0-4][0-9]|25[0-5])\\)$");
        const hsl = new RegExp("^hsl\\(([0-2]?[0-9]?[0-9]?|3[0-4][0-9]|35[0-9]),(100|[0-9]{1,2}%),(100|[0-9]{1,2}%)\\)$");

        if (!hex.test(userInput) && !rgb.test(userInput) && !hsl.test(userInput)) {
            alert(`Error: ${userInput} is not a valid color.`)
            return;
        }

        this.color = userInput;
    }

    onHover(ev) {

        ev.target.style.backgroundColor = this.color;
    }
}


function getUserNumber(msg, lo, hi) {

    const userInput = prompt(msg);

    if (!userInput) return;

    const retVal = parseInt(userInput);

    if (isNaN(retVal)) {
        alert(`Error: ${userInput} is not a valid number.`);
        return;
    }
    if (retVal < lo || retVal > hi) {
        alert(`Error: Expected a number be between ${lo} and ${hi}. Received: ${userInput}`);
        return;
    }

    return retVal;
}


function main() {

    // DEFINE CONSTANTS
    const sketch = new Sketch();
    const clearBtn = document.getElementById("clear-btn");
    const resizeBtn = document.getElementById("resize-btn");
    const colorBtn = document.getElementById("color-btn");

    // ADD EVENT LISTENERS
    sketch.frame.addEventListener("mouseover", (ev) => sketch.onHover(ev));
    clearBtn.addEventListener("click", () => sketch.clearCanvas());
    resizeBtn.addEventListener("click", () => sketch.resizeCanvas());
    colorBtn.addEventListener("click", () => sketch.newColor());
    
    sketch.setupCanvas();
}


main();