/**
 * [프로그래머스 Lv.2] 피로도  (코딩테스트 고득점 Kit - 완전탐색)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 2 - 순열 백트래킹, 예제 7 - 가지치기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "피로도" 검색
 *
 * [문제 요약]
 *  - 현재 피로도 k, 던전 목록 dungeons = [[최소 필요 피로도, 소모 피로도], ...]
 *  - 던전에 들어가려면 현재 피로도 ≥ 최소 필요 피로도, 다 돌면 소모 피로도만큼 줄어듦
 *  - 던전은 하루에 한 번씩만. 탐험할 수 있는 최대 던전 수 반환
 *  - 던전 최대 8 개
 *
 * [입출력 예]
 *  k     dungeons                         result
 *  80    [[80, 20], [50, 40], [30, 10]]   3     ← 1 → 3 → 2 번 순서면 전부 가능
 *
 * [풀이 아이디어]
 *  - 순서에 따라 결과가 달라짐 → 순열. 경우의 수 8! = 40,320 → 충분
 *  1. 아직 안 간 던전 중 "지금 들어갈 수 있는" 던전을 하나 골라 들어간다
 *  2. 피로도를 줄이고 다음 던전 고르러 (재귀)
 *  3. 돌아오면 방문 취소 (백트래킹)
 *  4. 매 단계마다 지금까지 돈 던전 수로 최댓값 갱신
 *
 * [가지치기]
 *  - 피로도가 부족한 던전은 아예 들어가지 않음 → 그 아래 갈래를 통째로 생략
 *
 * [시간복잡도] O(n!) - n ≤ 8
 */

function solution(k, dungeons) {
    const used = Array(dungeons.length).fill(false);
    let best = 0;

    const dfs = (fatigue, count) => {
        best = Math.max(best, count); // 4.
        for (let i = 0; i < dungeons.length; i++) {
            const [need, cost] = dungeons[i];
            if (used[i] || fatigue < need) continue; // 이미 갔거나 못 들어감 (가지치기)
            used[i] = true;                          // 1.
            dfs(fatigue - cost, count + 1);          // 2.
            used[i] = false;                         // 3.
        }
    };
    dfs(k, 0);
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [80, [[80, 20], [50, 40], [30, 10]]], expected: 3 },
    { input: [10, [[20, 1]]], expected: 0 },
]);
