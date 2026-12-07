/**
 * [프로그래머스 Lv.3] 네트워크  (코딩테스트 고득점 Kit - 깊이/너비 우선 탐색)
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 4 - 인접 행렬, 예제 13 - 연결 요소 개수)
 * 다른 버전 : ../24_union_find/Lv3_네트워크_유니온파인드.js  ← 유니온 파인드로 푼 버전
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "네트워크" 검색
 *
 * [문제 요약]
 *  - 컴퓨터 n 대 (0 ~ n-1), computers[i][j] = 1 이면 i 와 j 가 직접 연결
 *  - 직접 또는 다른 컴퓨터를 거쳐 연결된 묶음 하나가 "네트워크" 하나
 *  - 네트워크(연결 요소)의 개수 반환
 *  - n 최대 200, computers[i][i] 는 항상 1
 *
 * [입출력 예]
 *  n    computers                              return
 *  3    [[1, 1, 0], [1, 1, 0], [0, 0, 1]]      2     ← {0, 1}, {2}
 *  3    [[1, 1, 0], [1, 1, 1], [0, 1, 1]]      1     ← {0, 1, 2}
 *
 * [풀이 아이디어]
 *  1. 아직 방문 안 한 컴퓨터를 만나면 → 새 네트워크 발견 (count + 1)
 *  2. 그 컴퓨터에서 DFS 로 연결된 컴퓨터를 전부 방문 표시
 *  3. 모든 컴퓨터에 대해 반복하면 count 가 네트워크 수
 *
 * [왜 인접 행렬 그대로?]
 *  - 이미 행렬로 주어졌고 n ≤ 200 이라 행렬을 그대로 돌아도 200² = 4 만 번
 *
 * [시간복잡도] O(n²)
 */

function solution(n, computers) {
    const visited = Array(n).fill(false);
    let count = 0;

    for (let start = 0; start < n; start++) {
        if (visited[start]) continue; // 이미 어떤 네트워크에 속함

        count++;                      // 1. 새 네트워크
        visited[start] = true;
        const stack = [start];
        while (stack.length > 0) {    // 2. 연결된 컴퓨터 전부 방문
            const cur = stack.pop();
            for (let next = 0; next < n; next++) {
                if (computers[cur][next] === 1 && !visited[next]) {
                    visited[next] = true;
                    stack.push(next);
                }
            }
        }
    }
    return count;
}

// [다른 풀이] 재귀 DFS - n ≤ 200 이라 깊이 걱정 없음
// function solution(n, computers) {
//     const visited = Array(n).fill(false);
//     const dfs = cur => {
//         visited[cur] = true;
//         for (let next = 0; next < n; next++) {
//             if (computers[cur][next] === 1 && !visited[next]) dfs(next);
//         }
//     };
//     let count = 0;
//     for (let i = 0; i < n; i++) if (!visited[i]) { dfs(i); count++; }
//     return count;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [3, [[1, 1, 0], [1, 1, 0], [0, 0, 1]]], expected: 2 },
    { input: [3, [[1, 1, 0], [1, 1, 1], [0, 1, 1]]], expected: 1 },
]);
