/**
 * [프로그래머스 Lv.0] 수열과 구간 쿼리 1
 * 관련 개념 : ../../03_algo/algo_prefix_sum.js (예제 3 - 차이 배열)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "수열과 구간 쿼리 1" 검색
 *
 * [문제 요약]
 *  - 정수 배열 arr 와 쿼리 queries. 쿼리 [s, e] 마다 arr[s] ~ arr[e] 에 1 씩 더한다
 *  - 모든 쿼리를 처리한 뒤의 arr 반환
 *
 * [입출력 예]
 *  arr                queries                     result
 *  [0, 1, 2, 3, 4]    [[0, 1], [1, 2], [2, 3]]    [1, 3, 4, 4, 4]
 *
 * [풀이 아이디어] - 차이 배열
 *  - 제한이 작아서 2 중 for 로도 통과하지만, 차이 배열 연습용으로 딱 좋은 문제
 *  1. 쿼리마다 diff[s] += 1, diff[e + 1] -= 1   (구간 전체가 아니라 양 끝만 표시)
 *  2. diff 를 앞에서부터 누적하면 "각 칸에 더해진 양"이 된다
 *  3. 원래 값에 더하기
 *
 * [시간복잡도] O(n + 쿼리 수)   (2 중 for 는 O(n × 쿼리 수))
 */

function solution(arr, queries) {
    const diff = Array(arr.length + 1).fill(0);
    for (const [s, e] of queries) {        // 1.
        diff[s] += 1;
        diff[e + 1] -= 1;
    }
    let added = 0;
    return arr.map((v, i) => {
        added += diff[i];                  // 2.
        return v + added;                  // 3.
    });
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[0, 1, 2, 3, 4], [[0, 1], [1, 2], [2, 3]]], expected: [1, 3, 4, 4, 4] },
]);
