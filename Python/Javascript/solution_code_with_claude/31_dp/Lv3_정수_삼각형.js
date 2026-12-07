/**
 * [프로그래머스 Lv.3] 정수 삼각형  (코딩테스트 고득점 Kit - 동적계획법(Dynamic Programming))
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 3 - 위에서 내려오며 최대 저장)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "정수 삼각형" 검색
 *
 * [문제 요약]
 *  - 삼각형 꼭대기에서 바닥까지, 아래 칸으로 내려갈 때는 "왼쪽 아래" 또는 "오른쪽 아래"로만 이동
 *  - 지나간 숫자 합의 최댓값 반환. 높이 최대 500
 *
 * [입출력 예]
 *  triangle                                                  result
 *  [[7], [3, 8], [8, 1, 0], [2, 7, 4, 4], [4, 5, 2, 6, 5]]   30      ← 7 → 3 → 8 → 7 → 5
 *
 * [풀이 아이디어]
 *  1. dp[r][c] = 꼭대기에서 (r, c) 까지 올 수 있는 최대 합
 *  2. (r, c) 로 올 수 있는 곳은 (r - 1, c - 1) 과 (r - 1, c) 뿐
 *     → dp[r][c] = triangle[r][c] + max(dp[r - 1][c - 1], dp[r - 1][c])
 *     (맨 왼쪽 칸 c = 0, 맨 오른쪽 칸 c = r 은 한쪽만 있음)
 *  3. 답 = 마지막 행 dp 의 최댓값
 *
 * [다른 방법]
 *  - 아래에서 위로 올라가며 dp[r][c] = triangle[r][c] + max(아래 두 칸) 으로 하면
 *    경계 처리가 필요 없고 답은 dp[0][0]
 *
 * [함정]
 *  - 매 행에서 큰 쪽으로만 내려가는 그리디는 틀림 (예: 7 → 8 로 가면 30 이 안 나옴)
 *  - 모든 경로는 2⁴⁹⁹ 개 → 완전탐색 불가
 *
 * [시간복잡도] O(칸 수) = O(높이²)
 */

function solution(triangle) {
    const dp = triangle.map(row => [...row]);        // 1.
    for (let r = 1; r < dp.length; r++) {
        for (let c = 0; c <= r; c++) {
            const upLeft = c > 0 ? dp[r - 1][c - 1] : -Infinity;
            const up = c < r ? dp[r - 1][c] : -Infinity;
            dp[r][c] += Math.max(upLeft, up);        // 2.
        }
    }
    return Math.max(...dp[dp.length - 1]);           // 3.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[7], [3, 8], [8, 1, 0], [2, 7, 4, 4], [4, 5, 2, 6, 5]]], expected: 30 },
    { input: [[[1]]], expected: 1 },
]);
