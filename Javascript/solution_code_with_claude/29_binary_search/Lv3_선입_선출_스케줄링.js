/**
 * [프로그래머스 Lv.3] 선입 선출 스케줄링
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 5 - 시간 T 까지 처리한 개수로 이분 탐색)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "선입 선출 스케줄링" 검색
 *
 * [문제 요약]
 *  - CPU 코어마다 작업 하나를 처리하는 시간 cores (코어 번호는 1 부터)
 *  - 처음(0 시)에 모든 코어에 작업이 하나씩 들어가고, 비는 코어가 생기면 다음 작업이 들어감
 *    같은 시각에 여러 코어가 비면 번호가 작은 코어부터
 *  - n 번째 작업을 처리하는 코어 번호 반환
 *  - n 최대 50,000, 코어 최대 10,000 개, 처리 시간 최대 10,000
 *
 * [입출력 예]
 *  n   cores        result
 *  6   [1, 2, 3]    2
 *
 * [풀이 아이디어]
 *  - 시각 T 까지 "시작한" 작업 수 = Σ (floor(T / c) + 1)   (0 시에 1 개, 이후 c 마다 1 개)
 *  1. n ≤ 코어 수면 n 번째 코어가 바로 받음
 *  2. 시작한 작업 수가 처음으로 n 이상이 되는 시각 T 를 이분 탐색
 *  3. T - 1 까지 시작한 작업 수를 센 뒤, 시각 T 에 비는 코어(T % c === 0)를 번호 순으로 하나씩 세다가
 *     n 번째가 되는 코어가 답
 *
 * [함정]
 *  - 1 초씩 시뮬레이션하면 최악 5 만 × 1 만 초 × 1 만 코어 → 시간초과
 *  - 0 시에 들어가는 작업(+ 1)을 빼먹기 쉬움
 *
 * [시간복잡도] O(코어 수 × log(최대 시간))
 */

function solution(n, cores) {
    if (n <= cores.length) return n;                      // 1.

    const started = T => cores.reduce((sum, c) => sum + Math.floor(T / c) + 1, 0);

    let lo = 0;
    let hi = Math.max(...cores) * n;
    while (lo < hi) {                                     // 2.
        const mid = Math.floor((lo + hi) / 2);
        if (started(mid) >= n) hi = mid;
        else lo = mid + 1;
    }
    const T = lo;

    let count = started(T - 1);                           // 3.
    for (let i = 0; i < cores.length; i++) {
        if (T % cores[i] === 0) {
            count++;
            if (count === n) return i + 1;
        }
    }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6, [1, 2, 3]], expected: 2 },
    { input: [2, [1, 2, 3]], expected: 2 },
]);

// [추가 검증] 1 초씩 시뮬레이션하는 느린 풀이와 랜덤 비교
function slowSolution(n, cores) {
    const freeAt = cores.map(() => 0);
    let job = 0;
    for (let t = 0; ; t++) {
        for (let i = 0; i < cores.length; i++) {
            if (freeAt[i] === t) {
                job++;
                if (job === n) return i + 1;
                freeAt[i] = t + cores[i];
            }
        }
    }
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const cores = Array.from({ length: 1 + Math.floor(Math.random() * 5) }, () => 1 + Math.floor(Math.random() * 6));
    const n = 1 + Math.floor(Math.random() * 40);
    if (solution(n, cores) === slowSolution(n, cores)) same++;
}
console.log(`랜덤 비교 (1 초씩 시뮬레이션과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
