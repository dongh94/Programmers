/**
 * [프로그래머스 Lv.0] 모음 제거
 * 관련 개념 : ../../01_basic/basic_string_transform.js (정규식 g 로 특정 문자 전부 제거)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "모음 제거" 검색
 *
 * [문제 요약]
 *  - 영어 소문자와 공백으로 된 문자열 my_string 이 주어짐
 *  - 모음(a, e, i, o, u)을 전부 빼고 남은 문자열을 반환
 *  - 공백은 모음이 아니므로 그대로 남김
 *
 * [입출력 예]
 *  my_string              return
 *  "bus"                  "bs"
 *  "nice to meet you"     "nc t mt y"
 *
 * [풀이 아이디어]
 *  1. 정규식 /[aeiou]/g 로 "모음 중 아무거나" 를 전부 찾는다
 *  2. replace 로 빈 문자열 "" 로 바꾸면 = 삭제
 *
 * [함정]
 *  - 정규식에 g 를 빼면 첫 번째 모음 하나만 지워짐 ("bus" 는 통과해도 두 번째 예제에서 틀림)
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    // [aeiou] = 이 다섯 글자 중 하나, g = 전부
    return my_string.replace(/[aeiou]/g, "");
}

// [다른 풀이] 한 글자씩 쪼개서 모음이 아닌 것만 남기기
// function solution(my_string) {
//     return my_string
//         .split("")
//         .filter(ch => !"aeiou".includes(ch))
//         .join("");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["bus"], expected: "bs" },
    { input: ["nice to meet you"], expected: "nc t mt y" },
    { input: ["aeiou"], expected: "" },
]);
