/**
 * [프로그래머스 Lv.0] 중복된 숫자 개수
 * 관련 개념 : ../../01_basic/basic_filter.js (filter 로 조건에 맞는 것만 남긴 뒤 length 로 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "중복된 숫자 개수" 검색
 *
 * [문제 요약]
 *  - 정수 배열 array 와 정수 n 이 주어짐
 *  - array 안에 n 이 몇 번 들어 있는지 반환
 *  - 하나도 없으면 0
 *
 * [입출력 예]
 *  array                 n    return
 *  [1, 1, 2, 3, 4, 5]    1    2
 *  [0, 2, 3, 4]          1    0
 *
 * [풀이 아이디어]
 *  1. filter 로 n 과 같은 값만 남긴다     [1, 1, 2, 3, 4, 5] → [1, 1]
 *  2. 남은 배열의 length 가 곧 개수        → 2
 *
 * [왜 이 방법?]
 *  - "조건에 맞는 개수 세기" = filter(조건).length 는 자주 쓰는 패턴
 *  - 하나도 없으면 빈 배열 [] 이 되어 length 가 자동으로 0
 *
 * [시간복잡도] O(n)
 */

function solution(array, n) {
    // 1. n 과 같은 값만 남기고  2. 그 개수 반환
    return array.filter(num => num === n).length;
}

// [다른 풀이] reduce 로 바로 세기 - 새 배열을 만들지 않음
// function solution(array, n) {
//     return array.reduce((count, num) => (num === n ? count + 1 : count), 0);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 1, 2, 3, 4, 5], 1], expected: 2 },
    { input: [[0, 2, 3, 4], 1], expected: 0 },
]);
