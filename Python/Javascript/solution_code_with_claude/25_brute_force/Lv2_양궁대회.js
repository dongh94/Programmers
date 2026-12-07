/**
 * [프로그래머스 Lv.2] 양궁대회  (2022 KAKAO BLIND RECRUITMENT) ★ 도전 문제
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 6 - 비트마스크 부분집합)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "양궁대회" 검색
 *
 * [문제 요약]
 *  - 어피치가 먼저 화살 n 발을 쐈고, info[i] = (10 - i) 점에 맞힌 화살 수 (i = 0 이 10 점, i = 10 이 0 점)
 *  - 라이언도 n 발을 쏨. 점수 칸마다 "더 많이 맞힌 사람"이 그 점수를 가져감
 *    (같으면 어피치가 가져감, 둘 다 0 발이면 아무도 못 가져감)
 *  - 라이언이 가장 큰 점수 차로 이기는 방법을 info 와 같은 형식으로 반환
 *  - 그런 방법이 여러 개면 "낮은 점수를 더 많이 맞힌" 쪽 (0 점 칸부터 비교해서 더 많은 쪽)
 *  - 라이언이 이길 수 없으면 [-1]
 *
 * [입출력 예]
 *  n    info                                  result
 *  5    [2,1,1,1,0,0,0,0,0,0,0]               [0,2,2,0,1,0,0,0,0,0,0]
 *  1    [1,0,0,0,0,0,0,0,0,0,0]               [-1]
 *  9    [0,0,1,2,0,1,1,1,1,1,1]               [1,1,2,0,1,2,2,0,0,0,0]
 *  10   [0,0,0,0,0,0,0,0,3,4,3]               [1,1,1,1,1,1,1,1,0,0,2]
 *
 * [풀이 아이디어]
 *  - 핵심 관찰: 라이언은 어떤 점수 칸을 "가져가려면 어피치 + 1 발", "포기하면 0 발"만 쏘면 됨
 *    (그보다 더 쏘는 건 낭비)
 *  - 10 점 ~ 1 점 (10 칸)을 가져갈지 말지 → 2¹⁰ = 1,024 가지 → 비트마스크로 전부
 *  1. mask 마다 가져갈 칸에 info[i] + 1 발씩 → 합이 n 을 넘으면 불가능
 *  2. 남은 화살은 0 점 칸에 (낮은 점수 우선 조건에 유리)
 *  3. 점수 차 계산 → 더 크면 갱신, 같으면 "낮은 점수 칸부터 비교"해서 더 많이 쏜 쪽으로
 *  4. 최대 점수 차가 0 이하면 [-1]
 *
 * [시간복잡도] O(2¹⁰ × 11) - 상수
 */

function solution(n, info) {
    let bestDiff = 0;
    let best = null;

    // 동점일 때: 낮은 점수(인덱스 큰 쪽)부터 비교해 화살이 더 많은 쪽이 우선
    const moreLowScores = (a, b) => {
        for (let i = 10; i >= 0; i--) {
            if (a[i] !== b[i]) return a[i] > b[i];
        }
        return false;
    };

    for (let mask = 0; mask < 1 << 10; mask++) {
        // 1. mask 의 i 번 비트가 켜져 있으면 (10 - i) 점 칸을 가져감
        const lion = Array(11).fill(0);
        let arrows = 0;
        for (let i = 0; i < 10; i++) {
            if (mask & (1 << i)) {
                lion[i] = info[i] + 1;
                arrows += lion[i];
            }
        }
        if (arrows > n) continue;   // 화살 부족
        lion[10] = n - arrows;      // 2. 남은 화살은 0 점에

        // 3. 점수 계산
        let lionScore = 0;
        let apeachScore = 0;
        for (let i = 0; i < 10; i++) {
            if (lion[i] > info[i]) lionScore += 10 - i;
            else if (info[i] > 0) apeachScore += 10 - i;
        }
        const diff = lionScore - apeachScore;
        if (diff <= 0) continue;

        if (diff > bestDiff || (diff === bestDiff && moreLowScores(lion, best))) {
            bestDiff = diff;
            best = lion;
        }
    }

    return best === null ? [-1] : best; // 4.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]], expected: [0, 2, 2, 0, 1, 0, 0, 0, 0, 0, 0] },
    { input: [1, [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], expected: [-1] },
    { input: [9, [0, 0, 1, 2, 0, 1, 1, 1, 1, 1, 1]], expected: [1, 1, 2, 0, 1, 2, 2, 0, 0, 0, 0] },
    { input: [10, [0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 3]], expected: [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 2] },
]);
