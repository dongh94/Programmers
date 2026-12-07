/**
 * [프로그래머스 Lv.2] [PCCP 기출문제] 석유 시추
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (BFS 로 덩어리에 번호 붙이기 + 결과 재사용)
 *             ../../02_ds/ds_graph.js (예제 13 - 연결 요소 개수와 크기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "석유 시추" 검색
 *
 * [문제 요약]
 *  - 땅 land (n × m). 1 = 석유, 0 = 빈 땅. 상하좌우로 붙은 석유는 한 덩어리
 *  - 시추관을 열 하나에 수직으로 꽂으면, 그 열이 지나는 석유 덩어리들을 "통째로" 얻음
 *  - 시추관 하나로 얻을 수 있는 석유 양의 최댓값 반환
 *  - n, m 최대 500
 *
 * [입출력 예]
 *  land (5 × 8)                                                              result
 *  [[0,0,0,1,1,1,0,0],[0,0,0,0,1,1,0,0],[1,1,0,0,0,1,1,0],[1,1,1,0,0,0,0,0],[1,1,1,0,0,0,1,1]]   9
 *
 * [풀이 아이디어] - 덩어리마다 BFS 는 "한 번만"
 *  1. 아직 번호 없는 석유 칸에서 BFS → 덩어리 번호 id 를 칸마다 적고, 크기를 size[id] 에 저장
 *  2. 열마다 위에서 아래로 훑으며 만난 덩어리 번호를 Set 에 모은다 (같은 덩어리 중복 방지)
 *  3. Set 안 덩어리들의 크기 합 → 최댓값
 *
 * [함정]
 *  - 열마다 BFS 를 새로 돌리면 500 열 × 25 만 칸 → 시간초과. 덩어리 정보는 미리 한 번만 구하기
 *  - 한 열에 같은 덩어리가 여러 번 걸려도 한 번만 더하기 → Set
 *
 * [시간복잡도] O(n × m)
 */

function solution(land) {
    const n = land.length;
    const m = land[0].length;
    const id = Array.from({ length: n }, () => Array(m).fill(-1));
    const size = [];

    // 1. 덩어리 번호 붙이기
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < m; c++) {
            if (land[r][c] !== 1 || id[r][c] !== -1) continue;
            const myId = size.length;
            id[r][c] = myId;
            const queue = [[r, c]];
            for (let head = 0; head < queue.length; head++) {
                const [cr, cc] = queue[head];
                for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nr = cr + dr, nc = cc + dc;
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                    if (land[nr][nc] !== 1 || id[nr][nc] !== -1) continue;
                    id[nr][nc] = myId;
                    queue.push([nr, nc]);
                }
            }
            size.push(queue.length);
        }
    }

    // 2, 3. 열마다 지나는 덩어리 크기 합
    let best = 0;
    for (let c = 0; c < m; c++) {
        const hit = new Set();
        for (let r = 0; r < n; r++) if (id[r][c] !== -1) hit.add(id[r][c]);
        let oil = 0;
        for (const k of hit) oil += size[k];
        best = Math.max(best, oil);
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [[[0, 0, 0, 1, 1, 1, 0, 0], [0, 0, 0, 0, 1, 1, 0, 0], [1, 1, 0, 0, 0, 1, 1, 0], [1, 1, 1, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0, 1, 1]]],
        expected: 9,
    },
]);

// [추가 검증] 열마다 BFS 를 새로 돌리는 느린 풀이와 랜덤 비교
function slowSolution(land) {
    const n = land.length, m = land[0].length;
    let best = 0;
    for (let c = 0; c < m; c++) {
        const visited = Array.from({ length: n }, () => Array(m).fill(false));
        let oil = 0;
        for (let r = 0; r < n; r++) {
            if (land[r][c] !== 1 || visited[r][c]) continue;
            visited[r][c] = true;
            const queue = [[r, c]];
            for (let head = 0; head < queue.length; head++) {
                const [cr, cc] = queue[head];
                for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nr = cr + dr, nc = cc + dc;
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m || land[nr][nc] !== 1 || visited[nr][nc]) continue;
                    visited[nr][nc] = true;
                    queue.push([nr, nc]);
                }
            }
            oil += queue.length;
        }
        best = Math.max(best, oil);
    }
    return best;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const n = 1 + Math.floor(Math.random() * 7), m = 1 + Math.floor(Math.random() * 7);
    const land = Array.from({ length: n }, () => Array.from({ length: m }, () => (Math.random() < 0.5 ? 1 : 0)));
    if (solution(land) === slowSolution(land)) same++;
}
console.log(`랜덤 비교 (열마다 BFS 하는 느린 풀이와 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
