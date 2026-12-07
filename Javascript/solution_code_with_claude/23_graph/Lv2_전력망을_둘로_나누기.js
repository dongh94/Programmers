/**
 * [프로그래머스 Lv.2] 전력망을 둘로 나누기  (코딩테스트 고득점 Kit - 완전탐색)
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 1 - 인접 리스트, 예제 13 - 연결 요소 크기)
 * 다른 버전 : ../24_union_find/Lv2_전력망을_둘로_나누기_유니온파인드.js  ← 유니온 파인드로 푼 버전
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "전력망을 둘로 나누기" 검색
 *
 * [문제 요약]
 *  - 송전탑 n 개가 전선 wires 로 하나의 트리 형태로 연결됨
 *  - 전선 하나를 끊어서 두 전력망으로 나눌 때, 두 쪽 송전탑 개수 차이의 최솟값 반환
 *  - n 최대 100
 *
 * [입출력 예]
 *  n    wires                                                                  result
 *  9    [[1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7], [7, 8], [7, 9]]        3
 *  4    [[1, 2], [2, 3], [3, 4]]                                               0
 *  7    [[1, 2], [2, 7], [3, 7], [3, 4], [4, 5], [6, 7]]                       1
 *
 * [풀이 아이디어] - 전선을 하나씩 다 끊어 보기 (완전탐색)
 *  1. 인접 리스트를 한 번 만든다
 *  2. 전선 [a, b] 마다:
 *     - a 에서 BFS 하되 a-b 전선은 건너지 않는다 → a 쪽 송전탑 수 = size
 *     - 다른 쪽은 n - size → 차이 = |size - (n - size)|
 *  3. 차이의 최솟값
 *
 * [왜 이 방법?]
 *  - n ≤ 100, 전선 99 개 × BFS 100 번 = 1 만 번 → 다 해 봐도 충분
 *  - 끊을 때마다 그래프를 새로 만들어도 되지만, "이 간선은 건너지 않기" 조건이 더 간단
 *
 * [시간복잡도] O(n²)
 */

function solution(n, wires) {
    // 1. 인접 리스트
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of wires) {
        graph[a].push(b);
        graph[b].push(a);
    }

    let best = n;
    for (const [a, b] of wires) {
        // 2. a 에서 출발, a-b 전선은 끊긴 것으로
        const isCut = (x, y) => (x === a && y === b) || (x === b && y === a);
        const visited = Array(n + 1).fill(false);
        visited[a] = true;
        const queue = [a];
        let head = 0;
        while (head < queue.length) {
            const cur = queue[head++];
            for (const next of graph[cur]) {
                if (!visited[next] && !isCut(cur, next)) {
                    visited[next] = true;
                    queue.push(next);
                }
            }
        }
        const size = queue.length;                     // a 쪽 송전탑 수
        best = Math.min(best, Math.abs(size - (n - size))); // 3.
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [9, [[1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7], [7, 8], [7, 9]]], expected: 3 },
    { input: [4, [[1, 2], [2, 3], [3, 4]]], expected: 0 },
    { input: [7, [[1, 2], [2, 7], [3, 7], [3, 4], [4, 5], [6, 7]]], expected: 1 },
]);
