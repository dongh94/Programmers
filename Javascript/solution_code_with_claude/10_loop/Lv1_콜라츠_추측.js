/**
 * [프로그래머스 Lv.1] 콜라츠 추측
 * 관련 개념 : ../../01_basic/basic_forEach_loop.js (몇 번 돌지 모를 때 while 반복문 + 탈출 조건)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "콜라츠 추측" 검색
 *
 * [문제 요약]
 *  - 자연수 num 이 주어짐. 아래 작업을 num 이 1 이 될 때까지 반복
 *      짝수면 2 로 나누고, 홀수면 3 을 곱한 뒤 1 을 더함
 *  - 1 이 될 때까지 작업한 "횟수"를 반환
 *  - 500 번을 해도 1 이 안 되면 -1 반환
 *  - 처음부터 num 이 1 이면 0 반환
 *
 * [입출력 예]
 *  n        result
 *  6        8
 *  16       4
 *  626331   -1
 *
 * [풀이 아이디어]
 *  1. count = 0 에서 시작
 *  2. num 이 1 이 아니고 count 가 500 보다 작은 동안 반복
 *     - 짝수면 num / 2, 홀수면 num * 3 + 1, 그리고 count + 1
 *  3. 반복이 끝났을 때 num 이 1 이면 count, 아니면 -1
 *
 * [왜 while?]
 *  - 몇 번 돌지 미리 모르고 "조건이 맞는 동안" 돌아야 하므로 for...of / forEach 보다 while 이 자연스러움
 *  - 탈출 조건(500 번)을 꼭 같이 걸어야 무한 반복에 빠지지 않음
 *
 * [시간복잡도] O(1) (최대 500 번)
 */

function solution(num) {
    let count = 0;

    // 1 이 될 때까지, 단 최대 500 번까지만
    while (num !== 1 && count < 500) {
        num = num % 2 === 0 ? num / 2 : num * 3 + 1;
        count++;
    }

    // 1 에 도착했으면 횟수, 못 했으면 -1
    return num === 1 ? count : -1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6], expected: 8 },
    { input: [16], expected: 4 },
    { input: [626331], expected: -1 },
    { input: [1], expected: 0 }, // 처음부터 1
]);
