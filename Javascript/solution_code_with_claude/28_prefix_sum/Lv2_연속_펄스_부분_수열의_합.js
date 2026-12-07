/**
 * [프로그래머스 Lv.2] 연속 펄스 부분 수열의 합
 * 관련 개념 : ../../03_algo/algo_prefix_sum.js (예제 8 - 최대 구간 합)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "연속 펄스 부분 수열의 합" 검색
 *
 * [문제 요약]
 *  - 정수 수열 sequence 의 연속 부분 수열에, 같은 길이의 "펄스 수열"을 원소끼리 곱한다
 *    펄스 수열 = [1, -1, 1, -1, ...] 또는 [-1, 1, -1, 1, ...]
 *  - 곱한 결과의 합이 가장 큰 값 반환
 *  - sequence 최대 500,000 개
 *
 * [입출력 예]
 *  sequence                         result
 *  [2, 3, -6, 1, 3, -1, 2, 4]       10    ← [3, -6, 1] × [1, -1, 1] = 3 + 6 + 1
 *
 * [풀이 아이디어]
 *  1. 수열 전체에 [1, -1, 1, -1, ...] 을 곱해 둔다 → 이 배열의 누적합 P
 *     (다른 펄스 [-1, 1, ...] 은 이 배열에 -1 을 곱한 것과 같음)
 *  2. 구간 합 = P[j] - P[i]
 *     - 첫 번째 펄스의 최댓값 = P[j] - P[i] 중 최대
 *     - 두 번째 펄스의 최댓값 = P[i] - P[j] 중 최대
 *     → 둘을 합치면 "아무 두 누적합 차이의 절댓값 중 최대" = max(P) - min(P)
 *
 * [함정]
 *  - 두 펄스를 각각 만들어서 모든 구간을 보면 O(n²) → 50 만에서 시간초과
 *  - P 에 맨 앞 0 을 꼭 포함 (0 번부터 시작하는 구간)
 *  - 합이 최대 500,000 × 100,000 = 5 × 10¹⁰ → JS Number 는 안전 (2⁵³ 까지 정확)
 *
 * [시간복잡도] O(n)
 */

function solution(sequence) {
    let prefix = 0;                 // P[0] = 0
    let maxP = 0;
    let minP = 0;
    for (let i = 0; i < sequence.length; i++) {
        prefix += i % 2 === 0 ? sequence[i] : -sequence[i]; // 1. 펄스 [1, -1, ...] 곱하기
        maxP = Math.max(maxP, prefix);
        minP = Math.min(minP, prefix);
    }
    return maxP - minP;             // 2.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 3, -6, 1, 3, -1, 2, 4]], expected: 10 },
]);

// [추가 검증] 모든 구간 × 두 펄스를 다 계산하는 느린 풀이와 랜덤 비교
function slowSolution(seq) {
    let best = -Infinity;
    for (let i = 0; i < seq.length; i++) {
        let a = 0, b = 0;
        for (let j = i; j < seq.length; j++) {
            const sign = (j - i) % 2 === 0 ? 1 : -1;
            a += seq[j] * sign;
            b -= seq[j] * sign;
            best = Math.max(best, a, b);
        }
    }
    return best;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const seq = Array.from({ length: 1 + Math.floor(Math.random() * 10) }, () => Math.floor(Math.random() * 21) - 10);
    if (solution(seq) === slowSolution(seq)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
