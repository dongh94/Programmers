/**
 * [프로그래머스 Lv.0] 짝수는 싫어요
 * 관련 개념 : ../../01_basic/basic_filter.js (1~n 배열을 만든 뒤 filter 로 홀수만 남기기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "짝수는 싫어요" 검색
 *
 * [문제 요약]
 *  - 정수 n 이 주어짐
 *  - 1 이상 n 이하의 홀수를 작은 것부터 순서대로 담은 배열을 반환
 *
 * [입출력 예]
 *  n     return
 *  10    [1, 3, 5, 7, 9]
 *  15    [1, 3, 5, 7, 9, 11, 13, 15]
 *
 * [풀이 아이디어]
 *  1. Array.from 으로 [1, 2, 3, ..., n] 배열을 만든다
 *  2. filter 로 2 로 나눈 나머지가 1 인 것(홀수)만 남긴다
 *  → 1 부터 차례로 만들었으니 이미 오름차순
 *
 * [왜 이 방법?]
 *  - "전체 후보를 만든 뒤 조건으로 거르기" 는 filter 의 기본 사용법
 *  - Array.from({ length: n }, (_, i) => i + 1) 는 1~n 배열 만들기 공식처럼 기억해 두기
 *
 * [시간복잡도] O(n)
 */

function solution(n) {
    // 1. [1, 2, 3, ..., n] 만들기 (i 는 0부터 시작하니 +1)
    const numbers = Array.from({ length: n }, (_, i) => i + 1);

    // 2. 홀수만 남기기
    return numbers.filter(num => num % 2 === 1);
}

// [다른 풀이] for 문을 2 씩 건너뛰기 - 짝수는 아예 보지 않음
// function solution(n) {
//     const answer = [];
//     for (let i = 1; i <= n; i += 2) {
//         answer.push(i);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10], expected: [1, 3, 5, 7, 9] },
    { input: [15], expected: [1, 3, 5, 7, 9, 11, 13, 15] },
    { input: [1], expected: [1] },
]);
