/**
 * [프로그래머스 Lv.3] 네트워크 - 유니온 파인드 버전
 * 관련 개념 : ../../02_ds/ds_union_find.js (예제 1 - 합치고 그룹 개수 세기)
 * DFS 버전  : ../23_graph/Lv3_네트워크.js  ← 같은 문제를 다른 도구로. 비교해 보기
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "네트워크" 검색
 *
 * [문제 요약]
 *  - 컴퓨터 n 대 (0 ~ n-1), computers[i][j] = 1 이면 i 와 j 가 직접 연결
 *  - 연결된 묶음(네트워크)의 개수 반환
 *
 * [입출력 예]
 *  n    computers                              return
 *  3    [[1, 1, 0], [1, 1, 0], [0, 0, 1]]      2
 *  3    [[1, 1, 0], [1, 1, 1], [0, 1, 1]]      1
 *
 * [풀이 아이디어]
 *  1. 처음엔 컴퓨터마다 혼자 한 그룹 (count = n)
 *  2. 연결된 쌍 (i, j) 마다 union → 서로 다른 그룹이 합쳐질 때마다 count 가 1 줄어듦
 *  3. 남은 count 가 네트워크 수
 *
 * [DFS 와 비교]
 *  - DFS: "방문 안 한 컴퓨터에서 출발해 퍼져 나가기"
 *  - 유니온 파인드: "연결된 쌍을 하나씩 합치기" → 탐색 코드 없이 그룹 수가 바로 나옴
 *  - 행렬이 대칭이라 j > i 인 쪽만 보면 됨
 *
 * [시간복잡도] O(n²)
 */

function solution(n, computers) {
    const uf = new UnionFind(n); // 1.

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (computers[i][j] === 1) uf.union(i, j); // 2.
        }
    }
    return uf.count; // 3.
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
    { input: [3, [[1, 1, 0], [1, 1, 0], [0, 0, 1]]], expected: 2 },
    { input: [3, [[1, 1, 0], [1, 1, 1], [0, 1, 1]]], expected: 1 },
]);
