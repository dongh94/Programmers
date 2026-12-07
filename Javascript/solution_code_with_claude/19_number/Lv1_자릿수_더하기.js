/**
 * [프로그래머스 Lv.1] 자릿수 더하기
 * 관련 개념 : ../../01_basic/basic_number.js (숫자 → 문자열 → 자릿수 배열 → 합)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "자릿수 더하기" 검색
 *
 * [문제 요약]
 *  - 자연수 N 의 각 자릿수를 모두 더한 값을 반환
 *  - N ≤ 100,000,000
 *
 * [입출력 예]
 *  N      answer
 *  123    6
 *  987    24
 *
 * [풀이 아이디어]
 *  1. String(n) 으로 문자열로 바꾼다          (123 → "123")
 *  2. split("") 으로 한 글자씩 나눈다          (["1", "2", "3"])
 *  3. Number 로 바꿔서 reduce 로 더한다        (1 + 2 + 3 = 6)
 *
 * [함정]
 *  - "1" + "2" 는 "12" (문자열 이어붙이기) → 더하기 전에 꼭 Number 변환
 *
 * [시간복잡도] O(자릿수)
 */

function solution(n) {
    // 1~2. 숫자를 한 자리씩 쪼갠 문자열 배열로
    const digits = String(n).split("");

    // 3. 숫자로 바꿔가며 합계
    return digits.reduce((sum, digit) => sum + Number(digit), 0);
}

// [다른 풀이] 문자열 변환 없이 % 10 / Math.floor(/ 10) 으로 한 자리씩 떼기
// function solution(n) {
//     let sum = 0;
//     while (n > 0) {
//         sum += n % 10;          // 마지막 자리
//         n = Math.floor(n / 10); // 마지막 자리 제거
//     }
//     return sum;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [123], expected: 6 },
    { input: [987], expected: 24 },
]);
