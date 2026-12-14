const cells = document.querySelectorAll('.cell');
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';

cells.forEach(cell => {
  cell.addEventListener('click', () => handleClick(cell));
});

let gameOver = false;

const scores = { X: 0, O: 0, D: 0 };

function updateScore(key) {
  scores[key]++;
  document.getElementById('score' + key).textContent = scores[key];
}

function handleClick(cell) {
  const index = cell.dataset.index;
  if (board[index] !== '' || gameOver) return;
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

    const winLine = checkWinner();
  if (winLine) {
    winLine.forEach(i => cells[i].classList.add('win'));
    gameOver = true;
    updateScore(currentPlayer);
    return;
  }
  if (!board.includes('')) {
    gameOver = true;
    updateScore('D');
    return;
  }

  
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}
    
   const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]

];

function checkWinner() {
  for (const p of winPatterns) {
    const [a, b, c] = p;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return p;
    }
  }
  return null;
}

function restartGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(c => {
    c.textContent = '';
    c.classList.remove('win');
  });
}

document.getElementById('restart').addEventListener('click', restartGame);

document.getElementById('resetScores').addEventListener('click', () => {
  scores.X = scores.O = scores.D = 0;
  ['X', 'O', 'D'].forEach(k => {
    document.getElementById('score' + k).textContent = 0;
  });
  restartGame();
});