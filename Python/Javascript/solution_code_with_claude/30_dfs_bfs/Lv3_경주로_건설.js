/**
 * [프로그래머스 Lv.3] 경주로 건설  (2020 카카오 인턴십)
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (상태를 늘린 탐색 - (행, 열, 방향), 예제 9 - 비용이 다름)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "경주로 건설" 검색
 *
 * [문제 요약]
 *  - N × N 격자 board (0 = 빈칸, 1 = 벽). (0, 0) 에서 (N-1, N-1) 까지 경주로를 만든다
 *  - 직선 도로 한 칸 100 원, 방향이 꺾이는 곳(코너)은 추가로 500 원
 *  - 최소 건설 비용 반환. N 최대 25
 *
 * [입출력 예]
 *  board                                            result
 *  [[0,0,0],[0,0,0],[0,0,0]]                        900    ← 직선 4 칸 (400) + 코너 1 번 (500)
 *  [[0,0,1,0],[0,0,0,0],[0,1,0,1],[1,0,0,0]]        2100
 *
 * [풀이 아이디어] - 상태 = (행, 열, 들어온 방향)
 *  - 같은 칸이라도 "어느 방향으로 들어왔나"에 따라 다음 비용이 달라짐
 *    → 칸마다 최소 비용 하나만 저장하면, 지금은 비싸도 방향 덕분에 나중에 싸지는 길을 버리게 됨
 *  1. cost[r][c][dir] = 그 방향으로 (r, c) 에 들어왔을 때의 최소 비용
 *  2. 큐에서 꺼낸 상태에서 네 방향으로: 같은 방향이면 + 100, 다르면 + 600
 *  3. 더 싸게 도착한 경우에만 갱신하고 큐에 다시 넣기 (비용이 달라서 처음 도착이 최소가 아닐 수 있음)
 *  4. 도착 칸의 네 방향 비용 중 최솟값
 *
 * [함정]
 *  - 일반 BFS 처럼 "처음 방문하면 끝"으로 하면 오답 (비용이 모두 같지 않음)
 *  - 방향 정보 없이 cost[r][c] 만 쓰면 일부 테스트에서 오답 (유명한 함정)
 *
 * [다른 방법]
 *  - 상태 (r, c, dir) 위에서 다익스트라 (힙) - 더 정석. 여기선 N ≤ 25 라 "갱신되면 다시 넣기"로 충분
 *
 * [시간복잡도] 상태 N × N × 4 개, 각 상태는 비용이 줄 때만 다시 처리
 */

function solution(board) {
    const N = board.length;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];         // 위, 아래, 왼, 오
    const cost = Array.from({ length: N }, () =>
        Array.from({ length: N }, () => Array(4).fill(Infinity))); // 1.

    const queue = [];
    for (let d = 0; d < 4; d++) {
        cost[0][0][d] = 0;                                   // 출발점은 어느 방향으로 시작해도 0
        queue.push([0, 0, d]);
    }

    for (let head = 0; head < queue.length; head++) {
        const [r, c, d] = queue[head];
        for (let nd = 0; nd < 4; nd++) {                     // 2.
            const nr = r + dirs[nd][0], nc = c + dirs[nd][1];
            if (nr < 0 || nr >= N || nc < 0 || nc >= N || board[nr][nc] === 1) continue;
            const next = cost[r][c][d] + (nd === d ? 100 : 600);
            if (next < cost[nr][nc][nd]) {                   // 3.
                cost[nr][nc][nd] = next;
                queue.push([nr, nc, nd]);
            }
        }
    }
    return Math.min(...cost[N - 1][N - 1]);                  // 4.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]], expected: 900 },
    { input: [[[0, 0, 1, 0], [0, 0, 0, 0], [0, 1, 0, 1], [1, 0, 0, 0]]], expected: 2100 },
]);

// [추가 검증] 작은 격자에서 모든 경로(같은 칸 재방문 X)를 DFS 로 다 보는 느린 풀이와 랜덤 비교
function slowSolution(board) {
    const N = board.length;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const visited = Array.from({ length: N }, () => Array(N).fill(false));
    let best = Infinity;
    const dfs = (r, c, d, sum) => {
        if (sum >= best) return;
        if (r === N - 1 && c === N - 1) { best = sum; return; }
        for (let nd = 0; nd < 4; nd++) {
            const nr = r + dirs[nd][0], nc = c + dirs[nd][1];
            if (nr < 0 || nr >= N || nc < 0 || nc >= N || board[nr][nc] === 1 || visited[nr][nc]) continue;
            visited[nr][nc] = true;
            dfs(nr, nc, nd, sum + (d === -1 || nd === d ? 100 : 600));
            visited[nr][nc] = false;
        }
    };
    visited[0][0] = true;
    dfs(0, 0, -1, 0);
    return best;
}
let same = 0, tried = 0;
while (tried < 300) {
    const N = 3 + Math.floor(Math.random() * 3);
    const board = Array.from({ length: N }, () => Array.from({ length: N }, () => (Math.random() < 0.25 ? 1 : 0)));
    board[0][0] = 0;
    board[N - 1][N - 1] = 0;
    const slow = slowSolution(board);
    if (slow === Infinity) continue;                         // 도착 불가능한 판은 문제 조건에 없으니 건너뜀
    tried++;
    if (solution(board) === slow) same++;
}
console.log(`랜덤 비교 (모든 경로를 다 보는 풀이와 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
