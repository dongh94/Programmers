/**
 * [프로그래머스 Lv.3] 단속카메라  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../03_algo/algo_greedy.js (예제 5 - 구간을 점으로 덮기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "단속카메라" 검색
 *
 * [문제 요약]
 *  - 차량마다 고속도로에 [진입 지점, 나간 지점] 이 주어짐 (양 끝 포함)
 *  - 모든 차량이 카메라를 한 번 이상 만나도록 할 때 카메라의 최소 개수 반환
 *  - 차량 최대 10,000 대, 지점은 -30,000 ~ 30,000
 *
 * [입출력 예]
 *  routes                                              return
 *  [[-20, -15], [-14, -5], [-18, -13], [-5, -3]]       2     ← -15 와 -5 에 설치
 *
 * [풀이 아이디어] - 구간을 점으로 덮기
 *  1. 나간 지점 기준 오름차순 정렬
 *  2. 마지막 카메라가 이 차량 구간 안에 없으면 (진입 > 카메라 위치)
 *     → 이 차량이 나가는 지점에 카메라 설치 (가장 오른쪽 = 뒤 차량도 잡을 가능성 최대)
 *
 * [함정]
 *  - 양 끝을 포함하므로 진입 지점 == 카메라 위치면 이미 찍힘 → 비교는 >
 *    (열린 구간인 26_greedy/Lv2_요격_시스템.js 는 ≥)
 *  - 진입 지점 기준 정렬은 오답 가능 (긴 구간이 앞에 오면)
 *
 * [시간복잡도] O(n log n)
 */

function solution(routes) {
    const sorted = [...routes].sort((a, b) => a[1] - b[1]); // 1.
    let cameras = 0;
    let lastCamera = -Infinity;

    for (const [enter, exit] of sorted) {
        if (enter > lastCamera) { // 2. 마지막 카메라가 이 구간보다 왼쪽
            cameras++;
            lastCamera = exit;
        }
    }
    return cameras;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[-20, -15], [-14, -5], [-18, -13], [-5, -3]]], expected: 2 },
    { input: [[[1, 4], [4, 5]]], expected: 1 },
]);
