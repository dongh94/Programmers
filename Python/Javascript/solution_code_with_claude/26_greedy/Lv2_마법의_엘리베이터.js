/**
 * [프로그래머스 Lv.2] 마법의 엘리베이터
 * 관련 개념 : ../../03_algo/algo_greedy.js (자릿수마다 결정, 애매한 경우는 다음 자리를 보고)
 *             ../../01_basic/basic_math.js (예제 8 - % 10 으로 자릿수 꺼내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "마법의 엘리베이터" 검색
 *
 * [문제 요약]
 *  - 버튼은 +1, -1, +10, -10, +100, -100 ... (10 의 거듭제곱) 만 있음. 0 층 아래로는 못 감
 *  - 현재 층 storey 에서 0 층으로 가기 위해 눌러야 하는 버튼 수의 최솟값 반환
 *
 * [입출력 예]
 *  storey   result
 *  16       6      ← +1 × 4 (20 층) → -10 × 2
 *  2554     16
 *
 * [풀이 아이디어] - 일의 자리부터 한 자리씩
 *  - 지금 자리 숫자 d 를 0 으로 만드는 방법은 두 가지
 *    · 내려가기: d 번 누름
 *    · 올라가기: 10 - d 번 누르고, 윗자리에 1 을 올림
 *  1. d < 5 → 내려가기 / d > 5 → 올라가기
 *  2. d == 5 → 둘 다 5 번. 윗자리가 5 이상이면 올라가는 게 이득 (올림 받은 윗자리가 더 빨리 0 이 됨)
 *
 * [함정]
 *  - d == 5 일 때 무조건 내려가면 틀림
 *    예) 555: 규칙대로면 14 (5 올라감 → 560 → 600 → 1000), 매 자리 내려가기만 하면 5 + 5 + 5 = 15
 *
 * [시간복잡도] O(자릿수)
 */

function solution(storey) {
    let presses = 0;

    while (storey > 0) {
        const d = storey % 10;                       // 지금 자리
        const upper = Math.floor(storey / 10) % 10;  // 윗자리
        storey = Math.floor(storey / 10);

        if (d > 5 || (d === 5 && upper >= 5)) {
            presses += 10 - d; // 올라가기 → 윗자리에 1 올림
            storey += 1;
        } else {
            presses += d;      // 내려가기
        }
    }
    return presses;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [16], expected: 6 },
    { input: [2554], expected: 16 },
    { input: [55], expected: 10 },
    { input: [555], expected: 14 },
]);

// [추가 검증] 작은 층수는 BFS(가능한 버튼을 다 눌러보기)로 정답을 구해 비교
function slowSolution(start) {
    const dist = new Map([[start, 0]]);
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
        const cur = queue[head];
        if (cur === 0) return dist.get(0);
        for (let p = 1; p <= 100000; p *= 10) {
            for (const next of [cur + p, cur - p]) {
                if (next < 0 || next > 200000 || dist.has(next)) continue;
                dist.set(next, dist.get(cur) + 1);
                queue.push(next);
            }
        }
    }
}
let same = 0;
for (let s = 1; s <= 300; s++) if (solution(s) === slowSolution(s)) same++;
console.log(`1 ~ 300 층 완전탐색과 비교: ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
