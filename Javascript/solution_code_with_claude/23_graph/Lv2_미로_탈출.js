/**
 * [프로그래머스 Lv.2] 미로 탈출
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 7 - 지도에서 위치 찾기, 예제 12 - 격자 BFS)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "미로 탈출" 검색
 *
 * [문제 요약]
 *  - 직사각형 미로 maps (문자열 배열): S 시작, E 출구, L 레버, O 통로, X 벽
 *  - 출구는 레버를 당긴 뒤에만 열림. 한 칸 이동에 1 초, 같은 칸을 여러 번 지나가도 됨
 *  - S → L → E 로 탈출하는 최소 시간 반환, 불가능하면 -1
 *  - 미로 크기 최대 100 × 100
 *
 * [입출력 예]
 *  maps                                                      result
 *  ["SOOOL", "XXXXO", "OOOOO", "OXXXX", "OOOOE"]             16
 *  ["LOOXS", "OOOOX", "OOOOO", "OOOOO", "EOOOO"]             -1    ← S 가 벽에 갇힘
 *
 * [풀이 아이디어]
 *  - 경로가 두 구간으로 나뉨: S → L, L → E. 각 구간은 독립적인 "최단 거리" 문제
 *  1. 지도에서 S, L, E 위치 찾기
 *  2. BFS 로 S → L 최단 거리, L → E 최단 거리 따로 구하기
 *  3. 둘 중 하나라도 못 가면 -1, 아니면 합
 *
 * [함정]
 *  - E 칸도 그냥 지나갈 수 있음 (레버 전에 E 를 지나도 됨) → 벽(X)만 막힌 칸
 *  - 두 번째 BFS 는 방문 배열을 새로 만들어야 함
 *
 * [시간복잡도] O(행 × 열)
 */

function solution(maps) {
    const rows = maps.length;
    const cols = maps[0].length;

    // 1. 문자 위치 찾기
    const find = ch => {
        for (let r = 0; r < rows; r++) {
            const c = maps[r].indexOf(ch);
            if (c !== -1) return [r, c];
        }
    };

    // start → goal 최단 거리 (못 가면 -1)
    const bfs = ([sr, sc], [gr, gc]) => {
        const dist = Array.from({ length: rows }, () => Array(cols).fill(-1));
        dist[sr][sc] = 0;
        const queue = [[sr, sc]];
        let head = 0;
        const dr = [-1, 1, 0, 0];
        const dc = [0, 0, -1, 1];
        while (head < queue.length) {
            const [r, c] = queue[head++];
            if (r === gr && c === gc) return dist[r][c];
            for (let d = 0; d < 4; d++) {
                const nr = r + dr[d];
                const nc = c + dc[d];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (maps[nr][nc] === "X" || dist[nr][nc] !== -1) continue;
                dist[nr][nc] = dist[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
        return -1;
    };

    // 2. 두 구간 따로
    const toLever = bfs(find("S"), find("L"));
    if (toLever === -1) return -1;
    const toExit = bfs(find("L"), find("E"));
    if (toExit === -1) return -1;

    // 3.
    return toLever + toExit;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["SOOOL", "XXXXO", "OOOOO", "OXXXX", "OOOOE"]], expected: 16 },
    { input: [["LOOXS", "OOOOX", "OOOOO", "OOOOO", "EOOOO"]], expected: -1 },
]);
