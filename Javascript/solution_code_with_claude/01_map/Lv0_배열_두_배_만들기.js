/**
 * [프로그래머스 Lv.0] 배열 두 배 만들기
 * 관련 개념 : ../../01_basic/basic_map.js (map 으로 모든 원소를 같은 규칙으로 바꾸기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열 두 배 만들기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 가 주어짐
 *  - 모든 원소에 2 를 곱한 새 배열을 반환
 *  - 음수도 들어올 수 있음 (그냥 2배 하면 됨)
 *
 * [입출력 예]
 *  numbers                       return
 *  [1, 2, 3, 4, 5]               [2, 4, 6, 8, 10]
 *  [1, 2, 100, -99, 1, 2, 3]     [2, 4, 200, -198, 2, 4, 6]
 *
 * [풀이 아이디어]
 *  1. "원소 개수는 그대로, 값만 바꾼다" → map 의 전형적인 사용처
 *  2. 각 원소 num 을 num * 2 로 바꿔서 새 배열을 만든다
 *
 * [왜 이 방법?]
 *  - for 문 + push 로도 되지만, map 은 "같은 길이의 새 배열"을 바로 돌려줘서 짧고 읽기 쉽다
 *  - map 은 원본 배열(numbers)을 바꾸지 않는다
 *
 * [시간복잡도] O(n)
 */

function solution(numbers) {
    // 1. 각 원소를 2배로 바꾼 새 배열 반환
    return numbers.map(num => num * 2);
}

// [다른 풀이] for...of + push (map 이 내부에서 해 주는 일을 직접 쓴 것)
// function solution(numbers) {
//     const answer = [];
//     for (const num of numbers) {
//         answer.push(num * 2);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5]], expected: [2, 4, 6, 8, 10] },
    { input: [[1, 2, 100, -99, 1, 2, 3]], expected: [2, 4, 200, -198, 2, 4, 6] },
]);
