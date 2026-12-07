/**
 * [프로그래머스 Lv.3] 거스름돈
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 4 - 동전 조합 수, for 순서 주의)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "거스름돈" 검색
 *
 * [문제 요약]
 *  - 거슬러 줄 금액 n, 화폐 단위 money (각 단위는 무한히 있음)
 *  - n 원을 거슬러 주는 방법의 수를 1,000,000,007 로 나눈 나머지 반환
 *    (같은 화폐 구성이면 순서가 달라도 한 가지)
 *  - n 최대 100,000, 화폐 종류 최대 100
 *
 * [입출력 예]
 *  n   money       result
 *  5   [1, 2, 5]   4       ← {1×5}, {1×3, 2}, {1, 2×2}, {5}
 *
 * [풀이 아이디어]
 *  1. dp[x] = x 원을 만드는 방법 수, dp[0] = 1
 *  2. 화폐 단위를 "바깥" 반복문으로: 이 단위를 쓰는 방법을 더한다
 *     dp[x] += dp[x - coin]   (x = coin → n, 작은 쪽부터 → 같은 단위를 여러 번 쓸 수 있음)
 *
 * [함정]
 *  - 금액을 바깥, 화폐를 안쪽으로 돌면 "1 + 2" 와 "2 + 1" 을 다르게 세서 답이 커짐 (algo_dp.js 예제 4)
 *  - 더할 때마다 % 하기
 *
 * [시간복잡도] O(n × 화폐 종류)
 */

function solution(n, money) {
    const MOD = 1000000007;
    const dp = Array(n + 1).fill(0);
    dp[0] = 1;                                     // 1.
    for (const coin of money) {                    // 2. 화폐가 바깥
        for (let x = coin; x <= n; x++) {
            dp[x] = (dp[x] + dp[x - coin]) % MOD;
        }
    }
    return dp[n];
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [1, 2, 5]], expected: 4 },
    { input: [3, [2]], expected: 0 },
]);

// [추가 검증] 화폐마다 몇 개 쓸지 전부 정해 보는 느린 풀이와 랜덤 비교
function slowSolution(n, money) {
    const go = (i, left) => {
        if (i === money.length) return left === 0 ? 1 : 0;
        let ways = 0;
        for (let cnt = 0; cnt * money[i] <= left; cnt++) ways += go(i + 1, left - cnt * money[i]);
        return ways;
    };
    return go(0, n);
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const n = 1 + Math.floor(Math.random() * 30);
    const money = [...new Set(Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 10)))];
    if (solution(n, money) === slowSolution(n, money)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
