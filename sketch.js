class Sketch {

    constructor(sqNum=16, frameSize=960) {

        this.sqNum = sqNum;
        this.frameSize = frameSize;
        this.sqSize = frameSize/sqNum;
        this.color = "#000";
        this.isCanvasSet = false;
        this.isMouseDown = false;
    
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

        const style = new Option().style;
        style.color = userInput;

        if (!style.color) {
            alert(`Error: ${userInput} is not a valid color.`)
            return;
        }

        this.color = style.color;
    }

    paint(ev, override=false) {

        if (!(this.isMouseDown || override)) return;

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
    document.addEventListener("mousedown", () => sketch.isMouseDown = true);
    document.addEventListener("mouseup", () => sketch.isMouseDown = false);
    sketch.frame.addEventListener("mouseover", (ev) => sketch.paint(ev));
    sketch.frame.addEventListener("mousedown", (ev) => sketch.paint(ev, true));
    clearBtn.addEventListener("click", () => sketch.clearCanvas());
    resizeBtn.addEventListener("click", () => sketch.resizeCanvas());
    colorBtn.addEventListener("click", () => sketch.newColor());
    
    sketch.setupCanvas();
}


main();