/**
 *                  width   height  mines
 * beginner         9       9       10
 * intermediate     16      16      40
 * expert           30      16      99
 * custom           12      10      15
 */


//let w = getComputedStyle(window);
/* TODO: calculate dynamically based on total vw and total vh */
let MAX_WIDTH = 999;
let MAX_HEIGHT = 999;
let MAX_MINES = MAX_WIDTH * MAX_HEIGHT;

function vwToPixel(vw) {
    let px = 0;

    

    return px;
}

window.addEventListener("resize", () => {
    console.log(`width: ${window.innerWidth}`);
});

/* element ids */
const RESET = "reset";
const REMAINING = "remaining";
const TIMER = "timer";
const BOARD = "board";

/* interval ids */
let timer_id = null;


class Cell {
    constructor() {
        this.__neighborMines = 0;
        this.__revealed = false;
    }

    get neighborMines() {
        return this.__neighborMines;
    }

    get isRevealed() {
        return this.__revealed;
    }

    set neighborMines(value=0) {
        this.__neighborMines = value;
    }

    reveal() {
        if (!this.__revealed) {
            this.__revealed = true;
        }
    }
}


class Board {
    static SIZES = {
        "beginner": {
            "width": 9,
            "height": 9,
            "mines": 10
        },
        "intermediate": {
            "width": 16,
            "height": 16,
            "mines": 40
        },
        "expert": {
            "width": 30,
            "height": 16,
            "mines": 99
        }
    };

    constructor(
        width=Board.SIZES["beginner"]["width"], 
        height=Board.SIZES["beginner"]["height"], 
        mines=Board.SIZES["beginner"]["mines"]
    ) {
        this.__width = width;
        this.__height = height;
        this.__mines = mines;

        this.__board = [];

        for (let r = 0; r < this.__height; r++) {
            let row = [];

            for (let c = 0; c < this.__width; c++) {
                row.push(new Cell());
            }

            this.__board.push(row);
        }

        this.draw();
    }

    get width() {
        return this.__width;
    }

    get height() {
        return this.__height;
    }

    get mines() {
        return this.__mines;
    }

    erase() {
        let b = document.getElementById(BOARD);

        while (b.firstChild) {
            /* delete rows */

            let row = b.firstChild;

            /* delete columns */
            while (row.firstChild) {
                row.removeChild(row.firstChild);
            }

            b.removeChild(row);
        }
    }

    createRow() {
        let row = document.createElement("div");
        row.className = "row";

        return row;
    }

    createCell() {
        let cell = document.createElement("div");
        cell.className = "cell";

        return cell;
    }

    draw() {
        this.erase();

        let b = document.getElementById("board");

        for (let r = 0; r < this.__board.length; r++) {
            let row = this.createRow();

            for (let c = 0; c < this.__board[r].length; c++) {
                let cell = this.createCell();

                if (this.__board[r][c] > 0) {
                    cell.innerText = this.__board[r][c];
                }

                row.appendChild(cell);
            }

            b.appendChild(row);
        }
    }

    initializeZeroBoard() {
        let zeroBoard = [];

        for (let r = 0; r < this.__board.length; r++) {
            let row = [];

            for (let c = 0; c < this.__board[r].length; c++) {
                row.push(0);
            }

            zeroBoard.push(row);
        }

        return zeroBoard;
    }

    inBounds(r, c) {
        if (r < 0 || c < 0 || r >= this.__board.length || c >= this.__board[r].length) {
            return false;
        }

        return true;
    }

    dfs(r, c, visited) {
        visited[r][c] = 1;

        let dr = [-1, 0, 1, 0];
        let dc = [0, 1, 0, -1];

        for (let i = 0; i < dr.length; i++) {
            let neighbor_r = row + dr[i];
            let neighbor_c = col + dc[i];
            if (this.inBounds(r, c) && !this.__board[r][c].isRevealed() && !visited[r][c]) {
                this.dfs(neighbor_r, neighbor_c, visited);
            }
        }
    }

    click() {
        
    }
}


class Timer {
    constructor(id=TIMER) {
        this.__timer = document.getElementById(id);
        this.__timer.innerText = 0;
    }

    reset() {
        if (timer_id) {
            clearInterval(timer_id);
            this.__timer.innerText = 0;
        }
    }

    start() {
        reset();

        timer_id = setInterval(() => {
            this.__timer.innerText = parseInt(this.__timer.innerText) + 1;
        }, 1000);
    }

    get element() {
        return this.__timer;
    }
}


class Settings {
    constructor() {
        this.__width = Board.SIZES["beginner"]["width"];
        this.__height = Board.SIZES["beginner"]["height"];
        this.__mines = Board.SIZES["beginner"]["mines"];
    }

    get width() {
        return this.__width;
    }

    get height() {
        return this.__height;
    }

    get mines() {
        return this.__mines;
    }

    set width(value=0) {
        if (value < Board.SIZES["beginner"]["width"] || value > MAX_WIDTH) {
            return false;
        }

        this.__width = value;

        return true;
    }
}

let board = new Board();
let timer = new Timer();
let settings = new Settings();

document.getElementById("reset").addEventListener("click", async () => {
    timer.reset();
    board.draw();

    return true;
});

