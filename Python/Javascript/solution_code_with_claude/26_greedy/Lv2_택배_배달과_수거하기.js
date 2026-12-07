/**
 * [프로그래머스 Lv.2] 택배 배달과 수거하기  (2023 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_greedy.js (가장 먼 곳부터 처리)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "택배 배달과 수거하기" 검색
 *
 * [문제 요약]
 *  - 집 1 ~ n 이 일렬, 물류창고는 0 번 위치. 집 i 까지 거리는 i
 *  - 트럭에 최대 cap 개 실을 수 있음. 창고에서 배달할 상자를 싣고 나가서 배달하고,
 *    돌아오면서 빈 상자를 수거해 창고로 가져옴
 *  - deliveries[i] / pickups[i] = (i + 1) 번 집에 배달할 / 수거할 상자 수
 *  - 모든 배달과 수거를 끝내는 최소 이동 거리 반환
 *  - n 최대 100,000
 *
 * [입출력 예]
 *  cap   n   deliveries         pickups              result
 *  4     5   [1,0,3,1,2]        [0,3,0,4,0]          16
 *  2     7   [1,0,2,0,1,0,2]    [0,2,0,1,0,2,0]      30
 *
 * [풀이 아이디어] - 가장 먼 집부터 처리
 *  - 한 번 왕복하면 가장 먼 집까지 거리 × 2. 먼 집은 어차피 언젠가 가야 하니
 *    "갈 때 먼 집 일을 최대한 많이 처리"하는 게 이득
 *  1. 뒤(먼 집)에서부터 보면서, 아직 남은 배달 양 / 수거 양을 누적
 *  2. 둘 중 하나라도 남아 있으면 이 집까지 왕복 (거리 (i + 1) × 2), 한 번에 cap 개씩 처리
 *     → 남은 양에서 cap 을 빼고, 0 이하가 될 때까지 반복
 *  3. 음수로 남은 양 = 이번 왕복에서 "여유분" → 더 가까운 집 일을 미리 처리한 셈
 *
 * [함정]
 *  - 집 하나씩 시뮬레이션(상자 하나씩 옮기기)하면 너무 느림
 *  - 배달과 수거를 따로 계산해서 더하면 오답 (한 번 왕복에 둘 다 함)
 *
 * [시간복잡도] O(n + 총 왕복 횟수)
 */

function solution(cap, n, deliveries, pickups) {
    let distance = 0;
    let deliverLeft = 0; // 아직 처리 안 된 배달 (음수면 여유분)
    let pickupLeft = 0;

    for (let i = n - 1; i >= 0; i--) {         // 1. 먼 집부터
        deliverLeft += deliveries[i];
        pickupLeft += pickups[i];

        while (deliverLeft > 0 || pickupLeft > 0) { // 2. 이 집까지 와야 함
            deliverLeft -= cap;
            pickupLeft -= cap;
            distance += (i + 1) * 2;
        }
    }
    return distance;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [4, 5, [1, 0, 3, 1, 2], [0, 3, 0, 4, 0]], expected: 16 },
    { input: [2, 7, [1, 0, 2, 0, 1, 0, 2], [0, 2, 0, 1, 0, 2, 0]], expected: 30 },
]);
