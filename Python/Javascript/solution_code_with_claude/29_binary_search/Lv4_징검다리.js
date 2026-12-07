/**
 * [프로그래머스 Lv.4] 징검다리  (코딩테스트 고득점 Kit - 이분탐색)  ★도전 문제
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 4 - 가장 큰 값 매개변수 탐색, "최솟값의 최댓값")
 *             ../../03_algo/algo_greedy.js (가능한지 확인할 때 앞에서부터 그리디)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "징검다리" 검색 ("징검다리 건너기"와 다른 문제)
 *
 * [문제 요약]
 *  - 출발지(0)부터 도착지(distance)까지 사이에 바위 위치 rocks
 *  - 바위를 정확히 n 개 제거했을 때, "인접한 지점 사이 거리의 최솟값"이 가장 크게 되도록 할 때 그 값 반환
 *  - distance 최대 10 억, 바위 최대 50,000 개
 *
 * [입출력 예]
 *  distance   rocks                  n   return
 *  25         [2, 14, 11, 21, 17]    2   4
 *
 * [풀이 아이디어] - "최솟값의 최댓값" → 매개변수 탐색
 *  - 바위 n 개를 고르는 조합은 너무 많음 (50,000 C n)
 *  - 대신 "모든 간격을 d 이상으로 만들 수 있나?"를 확인:
 *    앞에서부터 보면서, 직전에 남긴 바위와의 거리가 d 보다 작으면 이 바위를 제거 (그리디)
 *    제거한 개수 ≤ n 이면 가능 (더 제거해도 간격은 줄지 않으니 정확히 n 개로 맞출 수 있음)
 *  - d 가 작을수록 쉬움 → 마지막 "예"를 이분 탐색
 *  1. 바위 정렬, 도착지도 마지막 "바위"처럼 추가
 *  2. lo = 1, hi = distance 로 가장 큰 값 템플릿
 *
 * [함정]
 *  - rocks 가 정렬되어 있지 않음 → 정렬 먼저 (숫자 정렬!)
 *  - 도착지와의 간격도 확인해야 함. 도착지는 제거할 수 없으니
 *    마지막 바위와 도착지가 가까우면 "마지막 바위"를 제거한 것으로 셈 (개수는 같음)
 *
 * [시간복잡도] O(바위 수 × log(distance))
 */

function solution(distance, rocks, n) {
    const points = [...rocks].sort((a, b) => a - b); // 1.
    points.push(distance);

    const canKeepGap = d => {
        let removed = 0;
        let last = 0;                                // 직전에 남긴 지점 (출발지)
        for (const p of points) {
            if (p - last < d) removed++;             // 너무 가까움 → 제거
            else last = p;                           // 남김
        }
        return removed <= n;
    };

    let lo = 1;
    let hi = distance;                               // 2.
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2);
        if (canKeepGap(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [25, [2, 14, 11, 21, 17], 2], expected: 4 },
]);

// [추가 검증] n 개를 제거하는 모든 조합을 보는 느린 풀이와 랜덤 비교
function slowSolution(distance, rocks, n) {
    const sorted = [...rocks].sort((a, b) => a - b);
    let best = 0;
    for (let mask = 0; mask < 1 << sorted.length; mask++) {
        const removedCount = sorted.filter((_, i) => mask & (1 << i)).length;
        if (removedCount !== n) continue;
        const kept = [0, ...sorted.filter((_, i) => !(mask & (1 << i))), distance];
        let minGap = Infinity;
        for (let i = 1; i < kept.length; i++) minGap = Math.min(minGap, kept[i] - kept[i - 1]);
        best = Math.max(best, minGap);
    }
    return best;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const distance = 10 + Math.floor(Math.random() * 30);
    const pool = Array.from({ length: distance - 1 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    const rocks = pool.slice(0, 1 + Math.floor(Math.random() * 7));
    const n = Math.floor(Math.random() * rocks.length);
    if (solution(distance, rocks, n) === slowSolution(distance, rocks, n)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
