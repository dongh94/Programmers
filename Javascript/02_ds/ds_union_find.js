/**
 * 유니온 파인드 (Union-Find, 서로소 집합 / Disjoint Set)
 * ------------------------------------------------------------
 * 한 줄 요약 : "a 와 b 를 같은 그룹으로 합쳐라(union)" 와 "a 와 b 는 같은 그룹인가?(find)" 를
 *              거의 O(1) 에 처리하는 자료구조
 * 주요 연산  : find(x)          → x 가 속한 그룹의 대표(루트) 번호
 *              union(a, b)      → 두 그룹 합치기. 이미 같은 그룹이면 false 반환
 *              connected(a, b)  → 같은 그룹인가?
 *              groupSize(x)     → x 가 속한 그룹의 크기
 *              count            → 현재 그룹 개수
 * 시간복잡도 : 경로 압축 + 크기 기준 합치기를 하면 연산당 사실상 O(1)
 *
 * [언제 쓰나] - 문제에서 이런 신호가 보이면 유니온 파인드
 *  - 간선이 "하나씩 추가"되면서 그때마다 연결 여부 / 그룹 수를 물어봄
 *  - 최소 비용으로 모두 연결하기 (최소 신장 트리, 크루스칼) ← 가장 대표적
 *  - 간선을 넣다가 "사이클이 생기는지" 확인
 *  - 그룹 개수 / 그룹 크기만 알면 되고 경로·거리는 필요 없음
 *
 * [BFS/DFS 와 비교]
 *  | 상황                                 | 유니온 파인드 | BFS / DFS (02_ds/ds_graph.js) |
 *  |--------------------------------------|---------------|-------------------------------|
 *  | 그래프가 다 주어지고 한 번만 탐색     | 가능          | 더 간단                       |
 *  | 간선이 계속 추가 + 매번 연결 확인     | 빠름          | 매번 다시 탐색 → 느림         |
 *  | 최단 거리 / 경로가 필요              | 불가          | 가능                          |
 *  | 간선 "삭제"                           | 불가          | 가능 (다시 탐색)              |
 *
 * [함정]
 *  - union 은 반드시 "루트끼리" 연결: parent[find(b)] = find(a)  (parent[b] = a 는 틀림, 예제 9)
 *  - parent[x] 는 루트가 아닐 수 있음 → 그룹을 비교할 땐 항상 find(x)
 *  - 노드가 1 ~ n 이면 크기 n + 1 로 만들고, 그룹 수는 count - 1 (0 번이 혼자 한 그룹)
 *  - find 를 재귀로 짜면 긴 사슬에서 스택 오버플로 가능 → 아래처럼 반복문으로
 */

// ============================================================
// 구현
// ============================================================
//
// 아이디어: 각 노드가 "부모"를 가리키고, 부모를 계속 따라가면 그룹의 대표(루트)가 나온다
//   parent = [0, 0, 1, 3, 3]
//     0 ← 1 ← 2        3 ← 4
//     (루트 0)         (루트 3)       → 그룹 {0, 1, 2}, {3, 4}
//
// 빠르게 만드는 두 가지 기법
//  1) 경로 압축: find 하면서 지나간 노드들이 루트를 "직접" 가리키게 바꿈 → 다음 find 가 한 번에 끝남
//  2) 크기 기준 합치기: 작은 그룹을 큰 그룹 밑에 붙임 → 트리가 길어지지 않음

class UnionFind {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i); // 처음엔 모두 자기 자신이 루트
        this.size = Array(n).fill(1);                         // 루트 기준 그룹 크기
        this.count = n;                                       // 그룹 개수
    }

    find(x) {
        // 1. 루트 찾기
        let root = x;
        while (this.parent[root] !== root) root = this.parent[root];
        // 2. 경로 압축: 지나온 노드들이 루트를 바로 가리키게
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
        if (rootA === rootB) return false; // 이미 같은 그룹 (사이클)

        if (this.size[rootA] < this.size[rootB]) [rootA, rootB] = [rootB, rootA]; // 큰 쪽을 rootA 로
        this.parent[rootB] = rootA;       // 작은 그룹을 큰 그룹 밑에
        this.size[rootA] += this.size[rootB];
        this.count--;
        return true;
    }

    connected(a, b) {
        return this.find(a) === this.find(b);
    }

    groupSize(x) {
        return this.size[this.find(x)];
    }
}

// ============================================================
// 사용 예제
// ============================================================

// 1. 기본 - 합치고 확인하기 (노드 0 ~ 5)
const uf = new UnionFind(6);
uf.union(0, 1);
uf.union(1, 2);
uf.union(3, 4);
console.log(uf.connected(0, 2), uf.connected(0, 3), uf.count, uf.groupSize(2));
// true false 3 3   ← 그룹 {0,1,2}, {3,4}, {5}

