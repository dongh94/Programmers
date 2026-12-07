/**
 * [프로그래머스 Lv.2] 다음 큰 숫자
 * 관련 개념 : ../../01_basic/basic_number.js (toString(2) 로 2진수 변환 후 1 의 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "다음 큰 숫자" 검색
 *
 * [문제 요약]
 *  - 자연수 n 보다 큰 수 중에서
 *    "2진수로 바꿨을 때 1 의 개수가 n 과 같은" 가장 작은 수를 반환
 *  - 1 ≤ n ≤ 1,000,000
 *
 * [입출력 예]
 *  n     result
 *  78    83      (78 = 1001110 → 1 이 4개, 83 = 1010011 → 1 이 4개)
 *  15    23      (15 = 1111, 23 = 10111)
 *
 * [풀이 아이디어]
 *  1. n 의 2진수에서 1 의 개수를 센다
 *  2. n + 1 부터 하나씩 올려가며 1 의 개수가 같은 첫 수를 찾는다
 *
 * [왜 이 방법?]
 *  - 답은 n 에서 그리 멀지 않아 (대략 n 이하 거리) 하나씩 올려도 충분히 빠름
 *  - 1 의 개수 = toString(2) 결과에서 "0" 을 지운 길이
 *
 * [시간복잡도] O((답 - n) × log n)
 */

// 2진수로 바꿨을 때 1 의 개수
function countOnes(num) {
    return num.toString(2).split("0").join("").length;
}

function solution(n) {
    // 1. 기준이 되는 1 의 개수
    const target = countOnes(n);

    // 2. n + 1 부터 하나씩 확인
    let next = n + 1;
    while (countOnes(next) !== target) {
        next++;
    }
    return next;
}

// [다른 풀이] 1 의 개수를 정규식 match 로 세기
// const countOnes = num => (num.toString(2).match(/1/g) || []).length;

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [78], expected: 83 },
    { input: [15], expected: 23 },
]);
