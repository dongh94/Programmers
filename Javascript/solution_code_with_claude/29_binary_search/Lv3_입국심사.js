/**
 * [프로그래머스 Lv.3] 입국심사  (코딩테스트 고득점 Kit - 이분탐색)
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 5 - 가장 작은 값 매개변수 탐색)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "입국심사" 검색
 *
 * [문제 요약]
 *  - 입국심사를 기다리는 n 명, 심사관마다 한 명 심사에 걸리는 시간 times
 *  - 한 심사대에서는 한 번에 한 명. 비는 심사대가 있으면 아무 데나 가도 됨
 *  - 모든 사람이 심사를 받는 데 걸리는 시간의 최솟값 반환
 *  - n 최대 10 억, 심사 시간 최대 10 억, 심사관 최대 10 만 명
 *
 * [입출력 예]
 *  n   times      return
 *  6   [7, 10]    28
 *
 * [풀이 아이디어] - "T 분이면 다 끝낼 수 있나?"
 *  - 사람을 한 명씩 배정하는 시뮬레이션은 n = 10 억이라 불가능
 *  - 대신 시간 T 를 정하면, 처리 가능한 사람 수 = Σ floor(T / 심사 시간) 으로 바로 계산됨
 *  - T 가 클수록 처리 가능 인원이 많아짐 → "아니오 … 아니오 예 … 예" → 처음 "예"를 이분 탐색
 *  1. lo = 1, hi = 가장 빠른 심사관 × n (그 한 명이 다 해도 이 시간이면 끝)
 *  2. mid 에서 처리 가능 인원 ≥ n 이면 hi = mid, 아니면 lo = mid + 1
 *
 * [함정]
 *  - hi 가 최대 10¹⁸ → Number 로 정확히 표현되는 범위(약 9 × 10¹⁵)를 넘음
 *    실제 채점에서는 Number 로도 통과하지만, 정확히 하려면 BigInt (훨씬 느림)
 *  - 처리 가능 인원을 더하다가 n 을 넘으면 바로 멈춰도 됨 (더 셀 필요 없음)
 *
 * [시간복잡도] O(심사관 수 × log(hi))  ≈ 10 만 × 60
 */

function solution(n, times) {
    const canFinish = T => {
        let people = 0;
        for (const t of times) {
            people += Math.floor(T / t);
            if (people >= n) return true;      // 이미 충분 → 그만 세기
        }
        return false;
    };

    let lo = 1;
    let hi = Math.min(...times) * n;           // 1.
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canFinish(mid)) hi = mid;          // 2. 가능 → 더 짧게
        else lo = mid + 1;
    }
    return lo;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6, [7, 10]], expected: 28 },
    { input: [1, [5]], expected: 5 },
    { input: [3, [1, 1, 1]], expected: 1 },
]);
