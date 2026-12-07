/**
 * [프로그래머스 Lv.1] 핸드폰 번호 가리기
 * 관련 개념 : ../../01_basic/basic_string_slice.js (slice(-4) 로 뒤에서 4글자 자르기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "핸드폰 번호 가리기" 검색
 *
 * [문제 요약]
 *  - 숫자로만 된 전화번호 문자열 phone_number 가 주어짐 (길이 4 ~ 20)
 *  - 뒤 4자리만 남기고 나머지는 전부 "*" 로 바꾼 문자열을 반환
 *
 * [입출력 예]
 *  phone_number     return
 *  "01033334444"    "*******4444"
 *  "027778888"      "*****8888"
 *
 * [풀이 아이디어]
 *  1. 뒤 4자리 = phone_number.slice(-4)    (음수 인덱스 = 뒤에서부터)
 *  2. 가릴 개수 = 전체 길이 - 4
 *  3. "*".repeat(가릴 개수) + 뒤 4자리
 *
 * [시간복잡도] O(n)
 */

function solution(phone_number) {
    // 1. 보여줄 뒤 4자리
    const lastFour = phone_number.slice(-4);

    // 2~3. 앞부분은 "*" 로 채우기
    return "*".repeat(phone_number.length - 4) + lastFour;
}

// [다른 풀이] padStart: 뒤 4자리를 원래 길이가 될 때까지 앞쪽을 "*" 로 채움
// function solution(phone_number) {
//     return phone_number.slice(-4).padStart(phone_number.length, "*");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["01033334444"], expected: "*******4444" },
    { input: ["027778888"], expected: "*****8888" },
    { input: ["1234"], expected: "1234" }, // 딱 4자리면 가릴 게 없음
]);
