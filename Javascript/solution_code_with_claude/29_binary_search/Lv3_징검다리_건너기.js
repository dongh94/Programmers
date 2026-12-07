/**
 * [프로그래머스 Lv.3] 징검다리 건너기  (2019 카카오 개발자 겨울 인턴십)
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 4 - 가장 큰 값 매개변수 탐색)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "징검다리 건너기" 검색
 *
 * [문제 요약]
 *  - 디딤돌에 적힌 숫자 stones = 밟을 수 있는 횟수 (한 명 밟을 때마다 1 씩 줄고 0 이면 못 밟음)
 *  - 0 인 돌은 건너뛰어야 하고, 한 번에 최대 k 칸까지 건너뛸 수 있음
 *  - 니니즈 친구들이 한 명씩 건널 때, 최대 몇 명까지 건널 수 있는지 반환
 *  - stones 최대 200,000 개, 숫자 최대 2 억
 *
 * [입출력 예]
 *  stones                            k   result
 *  [2, 4, 5, 3, 2, 1, 4, 2, 5, 1]    3   3
 *
 * [풀이 아이디어] - "m 명이 건널 수 있나?"
 *  - m 명이 건너면 숫자가 m 보다 작은 돌은 m 번째 사람 차례에 0 이 되어 있음
 *    → m 번째 사람은 "숫자 < m 인 돌"이 연속 k 개 이상 있으면 못 건넘
 *  - m 이 작을수록 건너기 쉬움 → "예 … 예 아니오 … 아니오" → 마지막 "예"를 이분 탐색
 *  1. lo = 1, hi = 돌의 최대 숫자
 *  2. canCross(m): 숫자 < m 인 돌이 연속으로 몇 개인지 세다가 k 개가 되면 false
 *  3. 가장 큰 값 템플릿 (mid 에 + 1)
 *
 * [함정]
 *  - 한 명씩 건너며 돌을 1 씩 빼는 시뮬레이션은 2 억 명 × 20 만 → 시간초과
 *  - 정답 후보 m 은 최대 2 억 → 이분 탐색이면 약 28 번만 확인
 *
 * [시간복잡도] O(n × log(최대 숫자))
 */

function solution(stones, k) {
    const canCross = m => {
        let run = 0;                          // 숫자 < m 인 돌이 연속으로 몇 개인지
        for (const s of stones) {
            if (s < m) {
                run++;
                if (run >= k) return false;   // 2. k 칸 이상 못 밟는 구간
            } else run = 0;
        }
        return true;
    };

    let lo = 1;
    let hi = Math.max(...stones);             // 1.
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2); // 3.
        if (canCross(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 4, 5, 3, 2, 1, 4, 2, 5, 1], 3], expected: 3 },
]);

// [추가 검증] 한 명씩 실제로 건너 보는 느린 풀이와 랜덤 비교
function slowSolution(stones, k) {
    const s = [...stones];
    let people = 0;
    while (true) {
        let pos = -1;                          // 출발점
        while (pos < s.length) {
            let next = pos + 1;
            while (next < s.length && s[next] === 0) next++;
            if (next - pos > k) return people; // 너무 멀어서 못 건넘
            if (next === s.length) break;      // 도착
            s[next]--;
            pos = next;
        }
        people++;
    }
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const stones = Array.from({ length: 1 + Math.floor(Math.random() * 8) }, () => 1 + Math.floor(Math.random() * 6));
    const k = 1 + Math.floor(Math.random() * stones.length);
    if (solution(stones, k) === slowSolution(stones, k)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
