/**
 * [프로그래머스 Lv.3] N으로 표현  (코딩테스트 고득점 Kit - 동적계획법(Dynamic Programming))
 * 관련 개념 : ../../03_algo/algo_dp.js (dp 칸에 "숫자 하나" 대신 "만들 수 있는 값들의 Set")
 *             ../../01_basic/basic_set.js
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "N으로 표현" 검색
 *
 * [문제 요약]
 *  - 숫자 N 과 사칙연산(+, -, ×, ÷ 나머지 버림), 괄호만으로 number 를 만들 때
 *    N 을 사용하는 최소 횟수 반환. 최솟값이 8 보다 크면 -1
 *  - N 을 이어 붙인 수(55, 555)도 사용 가능
 *
 * [입출력 예]
 *  N   number   return
 *  5   12       4      ← 55 / 5 + 5 / 5 = 12 (5 를 4 번)
 *  2   11       3      ← 22 / 2 = 11
 *
 * [풀이 아이디어]
 *  1. dp[k] = N 을 정확히 k 번 써서 만들 수 있는 값들의 Set
 *  2. dp[k] 에는
 *     - N 을 k 번 이어 붙인 수 (5, 55, 555 …)
 *     - i + j = k 인 모든 (i, j) 에 대해, dp[i] 의 값 a 와 dp[j] 의 값 b 로 a + b, a - b, a × b, a ÷ b
 *  3. k = 1 부터 8 까지 만들면서 number 가 들어 있으면 k 반환
 *
 * [함정]
 *  - 나눗셈은 b ≠ 0 일 때만, 결과는 정수 부분 (Math.trunc)
 *  - a - b 와 b - a 는 다름 → (i, j) 와 (j, i) 를 둘 다 돌면 자동으로 처리됨
 *  - 괄호를 따로 생각할 필요 없음: "작은 덩어리 둘을 합친다"가 이미 괄호 역할
 *
 * [시간복잡도] 각 Set 크기에 따라 다르지만 k ≤ 8 이라 충분히 빠름
 */

function solution(N, number) {
    const dp = [null];                                     // dp[0] 은 안 씀
    for (let k = 1; k <= 8; k++) {
        const made = new Set([Number(String(N).repeat(k))]); // 2. 이어 붙인 수
        for (let i = 1; i < k; i++) {
            const j = k - i;
            for (const a of dp[i]) {
                for (const b of dp[j]) {
                    made.add(a + b);
                    made.add(a - b);
                    made.add(a * b);
                    if (b !== 0) made.add(Math.trunc(a / b));
                }
            }
        }
        if (made.has(number)) return k;                    // 3.
        dp.push(made);                                     // 1.
    }
    return -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, 12], expected: 4 },
    { input: [2, 11], expected: 3 },
    { input: [5, 5], expected: 1 },
    { input: [5, 55], expected: 2 },
]);
