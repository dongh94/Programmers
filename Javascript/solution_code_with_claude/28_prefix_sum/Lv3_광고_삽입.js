/**
 * [프로그래머스 Lv.3] 광고 삽입  (2021 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_prefix_sum.js (예제 4 - 차이 배열, 예제 1 - 구간 합)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "광고 삽입" 검색
 *
 * [문제 요약]
 *  - 동영상 길이 play_time, 광고 길이 adv_time, 시청 기록 logs ("시작-종료", "HH:MM:SS")
 *  - 광고를 넣을 위치에서 "광고 구간 동안 시청자들의 누적 재생 시간"이 가장 길어지는 시작 시각 반환
 *  - 같으면 가장 빠른 시각. 시청 기록 최대 300,000 개, 동영상 최대 100 시간 (36 만 초)
 *
 * [입출력 예]
 *  play_time    adv_time     logs (5 개)                                       result
 *  "02:03:55"   "00:14:15"   ["01:20:15-01:45:14", "00:40:31-01:00:00", ...]   "01:30:59"
 *  "50:00:00"   "50:00:00"   ["15:36:51-38:21:49", ...]                        "00:00:00"
 *
 * [풀이 아이디어] - 누적합을 두 번
 *  1. 시각을 초로 바꾼다
 *  2. 차이 배열: 시청 시작 초에 +1, 종료 초에 -1  ([시작, 종료) 동안 시청)
 *  3. 누적합 1 번 → viewers[t] = t 초 ~ t + 1 초 사이에 보고 있는 사람 수
 *  4. 누적합 2 번 → total[t] = 0 초 ~ t 초까지 누적 재생 시간
 *  5. 광고를 s 초에 넣으면 누적 재생 시간 = total[s + adv] - total[s]  (구간 합 O(1))
 *     s 를 0 부터 끝까지 보면서 최댓값 (같으면 앞의 것 → > 로 비교)
 *
 * [함정]
 *  - 시청 기록마다 광고 구간과 겹치는 길이를 계산하면 O(기록 수 × 위치 수) → 시간초과
 *  - 누적 재생 시간이 커질 수 있음 (30 만 명 × 36 만 초 ≈ 10¹¹) → JS Number 는 안전
 *  - 출력은 "HH:MM:SS" 두 자리씩 → padStart(2, "0")
 *
 * [시간복잡도] O(동영상 길이(초) + 기록 수)
 */

function solution(play_time, adv_time, logs) {
    const toSec = t => {
        const [h, m, s] = t.split(":").map(Number);
        return h * 3600 + m * 60 + s;                               // 1.
    };
    const toTime = sec =>
        [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60]
            .map(v => String(v).padStart(2, "0"))
            .join(":");

    const play = toSec(play_time);
    const adv = toSec(adv_time);

    const viewers = Array(play + 1).fill(0);
    for (const log of logs) {
        const [s, e] = log.split("-").map(toSec);
        viewers[s] += 1;                                            // 2.
        viewers[e] -= 1;
    }
    for (let t = 1; t <= play; t++) viewers[t] += viewers[t - 1];   // 3.

    const total = Array(play + 1).fill(0);                          // total[t] = viewers[0] ~ viewers[t - 1] 의 합
    for (let t = 1; t <= play; t++) total[t] = total[t - 1] + viewers[t - 1]; // 4.

    let bestStart = 0;
    let bestTime = total[adv] - total[0];
    for (let s = 1; s + adv <= play; s++) {                         // 5.
        const watched = total[s + adv] - total[s];
        if (watched > bestTime) {
            bestTime = watched;
            bestStart = s;
        }
    }
    return toTime(bestStart);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: ["02:03:55", "00:14:15", ["01:20:15-01:45:14", "00:40:31-01:00:00", "00:25:50-00:48:29", "01:30:59-01:53:29", "01:37:44-02:02:30"]],
        expected: "01:30:59",
    },
    {
        input: ["50:00:00", "50:00:00", ["15:36:51-38:21:49", "10:14:18-15:36:51", "38:21:49-42:51:45"]],
        expected: "00:00:00",
    },
]);

// [추가 검증] 광고 위치마다 시청 기록과 겹치는 길이를 직접 더하는 느린 풀이와 랜덤 비교
function slowSolution(play_time, adv_time, logs) {
    const toSec = t => t.split(":").map(Number).reduce((acc, v) => acc * 60 + v, 0);
    const play = toSec(play_time), adv = toSec(adv_time);
    const ranges = logs.map(l => l.split("-").map(toSec));
    let best = -1, bestStart = 0;
    for (let s = 0; s + adv <= play; s++) {
        let watched = 0;
        for (const [a, b] of ranges) watched += Math.max(0, Math.min(b, s + adv) - Math.max(a, s));
        if (watched > best) { best = watched; bestStart = s; }
    }
    return [Math.floor(bestStart / 3600), Math.floor(bestStart / 60) % 60, bestStart % 60].map(v => String(v).padStart(2, "0")).join(":");
}
const fmt = sec => [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map(v => String(v).padStart(2, "0")).join(":");
let same = 0;
for (let t = 0; t < 300; t++) {
    const play = 2 + Math.floor(Math.random() * 200);           // 작은 동영상 (초 단위)
    const adv = 1 + Math.floor(Math.random() * play);
    const logs = Array.from({ length: 1 + Math.floor(Math.random() * 6) }, () => {
        const a = Math.floor(Math.random() * play);
        const b = a + 1 + Math.floor(Math.random() * (play - a));
        return `${fmt(a)}-${fmt(b)}`;
    });
    if (solution(fmt(play), fmt(adv), logs) === slowSolution(fmt(play), fmt(adv), logs)) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
