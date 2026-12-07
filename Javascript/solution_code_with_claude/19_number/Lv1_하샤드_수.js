/**
 * [프로그래머스 Lv.1] 하샤드 수
 * 관련 개념 : ../../01_basic/basic_number.js (숫자 → 자릿수 배열 → 합)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "하샤드 수" 검색
 *
 * [문제 요약]
 *  - 양의 정수 x 가 "자릿수의 합으로 나눠떨어지면" 하샤드 수
 *  - x 가 하샤드 수면 true, 아니면 false 반환
 *  - 1 ≤ x ≤ 10,000
 *
 * [입출력 예]
 *  x     return
 *  10    true     (1+0 = 1, 10 % 1 = 0)
 *  12    true     (1+2 = 3, 12 % 3 = 0)
 *  11    false    (1+1 = 2, 11 % 2 = 1)
 *  13    false    (1+3 = 4, 13 % 4 = 1)
 *
 * [풀이 아이디어]
 *  1. String(x).split("") 로 자릿수 배열 만들기
 *  2. Number 로 바꿔가며 reduce 로 합 구하기
 *  3. x % 합 === 0 인지 반환
 *
 * [시간복잡도] O(자릿수)
 */

function solution(x) {
    // 1~2. 자릿수의 합
    const digitSum = String(x)
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);

    // 3. 나눠떨어지는지
    return x % digitSum === 0;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10], expected: true },
    { input: [12], expected: true },
    { input: [11], expected: false },
    { input: [13], expected: false },
]);
