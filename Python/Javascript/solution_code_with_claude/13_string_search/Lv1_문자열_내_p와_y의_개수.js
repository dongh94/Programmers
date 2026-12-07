/**
 * [프로그래머스 Lv.1] 문자열 내 p와 y의 개수
 * 관련 개념 : ../../01_basic/basic_string_search.js (toLowerCase 로 대소문자 통일 + 글자 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 내 p와 y의 개수" 검색
 *
 * [문제 요약]
 *  - 영문자로 된 문자열 s 가 주어짐
 *  - 대소문자 상관없이 'p' 의 개수와 'y' 의 개수가 같으면 true, 다르면 false
 *  - 둘 다 하나도 없으면 (0 === 0 이므로) true
 *
 * [입출력 예]
 *  s            answer
 *  "pPoooyY"    true
 *  "Pyy"        false
 *
 * [풀이 아이디어]
 *  1. s.toLowerCase() 로 전부 소문자로 바꾼다 → "P" 와 "p" 를 같은 글자로 셀 수 있음
 *  2. split("p").length - 1  =  "p" 의 개수
 *       "apple".split("p") → ["a", "", "le"] (3조각) → p 는 2개
 *     같은 방법으로 "y" 개수
 *  3. 두 개수가 같은지 비교
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    // 1. 대소문자 통일
    const lower = s.toLowerCase();

    // 2. "구분자로 자르면 조각 수 = 구분자 수 + 1"
    const pCount = lower.split("p").length - 1;
    const yCount = lower.split("y").length - 1;

    // 3. 개수가 같은가?
    return pCount === yCount;
}

// [다른 풀이] 정규식 match 로 개수 세기 (i = 대소문자 무시, 없으면 null 이라 || [])
// function solution(s) {
//     const pCount = (s.match(/p/gi) || []).length;
//     const yCount = (s.match(/y/gi) || []).length;
//     return pCount === yCount;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["pPoooyY"], expected: true },
    { input: ["Pyy"], expected: false },
    { input: ["abc"], expected: true }, // 둘 다 0개 → true
]);
