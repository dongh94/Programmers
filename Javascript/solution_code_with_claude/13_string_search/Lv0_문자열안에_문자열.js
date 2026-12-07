/**
 * [프로그래머스 Lv.0] 문자열안에 문자열
 * 관련 개념 : ../../01_basic/basic_string_search.js (includes 로 포함 여부 확인)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열안에 문자열" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - 문자열 str1, str2 가 주어짐
 *  - str1 안에 str2 가 (연속된 그대로) 들어 있으면 1, 없으면 2 를 반환
 *  - 대소문자는 구분함
 *
 * [입출력 예]
 *  str1                        str2      result
 *  "ab6CDE443fgh22iJKlmn1o"    "6CD"     1
 *  "ppprrrogrammers"           "pppp"    2
 *  "AbcAbcA"                   "AAA"     2
 *
 * [풀이 아이디어]
 *  1. str1.includes(str2) 로 포함 여부 확인 (true / false)
 *  2. true 면 1, false 면 2
 *
 * [함정]
 *  - 반환값이 true/false 가 아니라 1/2 라는 점
 *  - "AAA" 처럼 글자가 흩어져서 들어 있는 건 포함이 아님 (연속돼야 함)
 *
 * [시간복잡도] O(n × m)
 */

function solution(str1, str2) {
    // 들어 있으면 1, 없으면 2
    return str1.includes(str2) ? 1 : 2;
}

// [다른 풀이] indexOf 는 못 찾으면 -1
// function solution(str1, str2) {
//     return str1.indexOf(str2) !== -1 ? 1 : 2;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["ab6CDE443fgh22iJKlmn1o", "6CD"], expected: 1 },
    { input: ["ppprrrogrammers", "pppp"], expected: 2 },
    { input: ["AbcAbcA", "AAA"], expected: 2 },
]);
