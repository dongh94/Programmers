/**
 * [프로그래머스 Lv.1] 3진법 뒤집기
 * 관련 개념 : ../../01_basic/basic_number.js (toString(3) 로 10진수 → 3진수, parseInt(str, 3) 으로 3진수 → 10진수)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "3진법 뒤집기" 검색
 *
 * [문제 요약]
 *  - 자연수 n 을 3진법으로 바꾼 뒤, 그 3진수 문자열을 앞뒤로 뒤집음
 *  - 뒤집은 3진수를 다시 10진법으로 바꾼 값을 반환
 *  - 1 ≤ n ≤ 100,000,000
 *
 * [입출력 예]
 *  n      result
 *  45     7       (45 → "1200" → 뒤집기 "0021" → 7)
 *  125    229     (125 → "11122" → 뒤집기 "22111" → 229)
 *
 * [풀이 아이디어]
 *  1. n.toString(3)              → 3진수 문자열
 *  2. split("").reverse().join("") → 문자열 뒤집기
 *  3. parseInt(뒤집은 문자열, 3) → 10진수
 *     ("0021" 처럼 앞에 0 이 있어도 parseInt 는 잘 처리함)
 *
 * [시간복잡도] O(log₃ n)
 */

function solution(n) {
    // 1. 10진수 → 3진수 문자열
    const ternary = n.toString(3);

    // 2. 문자열 뒤집기 (문자열엔 reverse 가 없어서 배열로 바꿨다가 다시 합침)
    const reversed = ternary.split("").reverse().join("");

    // 3. 3진수 문자열 → 10진수
    return parseInt(reversed, 3);
}

// [다른 풀이] 진법 변환을 직접 구현: 3으로 나눈 나머지를 앞에서부터 모으면 이미 "뒤집힌" 순서
// function solution(n) {
//     const digits = [];
//     while (n > 0) {
//         digits.push(n % 3);     // 1의 자리부터 나옴 = 뒤집힌 순서
//         n = Math.floor(n / 3);
//     }
//     return digits.reduce((acc, d) => acc * 3 + d, 0);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [45], expected: 7 },
    { input: [125], expected: 229 },
]);
