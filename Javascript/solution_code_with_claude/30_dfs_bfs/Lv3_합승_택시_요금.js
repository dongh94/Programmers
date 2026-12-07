/**
 * [프로그래머스 Lv.3] 합승 택시 요금  (2021 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (예제 9 - 비용이 다르면 BFS 가 아니라 최단 경로 알고리즘)
 *             ../../02_ds/ds_graph.js (예제 4 - 인접 행렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "합승 택시 요금" 검색
 *
 * [문제 요약]
 *  - 지점 1 ~ n, 택시 요금 fares = [[c, d, f], ...] (c ↔ d 양방향 요금 f)
 *  - A, B 두 사람이 출발지 s 에서 같이 택시를 타고 가다가 어떤 지점에서 내려 각자 a, b 로 감
 *    (합승을 아예 안 해도 됨 = s 에서 바로 갈라짐)
 *  - 최저 택시 요금 합 반환. n 최대 200
 *
 * [입출력 예]
 *  n   s   a   b   result
 *  6   4   6   2   82     ← 4 → 1 → 5 까지 합승 (10 + 24), 5 → 6 (2), 5 → 3 → 2 (24 + 22)
 *  7   3   4   1   14     ← 합승 안 하는 게 이득
 *  6   4   5   6   18
 *
 * [풀이 아이디어] - "모든 쌍 최단 거리" 를 구해 두고, 갈라지는 지점 k 를 전부 시도
 *  1. 플로이드-워셜: dist[i][j] = i → j 최소 요금 (모든 i, j)
 *     "k 를 거쳐 가는 게 더 싸면 바꾼다"를 k = 1 ~ n 순서로
 *  2. 갈라지는 지점 k 마다: dist[s][k] (같이) + dist[k][a] + dist[k][b] (각자)
 *  3. 그중 최솟값
 *
 * [왜 플로이드?]
 *  - n ≤ 200 → n³ = 800 만 → 충분. 코드가 3 중 for 라 가장 짧음
 *  - 다익스트라로 s, a, b 에서 한 번씩 (양방향이라 dist[k][a] = dist[a][k]) 해도 됨 - n 이 크면 그쪽
 *
 * [함정]
 *  - BFS 는 간선 수 기준이라 오답 (요금이 다 다름)
 *  - 플로이드의 가장 바깥 for 가 "거쳐 가는 지점 k" 여야 함 (순서를 바꾸면 틀림)
 *
 * [시간복잡도] O(n³)
 */

function solution(n, s, a, b, fares) {
    const dist = Array.from({ length: n + 1 }, (_, i) =>
        Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : Infinity)));
    for (const [c, d, f] of fares) {
        dist[c][d] = f;
        dist[d][c] = f;
    }

    for (let k = 1; k <= n; k++) {                           // 1. 거쳐 가는 지점이 가장 바깥
        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];
            }
        }
    }

    let best = Infinity;
    for (let k = 1; k <= n; k++) {                           // 2.
        best = Math.min(best, dist[s][k] + dist[k][a] + dist[k][b]); // 3.
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [6, 4, 6, 2, [[4, 1, 10], [3, 5, 24], [5, 6, 2], [3, 1, 41], [5, 1, 24], [4, 6, 50], [2, 4, 66], [2, 3, 22], [1, 6, 25]]],
        expected: 82,
    },
    { input: [7, 3, 4, 1, [[5, 7, 9], [4, 6, 4], [3, 6, 1], [3, 2, 3], [2, 1, 6]]], expected: 14 },
    {
        input: [6, 4, 5, 6, [[2, 6, 6], [6, 3, 7], [4, 6, 7], [6, 5, 11], [2, 5, 12], [5, 3, 20], [2, 4, 8], [4, 3, 9]]],
        expected: 18,
    },
]);
