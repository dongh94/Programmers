/**
 * [프로그래머스 Lv.2] 숫자의 표현
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (예제 6 - 늘였다 줄였다 창)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "숫자의 표현" 검색
 *
 * [문제 요약]
 *  - 자연수 n 을 "연속된 자연수들의 합"으로 나타내는 방법의 수 반환
 *  - 예) 15 = 1+2+3+4+5 = 4+5+6 = 7+8 = 15 → 4 가지
 *  - n 최대 10,000
 *
 * [입출력 예]
 *  n     result
 *  15    4
 *
 * [풀이 아이디어] - 1, 2, 3, ..., n 위에서 슬라이딩 윈도우
 *  - 창 = [left, right] 의 연속된 자연수, sum = 창의 합
 *  1. right 를 1 씩 늘리며 sum 에 더한다
 *  2. sum 이 n 보다 크면 left 를 빼면서 줄인다
 *  3. sum === n 이면 방법 + 1
 *  - 모두 양수라서 "늘리면 커지고 줄이면 작아진다" → 창이 맞음
 *
 * [왜 이 방법?]
 *  - 시작점마다 더해 보는 2 중 for 도 n = 1 만이면 통과는 하지만 (대략 n²/2 보다 적게 돎)
 *    창을 쓰면 left, right 가 각각 n 번씩만 움직임
 *
 * [시간복잡도] O(n)
 */

function solution(n) {
    let left = 1;
    let sum = 0;
    let ways = 0;

    for (let right = 1; right <= n; right++) {
        sum += right;              // 1. 늘리기
        while (sum > n) {          // 2. 줄이기
            sum -= left;
            left++;
        }
        if (sum === n) ways++;     // 3.
    }
    return ways;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [15], expected: 4 },
    { input: [1], expected: 1 },
    { input: [10], expected: 2 },  // 10, 1+2+3+4
]);
