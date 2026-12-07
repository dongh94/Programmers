/**
 * [프로그래머스 Lv.1] 실패율  (2019 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../01_basic/basic_sort.js        (두 기준으로 정렬: 실패율 내림차순 → 번호 오름차순)
 *             ../../01_basic/basic_array_create.js (스테이지별 인원 수를 담을 배열 만들기)
 *             ../../01_basic/basic_map.js          (스테이지 번호 → { 번호, 실패율 } 객체)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "실패율" 검색
 *
 * [문제 요약]
 *  - 스테이지는 1 ~ N, stages[i] = i 번째 사용자가 "현재 멈춰 있는" 스테이지 번호
 *    (N + 1 이면 모든 스테이지를 클리어한 사람)
 *  - 실패율 = 그 스테이지에 멈춰 있는 사람 수 / 그 스테이지에 도달한 사람 수
 *  - 실패율이 높은 스테이지부터 번호를 담아 반환, 실패율이 같으면 작은 번호 먼저
 *  - 도달한 사람이 0 명인 스테이지의 실패율은 0
 *  - 1 ≤ N ≤ 500 / 사용자 수 1 ~ 200,000
 *
 * [입출력 예]
 *  N    stages                       result
 *  5    [2, 1, 2, 6, 2, 4, 3, 3]     [3, 4, 2, 1, 5]
 *  4    [4, 4, 4, 4, 4]              [4, 1, 2, 3]
 *
 * [풀이 아이디어]
 *  1. stuck[s] = s 번 스테이지에 멈춰 있는 사람 수 를 센다
 *  2. reached = 전체 사람 수 로 시작해서 1번부터 차례로:
 *     - 실패율 = stuck[s] / reached  (reached 가 0 이면 0)
 *     - 다음 스테이지에 도달한 사람 = reached - stuck[s]
 *  3. { stage, rate } 배열을 정렬: rate 내림차순, 같으면 stage 오름차순
 *  4. stage 번호만 뽑아서 반환
 *
 * [함정]
 *  - 도달한 사람이 0 이면 0 / 0 = NaN → 정렬이 깨짐. 반드시 0 으로 처리
 *  - 스테이지마다 filter 로 "도달한 사람"을 다시 세면 N × 사용자수 = 500 × 20만 = 1억 → 느릴 수 있음
 *    → 누적으로 빼 나가면 O(N + 사용자수)
 *
 * [시간복잡도] O(M + N log N) (M = 사용자 수)
 */

function solution(N, stages) {
    // 1. 스테이지별 멈춰 있는 사람 수 (인덱스 = 스테이지 번호, N+1 칸은 올클리어)
    const stuck = new Array(N + 2).fill(0);
    for (const s of stages) {
        stuck[s]++;
    }

    // 2. 스테이지별 실패율 계산
    let reached = stages.length; // 1번 스테이지에는 모두 도달
    const results = [];
    for (let stage = 1; stage <= N; stage++) {
        const rate = reached === 0 ? 0 : stuck[stage] / reached; // 0 으로 나누기 방지
        results.push({ stage, rate });
        reached -= stuck[stage]; // 여기서 멈춘 사람은 다음 스테이지에 도달 못 함
    }

    // 3. 실패율 내림차순 → 같으면 번호 오름차순
    results.sort((a, b) => {
        if (a.rate !== b.rate) return b.rate - a.rate;
        return a.stage - b.stage;
    });

    // 4. 번호만 꺼내기
    return results.map(r => r.stage);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [2, 1, 2, 6, 2, 4, 3, 3]], expected: [3, 4, 2, 1, 5] },
    { input: [4, [4, 4, 4, 4, 4]], expected: [4, 1, 2, 3] },
    { input: [3, [1, 1, 1]], expected: [1, 2, 3] },
]);
