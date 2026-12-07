/**
 * [프로그래머스 Lv.2] 땅따먹기
 * 관련 개념 : ../../03_algo/algo_dp.js (위에서 내려오며 "지금 칸까지의 최대"를 저장)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "땅따먹기" 검색
 *
 * [문제 요약]
 *  - N 행 4 열 땅 land. 맨 위 행부터 한 행씩 내려오며 한 칸씩 밟고 점수를 얻음
 *  - 바로 윗 행에서 밟은 열과 같은 열은 밟을 수 없음
 *  - 마지막 행까지 내려왔을 때 얻을 수 있는 최고 점수 반환. N 최대 100,000
 *
 * [입출력 예]
 *  land                                     answer
 *  [[1,2,3,5],[5,6,7,8],[4,3,2,1]]          16       ← 5 → 7 → 4
 *
 * [풀이 아이디어]
 *  1. dp[r][c] = r 행 c 열을 밟고 끝났을 때 최고 점수
 *  2. dp[r][c] = land[r][c] + (윗 행에서 c 가 아닌 열들의 dp 중 최댓값)
 *  3. 답 = 마지막 행 dp 의 최댓값
 *  - 행마다 4 × 3 번만 비교 → 바로 윗 행만 있으면 되니 배열 하나로 갱신
 *
 * [함정]
 *  - 매 행에서 "가장 큰 칸"만 고르는 그리디는 틀림 (다음 행에서 같은 열 금지에 걸림)
 *    예) [[1,2,3,5],[5,6,7,100]] → 그리디는 5 를 골라서 100 을 못 밟음
 *  - 완전탐색은 4 × 3ⁿ⁻¹ → 불가능
 *
 * [시간복잡도] O(N × 4 × 4)
 */

function solution(land) {
    let prev = [...land[0]];                              // 첫 행은 그 칸 점수 그대로
    for (let r = 1; r < land.length; r++) {
        const cur = land[r].map((score, c) => {
            let bestAbove = 0;
            for (let pc = 0; pc < 4; pc++) {
                if (pc !== c) bestAbove = Math.max(bestAbove, prev[pc]); // 2.
            }
            return score + bestAbove;
        });
        prev = cur;
    }
    return Math.max(...prev);                             // 3.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[1, 2, 3, 5], [5, 6, 7, 8], [4, 3, 2, 1]]], expected: 16 },
    { input: [[[1, 2, 3, 5], [5, 6, 7, 100]]], expected: 103 },
]);

// [추가 검증] 모든 경로를 다 보는 느린 풀이와 랜덤 비교
function slowSolution(land) {
    const dfs = (r, lastCol) => {
        if (r === land.length) return 0;
        let best = 0;
        for (let c = 0; c < 4; c++) if (c !== lastCol) best = Math.max(best, land[r][c] + dfs(r + 1, c));
        return best;
    };
    return dfs(0, -1);
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const land = Array.from({ length: 1 + Math.floor(Math.random() * 6) }, () => Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 100)));
    if (solution(land) === slowSolution(land)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
