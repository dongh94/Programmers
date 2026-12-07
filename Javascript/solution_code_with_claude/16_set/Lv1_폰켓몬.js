/**
 * [프로그래머스 Lv.1] 폰켓몬
 * 관련 개념 : ../../01_basic/basic_set.js (서로 다른 값의 개수 - new Set(arr).size)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "폰켓몬" 검색
 *
 * [문제 요약]
 *  - 폰켓몬 종류 번호 배열 nums 가 주어짐 (길이 N 은 항상 짝수)
 *  - 이 중 정확히 N/2 마리를 골라 가져갈 수 있음
 *  - 고른 폰켓몬의 "종류 수" 가 최대가 되도록 할 때, 그 최대 종류 수를 반환
 *
 * [입출력 예]
 *  nums                    return
 *  [3, 1, 2, 3]            2
 *  [3, 3, 3, 2, 2, 4]      3
 *  [3, 3, 3, 2, 2, 2]      2
 *
 * [풀이 아이디어]
 *  1. 서로 다른 종류 수 = new Set(nums).size
 *  2. 가져갈 수 있는 마리 수 = nums.length / 2
 *  3. 답 = 둘 중 작은 값
 *     - 종류가 많아도 N/2 마리까지만 가져갈 수 있고
 *     - 마리 수가 남아도 종류 수보다 많아질 수는 없음
 *
 * [시간복잡도] O(n)
 */

function solution(nums) {
    // 1. 종류 수
    const kinds = new Set(nums).size;

    // 2. 가져갈 수 있는 마리 수
    const canTake = nums.length / 2;

    // 3. 둘 중 작은 쪽이 한계
    return Math.min(kinds, canTake);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[3, 1, 2, 3]], expected: 2 },
    { input: [[3, 3, 3, 2, 2, 4]], expected: 3 },
    { input: [[3, 3, 3, 2, 2, 2]], expected: 2 },
]);