// 2. 그룹 목록 뽑기 - 루트 기준으로 모으기
const groups = new Map();
for (let x = 0; x < 6; x++) {
    const root = uf.find(x);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(x);
}
console.log([...groups.values()]);
// [[0, 1, 2], [3, 4], [5]]

// 3. 사이클 찾기 - union 이 false 면 이미 연결된 두 점을 또 잇는 것 = 사이클
const cycleUf = new UnionFind(3);
for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
    if (!cycleUf.union(a, b)) console.log("사이클 발생:", [a, b]);
}
// 사이클 발생: [2, 0]

// 4. 노드가 1 ~ n 일 때 - 크기 n + 1, 그룹 수는 count - 1
const n = 5;
const uf1 = new UnionFind(n + 1);
uf1.union(1, 2);
uf1.union(4, 5);
console.log(uf1.count - 1);
// 3   ← {1,2}, {3}, {4,5}  (0 번은 안 쓰는 칸이라 뺌)

// 5. 크루스칼 - 모든 점을 최소 비용으로 연결 (최소 신장 트리)
//    비용이 싼 간선부터 보면서, 아직 다른 그룹인 두 점만 연결 (같은 그룹이면 사이클이라 버림)
const edges = [[0, 1, 1], [0, 2, 2], [1, 2, 5], [1, 3, 1], [2, 3, 8]]; // [a, b, 비용]
edges.sort((x, y) => x[2] - y[2]);
const mst = new UnionFind(4);
let total = 0;
const used = [];
for (const [a, b, cost] of edges) {
    if (mst.union(a, b)) {
        total += cost;
        used.push([a, b]);
    }
}
console.log(total, used);
// 4 [[0, 1], [1, 3], [0, 2]]

// 6. 격자 - (r, c) 칸을 번호 r * cols + c 로 바꿔서 사용 (땅 '1' 덩어리 개수)
const land = ["110", "010", "001"];
const rows = land.length;
const cols = land[0].length;
const gridUf = new UnionFind(rows * cols);
let landCount = 0;
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (land[r][c] !== "1") continue;
        landCount++;
        // 오른쪽, 아래쪽만 보면 모든 인접 쌍을 한 번씩 확인
        if (c + 1 < cols && land[r][c + 1] === "1") gridUf.union(r * cols + c, r * cols + c + 1);
        if (r + 1 < rows && land[r + 1][c] === "1") gridUf.union(r * cols + c, (r + 1) * cols + c);
    }
}
const islandRoots = new Set();
for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
        if (land[r][c] === "1") islandRoots.add(gridUf.find(r * cols + c));
console.log(landCount, islandRoots.size);
// 4 2   ← 땅 4 칸, 섬 2 개

// 7. 문자열 키 - 번호 대신 이름으로 (Map 버전)
const parentOf = new Map();
const findName = x => {
    if (!parentOf.has(x)) parentOf.set(x, x);
    let root = x;
    while (parentOf.get(root) !== root) root = parentOf.get(root);
    while (parentOf.get(x) !== root) {
        const next = parentOf.get(x);
        parentOf.set(x, root);
        x = next;
    }
    return root;
};
const unionName = (a, b) => parentOf.set(findName(b), findName(a));
for (const [a, b] of [["kim", "lee"], ["lee", "park"], ["choi", "jung"]]) unionName(a, b);
const nameGroups = new Set([...parentOf.keys()].map(findName));
console.log(findName("kim") === findName("park"), nameGroups.size);
// true 2   ← {kim, lee, park}, {choi, jung}

// 8. 경로 압축 효과 - 긴 사슬도 find 한 번이면 루트를 직접 가리킴
const chain = new UnionFind(5);
chain.parent = [0, 0, 1, 2, 3]; // 일부러 0 ← 1 ← 2 ← 3 ← 4 사슬로 만듦
console.log(chain.find(4), chain.parent);
// 0 [0, 0, 0, 0, 0]

// [함정] 루트가 아니라 노드끼리 바로 연결하면 그룹이 끊어짐
const wrongParent = [0, 1, 2];
const wrongFind = x => (wrongParent[x] === x ? x : wrongFind(wrongParent[x]));
wrongParent[1] = 0;  // union(0, 1) 을 "parent[b] = a" 로
wrongParent[1] = 2;  // union(2, 1) 을 "parent[b] = a" 로 → 1 이 0 과의 연결을 잃음
console.log(wrongFind(0) === wrongFind(2));
// false  ← 0-1-2 는 연결돼 있어야 하는데 끊어짐. 올바른 방법: parent[find(b)] = find(a)

module.exports = { UnionFind };
