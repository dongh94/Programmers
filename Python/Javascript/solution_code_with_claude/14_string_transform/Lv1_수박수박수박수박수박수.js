/**
 * [프로그래머스 Lv.1] 수박수박수박수박수박수?
 * 관련 개념 : ../../01_basic/basic_string_transform.js (repeat 로 반복 문자열 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "수박수박수박수박수박수" 검색
 *
 * [문제 요약]
 *  - 자연수 n 이 주어짐
 *  - "수박수박수..." 처럼 "수", "박" 이 번갈아 나오는 길이 n 의 문자열을 반환
 *  - n 이 홀수면 "수" 로 끝나고, 짝수면 "박" 으로 끝남
 *
 * [입출력 예]
 *  n    return
 *  3    "수박수"
 *  4    "수박수박"
 *
 * [풀이 아이디어]
 *  1. "수박" 을 넉넉히 반복해서 길이 n 이상으로 만든다   (n=3 → "수박".repeat(2) = "수박수박")
 *  2. 앞에서 n 글자만 자른다                            ("수박수박".slice(0, 3) = "수박수")
 *
 * [왜 이 방법?]
 *  - 홀/짝을 if 로 나누지 않아도 됨
 *  - Math.ceil(n / 2) 번 반복하면 항상 길이 n 이상 (n 이 홀수여도 OK)
 *
 * [시간복잡도] O(n)
 */

function solution(n) {
    // 1. "수박" 을 n/2 올림 번 반복 → 길이 n 또는 n+1
    const longText = "수박".repeat(Math.ceil(n / 2));

    // 2. 딱 n 글자만
    return longText.slice(0, n);
}

// [다른 풀이] 인덱스가 짝수면 "수", 홀수면 "박"
// function solution(n) {
//     let answer = "";
//     for (let i = 0; i < n; i++) {
//         answer += i % 2 === 0 ? "수" : "박";
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [3], expected: "수박수" },
    { input: [4], expected: "수박수박" },
    { input: [1], expected: "수" },
]);
