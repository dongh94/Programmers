/**
 * [프로그래머스 Lv.2] 구명보트  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../03_algo/algo_greedy.js (예제 6 - 짝짓기, 투 포인터)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "구명보트" 검색
 *
 * [문제 요약]
 *  - 사람들 몸무게 people, 보트 무게 제한 limit
 *  - 보트 하나에 최대 2 명, 무게 합이 limit 이하
 *  - 모두 구출하는 데 필요한 보트의 최소 개수 반환
 *  - 사람 최대 50,000 명
 *
 * [입출력 예]
 *  people              limit   return
 *  [70, 50, 80, 50]    100     3
 *  [70, 80, 50]        100     3
 *
 * [풀이 아이디어]
 *  - 가장 무거운 사람은 어차피 보트 하나를 씀
 *    → 같이 태울 수 있다면 "가장 가벼운 사람"을 태우는 게 최선 (가벼운 사람이 가장 짝이 되기 쉬우니까)
 *  1. 몸무게 오름차순 정렬
 *  2. light = 가장 가벼운 쪽, heavy = 가장 무거운 쪽 포인터
 *  3. 둘이 같이 탈 수 있으면 light++, 무거운 사람은 항상 태우고 heavy--, 보트 + 1
 *
 * [함정]
 *  - 무거운 사람끼리 먼저 짝지으려 하거나, 정렬 없이 앞에서부터 짝지으면 오답
 *  - 배열에서 shift / pop 으로 사람을 빼면 shift 가 O(n) → 포인터로
 *
 * [시간복잡도] O(n log n)
 */

function solution(people, limit) {
    const w = [...people].sort((a, b) => a - b); // 1.
    let light = 0;
    let heavy = w.length - 1;                    // 2.
    let boats = 0;

    while (light <= heavy) {                     // 3.
        if (w[light] + w[heavy] <= limit) light++;
        heavy--;
        boats++;
    }
    return boats;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[70, 50, 80, 50], 100], expected: 3 },
    { input: [[70, 80, 50], 100], expected: 3 },
]);
