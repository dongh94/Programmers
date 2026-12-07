/**
 * [프로그래머스 Lv.1] 같은 숫자는 싫어
 * 관련 개념 : ../../01_basic/basic_filter.js (filter 콜백의 index 로 "바로 앞 원소"와 비교하기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "같은 숫자는 싫어" 검색
 *
 * [문제 요약]
 *  - 0~9 로 이루어진 배열 arr 가 주어짐
 *  - "연속해서" 같은 숫자가 나오면 하나만 남기고 지운 배열을 반환
 *  - 떨어져서 다시 나오는 같은 숫자는 지우지 않음 (순서 유지)
 *  - 배열 길이는 최대 100만
 *
 * [입출력 예]
 *  arr                      return
 *  [1, 1, 3, 3, 0, 1, 1]    [1, 3, 0, 1]
 *  [4, 4, 4, 3, 3]          [4, 3]
 *
 * [풀이 아이디어]
 *  1. filter 콜백은 (값, 인덱스) 를 받을 수 있다
 *  2. "바로 앞 원소 arr[i - 1] 과 다르면" 남긴다
 *  3. 첫 원소(i = 0)는 arr[-1] 이 undefined 라서 항상 다름 → 자동으로 남는다
 *
 * [함정]
 *  - 중복을 "전부" 지우는 new Set(arr) 를 쓰면 안 된다
 *    [1, 1, 3, 3, 0, 1, 1] → Set 은 [1, 3, 0] (마지막 1 이 사라짐, 오답)
 *  - includes 로 이미 넣었는지 검사하는 것도 같은 이유로 오답 + 느림
 *
 * [시간복잡도] O(n)
 */

function solution(arr) {
    // 바로 앞 원소와 다를 때만 남기기 (첫 원소는 앞이 undefined 라 항상 남음)
    return arr.filter((num, i) => num !== arr[i - 1]);
}

// [다른 풀이] 결과 배열의 "마지막 값"과 비교하며 push
// function solution(arr) {
//     const answer = [];
//     for (const num of arr) {
//         if (answer[answer.length - 1] !== num) answer.push(num);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 1, 3, 3, 0, 1, 1]], expected: [1, 3, 0, 1] },
    { input: [[4, 4, 4, 3, 3]], expected: [4, 3] },
]);
