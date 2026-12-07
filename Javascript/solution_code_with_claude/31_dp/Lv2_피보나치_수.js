/**
 * [프로그래머스 Lv.2] 피보나치 수
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 1 - 재귀 vs 메모 vs 표)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "피보나치 수" 검색
 *
 * [문제 요약]
 *  - F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2)
 *  - n 번째 피보나치 수를 1234567 로 나눈 나머지 반환. n 최대 100,000
 *
 * [입출력 예]
 *  n   return
 *  3   2
 *  5   5
 *
 * [풀이 아이디어]
 *  1. dp[i] = F(i) % 1234567
 *  2. dp[i] = (dp[i - 1] + dp[i - 2]) % 1234567   ← 더할 때마다 나머지
 *  3. 사실 직전 두 값만 있으면 되니 변수 두 개로 충분 (배열 없이)
 *
 * [함정]
 *  - 그냥 재귀는 호출 수가 2ⁿ 에 가깝게 늘어남 → n = 40 만 넘어도 느림
 *  - 재귀 + 메모도 n = 10 만이면 스택 오버플로 → 반복문
 *  - 마지막에만 % 하면 F(100000) 은 2 만 자리가 넘는 수 → Number 로 표현 불가
 *
 * [시간복잡도] O(n)
 */

function solution(n) {
    const MOD = 1234567;
    let prev = 0; // F(i - 2)
    let cur = 1;  // F(i - 1)
    for (let i = 2; i <= n; i++) {
        [prev, cur] = [cur, (prev + cur) % MOD]; // 2.
    }
    return n === 0 ? 0 : cur;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [3], expected: 2 },
    { input: [5], expected: 5 },
    { input: [10], expected: 55 },
]);
