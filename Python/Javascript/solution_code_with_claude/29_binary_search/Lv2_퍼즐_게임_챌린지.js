/**
 * [프로그래머스 Lv.2] [PCCP 기출문제] 퍼즐 게임 챌린지
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 5 - 가장 작은 값 매개변수 탐색)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "퍼즐 게임 챌린지" 검색
 *
 * [문제 요약]
 *  - 퍼즐 n 개를 순서대로 푼다. 퍼즐마다 난이도 diffs[i], 소요 시간 times[i]
 *  - 숙련도 level 일 때:
 *    · diff ≤ level → times[i] 만에 해결
 *    · diff > level → (diff - level) 번 틀림. 틀릴 때마다 times[i] + 이전 퍼즐 times[i - 1] 만큼 쓰고,
 *                      마지막에 times[i] 로 해결
 *  - 제한 시간 limit 안에 모두 풀 수 있는 숙련도의 최솟값 반환
 *  - 퍼즐 최대 300,000 개, 난이도 최대 100,000, limit 최대 10¹⁵
 *
 * [입출력 예]
 *  diffs                       times                    limit         result
 *  [1, 5, 3]                   [2, 4, 7]                30            3
 *  [1, 4, 4, 2]                [6, 3, 8, 2]             59            2
 *  [1, 328, 467, 209, 54]      [2, 7, 1, 4, 3]          1723          294
 *  [1, 99999, 100000, 99995]   [9999, 9001, 9999, 9001] 3456789012    39354
 *
 * [풀이 아이디어] - "숙련도 level 이면 limit 안에 끝나나?"
 *  - level 이 높을수록 덜 틀리니 시간이 줄어듦 → 처음 "예"를 이분 탐색
 *  1. totalTime(level): 퍼즐마다 위 규칙대로 시간을 더한다
 *  2. lo = 1, hi = 최대 난이도 (이 숙련도면 하나도 안 틀림)
 *  3. 가장 작은 값 템플릿
 *
 * [함정]
 *  - level 을 1 부터 하나씩 올리면 10 만 × 30 만 = 300 억 → 시간초과
 *  - 첫 퍼즐은 난이도가 항상 1 이라 times[i - 1] 이 없어도 문제 없음
 *
 * [시간복잡도] O(n × log(최대 난이도))
 */

function solution(diffs, times, limit) {
    const totalTime = level => {                         // 1.
        let sum = 0;
        for (let i = 0; i < diffs.length; i++) {
            if (diffs[i] <= level) sum += times[i];
            else sum += (diffs[i] - level) * (times[i] + times[i - 1]) + times[i];
            if (sum > limit) return sum;                 // 이미 넘음 → 그만
        }
        return sum;
    };

    let lo = 1;
    let hi = Math.max(...diffs);                         // 2.
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);           // 3.
        if (totalTime(mid) <= limit) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 5, 3], [2, 4, 7], 30], expected: 3 },
    { input: [[1, 4, 4, 2], [6, 3, 8, 2], 59], expected: 2 },
    { input: [[1, 328, 467, 209, 54], [2, 7, 1, 4, 3], 1723], expected: 294 },
    { input: [[1, 99999, 100000, 99995], [9999, 9001, 9999, 9001], 3456789012], expected: 39354 },
]);
