/**
 * [프로그래머스 Lv.3] 가장 먼 노드  (코딩테스트 고득점 Kit - 그래프)
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 1 - 간선 목록 → 인접 리스트, 예제 9 - BFS 거리)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "가장 먼 노드" 검색
 *
 * [문제 요약]
 *  - 노드 1 ~ n, 양방향 간선 목록 edge
 *  - 1 번 노드에서 "최단 경로의 간선 수"가 가장 큰 노드들이 몇 개인지 반환
 *  - n 최대 20,000 / 간선 최대 50,000
 *
 * [입출력 예]
 *  n    edge                                                          return
 *  6    [[3, 6], [4, 3], [3, 2], [1, 3], [1, 2], [2, 4], [5, 2]]      3
 *    1 에서 거리: 2, 3 → 1 / 4, 5, 6 → 2  → 가장 먼 거리 2 인 노드 3 개
 *
 * [풀이 아이디어]
 *  1. 간선 목록 → 인접 리스트 (양방향이니 양쪽에 추가)
 *  2. 1 번에서 BFS 로 모든 노드까지의 거리 계산
 *     (간선 가중치가 모두 같으면 BFS 가 곧 최단 거리)
 *  3. 거리 최댓값을 구하고, 그 거리인 노드 수를 센다
 *
 * [함정]
 *  - 인접 행렬로 만들면 20,000² = 4 억 칸 → 메모리 초과. 인접 리스트 사용
 *  - 큐에서 shift() 를 쓰면 느려질 수 있음 → head 포인터
 *
 * [시간복잡도] O(n + 간선 수)
 */

function solution(n, edge) {
    // 1. 인접 리스트
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of edge) {
        graph[a].push(b);
        graph[b].push(a);
    }

    // 2. BFS 로 거리 계산
    const dist = Array(n + 1).fill(-1);
    dist[1] = 0;
    const queue = [1];
    let head = 0;
    while (head < queue.length) {
        const cur = queue[head++];
        for (const next of graph[cur]) {
            if (dist[next] === -1) {
                dist[next] = dist[cur] + 1;
                queue.push(next);
            }
        }
    }

    // 3. 가장 먼 거리인 노드 수
    const maxDist = Math.max(...dist);
    return dist.filter(d => d === maxDist).length;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6, [[3, 6], [4, 3], [3, 2], [1, 3], [1, 2], [2, 4], [5, 2]]], expected: 3 },
    { input: [4, [[1, 2], [2, 3], [3, 4]]], expected: 1 },
]);
