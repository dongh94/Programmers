/**
 * [프로그래머스 Lv.0] 중복된 문자 제거
 * 관련 개념 : ../../01_basic/basic_set.js (문자열 중복 문자 제거 - Set 은 삽입 순서 유지)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "중복된 문자 제거" 검색
 *
 * [문제 요약]
 *  - 문자열 my_string 이 주어짐 (대소문자, 공백 포함 가능)
 *  - 같은 문자가 여러 번 나오면 "처음 나온 것 하나만" 남기고 나머지는 지움
 *  - 대문자와 소문자는 서로 다른 문자, 공백도 하나의 문자로 취급
 *
 * [입출력 예]
 *  my_string              return
 *  "people"               "peol"
 *  "We are the world"     "We arthwold"
 *
 * [풀이 아이디어]
 *  1. new Set(문자열) → 글자 단위로 중복이 빠진 Set (넣은 순서 그대로 유지됨)
 *  2. [...set] 으로 배열로 펼친 뒤 join("")
 *
 * [왜 이 방법?]
 *  - Set 은 "처음 들어온 순서" 를 기억하므로 "처음 나온 것만 남기기" 와 딱 맞음
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    // 1. 중복 글자 제거 (순서 유지)
    const unique = new Set(my_string);

    // 2. 다시 문자열로
    return [...unique].join("");
}

// [다른 풀이] filter + indexOf - "처음 나온 위치가 지금 위치" 인 글자만 남김
// function solution(my_string) {
//     return my_string
//         .split("")
//         .filter((ch, i) => my_string.indexOf(ch) === i)
//         .join("");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["people"], expected: "peol" },
    { input: ["We are the world"], expected: "We arthwold" },
]);
