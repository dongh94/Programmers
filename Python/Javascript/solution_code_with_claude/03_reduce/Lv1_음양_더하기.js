/**
 * [프로그래머스 Lv.1] 음양 더하기
 * 관련 개념 : ../../01_basic/basic_reduce.js (reduce 콜백의 index 로 다른 배열 같이 보기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "음양 더하기" 검색
 *
 * [문제 요약]
 *  - 정수들의 절댓값 배열 absolutes 와, 부호 배열 signs 가 주어짐 (길이 같음)
 *  - signs[i] 가 true 면 양수, false 면 음수
 *  - 실제 정수들을 모두 더한 값을 반환
 *
 * [입출력 예]
 *  absolutes     signs                  return
 *  [4, 7, 12]    [true, false, true]    9
 *  [1, 2, 3]     [false, false, true]   0
 *
 * [풀이 아이디어]
 *  1. absolutes 를 reduce 로 돌면서 인덱스 i 도 함께 받는다
 *  2. signs[i] 가 true 면 +값, false 면 -값 을 누적
 *  → 4 - 7 + 12 = 9
 *
 * [왜 이 방법?]
 *  - reduce 콜백은 (누적값, 현재값, 인덱스) 를 받는다
 *  - 같은 길이의 두 배열을 "짝 맞춰" 계산할 때 index 를 쓰면 된다
 *
 * [시간복잡도] O(n)
 */

function solution(absolutes, signs) {
    return absolutes.reduce(
        // 2. 부호가 true 면 더하고, false 면 빼기
        (sum, value, i) => (signs[i] ? sum + value : sum - value),
        0 // 1. 합은 0 에서 시작
    );
}

// [다른 풀이] for 문 - 같은 일을 단계별로
// function solution(absolutes, signs) {
//     let sum = 0;
//     for (let i = 0; i < absolutes.length; i++) {
//         sum += signs[i] ? absolutes[i] : -absolutes[i];
//     }
//     return sum;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[4, 7, 12], [true, false, true]], expected: 9 },
    { input: [[1, 2, 3], [false, false, true]], expected: 0 },
]);
