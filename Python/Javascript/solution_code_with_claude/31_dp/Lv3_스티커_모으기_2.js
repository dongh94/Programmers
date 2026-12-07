/**
 * [프로그래머스 Lv.3] 스티커 모으기(2)
 * 관련 개념 : ../../03_algo/algo_dp.js (예제 7 - 고르기 / 안 고르기, 이웃 금지)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "스티커 모으기" 검색
 *             (같은 모양의 문제: 코딩테스트 고득점 Kit 의 Lv.4 "도둑질")
 *
 * [문제 요약]
 *  - 원형으로 연결된 스티커들 sticker (각각 숫자가 적힘)
 *  - 스티커 하나를 뜯으면 양옆 스티커는 찢어져서 못 씀 (처음과 끝도 이웃)
 *  - 뜯어낸 스티커 숫자 합의 최댓값 반환. 스티커 최대 100,000 장
 *
 * [입출력 예]
 *  sticker                         answer
 *  [14, 6, 5, 11, 3, 9, 2, 10]     36      ← 6 + 11 + 9 + 10 (가장 큰 14 를 안 뜯는 쪽이 정답)
 *  [1, 3, 2, 5, 4]                 8       ← 3 + 5
 *
 * [풀이 아이디어] - 원형 → 일자 두 번
 *  - 일자라면: dp[i] = max(dp[i - 1] (i 안 뜯음), dp[i - 2] + sticker[i] (i 뜯음))
 *  - 원형이라 첫 번째와 마지막을 둘 다 뜯을 수 없음 → 두 경우로 나눠 일자 DP
 *  1. 첫 번째를 뜯는 경우 → 마지막은 제외: sticker[0 ~ n - 2]
 *  2. 첫 번째를 안 뜯는 경우 → sticker[1 ~ n - 1]
 *  3. 둘 중 큰 값 (스티커가 1 장이면 그 값)
 *
 * [함정]
 *  - 원형 조건을 무시하고 일자 DP 한 번만 하면 첫 장과 마지막 장을 같이 뜯는 오답
 *  - 길이 1 일 때 두 범위가 비어 버림 → 따로 처리
 *
 * [시간복잡도] O(n)
 */

function solution(sticker) {
    const n = sticker.length;
    if (n === 1) return sticker[0];                         // 3.

    const linear = (from, to) => {                          // sticker[from ~ to] 일자 DP
        let skip2 = 0; // dp[i - 2]
        let skip1 = 0; // dp[i - 1]
        for (let i = from; i <= to; i++) {
            const cur = Math.max(skip1, skip2 + sticker[i]);
            skip2 = skip1;
            skip1 = cur;
        }
        return skip1;
    };
    return Math.max(linear(0, n - 2), linear(1, n - 1));    // 1, 2.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[14, 6, 5, 11, 3, 9, 2, 10]], expected: 36 },
    { input: [[1, 3, 2, 5, 4]], expected: 8 },
    { input: [[7]], expected: 7 },
]);

// [추가 검증] 뜯을 스티커 조합을 비트마스크로 전부 보는 느린 풀이와 랜덤 비교
function slowSolution(sticker) {
    const n = sticker.length;
    let best = 0;
    for (let mask = 0; mask < 1 << n; mask++) {
        let ok = true, sum = 0;
        for (let i = 0; i < n && ok; i++) {
            if (!(mask & (1 << i))) continue;
            const next = (i + 1) % n;
            if (n > 1 && next !== i && mask & (1 << next)) ok = false; // 원형 이웃
            sum += sticker[i];
        }
        if (ok) best = Math.max(best, sum);
    }
    return best;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const sticker = Array.from({ length: 1 + Math.floor(Math.random() * 10) }, () => 1 + Math.floor(Math.random() * 20));
    if (solution(sticker) === slowSolution(sticker)) same++;
}
console.log(`랜덤 비교 (모든 조합을 보는 풀이와 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
