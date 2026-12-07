/**
 * [프로그래머스 Lv.2] 리코쳇 로봇
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (BFS 응용 - "한 번 이동"의 정의가 다른 격자)
 *             ../../02_ds/ds_graph.js (예제 6 - 방향 배열, 예제 12 - 격자 BFS)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "리코쳇 로봇" 검색
 *
 * [문제 요약]
 *  - 게임판 board ("." 빈칸, "D" 장애물, "R" 로봇 처음 위치, "G" 목표)
 *  - 한 번 움직이면 상하좌우 중 한 방향으로 "장애물이나 벽에 부딪힐 때까지" 미끄러짐
 *  - 목표 G 에 "멈추는" 최소 이동 횟수 반환, 불가능하면 -1
 *
 * [입출력 예]
 *  board                                                      result
 *  ["...D..R", ".D.G...", "....D.D", "D....D.", "..D...."]    7
 *  [".D.R", "....", ".G..", "...D"]                           -1
 *
 * [풀이 아이디어] - 격자 BFS 인데 "이웃"이 한 칸 옆이 아니라 "미끄러져 멈춘 칸"
 *  1. R 위치에서 BFS 시작
 *  2. 네 방향마다: 다음 칸이 범위 안이고 D 가 아닌 동안 계속 전진 → 멈춘 칸이 이웃
 *  3. 처음 멈춘 칸이면 거리 + 1 로 큐에 넣기. G 에서 꺼내면 그 거리가 답
 *
 * [함정]
 *  - G 를 "지나가는" 건 도착이 아님 → 멈춘 칸이 G 일 때만
 *  - 방문 체크는 멈춘 칸 기준 (미끄러지며 지나간 칸은 방문 처리 X)
 *
 * [시간복잡도] O(칸 수 × (가로 + 세로))
 */

function solution(board) {
    const R = board.length;
    const C = board[0].length;
    const dist = Array.from({ length: R }, () => Array(C).fill(-1));

    let start;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (board[r][c] === "R") start = [r, c];
    dist[start[0]][start[1]] = 0;                       // 1.
    const queue = [start];

    for (let head = 0; head < queue.length; head++) {
        const [r, c] = queue[head];
        if (board[r][c] === "G") return dist[r][c];
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            let nr = r, nc = c;                         // 2. 미끄러지기
            while (true) {
                const tr = nr + dr, tc = nc + dc;
                if (tr < 0 || tr >= R || tc < 0 || tc >= C || board[tr][tc] === "D") break;
                nr = tr;
                nc = tc;
            }
            if (dist[nr][nc] !== -1) continue;          // 3.
            dist[nr][nc] = dist[r][c] + 1;
            queue.push([nr, nc]);
        }
    }
    return -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["...D..R", ".D.G...", "....D.D", "D....D.", "..D...."]], expected: 7 },
    { input: [[".D.R", "....", ".G..", "...D"]], expected: -1 },
]);
