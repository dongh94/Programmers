/**
 * [프로그래머스 Lv.1] 삼총사
 * 관련 개념 : ../../01_basic/basic_forEach_loop.js (중첩 for 문으로 "서로 다른 3개 고르기")
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "삼총사" 검색
 *
 * [문제 요약]
 *  - 학생들의 정수 번호 배열 number 가 주어짐
 *  - 서로 다른 학생 3명을 골랐을 때 번호 합이 0 이면 "삼총사"
 *  - 만들 수 있는 삼총사 경우의 수를 반환 (같은 값이라도 다른 학생이면 다른 경우)
 *  - 학생 수는 3 ~ 13 명 → 모든 조합을 다 확인해도 충분
 *
 * [입출력 예]
 *  number                      result
 *  [-2, 3, 0, 2, -5]           2
 *  [-3, -2, -1, 0, 1, 2, 3]    5
 *  [-1, 1, -1, 1]              0
 *
 * [풀이 아이디어]
 *  1. i < j < k 가 되도록 3중 for 문을 돈다 (j 는 i+1 부터, k 는 j+1 부터)
 *  2. 세 값의 합이 0 이면 count + 1
 *
 * [함정]
 *  - j, k 를 0 부터 시작하면 같은 학생을 두 번 고르거나, 순서만 바뀐 같은 조합을 여러 번 셈
 *    → "다음 인덱스부터" 시작하는 게 중복 없이 고르는 핵심
 *
 * [시간복잡도] O(n³) (n ≤ 13 이라 매우 작음)
 */

function solution(number) {
    let count = 0;
    const n = number.length;

    // i < j < k 로 서로 다른 3명 고르기
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            for (let k = j + 1; k < n; k++) {
                // 합이 0 이면 삼총사
                if (number[i] + number[j] + number[k] === 0) count++;
            }
        }
    }

    return count;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[-2, 3, 0, 2, -5]], expected: 2 },
    { input: [[-3, -2, -1, 0, 1, 2, 3]], expected: 5 },
    { input: [[-1, 1, -1, 1]], expected: 0 },
    { input: [[0, 0, 0, 0]], expected: 4 }, // 4명 중 3명 고르는 방법 = 4
]);
