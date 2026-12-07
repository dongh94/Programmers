/**
 * [프로그래머스 Lv.1] 예산
 * 관련 개념 : ../../03_algo/algo_greedy.js (예제 3 - 작은 것부터 담기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "예산" 검색
 *
 * [문제 요약]
 *  - 부서별 신청 금액 배열 d, 전체 예산 budget
 *  - 부서에는 신청 금액을 "전부" 주거나 아예 안 줌
 *  - 최대 몇 개 부서에 지원할 수 있는지 반환
 *
 * [입출력 예]
 *  d                  budget   result
 *  [1, 3, 2, 5, 4]    9        3
 *  [2, 2, 3, 3]       10       4
 *
 * [풀이 아이디어]
 *  - "개수"를 최대로 → 적게 드는 부서부터 지원하는 게 최선
 *    (비싼 부서 하나 대신 싼 부서를 넣으면 남는 돈이 같거나 더 많음 = 교환해도 손해 없음)
 *  1. 신청 금액 오름차순 정렬
 *  2. 예산이 남는 동안 앞에서부터 지원
 *
 * [시간복잡도] O(n log n)
 */

function solution(d, budget) {
    const sorted = [...d].sort((a, b) => a - b); // 1.
    let count = 0;
    for (const cost of sorted) {                 // 2.
        if (budget < cost) break;
        budget -= cost;
        count++;
    }
    return count;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 3, 2, 5, 4], 9], expected: 3 },
    { input: [[2, 2, 3, 3], 10], expected: 4 },
]);
