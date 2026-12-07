/**
 * [프로그래머스 Lv.3] 섬 연결하기  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../02_ds/ds_union_find.js (예제 5 - 크루스칼, 최소 신장 트리)
 *             ../../01_basic/basic_sort.js (비용 순 정렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "섬 연결하기" 검색
 *
 * [문제 요약]
 *  - 섬 n 개 (0 ~ n-1), costs = [[섬 a, 섬 b, 다리 건설 비용], ...]
 *  - 모든 섬이 서로 오갈 수 있도록(직접 또는 다른 섬을 거쳐) 다리를 지을 때 최소 비용 반환
 *  - n 최대 100, 연결할 수 없는 경우는 주어지지 않음
 *
 * [입출력 예]
 *  n    costs                                                          return
 *  4    [[0, 1, 1], [0, 2, 2], [1, 2, 5], [1, 3, 1], [2, 3, 8]]        4
 *    0-1 (1), 1-3 (1), 0-2 (2) 을 지으면 합 4 로 모두 연결
 *
 * [풀이 아이디어] - 크루스칼 알고리즘
 *  1. 다리를 비용이 싼 순서로 정렬
 *  2. 싼 다리부터 보면서:
 *     - 두 섬이 아직 다른 그룹이면 다리를 짓는다 (union, 비용 추가)
 *     - 이미 같은 그룹이면 건너뜀 (지어 봤자 돌아가는 길이 하나 더 생길 뿐 = 사이클)
 *  3. 다리를 n - 1 개 지으면 모든 섬이 연결됨 → 그때까지의 비용 합
 *
 * [왜 싼 것부터 골라도 최적인가?]
 *  - 서로 다른 두 그룹을 잇는 다리 중 가장 싼 것은, 어떤 최적 답에도 넣을 수 있다는 게 알려져 있음
 *    (탐욕법이 맞는 대표 사례 - 03_algo 의 그리디에서 다시)
 *
 * [시간복잡도] O(E log E) (E = 다리 후보 수)
 */

function solution(n, costs) {
    // 1. 비용 오름차순
    const bridges = [...costs].sort((a, b) => a[2] - b[2]);

    const uf = new UnionFind(n);
    let total = 0;
    let built = 0;

    // 2. 싼 다리부터
    for (const [a, b, cost] of bridges) {
        if (uf.union(a, b)) {   // 다른 그룹일 때만 연결됨
            total += cost;
            built++;
            if (built === n - 1) break; // 3. 다 연결됨
        }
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
    { input: [4, [[0, 1, 1], [0, 2, 2], [1, 2, 5], [1, 3, 1], [2, 3, 8]]], expected: 4 },
    { input: [3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]], expected: 4 },
]);
