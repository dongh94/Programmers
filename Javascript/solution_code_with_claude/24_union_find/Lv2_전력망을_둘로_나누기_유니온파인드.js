/**
 * [프로그래머스 Lv.2] 전력망을 둘로 나누기 - 유니온 파인드 버전
 * 관련 개념 : ../../02_ds/ds_union_find.js (groupSize - 그룹 크기)
 * BFS 버전  : ../23_graph/Lv2_전력망을_둘로_나누기.js  ← 같은 문제를 다른 도구로. 비교해 보기
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "전력망을 둘로 나누기" 검색
 *
 * [문제 요약]
 *  - 송전탑 n 개가 전선 wires 로 하나의 트리로 연결됨
 *  - 전선 하나를 끊었을 때 두 전력망 송전탑 개수 차이의 최솟값
 *
 * [입출력 예]
 *  n    wires                                                                  result
 *  9    [[1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7], [7, 8], [7, 9]]        3
 *  4    [[1, 2], [2, 3], [3, 4]]                                               0
 *  7    [[1, 2], [2, 7], [3, 7], [3, 4], [4, 5], [6, 7]]                       1
 *
 * [풀이 아이디어]
 *  - 유니온 파인드는 "끊기"를 못 함 → 거꾸로 생각: "끊을 전선 하나만 빼고 나머지를 전부 합친다"
 *  1. 전선 i 를 끊는다고 정하고, 새 유니온 파인드에 i 를 뺀 전선을 모두 union
 *  2. 끊은 전선의 한쪽 끝(a)이 속한 그룹 크기 = size, 반대쪽은 n - size
 *  3. 모든 i 에 대해 |size - (n - size)| 의 최솟값
 *
 * [BFS 와 비교]
 *  - BFS 버전은 "그 전선을 건너지 않게" 탐색, 이 버전은 "그 전선을 빼고 합치기"
 *  - 핵심 교훈: 유니온 파인드는 삭제가 안 되니, 삭제가 필요하면 "처음부터 다시 합치기"로 바꿔 생각
 *
 * [시간복잡도] O(n²)
 */

function solution(n, wires) {
    let best = n;

    for (let cut = 0; cut < wires.length; cut++) {
        // 1. cut 번째 전선만 빼고 전부 연결
        const uf = new UnionFind(n + 1); // 송전탑 1 ~ n
        wires.forEach(([a, b], i) => {
            if (i !== cut) uf.union(a, b);
        });

        // 2. 끊은 전선 한쪽의 그룹 크기
        const size = uf.groupSize(wires[cut][0]);
        best = Math.min(best, Math.abs(size - (n - size))); // 3.
    }
    return best;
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
    { input: [9, [[1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [4, 7], [7, 8], [7, 9]]], expected: 3 },
    { input: [4, [[1, 2], [2, 3], [3, 4]]], expected: 0 },
    { input: [7, [[1, 2], [2, 7], [3, 7], [3, 4], [4, 5], [6, 7]]], expected: 1 },
]);
