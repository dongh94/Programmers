/**
 * [프로그래머스 Lv.0] 배열의 평균값
 * 관련 개념 : ../../01_basic/basic_reduce.js (reduce 로 합계 구하기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열의 평균값" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 가 주어짐
 *  - 원소들의 평균값을 반환 (나누어떨어지지 않으면 소수 그대로)
 *
 * [입출력 예]
 *  numbers                                       return
 *  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]               5.5
 *  [89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]  94.0
 *
 * [풀이 아이디어]
 *  1. reduce 로 전체 합을 구한다 (초기값 0)
 *  2. 합 ÷ 원소 개수(length) = 평균
 *
 * [왜 이 방법?]
 *  - "배열 → 값 하나" 로 줄이는 일 = reduce 의 대표 용도
 *  - 초기값 0 을 꼭 넣는 습관 : 빈 배열이면 초기값 없이 reduce 하면 에러
 *  - JS 에는 94.0 과 94 의 구분이 없다 (둘 다 같은 number) → 그냥 나누면 됨
 *
 * [시간복잡도] O(n)
 */

function solution(numbers) {
    // 1. 전체 합
    const sum = numbers.reduce((acc, num) => acc + num, 0);

    // 2. 평균 = 합 / 개수
    return sum / numbers.length;
}

// [다른 풀이] reduce 안에서 바로 나누기 - 각 원소를 n 으로 나눠 더해도 평균
// (부동소수점 오차가 생길 수 있어서 위 방법이 더 안전)
// function solution(numbers) {
//     return numbers.reduce((acc, num) => acc + num / numbers.length, 0);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], expected: 5.5 },
    { input: [[89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]], expected: 94.0 },
]);
