/**
 * [프로그래머스 Lv.0] 최댓값 만들기 (1)
 * 관련 개념 : ../../01_basic/basic_sort.js (내림차순 정렬 후 앞에서 꺼내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "최댓값 만들기 (1)" 검색
 *
 * [문제 요약]
 *  - 0 이상의 정수 배열 numbers 가 주어짐 (길이 2 이상)
 *  - 서로 다른 위치의 원소 두 개를 곱해서 만들 수 있는 가장 큰 값을 반환
 *  - 음수는 없음 → 그냥 가장 큰 두 수를 곱하면 됨
 *
 * [입출력 예]
 *  numbers                  return
 *  [1, 2, 3, 4, 5]          20
 *  [0, 31, 24, 10, 1, 9]    744
 *
 * [풀이 아이디어]
 *  1. 숫자 내림차순 정렬 (b - a)       [0,31,24,10,1,9] → [31,24,10,9,1,0]
 *  2. 맨 앞 두 개(가장 큰 두 수)를 곱한다  31 * 24 = 744
 *
 * [함정]
 *  - sort() 를 비교함수 없이 쓰면 문자열 순 정렬 → [0, 1, 10, 24, 31, 9] 처럼 9 가 맨 뒤로 가는 엉뚱한 순서
 *  - (참고) 음수가 있는 "최댓값 만들기 (2)" 는 음수 × 음수 도 따져야 해서 다름
 *
 * [시간복잡도] O(n log n)
 */

function solution(numbers) {
    // 1. 큰 수부터 정렬 (원본을 바꾸지 않으려면 [...numbers] 로 복사 후 정렬)
    const sorted = [...numbers].sort((a, b) => b - a);

    // 2. 가장 큰 두 수의 곱
    return sorted[0] * sorted[1];
}

// [다른 풀이] 오름차순 정렬 후 "뒤에서" 두 개 꺼내기
// function solution(numbers) {
//     numbers.sort((a, b) => a - b);
//     const n = numbers.length;
//     return numbers[n - 1] * numbers[n - 2];
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5]], expected: 20 },
    { input: [[0, 31, 24, 10, 1, 9]], expected: 744 },
]);
