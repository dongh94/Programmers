/**
 * [프로그래머스 Lv.1] x만큼 간격이 있는 n개의 숫자
 * 관련 개념 : ../../01_basic/basic_array_create.js (Array.from({ length: n }, (_, i) => ...) 로 규칙 있는 배열 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "x만큼 간격이 있는 n개의 숫자" 검색
 *
 * [문제 요약]
 *  - 정수 x 와 자연수 n 이 주어짐
 *  - x 부터 시작해서 x 씩 커지는 수를 n 개 담은 배열을 반환  → [x, 2x, 3x, ..., nx]
 *  - x 는 음수나 0 일 수도 있음 (그래도 규칙은 똑같이 "x 의 배수")
 *
 * [입출력 예]
 *  x    n    return
 *  2    5    [2, 4, 6, 8, 10]
 *  4    3    [4, 8, 12]
 *  -4   2    [-4, -8]
 *
 * [풀이 아이디어]
 *  1. 길이가 n 인 배열을 Array.from 으로 만든다
 *  2. i 번째 칸(0부터 시작)에는 x * (i + 1) 을 넣는다
 *
 * [왜 이 방법?]
 *  - "길이가 정해진 + 칸마다 규칙이 있는" 배열은 Array.from 의 두 번째 인자(만드는 함수)가 딱 맞음
 *  - for 문 + push 로도 되지만, 배열 생성과 값 채우기가 한 줄에 보여서 읽기 쉬움
 *
 * [시간복잡도] O(n)
 */

function solution(x, n) {
    // 길이 n 짜리 배열, i 번째 칸 = x * (i + 1)
    return Array.from({ length: n }, (_, i) => x * (i + 1));
}

// [다른 풀이] for 문 + push
// function solution(x, n) {
//     const answer = [];
//     for (let i = 1; i <= n; i++) {
//         answer.push(x * i);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [2, 5], expected: [2, 4, 6, 8, 10] },
    { input: [4, 3], expected: [4, 8, 12] },
    { input: [-4, 2], expected: [-4, -8] },
    { input: [0, 3], expected: [0, 0, 0] }, // x 가 0 이면 전부 0
]);
