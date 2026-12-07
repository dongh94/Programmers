/**
 * [프로그래머스 Lv.0] 배열 원소의 길이
 * 관련 개념 : ../../01_basic/basic_map.js (map 으로 원소를 다른 값(길이)으로 바꾸기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열 원소의 길이" 검색
 *
 * [문제 요약]
 *  - 문자열 배열 strlist 가 주어짐
 *  - 각 문자열의 길이를 같은 순서로 담은 배열을 반환
 *  - 문장부호(!, .)도 한 글자로 센다
 *
 * [입출력 예]
 *  strlist                          return
 *  ["We", "are", "the", "world!"]   [2, 3, 3, 6]
 *  ["I", "Love", "Programmers."]    [1, 4, 12]
 *
 * [풀이 아이디어]
 *  1. 문자열 하나 → 숫자 하나 로 "변환"만 하면 됨 → map
 *  2. 각 문자열 str 을 str.length 로 바꾼다
 *
 * [왜 이 방법?]
 *  - map 은 결과 타입이 달라져도 된다 (문자열 배열 → 숫자 배열)
 *
 * [시간복잡도] O(n)
 */

function solution(strlist) {
    // 1. 각 문자열을 그 길이로 바꾼 새 배열 반환
    return strlist.map(str => str.length);
}

// [다른 풀이] 구조 분해로 length 만 꺼내기 - 같은 동작, 문법 연습용
// function solution(strlist) {
//     return strlist.map(({ length }) => length);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["We", "are", "the", "world!"]], expected: [2, 3, 3, 6] },
    { input: [["I", "Love", "Programmers."]], expected: [1, 4, 12] },
]);
