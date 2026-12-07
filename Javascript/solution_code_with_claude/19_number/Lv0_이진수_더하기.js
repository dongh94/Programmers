/**
 * [프로그래머스 Lv.0] 이진수 더하기
 * 관련 개념 : ../../01_basic/basic_number.js (parseInt(str, 2) 로 2진수 → 10진수, toString(2) 로 10진수 → 2진수)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "이진수 더하기" 검색
 *
 * [문제 요약]
 *  - 이진수를 나타내는 문자열 bin1, bin2 가 주어짐
 *  - 두 이진수의 합을 "이진수 문자열"로 반환
 *  - 각 문자열 길이는 1 ~ 10, "0" 이 아니면 0 으로 시작하지 않음
 *
 * [입출력 예]
 *  bin1      bin2      result
 *  "10"      "11"      "101"
 *  "1001"    "1111"    "11000"
 *
 * [풀이 아이디어]
 *  1. parseInt(bin, 2) 로 두 문자열을 10진수 숫자로 바꾼다   ("10" → 2, "11" → 3)
 *  2. 더한다                                                  (2 + 3 = 5)
 *  3. toString(2) 로 다시 2진수 문자열로                      (5 → "101")
 *
 * [왜 이 방법?]
 *  - 길이가 최대 10 이라 숫자로 바꿔도 범위 걱정이 없음
 *  - 직접 자리올림(carry)을 구현하는 것보다 훨씬 짧고 실수가 적음
 *
 * [시간복잡도] O(L) (L = 문자열 길이)
 */

function solution(bin1, bin2) {
    // 1. 2진수 문자열 → 10진수 숫자
    const num1 = parseInt(bin1, 2);
    const num2 = parseInt(bin2, 2);

    // 2~3. 더한 뒤 다시 2진수 문자열로
    return (num1 + num2).toString(2);
}

// [다른 풀이] 끝자리부터 직접 더하며 자리올림(carry) 처리 - 길이가 아주 길 때 쓰는 방식
// function solution(bin1, bin2) {
//     let i = bin1.length - 1;
//     let j = bin2.length - 1;
//     let carry = 0;
//     let result = "";
//     while (i >= 0 || j >= 0 || carry) {
//         const sum = (i >= 0 ? Number(bin1[i--]) : 0) + (j >= 0 ? Number(bin2[j--]) : 0) + carry;
//         result = (sum % 2) + result;
//         carry = Math.floor(sum / 2);
//     }
//     return result || "0";
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["10", "11"], expected: "101" },
    { input: ["1001", "1111"], expected: "11000" },
    { input: ["0", "0"], expected: "0" },
]);
