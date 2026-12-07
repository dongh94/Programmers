/**
 * [프로그래머스 Lv.1] 최대공약수와 최소공배수
 * 관련 개념 : ../../01_basic/basic_math.js (유클리드 호제법 GCD, LCM = a * b / GCD)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "최대공약수와 최소공배수" 검색
 *
 * [문제 요약]
 *  - 두 자연수 n, m 이 주어짐 (1 ≤ n, m ≤ 1,000,000)
 *  - [최대공약수, 최소공배수] 배열을 반환
 *
 * [입출력 예]
 *  n    m     return
 *  3    12    [3, 12]
 *  2    5     [1, 10]
 *
 * [풀이 아이디어]
 *  1. 유클리드 호제법으로 최대공약수(GCD)
 *     gcd(a, b) = gcd(b, a % b), b 가 0 이 되면 a 가 답
 *     (gcd(12, 3) → gcd(3, 0) → 3)
 *  2. 최소공배수(LCM) = n * m / GCD
 *
 * [왜 이 방법?]
 *  - 1 부터 min(n, m) 까지 나눠보는 방법도 되지만 O(n)
 *  - 호제법은 나머지가 빠르게 줄어들어 O(log n)
 *
 * [시간복잡도] O(log(min(n, m)))
 */

function gcd(a, b) {
    // b 가 0 이 될 때까지 (a, b) → (b, a % b)
    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

function solution(n, m) {
    // 1. 최대공약수
    const g = gcd(n, m);

    // 2. 최소공배수 = 두 수의 곱 / 최대공약수
    const l = (n * m) / g;

    return [g, l];
}

// [다른 풀이] 재귀로 쓴 호제법 (한 줄)
// const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [3, 12], expected: [3, 12] },
    { input: [2, 5], expected: [1, 10] },
    { input: [12, 18], expected: [6, 36] },
]);
