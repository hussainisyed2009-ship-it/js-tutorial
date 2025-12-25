const prompt = require("prompt-sync")()

function makeMove(turn, board) {
    while (true) {
        const row = parseInt(prompt("Enter Row: "))
        const col = parseInt(prompt("Enter col: "))

        if (isNaN(row) || row < 1 || row > 3) console.log('invalid row')
        else if (isNaN(col) || col < 1 || col > 3) console.log("invalid col")
        else if (board[row-1][col-1] != " ") console.log("position is filled")
        else {
            board[row - 1][col - 1] = turn
            break}
    }
}

function printBoard(board) {
    for (let i = 0; i < board.length; i++) {
        const row = board[i]
        let rowString = ""
        for (let j = 0; j < row.length; j++){
            rowString += row[j]
            if (j != row.length - 1) rowString += " | "
        }
        console.log(rowString)
        if (i != board.length -1 )console.log("--------------")
    }
}

function checkWin(board, turn) {
    const lines = [
        [[0, 0], [0, 1], [0, 2]], // row 0
        [[1, 0], [1, 1], [1, 2]], // row 1
        [[2, 0], [2, 1], [2, 2]], // row 2
        [[0,0], [1,0], [2,0]], // col 0
        [[0,1], [1,1], [2,1]], // col 1
        [[0,2], [1,2], [2,2]], // col 2
        [[0,0], [1,1], [2,2]], // diagonal 0
        [[0,2], [1,1], [2,0]] // diagonal 1
    ]
    for (let line of lines) {
        let win = true;
        for (let pos of line) {
            const [row, col] = pos
            if (board[row][col] != turn) {
                win = false;
                break
            }
        }
        if (win) return true
    }
    return false
}

const board = [
    [" ", " ", " "], // row 1
    [" ", " ", " "], // row 2
    [" ", " ", " "]  // row 3
]

let turn = "X";
let turnCount = 0;

while (turnCount < 9) {
    makeMove(turn, board)

    printBoard(board)

    const win = checkWin(board, turn)
    if (win) {
        console.log(turn, " has won!")
        break
    }

    if (turn == "X") turn = "O"
    else turn = "X"
    
    turnCount++;


}
if(turnCount>9)console.log("tie game!")