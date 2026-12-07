/**
 * [프로그래머스 Lv.2] 타겟 넘버  (코딩테스트 고득점 Kit - 깊이/너비 우선 탐색(DFS/BFS))
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (예제 1 - 선택 트리 DFS)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "타겟 넘버" 검색
 *
 * [문제 요약]
 *  - 숫자 배열 numbers 의 순서를 바꾸지 않고, 각 숫자에 + 또는 - 를 붙여 더한다
 *  - 결과가 target 이 되는 방법의 수 반환
 *  - numbers 최대 20 개
 *
 * [입출력 예]
 *  numbers            target   return
 *  [1, 1, 1, 1, 1]    3        5
 *  [4, 1, 2, 1]       4        2
 *
 * [풀이 아이디어]
 *  - 숫자마다 "+ 로 갈지, - 로 갈지" 두 갈래 → 깊이 n 의 트리, 잎 2ⁿ 개
 *  - 2²⁰ ≈ 100 만 → 다 봐도 됨 (03_algo/algo_brute_force.js 의 부분집합과 같은 크기)
 *  1. dfs(i, sum): i 번째 숫자를 붙일 차례, 지금까지 합 sum
 *  2. i === n 이면 sum === target 인지로 1 / 0
 *  3. + 로 간 경우 + - 로 간 경우
 *
 * [시간복잡도] O(2ⁿ)
 */

function solution(numbers, target) {
    const dfs = (i, sum) => {                                  // 1.
        if (i === numbers.length) return sum === target ? 1 : 0; // 2.
        return dfs(i + 1, sum + numbers[i]) + dfs(i + 1, sum - numbers[i]); // 3.
    };
    return dfs(0, 0);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 1, 1, 1, 1], 3], expected: 5 },
    { input: [[4, 1, 2, 1], 4], expected: 2 },
]);
