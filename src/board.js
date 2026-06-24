// 棋盘相关的常量与逻辑模块
export const BOARD_SIZE = 15; // 棋盘为 15x15
export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;

// 创建空棋盘数据，使用二维数组存储棋子状态
export function createEmptyBoard() {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => EMPTY)
  );
}

// 判断在 (row, col) 落子后该方是否形成五子连线
export function checkWin(board, row, col, player) {
  // 四个方向：横、竖、左斜、右斜
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dx, dy] of directions) {
    let count = 1; // 包含当前落子
    count += countDirection(board, row, col, dx, dy, player);
    count += countDirection(board, row, col, -dx, -dy, player);
    if (count >= 5) {
      return true;
    }
  }
  return false;
}

// 沿着某一方向统计连续同色棋子数量
function countDirection(board, row, col, dx, dy, player) {
  let count = 0;
  let r = row + dx;
  let c = col + dy;
  while (
    r >= 0 &&
    r < BOARD_SIZE &&
    c >= 0 &&
    c < BOARD_SIZE &&
    board[r][c] === player
  ) {
    count += 1;
    r += dx;
    c += dy;
  }
  return count;
}

// 判断棋盘是否已下满（用于判断平局）
export function isBoardFull(board) {
  return board.every((row) => row.every((cell) => cell !== EMPTY));
}
