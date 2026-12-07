/**
 * [프로그래머스 Lv.1] 소수 찾기
 * 관련 개념 : ../../01_basic/basic_math.js (에라토스테네스의 체, √n 까지만 검사)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "소수 찾기" 검색 (Lv.1, 연습문제)
 *             ※ 같은 이름의 Lv.2 완전탐색 문제(숫자 카드 조합)와 다른 문제
 *
 * [문제 요약]
 *  - 1 부터 n 사이(n 포함)에 있는 소수의 개수를 반환
 *  - 2 ≤ n ≤ 1,000,000
 *  - 1 은 소수가 아님
 *
 * [입출력 예]
 *  n     result
 *  10    4        (2, 3, 5, 7)
 *  5     3        (2, 3, 5)
 *
 * [풀이 아이디어] 에라토스테네스의 체
 *  1. 0 ~ n 까지 "소수인가?" 표(isPrime)를 만들고 전부 true 로 시작 (0, 1 은 false)
 *  2. i = 2 부터 i * i ≤ n 까지:
 *     i 가 아직 소수로 남아 있으면 i 의 배수(i*i, i*i+i, …)를 전부 false 로 지움
 *  3. 끝까지 true 로 남은 칸의 개수가 답
 *
 * [왜 이 방법?]
 *  - 숫자마다 따로 "√k 까지 나눠보기"를 하면 대략 n × √n = 100만 × 1000 = 10억 번에 가까워
 *    시간초과가 날 수 있음 (특히 효율성 테스트)
 *  - 체는 "소수의 배수를 한 번에 지우는" 방식이라 O(n log log n) ≈ 거의 O(n)
 *  - 배수 지우기를 i * i 부터 시작하는 이유:
 *    i * 2, i * 3 … 같은 더 작은 배수는 이미 더 작은 소수(2, 3 …)가 지워 놨음
 *
 * [시간복잡도] O(n log log n)
 */

function solution(n) {
    // 1. 소수 표 (인덱스 = 숫자)
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = false;
    isPrime[1] = false;

    // 2. 소수의 배수 지우기
    for (let i = 2; i * i <= n; i++) {
        if (!isPrime[i]) continue; // 이미 지워진 수(합성수)는 건너뜀

        for (let multiple = i * i; multiple <= n; multiple += i) {
            isPrime[multiple] = false;
        }
    }

    // 3. 남은 true 개수 세기
    return isPrime.filter(Boolean).length;
}

// [다른 풀이] 숫자마다 √k 까지 나눠보기 - 이해는 쉽지만 n 이 크면 느림 (효율성 시간초과 위험)
// function solution(n) {
//     const isPrimeNumber = k => {
//         for (let d = 2; d * d <= k; d++) {
//             if (k % d === 0) return false;
//         }
//         return true;
//     };
//     let count = 0;
//     for (let k = 2; k <= n; k++) {
//         if (isPrimeNumber(k)) count++;
//     }
//     return count;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10], expected: 4 },
    { input: [5], expected: 3 },
    { input: [2], expected: 1 },
    { input: [100], expected: 25 },
]);
