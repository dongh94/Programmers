/**
 * [프로그래머스 Lv.2] 무인도 여행
 * 관련 개념 : ../../02_ds/ds_graph.js (Part 2 - 격자도 그래프, 예제 13 - 연결 요소 크기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "무인도 여행" 검색
 *
 * [문제 요약]
 *  - 지도 maps: 문자열 배열. "X" 는 바다, 숫자 1 ~ 9 는 식량이 있는 땅
 *  - 상하좌우로 이어진 땅 덩어리 하나가 섬 하나, 섬의 값 = 숫자들의 합 (머물 수 있는 날 수)
 *  - 각 섬의 값을 오름차순으로 담아 반환, 섬이 없으면 [-1]
 *  - 지도 크기 최대 100 × 100
 *
 * [입출력 예]
 *  maps                                    result
 *  ["X591X", "X1X5X", "X231X", "1XXX1"]     [1, 1, 27]
 *  ["XXX", "XXX", "XXX"]                    [-1]
 *
 * [풀이 아이디어]
 *  1. 모든 칸을 돌다가 방문 안 한 땅을 만나면 → 새 섬
 *  2. 그 칸에서 BFS 로 이어진 땅을 전부 방문하며 숫자를 더한다
 *  3. 섬마다 합을 모아 오름차순 정렬, 비어 있으면 [-1]
 *
 * [함정]
 *  - maps 는 문자열 배열이라 maps[r][c] 는 문자 → Number(...) 로 더하기
 *  - 방문 표시를 Set 에 "r,c" 문자열로 해도 되지만 2 차원 boolean 배열이 더 빠름
 *
 * [시간복잡도] O(행 × 열)
 */

function solution(maps) {
    const rows = maps.length;
    const cols = maps[0].length;
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    const islands = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (maps[r][c] === "X" || visited[r][c]) continue;

            // 1. 새 섬 발견 → 2. BFS 로 합 구하기
            visited[r][c] = true;
            const queue = [[r, c]];
            let head = 0;
            let food = 0;
            while (head < queue.length) {
                const [cr, cc] = queue[head++];
                food += Number(maps[cr][cc]);
                for (let d = 0; d < 4; d++) {
                    const nr = cr + dr[d];
                    const nc = cc + dc[d];
                    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue; // 범위 밖
                    if (maps[nr][nc] === "X" || visited[nr][nc]) continue;      // 바다 / 이미 감
                    visited[nr][nc] = true;
                    queue.push([nr, nc]);
                }
            }
            islands.push(food);
        }
    }

    // 3.
    return islands.length === 0 ? [-1] : islands.sort((a, b) => a - b);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["X591X", "X1X5X", "X231X", "1XXX1"]], expected: [1, 1, 27] },
    { input: [["XXX", "XXX", "XXX"]], expected: [-1] },
]);
