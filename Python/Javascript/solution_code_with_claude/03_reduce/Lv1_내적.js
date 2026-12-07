/**
 * [프로그래머스 Lv.1] 내적
 * 관련 개념 : ../../01_basic/basic_reduce.js (reduce + index 로 두 배열을 짝지어 합계)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "내적" 검색
 *
 * [문제 요약]
 *  - 길이가 같은 정수 배열 a, b 가 주어짐
 *  - 내적 = a[0]*b[0] + a[1]*b[1] + ... + a[n-1]*b[n-1] 을 반환
 *  - 음수도 들어올 수 있음
 *
 * [입출력 예]
 *  a               b                  return
 *  [1, 2, 3, 4]    [-3, -1, 0, 2]     3
 *  [-1, 0, 1]      [1, 0, -1]         -2
 *
 * [풀이 아이디어]
 *  1. a 를 reduce 로 돌면서 인덱스 i 를 함께 받는다
 *  2. 같은 위치끼리 곱한 값 a[i] * b[i] 를 누적해서 더한다
 *  → 1*(-3) + 2*(-1) + 3*0 + 4*2 = 3
 *
 * [왜 이 방법?]
 *  - "곱해서 전부 더한다" = 결과가 값 하나 → reduce
 *  - 초기값 0 을 꼭 넣는다 (안 넣으면 첫 원소 a[0] 이 그대로 초기값이 되어 오답)
 *
 * [시간복잡도] O(n)
 */

function solution(a, b) {
    // 같은 위치끼리 곱해서 누적
    return a.reduce((sum, value, i) => sum + value * b[i], 0);
}

// [다른 풀이] map 으로 곱한 배열을 만든 뒤 reduce 로 합치기 - 두 단계로 나눠 보기
// function solution(a, b) {
//     return a
//         .map((value, i) => value * b[i])     // [-3, -2, 0, 8]
//         .reduce((sum, v) => sum + v, 0);     // 3
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4], [-3, -1, 0, 2]], expected: 3 },
    { input: [[-1, 0, 1], [1, 0, -1]], expected: -2 },
]);
