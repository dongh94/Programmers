/**
 * [프로그래머스 Lv.0] 안전지대
 * 관련 개념 : ../../01_basic/basic_array_create.js (Array.from 으로 2차원 배열 새로 만들기)
 *             ../../01_basic/basic_flat.js         (flat() 으로 2차원 → 1차원 펼친 뒤 filter 로 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "안전지대" 검색
 *
 * [문제 요약]
 *  - n x n 크기의 지도 board 가 주어짐. 1 은 지뢰, 0 은 빈 칸
 *  - 지뢰 칸 자신 + 그 주변 8칸(상하좌우, 대각선)은 "위험 지역"
 *  - 위험 지역이 아닌 칸(안전한 칸)의 개수를 반환
 *  - 지도 바깥은 신경 쓰지 않음 (가장자리 지뢰는 주변 칸이 일부 없음)
 *
 * [입출력 예]
 *  board                                                         result
 *  [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0]]  16
 *  [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,1,1,0],[0,0,0,0,0]]  13
 *  6x6 이 전부 1                                                  0
 *
 * [풀이 아이디어]
 *  1. board 와 같은 크기의 "위험 표시판" danger 를 Array.from 으로 새로 만든다 (전부 false)
 *  2. board 를 돌면서 지뢰(1)를 만나면, 그 칸 기준 -1 ~ +1 범위의 9칸을 danger 에 true 로 표시
 *     (지도 밖으로 나가는 좌표는 건너뜀)
 *  3. danger.flat() 으로 한 줄로 펼친 뒤, false 인 칸만 filter 해서 length 가 정답
 *
 * [함정]
 *  - board 자체에 바로 표시(예: 1 로 바꾸기)하면, 새로 표시한 칸을 다음 반복에서
 *    "지뢰"로 착각해 위험 지역이 계속 번져나감 → 그래서 표시판을 따로 만든다
 *  - Array(n).fill([]) 처럼 만들면 모든 줄이 "같은 배열"을 공유함 → 꼭 Array.from 으로 줄마다 새로 만들기
 *
 * [시간복잡도] O(n²) (칸마다 최대 9칸 표시)
 */

function solution(board) {
    const n = board.length;

    // 1. 위험 표시판 (줄마다 새 배열을 만들어야 서로 공유되지 않음)
    const danger = Array.from({ length: n }, () => Array(n).fill(false));

    // 2. 지뢰를 찾으면 주변 9칸 표시
    for (let row = 0; row < n; row++) {
        for (let col = 0; col < n; col++) {
            if (board[row][col] !== 1) continue;

            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    const r = row + dr;
                    const c = col + dc;
                    // 지도 밖이면 건너뛰기
                    if (r < 0 || r >= n || c < 0 || c >= n) continue;
                    danger[r][c] = true;
                }
            }
        }
    }

    // 3. 펼쳐서 안전한(false) 칸만 세기
    return danger.flat().filter(isDanger => !isDanger).length;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [[[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0]]],
        expected: 16,
    },
    {
        input: [[[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 1, 1, 0], [0, 0, 0, 0, 0]]],
        expected: 13,
    },
    {
        input: [[
            [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1],
        ]],
        expected: 0,
    },
    { input: [[[1]]], expected: 0 }, // 1x1 지뢰
    { input: [[[0, 0], [0, 0]]], expected: 4 }, // 지뢰 없음
]);
