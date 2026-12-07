/**
 * [프로그래머스 Lv.0] 문자 반복 출력
 * 관련 개념 : ../../01_basic/basic_string_transform.js (repeat 로 문자 반복)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자 반복 출력" 검색
 *
 * [문제 요약]
 *  - 문자열 my_string 과 정수 n 이 주어짐
 *  - 각 글자를 n 번씩 이어 붙인 문자열을 반환 (글자 순서는 그대로)
 *
 * [입출력 예]
 *  my_string    n    return
 *  "hello"      3    "hhheeellllllooo"
 *
 * [풀이 아이디어]
 *  1. 문자열을 한 글자씩 배열로 쪼갠다          ("hello" → ["h","e","l","l","o"])
 *  2. 각 글자를 repeat(n) 으로 늘린다           (["hhh","eee","lll","lll","ooo"])
 *  3. join("") 으로 다시 붙인다
 *
 * [함정]
 *  - my_string.repeat(n) 은 "hellohellohello" 가 됨 → 글자 "각각"을 반복해야 함
 *
 * [시간복잡도] O(길이 × n)
 */

function solution(my_string, n) {
    return my_string
        .split("")                // 1. 한 글자씩
        .map(ch => ch.repeat(n))  // 2. 글자마다 n 번 반복
        .join("");                // 3. 다시 하나로
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["hello", 3], expected: "hhheeellllllooo" },
    { input: ["ab", 1], expected: "ab" },
]);
