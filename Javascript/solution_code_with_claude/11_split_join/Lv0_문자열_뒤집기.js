/**
 * [프로그래머스 Lv.0] 문자열 뒤집기
 * 관련 개념 : ../../01_basic/basic_split_join.js (split("") → reverse() → join("") 3단 콤보)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 뒤집기" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - 문자열 my_string 이 주어지면, 글자 순서를 거꾸로 뒤집은 문자열을 반환
 *
 * [입출력 예]
 *  my_string    return
 *  "jaron"      "noraj"
 *  "bread"      "daerb"
 *
 * [풀이 아이디어]
 *  1. split("") 으로 글자 하나하나를 배열로 쪼갠다     "abc" → ["a","b","c"]
 *  2. reverse() 로 배열 순서를 뒤집는다                 → ["c","b","a"]
 *  3. join("") 으로 다시 이어 붙인다                    → "cba"
 *
 * [왜 이 방법?]
 *  - 문자열에는 reverse() 가 없음! 배열에만 있으므로 "배열로 바꿨다가 → 다시 문자열로"
 *  - 문자열 뒤집기의 가장 대표적인 패턴이라 통째로 외워두면 좋음
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    return my_string
        .split("")   // 1. 글자 배열로
        .reverse()   // 2. 순서 뒤집기
        .join("");   // 3. 다시 문자열로
}

// [다른 풀이] 뒤에서부터 한 글자씩 붙이기
// function solution(my_string) {
//     let answer = "";
//     for (let i = my_string.length - 1; i >= 0; i--) {
//         answer += my_string[i];
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["jaron"], expected: "noraj" },
    { input: ["bread"], expected: "daerb" },
]);
