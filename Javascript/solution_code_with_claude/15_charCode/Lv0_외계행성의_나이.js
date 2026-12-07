/**
 * [프로그래머스 Lv.0] 외계행성의 나이
 * 관련 개념 : ../../01_basic/basic_charCode.js (숫자 → 알파벳: String.fromCharCode(97 + 숫자))
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "외계행성의 나이" 검색
 *
 * [문제 요약]
 *  - 정수 age 가 주어짐
 *  - 외계 행성에서는 숫자 0 ~ 9 대신 알파벳 a ~ j 를 씀 (0→a, 1→b, ..., 9→j)
 *  - age 의 각 자릿수를 알파벳으로 바꾼 문자열을 반환
 *
 * [입출력 예]
 *  age    return
 *  23     "cd"
 *  51     "fb"
 *  100    "baa"
 *
 * [풀이 아이디어]
 *  1. age 를 문자열로 바꿔 한 자리씩 쪼갠다          (23 → ["2", "3"])
 *  2. 'a' 의 코드 97 에 자릿수를 더해 문자로 바꾼다   (97 + 2 = 99 → "c")
 *  3. 다시 붙인다
 *
 * [시간복잡도] O(자릿수)
 */

function solution(age) {
    return String(age)
        .split("")
        .map(digit => String.fromCharCode(97 + Number(digit))) // 97 = "a".charCodeAt(0)
        .join("");
}

// [다른 풀이] 알파벳 문자열에서 인덱스로 꺼내기 (charCode 없이)
// function solution(age) {
//     const letters = "abcdefghij";
//     return String(age).split("").map(digit => letters[digit]).join("");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [23], expected: "cd" },
    { input: [51], expected: "fb" },
    { input: [100], expected: "baa" },
]);
