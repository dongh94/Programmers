/**
 * [프로그래머스 Lv.0] 제곱수 판별하기
 * 관련 개념 : ../../01_basic/basic_math.js (Math.sqrt + Number.isInteger 로 제곱수 판별)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "제곱수 판별하기" 검색
 *
 * [문제 요약]
 *  - 정수 n 이 어떤 정수의 제곱이면 1, 아니면 2 를 반환
 *  - 1 ≤ n ≤ 1,000,000
 *
 * [입출력 예]
 *  n      result
 *  144    1
 *  976    2
 *
 * [풀이 아이디어]
 *  1. √n 을 구한다            (√144 = 12, √976 = 31.24…)
 *  2. 그 값이 정수이면 제곱수 → 1, 아니면 2
 *
 * [함정]
 *  - 반환값이 true/false 가 아니라 1/2 라는 점
 *
 * [시간복잡도] O(1)
 */

function solution(n) {
    // 1. 제곱근 구하기
    const root = Math.sqrt(n);

    // 2. 제곱근이 정수면 제곱수
    return Number.isInteger(root) ? 1 : 2;
}

// [다른 풀이] 정수로 내린 뒤 다시 제곱해서 원래 수와 같은지 확인 (부동소수점이 걱정될 때 안전한 방식)
// function solution(n) {
//     const root = Math.floor(Math.sqrt(n));
//     return root * root === n ? 1 : 2;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [144], expected: 1 },
    { input: [976], expected: 2 },
    { input: [1], expected: 1 },
]);
