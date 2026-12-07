/**
 * [프로그래머스 Lv.2] 숫자 변환하기
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (예제 3 - 숫자 자체가 노드인 BFS)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "숫자 변환하기" 검색
 *
 * [문제 요약]
 *  - 자연수 x 를 y 로 바꾸려 함. 한 번에 할 수 있는 연산: x + n, x × 2, x × 3
 *  - 최소 연산 횟수 반환, 불가능하면 -1
 *  - x, y 최대 1,000,000
 *
 * [입출력 예]
 *  x    y    n    result
 *  10   40   5    2       ← 10 × 2 → 20 × 2 → 40 (또는 10 + 5 → 15 ... 보다 짧음)
 *  10   40   30   1       ← 10 + 30
 *  2    5    4    -1
 *
 * [풀이 아이디어] - "최소 횟수" + 연산 비용이 모두 1 → BFS
 *  1. 노드 = 숫자. 간선 = 연산 세 가지
 *  2. dist[숫자] = 최소 연산 횟수 (-1 이면 아직 안 감) → 숫자가 1 ~ y 라 배열로 충분
 *  3. y 보다 커진 숫자는 버림 (연산이 전부 커지기만 해서 다시 y 로 못 돌아옴)
 *
 * [함정]
 *  - DFS 로 다 해 보면 같은 숫자를 엄청 많이 다시 봄 → 시간초과
 *  - Map 대신 배열 dist 를 쓰면 100 만 크기에서도 빠름
 *
 * [시간복잡도] O(y)
 */

function solution(x, y, n) {
    const dist = Array(y + 1).fill(-1);       // 2.
    dist[x] = 0;
    const queue = [x];
    for (let head = 0; head < queue.length; head++) {
        const cur = queue[head];
        if (cur === y) return dist[cur];
        for (const next of [cur + n, cur * 2, cur * 3]) { // 1.
            if (next > y || dist[next] !== -1) continue;   // 3.
            dist[next] = dist[cur] + 1;
            queue.push(next);
        }
    }
    return -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10, 40, 5], expected: 2 },
    { input: [10, 40, 30], expected: 1 },
    { input: [2, 5, 4], expected: -1 },
    { input: [7, 7, 3], expected: 0 },
]);
