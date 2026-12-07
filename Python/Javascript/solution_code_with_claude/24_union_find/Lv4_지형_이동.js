/**
 * [프로그래머스 Lv.4] 지형 이동  (Summer/Winter Coding 2019) ★ 도전 문제
 * 관련 개념 : ../../02_ds/ds_union_find.js (예제 5 - 크루스칼, 예제 6 - 격자 칸을 번호로)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "지형 이동" 검색
 *
 * [문제 요약]
 *  - N × N 격자 land, 칸마다 높이. 상하좌우로 이동
 *  - 인접한 두 칸의 높이 차가 height 이하면 그냥 이동 가능
 *  - 차이가 더 크면 사다리가 필요하고, 사다리 비용 = 두 칸의 높이 차
 *  - 모든 칸을 방문할 수 있게 사다리를 놓을 때 최소 비용 반환
 *  - N 최대 300 (칸 9 만 개)
 *
 * [입출력 예]
 *  land                                                           height   result
 *  [[1, 4, 8, 10], [5, 5, 5, 5], [10, 10, 10, 10], [10, 10, 10, 20]]     3      15
 *  [[10, 11, 10, 11], [2, 21, 20, 10], [1, 20, 21, 11], [2, 1, 2, 1]]    1      18
 *
 * [풀이 아이디어] - 격자를 그래프로 보고 크루스칼
 *  - 칸 = 노드 (번호 r * N + c), 인접한 두 칸 = 간선
 *  - 간선 비용: 높이 차 ≤ height 면 0 (사다리 필요 없음), 아니면 높이 차
 *  - "모든 칸을 최소 비용으로 연결" = 최소 신장 트리
 *  1. 오른쪽, 아래쪽 이웃과의 간선을 전부 만든다 (각 쌍을 한 번씩)
 *  2. 비용 순 정렬 → 크루스칼 (비용 0 간선이 먼저 처리되며 자연스럽게 "그냥 이동 가능한 구역"이 묶임)
 *  3. 다른 그룹을 이을 때의 비용 합
 *
 * [함정]
 *  - 2 차원 좌표를 유니온 파인드에 넣으려면 1 차원 번호로 바꿔야 함
 *  - 간선이 약 18 만 개 → 정렬 O(E log E) 로 충분
 *
 * [시간복잡도] O(N² log N)
 */

function solution(land, height) {
    const N = land.length;
    const id = (r, c) => r * N + c; // 칸 → 번호

    // 1. 간선 만들기 [비용, 칸1, 칸2]
    const edges = [];
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
            if (c + 1 < N) {
                const diff = Math.abs(land[r][c] - land[r][c + 1]);
                edges.push([diff <= height ? 0 : diff, id(r, c), id(r, c + 1)]);
            }
            if (r + 1 < N) {
                const diff = Math.abs(land[r][c] - land[r + 1][c]);
                edges.push([diff <= height ? 0 : diff, id(r, c), id(r + 1, c)]);
            }
        }
    }

    // 2. 크루스칼
    edges.sort((a, b) => a[0] - b[0]);
    const uf = new UnionFind(N * N);
    let total = 0;
    for (const [cost, a, b] of edges) {
        if (uf.union(a, b)) total += cost; // 3.
        if (uf.count === 1) break;
    }
    return total;
}

// ---------- 유니온 파인드 (../../02_ds/ds_union_find.js 와 같은 코드 - 제출할 땐 같이 붙여넣기) ----------
class UnionFind {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = Array(n).fill(1);
        this.count = n;
    }
    find(x) {
        let root = x;
        while (this.parent[root] !== root) root = this.parent[root];
        while (this.parent[x] !== root) {
            const next = this.parent[x];
            this.parent[x] = root;
            x = next;
        }
        return root;
    }
    union(a, b) {
        let rootA = this.find(a);
        let rootB = this.find(b);
        if (rootA === rootB) return false;
        if (this.size[rootA] < this.size[rootB]) [rootA, rootB] = [rootB, rootA];
        this.parent[rootB] = rootA;
        this.size[rootA] += this.size[rootB];
        this.count--;
        return true;
    }
    connected(a, b) { return this.find(a) === this.find(b); }
    groupSize(x) { return this.size[this.find(x)]; }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[1, 4, 8, 10], [5, 5, 5, 5], [10, 10, 10, 10], [10, 10, 10, 20]], 3], expected: 15 },
    { input: [[[10, 11, 10, 11], [2, 21, 20, 10], [1, 20, 21, 11], [2, 1, 2, 1]], 1], expected: 18 },
]);
