/**
 * [프로그래머스 Lv.1] 나누어 떨어지는 숫자 배열
 * 관련 개념 : ../../01_basic/basic_filter.js (filter 로 거르기 + 결과가 비었을 때 처리)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "나누어 떨어지는 숫자 배열" 검색
 *
 * [문제 요약]
 *  - 자연수 배열 arr 와 자연수 divisor 가 주어짐
 *  - arr 중 divisor 로 나누어 떨어지는 값만 골라 "오름차순"으로 정렬해 반환
 *  - 하나도 없으면 [-1] 을 반환
 *
 * [입출력 예]
 *  arr             divisor    return
 *  [5, 9, 7, 10]   5          [5, 10]
 *  [2, 36, 1, 3]   1          [1, 2, 3, 36]
 *  [3, 2, 6]       10         [-1]
 *
 * [풀이 아이디어]
 *  1. filter 로 num % divisor === 0 인 것만 남긴다
 *  2. 남은 게 없으면 [-1] 반환
 *  3. 있으면 숫자 오름차순 정렬 (a - b) 해서 반환
 *
 * [함정]
 *  - sort() 를 비교함수 없이 쓰면 "문자열 순"으로 정렬된다
 *    [2, 36, 1, 3].sort() → [1, 2, 3, 36] 은 우연히 맞지만 [10, 9].sort() → [10, 9] (오답)
 *    → 숫자 정렬은 항상 sort((a, b) => a - b)
 *
 * [시간복잡도] O(n log n) (정렬)
 */

function solution(arr, divisor) {
    // 1. 나누어 떨어지는 값만 남기기
    const divisible = arr.filter(num => num % divisor === 0);

    // 2. 하나도 없으면 [-1]
    if (divisible.length === 0) return [-1];

    // 3. 숫자 오름차순 정렬
    return divisible.sort((a, b) => a - b);
}

// [다른 풀이] 삼항 연산자로 짧게 - length 가 0 이면 falsy 라서 [-1] 쪽으로 감
// function solution(arr, divisor) {
//     const answer = arr.filter(num => num % divisor === 0).sort((a, b) => a - b);
//     return answer.length ? answer : [-1];
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[5, 9, 7, 10], 5], expected: [5, 10] },
    { input: [[2, 36, 1, 3], 1], expected: [1, 2, 3, 36] },
    { input: [[3, 2, 6], 10], expected: [-1] },
]);
