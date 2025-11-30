const boardElement = document.getElementById('sudoku-board');

let board = [];

let originalBoard = [];

let candidatesVisible = false;

let memoVisible = false;



// 9x9ボードを初期化

function initBoard() {

    board = [];

    boardElement.innerHTML = '';

    for (let i = 0; i < 9; i++) {

        board[i] = [];

        for (let j = 0; j < 9; j++) {

            const cell = document.createElement('div');

            cell.classList.add('cell');

            cell.dataset.row = i;

            cell.dataset.col = j;

            cell.addEventListener('click', () => selectCell(i, j));

            boardElement.appendChild(cell);

            board[i][j] = '';

        }

    }

}



// セル選択

function selectCell(row, col) {

    const value = prompt("数字を入力（1-9）");

    if (!value) return;

    if (/[1-9]/.test(value)) {

        board[row][col] = value;

        updateBoard();

    }

}



// ボード表示更新

function updateBoard() {

    boardElement.childNodes.forEach(cell => {

        const row = cell.dataset.row;

        const col = cell.dataset.col;

        cell.textContent = board[row][col];

        cell.style.fontWeight = originalBoard[row][col] ? 'bold' : 'normal';

    });

}



// 重複チェック

function checkDuplicates() {

    clearDuplicateClasses();

    // 行

    for (let i = 0; i < 9; i++) {

        let counts = {};

        for (let j = 0; j < 9; j++) {

            let val = board[i][j];

            if (!val) continue;

            if (counts[val]) {

                counts[val].push(j);

            } else {

                counts[val] = [j];

            }

        }

        Object.values(counts).forEach(arr => {

            if (arr.length > 1) arr.forEach(col => boardElement.children[i*9 + col].classList.add('row-duplicate'));

        });

    }

    // 列

    for (let j = 0; j < 9; j++) {

        let counts = {};

        for (let i = 0; i < 9; i++) {

            let val = board[i][j];

            if (!val) continue;

            if (counts[val]) {

                counts[val].push(i);

            } else {

                counts[val] = [i];

            }

        }

        Object.values(counts).forEach(arr => {

            if (arr.length > 1) arr.forEach(row => boardElement.children[row*9 + j].classList.add('col-duplicate'));

        });

    }

    // 3x3ブロック

    for (let blockRow = 0; blockRow < 3; blockRow++) {

        for (let blockCol = 0; blockCol < 3; blockCol++) {

            let counts = {};

            for (let i = 0; i < 3; i++) {

                for (let j = 0; j < 3; j++) {

                    let row = blockRow*3 + i;

                    let col = blockCol*3 + j;

                    let val = board[row][col];

                    if (!val) continue;

                    if (counts[val]) {

                        counts[val].push([row, col]);

                    } else {

                        counts[val] = [[row, col]];

                    }

                }

            }

            Object.values(counts).forEach(arr => {

                if (arr.length > 1) arr.forEach(pos => boardElement.children[pos[0]*9 + pos[1]].classList.add('box-duplicate'));

            });

        }

    }

}



// 重複色解除

function clearDuplicateClasses() {

    boardElement.childNodes.forEach(cell => {

        cell.classList.remove('row-duplicate', 'col-duplicate', 'box-duplicate');

    });

}



// ランダム配置（簡易）

function randomFill() {

    for (let i = 0; i < 9; i++)

        for (let j = 0; j < 9; j++)

            board[i][j] = Math.random() < 0.3 ? Math.floor(Math.random()*9 + 1).toString() : '';

    updateBoard();

}



// 保存（ローカルストレージ）

function saveBoard() {

    localStorage.setItem('sudokuBoard', JSON.stringify(board));

    alert('保存しました');

}



// イベントバインド

document.addEventListener('DOMContentLoaded', () => {

    if (boardElement) initBoard();

    const generateBtn = document.getElementById('generate');

    if (generateBtn) generateBtn.addEventListener('click', randomFill);

    const checkBtn = document.getElementById('check');

    if (checkBtn) checkBtn.addEventListener('click', checkDuplicates);

    const saveBtn = document.getElementById('save');

    if (saveBtn) saveBtn.addEventListener('click', saveBoard);

    const candidatesToggle = document.getElementById('candidatesToggle');

    if (candidatesToggle) candidatesToggle.addEventListener('change', (e) => {

        candidatesVisible = e.target.checked;

        // 候補表示更新（必要に応じて実装）

    });

});

