/**
 * [프로그래머스 Lv.3] 순위  (코딩테스트 고득점 Kit - 그래프)
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 4 - 인접 행렬, 방향 그래프)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "순위" 검색
 *
 * [문제 요약]
 *  - 선수 1 ~ n, results = [[이긴 선수, 진 선수], ...] 경기 결과 (실력대로만 이김, 무승부 없음)
 *  - 결과만으로 "순위를 정확히 확정할 수 있는" 선수의 수 반환
 *  - n 최대 100
 *
 * [입출력 예]
 *  n    results                                       return
 *  5    [[4, 3], [4, 2], [3, 2], [1, 2], [2, 5]]      2
 *    2 번: 1, 3, 4 에게 지고 5 를 이김 → 4 등 확정
 *    5 번: 2 에게 졌으니 2 를 이긴 1, 3, 4 에게도 짐 → 5 등 확정
 *
 * [풀이 아이디어]
 *  - 이긴 관계는 "전달"됨: A 가 B 를 이기고, B 가 C 를 이기면 A 는 C 를 이김
 *  1. win[a][b] = true (a 가 b 를 이김) 인 인접 행렬
 *  2. 플로이드 워셜 방식: 모든 k 에 대해, a 가 k 를 이기고 k 가 b 를 이기면 a 는 b 를 이김
 *  3. 선수 x 에 대해 (x 가 이긴 수 + x 를 이긴 수) = n - 1 이면 순위 확정
 *
 * [왜 인접 행렬?]
 *  - "a 가 b 를 이기나?"를 O(1) 로 확인하고 채워 넣어야 해서 행렬이 딱 맞음
 *  - n ≤ 100 이라 n³ = 100 만 번 → 충분히 빠름
 *
 * [함정]
 *  - 세 겹 반복문에서 k(중간 선수)가 "가장 바깥" 반복문이어야 함
 *
 * [시간복잡도] O(n³)
 */

function solution(n, results) {
    // 1. 인접 행렬 (1 ~ n)
    const win = Array.from({ length: n + 1 }, () => Array(n + 1).fill(false));
    for (const [winner, loser] of results) win[winner][loser] = true;

    // 2. 이긴 관계 전달 (k 가 바깥!)
    for (let k = 1; k <= n; k++) {
        for (let a = 1; a <= n; a++) {
            for (let b = 1; b <= n; b++) {
                if (win[a][k] && win[k][b]) win[a][b] = true;
            }
        }
    }

    // 3. 나머지 모든 선수와 승패가 정해졌으면 확정
    let count = 0;
    for (let x = 1; x <= n; x++) {
        let known = 0;
        for (let y = 1; y <= n; y++) {
            if (win[x][y] || win[y][x]) known++;
        }
        if (known === n - 1) count++;
    }
    return count;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [[4, 3], [4, 2], [3, 2], [1, 2], [2, 5]]], expected: 2 },
    { input: [3, [[1, 2], [2, 3]]], expected: 3 },
]);
