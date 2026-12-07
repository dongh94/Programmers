/**
 * [프로그래머스 Lv.0] 대문자와 소문자
 * 관련 개념 : ../../01_basic/basic_string_transform.js (대소문자 뒤집기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "대문자와 소문자" 검색
 *
 * [문제 요약]
 *  - 영어 대소문자로만 된 문자열 my_string 이 주어짐
 *  - 대문자는 소문자로, 소문자는 대문자로 바꾼 문자열을 반환
 *
 * [입출력 예]
 *  my_string       return
 *  "cccCCC"        "CCCccc"
 *  "abCdEfghIJ"    "ABcDeFGHij"
 *
 * [풀이 아이디어]
 *  1. 한 글자씩 쪼갠다
 *  2. "이 글자가 대문자인가?" = 대문자로 바꿔도 그대로인가? (ch === ch.toUpperCase())
 *  3. 대문자면 toLowerCase, 아니면 toUpperCase
 *  4. 다시 붙인다
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    return my_string
        .split("")
        .map(ch => {
            // 대문자로 바꿔도 같다 = 원래 대문자
            const isUpper = ch === ch.toUpperCase();
            return isUpper ? ch.toLowerCase() : ch.toUpperCase();
        })
        .join("");
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["cccCCC"], expected: "CCCccc" },
    { input: ["abCdEfghIJ"], expected: "ABcDeFGHij" },
]);
