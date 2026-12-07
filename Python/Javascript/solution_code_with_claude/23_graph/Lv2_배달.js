/**
 * [프로그래머스 Lv.2] 배달
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 3 - 가중치 그래프 [이웃, 비용])
 *             ../../02_ds/ds_heap.js   (가장 가까운 마을부터 꺼내기 - 다익스트라)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배달" 검색
 *
 * [문제 요약]
 *  - 마을 1 ~ N, 양방향 도로 road = [[a, b, 걸리는 시간], ...]
 *  - 1 번 마을에서 걸리는 시간이 K 이하인 마을의 개수 반환 (1 번 마을 포함)
 *  - 같은 두 마을 사이에 도로가 여러 개 있을 수 있음
 *  - N 최대 50 / 도로 최대 2,000
 *
 * [입출력 예]
 *  N   road                                                                         K   result
 *  5   [[1,2,1],[2,3,3],[5,2,2],[1,4,2],[5,3,1],[5,4,2]]                             3   4
 *  6   [[1,2,1],[1,3,2],[2,3,2],[3,4,3],[3,5,2],[3,5,3],[5,6,1]]                     4   4
 *
 * [풀이 아이디어] - 다익스트라 (가중치가 있는 최단 거리)
 *  - 간선마다 시간이 달라서 BFS 로는 안 됨 → "지금까지 가장 가까운 마을부터" 확정해 나간다
 *  1. 도로 → 가중치 인접 리스트 [이웃, 시간]
 *  2. dist[1] = 0, 나머지는 Infinity. 최소 힙에 [0, 1] (거리, 마을)
 *  3. 힙에서 가장 가까운 마을을 꺼내서, 이웃까지 더 짧게 갈 수 있으면 갱신 후 힙에 넣기
 *     (이미 더 짧은 거리로 처리된 마을이면 건너뜀)
 *  4. dist ≤ K 인 마을 수
 *
 * [함정]
 *  - 같은 마을 쌍에 도로가 여러 개 → 인접 리스트는 그냥 다 넣으면 됨
 *    (인접 행렬로 하면 "더 짧은 도로"만 남겨야 함)
 *  - 힙에 같은 마을이 여러 번 들어갈 수 있음 → 꺼낸 거리가 dist 보다 크면 버리기
 *
 * [시간복잡도] O(도로 수 × log 도로 수)
 */

function solution(N, road, K) {
    // 1. 가중치 인접 리스트
    const graph = Array.from({ length: N + 1 }, () => []);
    for (const [a, b, time] of road) {
        graph[a].push([b, time]);
        graph[b].push([a, time]);
    }

    // 2. 시작
    const dist = Array(N + 1).fill(Infinity);
    dist[1] = 0;
    const heap = new Heap((x, y) => x[0] - y[0]); // [거리, 마을] - 거리가 작은 게 먼저
    heap.push([0, 1]);

    // 3. 가장 가까운 마을부터
    while (heap.size() > 0) {
        const [d, town] = heap.pop();
        if (d > dist[town]) continue; // 이미 더 짧게 처리됨
        for (const [next, time] of graph[town]) {
            const nd = d + time;
            if (nd < dist[next]) {
                dist[next] = nd;
                heap.push([nd, next]);
            }
        }
    }

    // 4.
    return dist.filter(d => d <= K).length;
}

// [다른 풀이] N ≤ 50 이라 플로이드 워셜(모든 쌍 최단 거리, O(N³))도 가능
// function solution(N, road, K) {
//     const d = Array.from({ length: N + 1 }, (_, i) => Array.from({ length: N + 1 }, (_, j) => (i === j ? 0 : Infinity)));
//     for (const [a, b, t] of road) { d[a][b] = Math.min(d[a][b], t); d[b][a] = Math.min(d[b][a], t); } // 여러 도로 중 최소
//     for (let k = 1; k <= N; k++)
//         for (let i = 1; i <= N; i++)
//             for (let j = 1; j <= N; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
//     return d[1].filter(x => x <= K).length;
// }

// ---------- 힙 (../../02_ds/ds_heap.js 와 같은 코드 - 제출할 땐 이 클래스까지 같이 붙여넣기) ----------
class Heap {
    constructor(compare = (a, b) => a - b) {
        this.data = [];
        this.compare = compare;
    }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(value) {
        this.data.push(value);
        let i = this.data.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.compare(this.data[i], this.data[parent]) >= 0) break;
            [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
            i = parent;
        }
    }
    pop() {
        if (this.data.length === 0) return undefined;
        const top = this.data[0];
        const last = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = last;
            let i = 0;
            const n = this.data.length;
            while (true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;
                let best = i;
                if (left < n && this.compare(this.data[left], this.data[best]) < 0) best = left;
                if (right < n && this.compare(this.data[right], this.data[best]) < 0) best = right;
                if (best === i) break;
                [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                i = best;
            }
        }
        return top;
    }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [[1, 2, 1], [2, 3, 3], [5, 2, 2], [1, 4, 2], [5, 3, 1], [5, 4, 2]], 3], expected: 4 },
    { input: [6, [[1, 2, 1], [1, 3, 2], [2, 3, 2], [3, 4, 3], [3, 5, 2], [3, 5, 3], [5, 6, 1]], 4], expected: 4 },
]);
