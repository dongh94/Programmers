/**
 * [프로그래머스 Lv.0] 피자 나눠 먹기 (1)
 * 관련 개념 : ../../01_basic/basic_math.js (Math.ceil 로 올림 나눗셈)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "피자 나눠 먹기 (1)" 검색
 *
 * [문제 요약]
 *  - 피자 한 판은 7조각
 *  - n 명이 모두 최소 1조각씩 먹으려면 피자가 최소 몇 판 필요한지 반환
 *  - 1 ≤ n ≤ 100
 *
 * [입출력 예]
 *  n     result
 *  7     1
 *  1     1
 *  15    3
 *
 * [풀이 아이디어]
 *  1. 필요한 조각 수 = n
 *  2. 7조각씩 묶으면 몇 판? → n / 7 을 "올림"
 *     (15 / 7 = 2.14… → 2판이면 14조각이라 1명이 못 먹음 → 3판)
 *
 * [왜 이 방법?]
 *  - "k 개씩 담으면 몇 묶음?" 은 올림 나눗셈의 대표 패턴 → Math.ceil(n / k)
 *
 * [시간복잡도] O(1)
 */

function solution(n) {
    const SLICES_PER_PIZZA = 7;

    // n 명을 7조각씩 나눈 뒤 올림 → 필요한 판 수
    return Math.ceil(n / SLICES_PER_PIZZA);
}

// [다른 풀이] 정수 연산만으로 올림 나눗셈: (n + k - 1) / k 를 내림
// function solution(n) {
//     return Math.floor((n + 6) / 7);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [7], expected: 1 },
    { input: [1], expected: 1 },
    { input: [15], expected: 3 },
    { input: [8], expected: 2 },
]);
