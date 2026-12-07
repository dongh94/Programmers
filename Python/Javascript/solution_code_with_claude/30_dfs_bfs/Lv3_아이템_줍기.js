/**
 * [프로그래머스 Lv.3] 아이템 줍기  (코딩테스트 고득점 Kit - 깊이/너비 우선 탐색(DFS/BFS))
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (BFS 최단 거리 - 지도를 직접 만들어서)
 *             ../../02_ds/ds_graph.js (예제 12 - 격자 BFS)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "아이템 줍기" 검색
 *
 * [문제 요약]
 *  - 좌표평면에 직사각형들이 겹쳐 있고, 이들을 합친 다각형의 "바깥 테두리"만 따라 이동 가능
 *  - rectangle = [[왼쪽 아래 x, y, 오른쪽 위 x, y], ...] (좌표 1 ~ 50)
 *  - 캐릭터 위치에서 아이템 위치까지 테두리를 따라가는 최단 거리 반환
 *
 * [입출력 예]
 *  rectangle                                       characterX, Y   itemX, Y   result
 *  [[1,1,7,4],[3,2,5,5],[4,3,6,9],[2,6,8,8]]        1, 3            7, 8       17
 *  [[1,1,8,4],[2,2,4,9],[3,6,9,8],[6,3,7,7]]        9, 7            6, 1       11
 *  [[1,1,5,7]]                                     1, 1            4, 7       9
 *  [[2,2,5,5],[1,3,6,4],[3,1,4,6]]                 1, 4            6, 3       10
 *
 * [풀이 아이디어] - 좌표를 2 배로 늘려서 격자 BFS
 *  1. 좌표를 2 배로 → 102 × 102 격자
 *     (그대로 쓰면 ㄷ 자로 붙은 두 테두리 칸이 붙어 보여서 "가로지르는" 잘못된 길이 생김)
 *  2. 직사각형마다 테두리 칸은 1 (길), 안쪽 칸은 2 (막힘). 안쪽 표시는 다른 직사각형 테두리보다 우선
 *  3. 길(1)만 따라 BFS → 거리 / 2
 *
 * [함정]
 *  - 2 배로 안 늘리면 예제 1 같은 경우 답이 짧게 나옴 (가장 유명한 함정)
 *  - 다른 직사각형 안에 들어간 테두리는 길이 아님 → 안쪽 표시(2)가 덮어써야 함
 *
 * [시간복잡도] O(102 × 102)
 */

function solution(rectangle, characterX, characterY, itemX, itemY) {
    const SIZE = 102;
    const map = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));

    for (const rect of rectangle) {                          // 2.
        const [x1, y1, x2, y2] = rect.map(v => v * 2);       // 1.
        for (let x = x1; x <= x2; x++) {
            for (let y = y1; y <= y2; y++) {
                const inside = x > x1 && x < x2 && y > y1 && y < y2;
                if (inside) map[x][y] = 2;                   // 안쪽은 항상 막힘
                else if (map[x][y] !== 2) map[x][y] = 1;     // 테두리 (다른 직사각형 안이 아니면)
            }
        }
    }

    const sx = characterX * 2, sy = characterY * 2;          // 3.
    const dist = Array.from({ length: SIZE }, () => Array(SIZE).fill(-1));
    dist[sx][sy] = 0;
    const queue = [[sx, sy]];
    for (let head = 0; head < queue.length; head++) {
        const [x, y] = queue[head];
        if (x === itemX * 2 && y === itemY * 2) return dist[x][y] / 2;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE) continue;
            if (map[nx][ny] !== 1 || dist[nx][ny] !== -1) continue;
            dist[nx][ny] = dist[x][y] + 1;
            queue.push([nx, ny]);
        }
    }
    return -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[1, 1, 7, 4], [3, 2, 5, 5], [4, 3, 6, 9], [2, 6, 8, 8]], 1, 3, 7, 8], expected: 17 },
    { input: [[[1, 1, 8, 4], [2, 2, 4, 9], [3, 6, 9, 8], [6, 3, 7, 7]], 9, 7, 6, 1], expected: 11 },
    { input: [[[1, 1, 5, 7]], 1, 1, 4, 7], expected: 9 },
    { input: [[[2, 2, 5, 5], [1, 3, 6, 4], [3, 1, 4, 6]], 1, 4, 6, 3], expected: 10 },
]);
