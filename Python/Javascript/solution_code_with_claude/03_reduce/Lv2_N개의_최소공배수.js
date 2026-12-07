/**
 * [프로그래머스 Lv.2] N개의 최소공배수
 * 관련 개념 : ../../01_basic/basic_reduce.js (reduce 로 "앞까지의 결과 + 다음 원소" 를 계속 합치기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "N개의 최소공배수" 검색
 *
 * [문제 요약]
 *  - 자연수 배열 arr 가 주어짐 (원소 최대 100, 길이 최대 15)
 *  - 모든 수의 최소공배수(LCM)를 반환
 *  - 결과는 32비트 정수 범위 안이라고 보장됨
 *
 * [입출력 예]
 *  arr              return
 *  [2, 6, 8, 14]    168
 *  [1, 2, 3]        6
 *
 * [풀이 아이디어]
 *  1. 두 수의 최대공약수(GCD) : 유클리드 호제법
 *     gcd(a, b) = gcd(b, a % b), b 가 0 이 되면 a 가 답
 *  2. 두 수의 최소공배수 : lcm(a, b) = a * b / gcd(a, b)
 *  3. 여러 수의 최소공배수 = 앞에서부터 두 개씩 차례로 lcm
 *     lcm(2, 6) = 6 → lcm(6, 8) = 24 → lcm(24, 14) = 168
 *  → 3번이 바로 reduce 가 하는 일 (누적값 = 지금까지의 lcm)
 *
 * [왜 이 방법?]
 *  - 1 부터 하나씩 올려가며 모두 나누어떨어지는지 확인하면 느리고 코드도 길다
 *  - reduce 는 "누적 결과와 다음 원소를 합치는 규칙"만 주면 끝까지 반복해 준다
 *
 * [시간복잡도] O(n × log(max)) (gcd 가 로그 시간)
 */

// 1. 최대공약수 (유클리드 호제법)
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// 2. 두 수의 최소공배수
const lcm = (a, b) => (a * b) / gcd(a, b);

function solution(arr) {
    // 3. 지금까지의 최소공배수(acc)와 다음 수(num)의 최소공배수를 계속 구하기
    return arr.reduce((acc, num) => lcm(acc, num), 1);
}

// [다른 풀이] gcd 를 while 문으로 (재귀가 낯설 때)
// function gcd(a, b) {
//     while (b !== 0) {
//         const rest = a % b;
//         a = b;
//         b = rest;
//     }
//     return a;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 6, 8, 14]], expected: 168 },
    { input: [[1, 2, 3]], expected: 6 },
    { input: [[7]], expected: 7 },
]);
