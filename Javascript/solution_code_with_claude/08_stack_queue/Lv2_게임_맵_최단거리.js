/**
 * [프로그래머스 Lv.2] 게임 맵 최단거리
 * 관련 개념 : ../../01_basic/basic_push_pop.js (BFS 큐 - push 로 넣고, shift 대신 head 포인터로 꺼내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "게임 맵 최단거리" 검색 (DFS/BFS 분류)
 *
 * [문제 요약]
 *  - n x m 격자 maps 가 주어짐. 1 은 지나갈 수 있는 길, 0 은 벽
 *  - 왼쪽 위 (0, 0) 에서 출발해 오른쪽 아래 (n-1, m-1) 까지 가는 최단 경로의 "칸 수" 반환
 *    (출발 칸과 도착 칸도 셈)
 *  - 상하좌우로만 한 칸씩 이동, 격자 밖으로 못 나감
 *  - 도착할 수 없으면 -1
 *
 * [입출력 예]
 *  maps                                                                      answer
 *  [[1,0,1,1,1],[1,0,1,0,1],[1,0,1,1,1],[1,1,1,0,1],[0,0,0,0,1]]             11
 *  [[1,0,1,1,1],[1,0,1,0,1],[1,0,1,1,1],[1,1,1,0,0],[0,0,0,0,1]]             -1
 *
 * [풀이 아이디어]  BFS (너비 우선 탐색)
 *  1. dist[r][c] = 출발점에서 (r, c) 까지의 칸 수 (0 이면 아직 방문 안 함)
 *  2. 출발점을 큐에 넣고 dist = 1
 *  3. 큐 앞에서 하나 꺼내 → 상하좌우 이웃 중 "격자 안 + 길 + 미방문"인 칸을
 *     dist = 현재 + 1 로 기록하고 큐에 넣는다
 *  4. 큐가 빌 때까지 반복. 도착 칸의 dist 가 0 이면 못 간 것 → -1
 *
 * [왜 BFS?]
 *  - BFS 는 출발점에서 거리 1, 2, 3 ... 순서로 "가까운 칸부터" 퍼져 나감
 *    → 어떤 칸에 처음 도착한 순간의 거리가 곧 최단거리
 *  - DFS 는 한 길로 끝까지 가버려서 최단을 보장 못함 (모든 경로를 봐야 함 → 시간초과)
 *
 * [왜 shift 대신 head 포인터?]
 *  - queue.shift() 는 맨 앞을 빼고 나머지를 전부 한 칸씩 당김 → 한 번에 O(큐 길이)
 *    칸이 최대 10,000 개라 shift 를 쓰면 최악 O(칸 수²) 가 될 수 있음
 *  - head 인덱스만 1 씩 옮기면 꺼내기가 O(1)
 *    (배열 앞부분은 안 지우고 "이미 꺼낸 것"으로 취급만 함)
 *
 * [시간복잡도] O(n · m) - 모든 칸을 최대 한 번씩 방문
 */

function solution(maps) {
    const rows = maps.length;
    const cols = maps[0].length;

    // 상, 하, 좌, 우
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];

    // 1. 거리 표 (0 = 미방문)
    const dist = Array.from({ length: rows }, () => new Array(cols).fill(0));

    // 2. 출발점
    const queue = [[0, 0]];
    let head = 0; // 다음에 꺼낼 위치
    dist[0][0] = 1;

    while (head < queue.length) {
        // 3. 큐 앞에서 꺼내기 (shift 대신 head 이동)
        const [r, c] = queue[head];
        head++;

        for (let d = 0; d < 4; d++) {
            const nr = r + dr[d];
            const nc = c + dc[d];

            // 격자 밖이면 무시
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
            // 벽이거나 이미 방문했으면 무시
            if (maps[nr][nc] === 0 || dist[nr][nc] !== 0) continue;

            dist[nr][nc] = dist[r][c] + 1;
            queue.push([nr, nc]);
        }
    }

    // 4. 도착 칸
    const answer = dist[rows - 1][cols - 1];
    return answer === 0 ? -1 : answer;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [[[1, 0, 1, 1, 1], [1, 0, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 1, 0, 1], [0, 0, 0, 0, 1]]],
        expected: 11,
    },
    {
        input: [[[1, 0, 1, 1, 1], [1, 0, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 1, 0, 0], [0, 0, 0, 0, 1]]],
        expected: -1,
    },
    { input: [[[1, 1], [1, 1]]], expected: 3 },
]);
