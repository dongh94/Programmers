/**
 * [프로그래머스 Lv.0] 숨어있는 숫자의 덧셈 (2)
 * 관련 개념 : ../../01_basic/basic_string_search.js (match + 정규식 /\d+/g 로 숫자 덩어리 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "숨어있는 숫자의 덧셈 (2)" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - 영어 대소문자와 숫자가 섞인 문자열 my_string 이 주어짐
 *  - 숫자가 연속해서 붙어 있으면 하나의 수로 봄  ("34" → 34, 3 + 4 가 아님)
 *  - 문자열 안의 그런 자연수들을 모두 더한 값을 반환
 *  - 숫자가 하나도 없으면 0
 *
 * [입출력 예]
 *  my_string          result
 *  "aAb1B2cC34oOp"    37      (1 + 2 + 34)
 *  "1a2b3c4d123Z"     133     (1 + 2 + 3 + 4 + 123)
 *
 * [풀이 아이디어]
 *  1. my_string.match(/\d+/g) → 연속된 숫자 덩어리를 전부 배열로   ["1", "2", "34"]
 *       \d = 숫자 한 글자, + = 1개 이상 연속, g = 전부 찾기
 *  2. 숫자가 없으면 match 는 null 을 돌려주므로 || [] 로 빈 배열 처리
 *  3. reduce 로 Number 변환하며 더하기
 *
 * [함정]
 *  - match 결과가 null 일 때 바로 .reduce 하면 에러 → 꼭 || [] 처리
 *  - 결과 원소는 문자열이라 Number() 없이 더하면 "1" + "2" = "12" 처럼 이어 붙음
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    // 1~2. 숫자 덩어리 배열 (없으면 빈 배열)
    const numbers = my_string.match(/\d+/g) || [];

    // 3. 숫자로 바꿔서 합치기
    return numbers.reduce((sum, n) => sum + Number(n), 0);
}

// [다른 풀이] 영문자를 전부 공백으로 바꾼 뒤 split
// function solution(my_string) {
//     return my_string
//         .replace(/[a-zA-Z]/g, " ")
//         .split(" ")
//         .reduce((sum, n) => sum + Number(n), 0); // 빈 문자열 "" 은 Number("") = 0 이라 괜찮음
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["aAb1B2cC34oOp"], expected: 37 },
    { input: ["1a2b3c4d123Z"], expected: 133 },
    { input: ["abcXYZ"], expected: 0 }, // 숫자 없음 → match 가 null
]);
