/**
 * [프로그래머스 Lv.2] 연속된 부분 수열의 합
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (예제 6 - 늘였다 줄였다 창)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "연속된 부분 수열의 합" 검색
 *
 * [문제 요약]
 *  - 비내림차순(작거나 같은 순서) 정렬된 수열 sequence 와 k
 *  - 합이 k 인 연속 부분 수열 중 "가장 짧은" 것의 [시작 인덱스, 끝 인덱스] 반환
 *  - 길이가 같은 게 여러 개면 시작 인덱스가 가장 작은 것
 *  - sequence 최대 1,000,000 개, 원소는 1 이상 (모두 양수)
 *
 * [입출력 예]
 *  sequence                 k   result
 *  [1, 2, 3, 4, 5]          7   [2, 3]
 *  [1, 1, 1, 2, 3, 4, 5]    5   [6, 6]
 *  [2, 2, 2, 2, 2]          6   [0, 2]
 *
 * [풀이 아이디어]
 *  1. right 로 늘리며 sum 에 더하고, sum > k 면 left 로 줄인다
 *  2. sum === k 면 길이를 비교해서 "더 짧을 때만" 답을 바꾼다
 *     → 앞에서부터 보니까 같은 길이면 먼저 찾은(시작이 작은) 게 남음
 *
 * [함정]
 *  - 원소 100 만 개 → 2 중 for 는 시간초과. 창으로 O(n)
 *  - "길이가 같으면 앞의 것" → 비교를 < 로 (≤ 로 하면 뒤의 것으로 바뀜)
 *
 * [시간복잡도] O(n)
 */

function solution(sequence, k) {
    let left = 0;
    let sum = 0;
    let best = [0, sequence.length]; // 처음엔 가장 긴 후보보다도 길게

    for (let right = 0; right < sequence.length; right++) {
        sum += sequence[right];            // 1. 늘리기
        while (sum > k) {                  //    줄이기
            sum -= sequence[left];
            left++;
        }
        if (sum === k && right - left < best[1] - best[0]) { // 2. 더 짧으면
            best = [left, right];
        }
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5], 7], expected: [2, 3] },
    { input: [[1, 1, 1, 2, 3, 4, 5], 5], expected: [6, 6] },
    { input: [[2, 2, 2, 2, 2], 6], expected: [0, 2] },
]);
