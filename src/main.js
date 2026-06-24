// 游戏入口模块：负责绘制棋盘、处理点击事件与游戏状态
import { BOARD_SIZE, EMPTY, BLACK, WHITE, createEmptyBoard, checkWin, isBoardFull } from "./board.js";

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");

const CELL_SIZE = canvas.width / BOARD_SIZE; // 每个格子的像素大小

let board = createEmptyBoard();
let currentPlayer = BLACK; // 黑棋先行
let gameOver = false;

// 绘制棋盘网格线
function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#5c3a21";
  ctx.lineWidth = 1;

  for (let i = 0; i < BOARD_SIZE; i++) {
    const pos = i * CELL_SIZE + CELL_SIZE / 2;

    // 横线
    ctx.beginPath();
    ctx.moveTo(CELL_SIZE / 2, pos);
    ctx.lineTo(canvas.width - CELL_SIZE / 2, pos);
    ctx.stroke();

    // 竖线
    ctx.beginPath();
    ctx.moveTo(pos, CELL_SIZE / 2);
    ctx.lineTo(pos, canvas.height - CELL_SIZE / 2);
    ctx.stroke();
  }
}

// 绘制单个棋子
function drawPiece(row, col, player) {
  const x = col * CELL_SIZE + CELL_SIZE / 2;
  const y = row * CELL_SIZE + CELL_SIZE / 2;
  const radius = CELL_SIZE / 2 - 4;

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = player === BLACK ? "#1a1a1a" : "#f5f5f5";
  ctx.fill();
  ctx.strokeStyle = "#333";
  ctx.stroke();
}

// 根据当前棋盘数据重绘所有棋子
function drawAllPieces() {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] !== EMPTY) {
        drawPiece(row, col, board[row][col]);
      }
    }
  }
}

// 更新状态文字提示
function updateStatus(text) {
  statusEl.textContent = text;
}

// 将鼠标点击坐标转换为棋盘行列
function getCellFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const col = Math.floor(x / CELL_SIZE);
  const row = Math.floor(y / CELL_SIZE);
  return { row, col };
}

// 处理棋盘点击落子逻辑
function handleBoardClick(event) {
  if (gameOver) return;

  const { row, col } = getCellFromEvent(event);
  if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return;
  if (board[row][col] !== EMPTY) return; // 已有棋子，不能落子

  board[row][col] = currentPlayer;
  drawPiece(row, col, currentPlayer);

  if (checkWin(board, row, col, currentPlayer)) {
    gameOver = true;
    updateStatus(`${currentPlayer === BLACK ? "黑棋" : "白棋"}胜利！`);
    return;
  }

  if (isBoardFull(board)) {
    gameOver = true;
    updateStatus("平局！");
    return;
  }

  currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
  updateStatus(`${currentPlayer === BLACK ? "黑棋" : "白棋"}回合`);
}

// 重置游戏状态
function restartGame() {
  board = createEmptyBoard();
  currentPlayer = BLACK;
  gameOver = false;
  drawGrid();
  updateStatus("黑棋回合");
}

canvas.addEventListener("click", handleBoardClick);
restartBtn.addEventListener("click", restartGame);

drawGrid();
