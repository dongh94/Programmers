/**
 * [프로그래머스 Lv.1] 두 개 뽑아서 더하기
 * 관련 개념 : ../../01_basic/basic_forEach_loop.js (이중 for 문으로 "서로 다른 2개 고르기")
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "두 개 뽑아서 더하기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 가 주어짐
 *  - 서로 다른 위치의 두 수를 골라 더해서 나올 수 있는 모든 합을 구함
 *  - 중복 없이, 오름차순으로 정렬한 배열을 반환
 *  - 같은 값이 여러 개 들어 있을 수 있음 (위치만 다르면 고를 수 있음)
 *
 * [입출력 예]
 *  numbers          result
 *  [2,1,3,4,1]      [2,3,4,5,6,7]
 *  [5,0,2,7]        [2,5,7,9,12]
 *
 * [풀이 아이디어]
 *  1. i < j 가 되도록 이중 for 문을 돌며 numbers[i] + numbers[j] 를 Set 에 넣는다
 *     (Set 은 같은 값을 한 번만 저장 → 중복 자동 제거)
 *  2. Set 을 배열로 바꾸고 숫자 오름차순 정렬
 *
 * [함정]
 *  - sort() 를 그냥 쓰면 문자열 기준 정렬이라 [10, 2] 처럼 틀어짐 → sort((a, b) => a - b)
 *  - j 를 i + 1 부터 시작해야 "같은 위치를 두 번" 고르지 않음
 *
 * [시간복잡도] O(n²) (n ≤ 100)
 */

function solution(numbers) {
    const sums = new Set();

    // 1. 서로 다른 두 위치의 합을 모두 담기
    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {
            sums.add(numbers[i] + numbers[j]);
        }
    }

    // 2. 배열로 바꿔서 오름차순 정렬
    return [...sums].sort((a, b) => a - b);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 1, 3, 4, 1]], expected: [2, 3, 4, 5, 6, 7] },
    { input: [[5, 0, 2, 7]], expected: [2, 5, 7, 9, 12] },
    { input: [[1, 1]], expected: [2] }, // 같은 값이라도 위치가 다르면 OK
]);
