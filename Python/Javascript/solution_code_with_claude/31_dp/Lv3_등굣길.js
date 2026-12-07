/**
 * [프로그래머스 Lv.3] 등굣길  (코딩테스트 고득점 Kit - 동적계획법(Dynamic Programming))
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 3 - 격자 경로 수, 막힌 칸)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "등굣길" 검색
 *
 * [문제 요약]
 *  - 가로 m, 세로 n 격자. 집은 (1, 1), 학교는 (m, n). 물웅덩이 puddles = [[x, y], ...] 는 못 지나감
 *  - 오른쪽과 아래로만 움직여 학교까지 가는 "최단 경로"의 개수를 1,000,000,007 로 나눈 나머지
 *  - m, n 최대 100
 *
 * [입출력 예]
 *  m   n   puddles     return
 *  4   3   [[2, 2]]    4
 *
 * [풀이 아이디어]
 *  1. dp[y][x] = 집에서 (x, y) 까지 오는 방법 수 (1 부터 세는 좌표 그대로, 0 번 줄은 0 으로 비워 둠)
 *  2. dp[y][x] = dp[y - 1][x] (위에서) + dp[y][x - 1] (왼쪽에서), 물웅덩이면 0
 *  3. dp[1][1] = 1
 *
 * [함정]
 *  - puddles 는 [x(가로), y(세로)] 순서 → dp[y][x] 로 넣어야 함. 행/열을 뒤집으면 오답 (가장 흔한 실수)
 *  - 오른쪽 / 아래로만 가면 모든 경로가 최단 경로 → BFS 필요 없음
 *  - 0 번 줄을 비워 두면 "위나 왼쪽이 없는 칸"을 따로 처리할 필요가 없음
 *
 * [시간복잡도] O(m × n)
 */

function solution(m, n, puddles) {
    const MOD = 1000000007;
    const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    const isPuddle = Array.from({ length: n + 1 }, () => Array(m + 1).fill(false));
    for (const [x, y] of puddles) isPuddle[y][x] = true;     // ★ [x, y] → [y][x]

    for (let y = 1; y <= n; y++) {
        for (let x = 1; x <= m; x++) {
            if (x === 1 && y === 1) { dp[y][x] = 1; continue; } // 3.
            if (isPuddle[y][x]) continue;                       // 물웅덩이는 0
            dp[y][x] = (dp[y - 1][x] + dp[y][x - 1]) % MOD;     // 2.
        }
    }
    return dp[n][m];
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [4, 3, [[2, 2]]], expected: 4 },
    { input: [2, 2, []], expected: 2 },
    { input: [3, 2, [[2, 1], [2, 2]]], expected: 0 },
]);

// [추가 검증] 작은 격자에서 경로를 하나씩 다 세는 느린 풀이와 랜덤 비교
function slowSolution(m, n, puddles) {
    const blocked = new Set(puddles.map(([x, y]) => `${x},${y}`));
    const count = (x, y) => {
        if (x > m || y > n || blocked.has(`${x},${y}`)) return 0;
        if (x === m && y === n) return 1;
        return count(x + 1, y) + count(x, y + 1);
    };
    return count(1, 1);
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const m = 1 + Math.floor(Math.random() * 6), n = 1 + Math.floor(Math.random() * 6);
    const puddles = [];
    for (let x = 1; x <= m; x++) for (let y = 1; y <= n; y++) {
        if ((x !== 1 || y !== 1) && (x !== m || y !== n) && Math.random() < 0.2) puddles.push([x, y]);
    }
    if (solution(m, n, puddles) === slowSolution(m, n, puddles)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
