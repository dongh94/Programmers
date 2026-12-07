/**
 * [프로그래머스 Lv.0] 배열 자르기
 * 관련 개념 : ../../01_basic/basic_slice_splice.js (slice 의 end 는 미포함)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열 자르기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 와 정수 num1, num2 가 주어짐
 *  - 인덱스 num1 부터 num2 까지 (num2 도 포함!) 잘라낸 배열을 반환
 *
 * [입출력 예]
 *  numbers            num1  num2  result
 *  [1, 2, 3, 4, 5]    1     3     [2, 3, 4]
 *  [1, 3, 5]          1     2     [3, 5]
 *
 * [풀이 아이디어]
 *  1. slice(start, end) 는 end 를 "포함하지 않음"
 *  2. num2 까지 포함하려면 end 자리에 num2 + 1 을 넣는다
 *
 * [함정]
 *  - slice(num1, num2) 로 쓰면 마지막 하나가 빠짐 → 이 문제의 유일한 함정
 *  - splice 는 두 번째 인자가 "개수"라서 헷갈림 + 원본을 바꿈 → 여기선 slice
 *
 * [시간복잡도] O(k) (잘라낸 길이)
 */

function solution(numbers, num1, num2) {
    // num2 를 포함하려고 + 1
    return numbers.slice(num1, num2 + 1);
}

// [다른 풀이] splice 는 (시작, 개수) → 개수 = num2 - num1 + 1, 단 원본이 바뀜
// function solution(numbers, num1, num2) {
//     return numbers.splice(num1, num2 - num1 + 1);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5], 1, 3], expected: [2, 3, 4] },
    { input: [[1, 3, 5], 1, 2], expected: [3, 5] },
]);
