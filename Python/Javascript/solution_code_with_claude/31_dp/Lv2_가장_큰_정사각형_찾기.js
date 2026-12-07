/**
 * [프로그래머스 Lv.2] 가장 큰 정사각형 찾기
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 3 - 2 차원 격자 DP)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "가장 큰 정사각형 찾기" 검색
 *
 * [문제 요약]
 *  - 1 과 0 으로 된 표 board 에서 1 로만 이루어진 가장 큰 정사각형의 "넓이" 반환
 *  - 표 크기 최대 1,000 × 1,000
 *
 * [입출력 예]
 *  board                                          answer
 *  [[0,1,1,1],[1,1,1,1],[1,1,1,1],[0,0,1,0]]      9
 *  [[0,0,1,1],[1,1,1,1]]                          4
 *
 * [풀이 아이디어]
 *  1. dp[r][c] = (r, c) 를 "오른쪽 아래 꼭짓점"으로 하는 가장 큰 정사각형의 한 변 길이
 *  2. board[r][c] 가 1 이면
 *     dp[r][c] = min(위, 왼쪽, 왼쪽 위) + 1
 *     (세 방향 중 가장 짧은 쪽만큼만 정사각형을 넓힐 수 있음)
 *  3. 답 = (dp 의 최댓값)²
 *
 * [함정]
 *  - 모든 칸에서 정사각형 크기를 하나씩 늘려 보는 완전탐색은 O(n³) 이상 → 1,000 에서 시간초과
 *  - 첫 행 / 첫 열은 위나 왼쪽이 없음 → 그 칸 값 그대로 (0 또는 1)
 *  - 넓이를 묻는다 → 변 길이를 제곱
 *
 * [시간복잡도] O(행 × 열)
 */

function solution(board) {
    const R = board.length;
    const C = board[0].length;
    const dp = board.map(row => [...row]);           // 첫 행 / 첫 열은 board 값 그대로
    let side = 0;

    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            if (r > 0 && c > 0 && board[r][c] === 1) {
                dp[r][c] = Math.min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]) + 1; // 2.
            }
            side = Math.max(side, dp[r][c]);
        }
    }
    return side * side;                              // 3.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[0, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [0, 0, 1, 0]]], expected: 9 },
    { input: [[[0, 0, 1, 1], [1, 1, 1, 1]]], expected: 4 },
    { input: [[[0, 0], [0, 0]]], expected: 0 },
]);

// [추가 검증] 모든 정사각형을 직접 확인하는 느린 풀이와 랜덤 비교
function slowSolution(board) {
    const R = board.length, C = board[0].length;
    let best = 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        for (let k = 1; r + k <= R && c + k <= C; k++) {
            let ok = true;
            for (let i = r; i < r + k && ok; i++) for (let j = c; j < c + k; j++) if (board[i][j] !== 1) { ok = false; break; }
            if (ok) best = Math.max(best, k * k);
        }
    }
    return best;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const R = 1 + Math.floor(Math.random() * 6), C = 1 + Math.floor(Math.random() * 6);
    const board = Array.from({ length: R }, () => Array.from({ length: C }, () => (Math.random() < 0.75 ? 1 : 0)));
    if (solution(board) === slowSolution(board)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
