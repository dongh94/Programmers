/**
 * [프로그래머스 Lv.2] 두 큐 합 같게 만들기  (2022 KAKAO TECH INTERNSHIP)
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (같은 방향 창 - 이어 붙인 배열 위에서)
 *             ../../02_ds/ds_deque.js (shift 대신 인덱스로 큐 흉내)
 * 다른 버전 : ../22_deque/Lv2_두_큐_합_같게_만들기.js  ← 덱으로 실제 큐를 시뮬레이션한 버전
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "두 큐 합 같게 만들기" 검색
 *
 * [문제 요약]
 *  - 길이가 같은 두 큐 queue1, queue2
 *  - 작업 1 번 = 한 큐에서 pop 해서 다른 큐에 insert
 *  - 두 큐의 원소 합을 같게 만드는 최소 작업 횟수 반환, 불가능하면 -1
 *  - 각 큐 길이 최대 300,000
 *
 * [입출력 예]
 *  queue1          queue2           result
 *  [3, 2, 7, 2]    [4, 6, 5, 1]     2
 *  [1, 2, 1, 2]    [1, 10, 1, 2]    7
 *  [1, 1]          [1, 5]           -1
 *
 * [풀이 아이디어] - 두 큐를 이어 붙이면, queue1 은 그 위의 "창"
 *  - arr = queue1 + queue2. queue1 은 항상 arr 위의 연속 구간 [left, right) (끝을 넘으면 맨 앞으로 돌아옴)
 *    · queue1 에서 pop → left++ (창 왼쪽이 줄어듦)
 *    · queue2 에서 pop 해서 queue1 에 insert → right++ (창 오른쪽이 늘어남)
 *  1. target = 전체 합 / 2 (홀수면 바로 -1)
 *  2. sum1 > target 이면 queue1 에서 빼고, 작으면 queue2 에서 가져온다 (그리디)
 *  3. 같아지면 그때까지 횟수가 답. 정해 둔 횟수(길이 × 4)를 넘으면 -1
 *
 * [함정]
 *  - 실제 배열로 shift / push 하면 shift 가 O(n) → 30 만에서 시간초과. 인덱스만 움직이기
 *  - 무한 반복 방지용 횟수 제한을 꼭 두기
 *  - 합이 int 범위를 넘을 수 있는 언어도 있지만 JS Number 는 이 범위에서 안전
 *
 * [시간복잡도] O(n)
 */

function solution(queue1, queue2) {
    const arr = [...queue1, ...queue2];
    const total = arr.reduce((a, b) => a + b, 0);
    if (total % 2 !== 0) return -1;                  // 1.
    const target = total / 2;

    let sum1 = queue1.reduce((a, b) => a + b, 0);
    let left = 0;                                    // queue1 의 맨 앞
    let right = queue1.length;                       // queue1 의 맨 뒤 다음
    const limit = arr.length * 2;                    // 3. 원래 길이 × 4

    for (let moves = 0; moves <= limit; moves++) {
        if (sum1 === target) return moves;
        if (sum1 > target) {                         // 2. queue1 → queue2
            sum1 -= arr[left % arr.length];
            left++;
        } else {                                     //    queue2 → queue1
            sum1 += arr[right % arr.length];
            right++;
        }
    }
    return -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[3, 2, 7, 2], [4, 6, 5, 1]], expected: 2 },
    { input: [[1, 2, 1, 2], [1, 10, 1, 2]], expected: 7 },
    { input: [[1, 1], [1, 5]], expected: -1 },
]);

// [추가 검증] 작은 입력은 BFS(가능한 작업을 다 해 보기)로 정답을 구해 비교
function slowSolution(q1, q2) {
    const key = (a, b) => a.join(",") + "|" + b.join(",");
    const seen = new Set([key(q1, q2)]);
    let level = [[q1, q2]];
    for (let moves = 0; level.length > 0; moves++) {
        const next = [];
        for (const [a, b] of level) {
            const sa = a.reduce((x, y) => x + y, 0);
            const sb = b.reduce((x, y) => x + y, 0);
            if (sa === sb) return moves;
            const moves2 = [];
            if (a.length > 0) moves2.push([a.slice(1), [...b, a[0]]]); // queue1 → queue2 (빈 큐에선 pop 불가)
            if (b.length > 0) moves2.push([[...a, b[0]], b.slice(1)]); // queue2 → queue1
            for (const [na, nb] of moves2) {
                const k = key(na, nb);
                if (!seen.has(k)) { seen.add(k); next.push([na, nb]); }
            }
        }
        level = next;
    }
    return -1;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const n = 1 + Math.floor(Math.random() * 4);
    const rand = () => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6));
    const a = rand(), b = rand();
    if (solution(a, b) === slowSolution(a, b)) same++;
    else console.log("다름:", a, b, solution(a, b), slowSolution(a, b));
}
console.log(`랜덤 비교 (BFS 정답과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
