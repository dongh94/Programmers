/**
 * [프로그래머스 Lv.3] 파괴되지 않은 건물  (2022 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_prefix_sum.js (예제 6 - 2 차원 차이 배열)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "파괴되지 않은 건물" 검색
 *
 * [문제 요약]
 *  - N × M 격자의 건물 내구도 board
 *  - skill = [type, r1, c1, r2, c2, degree]
 *    type 1 = 적의 공격 (직사각형 안 내구도 - degree), type 2 = 아군 회복 (+ degree)
 *  - 모든 skill 후 내구도가 1 이상인(파괴되지 않은) 건물 수 반환
 *  - board 최대 1,000 × 1,000, skill 최대 250,000 개
 *
 * [입출력 예]
 *  board (4 × 5, 전부 5), skill 4 개                                    → 10
 *  board [[1,2,3],[4,5,6],[7,8,9]], skill [[1,1,1,2,2,4],[1,0,0,1,1,2],[2,2,0,2,0,100]] → 6
 *
 * [풀이 아이디어] - 2 차원 차이 배열
 *  - skill 마다 직사각형 전체를 고치면 최악 25 만 × 100 만 → 절대 불가
 *  1. skill 마다 네 모서리에만 표시 (O(1))
 *     (r1, c1) +v · (r1, c2 + 1) -v · (r2 + 1, c1) -v · (r2 + 1, c2 + 1) +v   (공격이면 v = -degree)
 *  2. 가로 방향 누적합 → 세로 방향 누적합 = 칸마다 변화량
 *  3. board + 변화량 > 0 인 칸 세기
 *
 * [함정]
 *  - 차이 배열 크기를 (N + 1) × (M + 1) 로 (r2 + 1, c2 + 1 이 밖으로 나감)
 *  - 누적합 순서는 가로 → 세로든 세로 → 가로든 상관없지만 둘 다 해야 함
 *
 * [시간복잡도] O(skill 수 + N × M)
 */

function solution(board, skill) {
    const N = board.length;
    const M = board[0].length;
    const d = Array.from({ length: N + 1 }, () => Array(M + 1).fill(0));

    for (const [type, r1, c1, r2, c2, degree] of skill) {          // 1.
        const v = type === 1 ? -degree : degree;
        d[r1][c1] += v;
        d[r1][c2 + 1] -= v;
        d[r2 + 1][c1] -= v;
        d[r2 + 1][c2 + 1] += v;
    }
    for (let i = 0; i <= N; i++) for (let j = 1; j <= M; j++) d[i][j] += d[i][j - 1]; // 2. 가로
    for (let i = 1; i <= N; i++) for (let j = 0; j <= M; j++) d[i][j] += d[i - 1][j]; //    세로

    let alive = 0;
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) {
            if (board[i][j] + d[i][j] > 0) alive++;                // 3.
        }
    }
    return alive;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [
            [[5, 5, 5, 5, 5], [5, 5, 5, 5, 5], [5, 5, 5, 5, 5], [5, 5, 5, 5, 5]],
            [[1, 0, 0, 3, 4, 4], [1, 2, 0, 2, 3, 2], [2, 1, 0, 3, 1, 2], [1, 0, 1, 3, 3, 1]],
        ],
        expected: 10,
    },
    {
        input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 1, 1, 2, 2, 4], [1, 0, 0, 1, 1, 2], [2, 2, 0, 2, 0, 100]]],
        expected: 6,
    },
]);

// [추가 검증] 직사각형을 직접 고치는 느린 풀이와 랜덤 비교
function slowSolution(board, skill) {
    const b = board.map(row => [...row]);
    for (const [type, r1, c1, r2, c2, degree] of skill) {
        for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) b[i][j] += type === 1 ? -degree : degree;
    }
    return b.flat().filter(v => v > 0).length;
}
const rand = n => Math.floor(Math.random() * n);
let same = 0;
for (let t = 0; t < 300; t++) {
    const N = 1 + rand(5), M = 1 + rand(5);
    const board = Array.from({ length: N }, () => Array.from({ length: M }, () => 1 + rand(10)));
    const skill = Array.from({ length: 1 + rand(6) }, () => {
        const r1 = rand(N), r2 = r1 + rand(N - r1), c1 = rand(M), c2 = c1 + rand(M - c1);
        return [1 + rand(2), r1, c1, r2, c2, 1 + rand(8)];
    });
    if (solution(board, skill) === slowSolution(board, skill)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
