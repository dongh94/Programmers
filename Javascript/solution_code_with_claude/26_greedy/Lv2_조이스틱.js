/**
 * [프로그래머스 Lv.2] 조이스틱  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../03_algo/algo_greedy.js (위/아래는 그리디, 좌/우는 경우를 나눠 최솟값)
 *             ../../01_basic/basic_charCode.js (알파벳 거리 계산)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "조이스틱" 검색
 *
 * [문제 요약]
 *  - 처음엔 모든 글자가 'A'. 조이스틱으로 이름 name 을 완성
 *    ▲ 다음 알파벳 / ▼ 이전 알파벳 (A 에서 ▼ 하면 Z) / ◀ ▶ 커서 이동 (첫 칸에서 ◀ 하면 마지막 칸)
 *  - 조작 횟수의 최솟값 반환
 *
 * [입출력 예]
 *  name       return
 *  "JEROEN"   56
 *  "JAN"      23
 *
 * [풀이 아이디어] - 위/아래와 좌/우를 따로 계산
 *  1. 위/아래: 글자마다 독립 → 각 글자에서 ▲ 로 가는 것과 ▼ 로 가는 것 중 적은 쪽 (그리디)
 *     min(c - 'A', 'Z' - c + 1)
 *  2. 좌/우: 'A' 는 안 바꿔도 되니 건너뛰고 싶음 → 연속된 'A' 덩어리를 피하는 경로 세 가지 중 최소
 *     - 오른쪽으로 끝까지: n - 1
 *     - i 까지 오른쪽 → 되돌아와서 왼쪽으로 돌아 next 까지:  i * 2 + (n - next)
 *     - 왼쪽으로 먼저 돌아 next 까지 → 되돌아와서 오른쪽 i 까지: (n - next) * 2 + i
 *       (next = i 다음에 나오는 'A' 가 아닌 첫 위치)
 *
 * [함정]
 *  - "매번 가까운 A 아닌 글자로 이동"하는 단순 그리디는 반례가 있음
 *    → 좌/우는 가능한 꺾는 지점 i 를 전부 시도 (그리디 + 작은 완전탐색)
 *  - "되돌아오기" 경로를 왼쪽 먼저 / 오른쪽 먼저 둘 다 봐야 함
 *
 * [시간복잡도] O(n²) 최악 (n ≤ 20)
 */

function solution(name) {
    const n = name.length;
    let upDown = 0;
    let leftRight = n - 1; // 오른쪽으로만 쭉 가는 경우

    for (let i = 0; i < n; i++) {
        // 1. 위/아래
        const c = name.charCodeAt(i) - 65; // 'A' = 0
        upDown += Math.min(c, 26 - c);

        // 2. i 다음의 연속된 'A' 덩어리 건너뛰기
        let next = i + 1;
        while (next < n && name[next] === "A") next++;
        leftRight = Math.min(
            leftRight,
            i * 2 + (n - next),   // 오른쪽 i 까지 갔다가 되돌아 왼쪽으로
            (n - next) * 2 + i    // 왼쪽 먼저 갔다가 되돌아 오른쪽으로
        );
    }
    return upDown + leftRight;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["JEROEN"], expected: 56 },
    { input: ["JAN"], expected: 23 },
    { input: ["AAA"], expected: 0 },
]);
