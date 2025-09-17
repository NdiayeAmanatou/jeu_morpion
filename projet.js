// Variables globales
var bout = document.getElementById("btn");
var formulaire = document.querySelector(".form");
var conteneur = document.querySelector(".container");
var game = document.querySelector(".game-container");
var validation = document.querySelector(".validate-btn");
var startGame = document.getElementById('start-game');  // Nouveau bouton pour démarrer le jeu

// Initialisation : masquer le formulaire et le jeu au départ
formulaire.style.display = "none";
game.style.display = "none";

// Afficher le formulaire lorsque le bouton "bout" est cliqué
bout.addEventListener("click", function () {
  conteneur.style.display = "none";  // Cacher le conteneur
  formulaire.style.display = "block";  // Afficher le formulaire
});



document.getElementById('start-game').addEventListener('click', function () {
  const player1 = document.getElementById('player1').value.trim();
  const player2 = document.getElementById('player2').value.trim();
  const gridSize = parseInt(document.getElementById('grid-size').value);
  
  if (player1 === "" || player2 === "") {
      alert("Veuillez entrer les noms des joueurs.");
      return;
  }

  document.querySelector('.form').style.display = 'none';
  document.querySelector('.game-container').style.display = 'block';

  document.getElementById('player1-info').innerText = player1;
  document.getElementById('player2-info').innerText = player2;
  document.getElementById('grid-info').innerText = `${gridSize}x${gridSize}`;
  
  let currentPlayer = 'X';
  let gameBoard = Array(gridSize).fill().map(() => Array(gridSize).fill(null));
  let rounds = { X: 0, O: 0 };

  function renderGrid() {
      const gridContainer = document.getElementById('game-grid');
      gridContainer.innerHTML = '';
      gridContainer.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

      for (let i = 0; i < gridSize; i++) {
          for (let j = 0; j < gridSize; j++) {
              const button = document.createElement('button');
              button.classList.add('cell');
              button.dataset.row = i;
              button.dataset.col = j;
              button.innerText = gameBoard[i][j] || '';
              button.addEventListener('click', handleCellClick);
              gridContainer.appendChild(button);
          }
      }
  }

  function handleCellClick(e) {
      const row = parseInt(e.target.dataset.row);
      const col = parseInt(e.target.dataset.col);
      
      if (gameBoard[row][col]) return;

      gameBoard[row][col] = currentPlayer;
      rounds[currentPlayer]++;
      renderGrid();

      if (checkWin()) {
          endGame(`${currentPlayer === 'X' ? player1 : player2} a gagné !`);
      } else if (Object.values(rounds).reduce((a, b) => a + b, 0) === gridSize * gridSize) {
          endGame("Partie nulle !");
      } else {
          currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
          document.getElementById('current-turn').innerText = currentPlayer;
          document.getElementById('rounds-count').innerText = rounds.X , rounds.O;
      }
  }

  function checkWin() {
      for (let i = 0; i < gridSize; i++) {
          if (gameBoard[i].every(cell => cell === currentPlayer)) return true;
          if (gameBoard.every(row => row[i] === currentPlayer)) return true;
      }
      if (gameBoard.every((row, idx) => row[idx] === currentPlayer)) return true;
      if (gameBoard.every((row, idx) => row[gridSize - 1 - idx] === currentPlayer)) return true;
      return false;
  }

  function endGame(resultText) {
      document.querySelector('.game-container').style.display = 'none';
      document.querySelector('.result-container').style.display = 'block';
      document.getElementById('winner-info').innerText = resultText;

      document.getElementById('rounds-info').innerText = `Nombre de tours : 
      
        ${player1}: ${rounds.X}
        
        ${player2}: ${rounds.O}`;
  }

  document.getElementById('restart-game').addEventListener('click', function () {
      document.querySelector('.result-container').style.display = 'none';
      document.querySelector('.form').style.display = 'block';
  });

  renderGrid();
});

document.getElementById('retour-btn').addEventListener('click', function () {
  document.querySelector('.game-container').style.display = 'none';
  document.querySelector('.form').style.display = 'block';
});

document.getElementById('but').addEventListener('click', function () {
  document.querySelector('.form').style.display = 'none';
  document.querySelector('.container').style.display = 'block';
});
