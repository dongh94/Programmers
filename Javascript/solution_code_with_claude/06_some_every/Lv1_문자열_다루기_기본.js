/**
 * [프로그래머스 Lv.1] 문자열 다루기 기본
 * 관련 개념 : ../../01_basic/basic_some_every.js (every 로 "모든 글자가 숫자인가?" 검사)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 다루기 기본" 검색
 *
 * [문제 요약]
 *  - 문자열 s 가 주어짐
 *  - 길이가 4 또는 6 이고, 모든 글자가 숫자(0~9)이면 true, 아니면 false
 *
 * [입출력 예]
 *  s         return
 *  "a234"    false
 *  "1234"    true
 *
 * [풀이 아이디어]
 *  1. 길이가 4 도 6 도 아니면 바로 false
 *  2. 글자 배열로 바꾼 뒤 every 로 "전부 '0' ~ '9' 사이인가?" 확인
 *
 * [함정]
 *  - !isNaN(s) 나 Number(s) 로 검사하면 안 됨
 *    "1e22" (지수 표기), " 123" (공백), "0x1F" (16진수) 같은 것도 숫자로 통과돼버림
 *  - 그래서 "글자 하나하나가 숫자인지" 를 직접 확인하는 게 안전
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    // 1. 길이 조건
    if (s.length !== 4 && s.length !== 6) return false;

    // 2. 모든 글자가 '0' ~ '9' 인가? (문자열끼리 비교 = 문자 코드 비교)
    return s.split("").every(ch => ch >= "0" && ch <= "9");
}

// [다른 풀이] 정규식 - ^ 와 $ 로 "처음부터 끝까지" 숫자 4개 또는 6개
// function solution(s) {
//     return /^(\d{4}|\d{6})$/.test(s);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["a234"], expected: false },
    { input: ["1234"], expected: true },
    { input: ["1e22"], expected: false },
    { input: ["12345"], expected: false },
]);
