/**
 * [프로그래머스 Lv.3] 부대복귀
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (BFS 를 "도착지에서 거꾸로" 한 번만)
 *             ../../02_ds/ds_graph.js (예제 9 - BFS 최단 거리)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "부대복귀" 검색
 *
 * [문제 요약]
 *  - 지역 1 ~ n, 길 roads (양방향, 길이 모두 1)
 *  - 부대원들이 각각 sources 지역에 있고, 모두 destination 으로 복귀해야 함
 *  - 부대원마다 최단 시간을 sources 순서대로 배열로 반환 (복귀 불가면 -1)
 *  - n 최대 100,000, 길 최대 500,000, sources 최대 500
 *
 * [입출력 예]
 *  n   roads                                     sources     destination   result
 *  3   [[1, 2], [2, 3]]                          [2, 3]      1             [1, 2]
 *  5   [[1, 2], [1, 4], [2, 4], [2, 5], [4, 5]]  [1, 3, 5]   5             [2, -1, 0]
 *
 * [풀이 아이디어] - 출발지가 여러 개, 도착지는 하나 → 도착지에서 BFS 한 번
 *  - 길이 양방향이라 "a 에서 destination 까지 거리" = "destination 에서 a 까지 거리"
 *  1. 인접 리스트
 *  2. destination 에서 BFS → dist[모든 지역]
 *  3. sources 마다 dist 를 꺼내기
 *
 * [함정]
 *  - 부대원마다 BFS (500 번 × 노드 10 만 + 간선 50 만) → 3 억 번 → 시간초과 위험
 *  - 단방향 길이었다면 간선 방향을 뒤집어서 BFS 해야 함
 *
 * [시간복잡도] O(n + 길 수)
 */

function solution(n, roads, sources, destination) {
    const graph = Array.from({ length: n + 1 }, () => []);   // 1.
    for (const [a, b] of roads) {
        graph[a].push(b);
        graph[b].push(a);
    }

    const dist = Array(n + 1).fill(-1);                       // 2.
    dist[destination] = 0;
    const queue = [destination];
    for (let head = 0; head < queue.length; head++) {
        const cur = queue[head];
        for (const next of graph[cur]) {
            if (dist[next] !== -1) continue;
            dist[next] = dist[cur] + 1;
            queue.push(next);
        }
    }
    return sources.map(s => dist[s]);                         // 3.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [3, [[1, 2], [2, 3]], [2, 3], 1], expected: [1, 2] },
    { input: [5, [[1, 2], [1, 4], [2, 4], [2, 5], [4, 5]], [1, 3, 5], 5], expected: [2, -1, 0] },
]);
