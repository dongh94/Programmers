/**
 * [프로그래머스 Lv.0] 피자 나눠 먹기 (2)
 * 관련 개념 : ../../01_basic/basic_math.js (최대공약수 GCD / 최소공배수 LCM)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "피자 나눠 먹기 (2)" 검색
 *
 * [문제 요약]
 *  - 피자 한 판은 6조각
 *  - n 명이 "남는 조각 없이 모두 같은 수만큼" 먹으려면 최소 몇 판을 시켜야 하는지 반환
 *  - 1 ≤ n ≤ 100
 *
 * [입출력 예]
 *  n     result
 *  6     1
 *  10    5
 *  4     2
 *
 * [풀이 아이디어]
 *  1. 전체 조각 수는 6 의 배수이면서 n 의 배수여야 함
 *  2. 그런 수 중 가장 작은 것 = LCM(6, n)
 *  3. 판 수 = LCM(6, n) / 6
 *     (n = 10 → LCM = 30 → 30 / 6 = 5판)
 *
 * [왜 이 방법?]
 *  - "두 수의 공통 배수 중 가장 작은 것" = 최소공배수
 *  - LCM(a, b) = a * b / GCD(a, b), GCD 는 유클리드 호제법으로 빠르게 구함
 *
 * [시간복잡도] O(log n) (유클리드 호제법)
 */

// 유클리드 호제법: b 가 0 이 될 때까지 (a, b) → (b, a % b)
function gcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

function solution(n) {
    const SLICES_PER_PIZZA = 6;

    // 1. 6 과 n 의 최소공배수 = 남김없이 나눠지는 최소 조각 수
    const lcm = (SLICES_PER_PIZZA * n) / gcd(SLICES_PER_PIZZA, n);

    // 2. 조각 수를 판 수로 바꾸기
    return lcm / SLICES_PER_PIZZA;
}

// [다른 풀이] 1판부터 하나씩 늘려가며 나눠떨어지는지 직접 확인 (n ≤ 100 이라 충분히 빠름)
// function solution(n) {
//     let pizza = 1;
//     while ((pizza * 6) % n !== 0) pizza++;
//     return pizza;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6], expected: 1 },
    { input: [10], expected: 5 },
    { input: [4], expected: 2 },
    { input: [7], expected: 7 },
]);
