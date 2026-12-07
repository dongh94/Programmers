/**
 * [프로그래머스 Lv.1] 소수 만들기
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 1 - 중첩 for, 예제 3 - 조합)
 *             ../../01_basic/basic_math.js (예제 10 - 소수 판별)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "소수 만들기" 검색
 *
 * [문제 요약]
 *  - 서로 다른 숫자 배열 nums 에서 서로 다른 3 개를 골라 더한 값이 소수가 되는 경우의 수
 *  - nums 길이 3 ~ 50, 원소 1 ~ 1,000
 *
 * [입출력 예]
 *  nums               result
 *  [1, 2, 3, 4]       1      ← [1, 2, 4] = 7
 *  [1, 2, 7, 6, 4]    4      ← [1,2,4]=7, [1,4,6]=11, [2,4,7]=13, [4,6,7]=17
 *
 * [풀이 아이디어]
 *  - 경우의 수: 50C3 = 19,600 → 전부 해 봐도 충분
 *  1. 3 중 for 로 i < j < k 인 세 수를 모두 고른다 (순서 상관없는 "조합")
 *  2. 합이 소수면 count + 1
 *
 * [시간복잡도] O(n³ × √합) - 최대 19,600 × 약 55
 */

function solution(nums) {
    const isPrime = x => {
        if (x < 2) return false;
        for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
        return true;
    };

    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            for (let k = j + 1; k < nums.length; k++) {   // 1. i < j < k → 같은 조합을 한 번만
                if (isPrime(nums[i] + nums[j] + nums[k])) count++; // 2.
            }
        }
    }
    return count;
}

// [다른 풀이] 조합 함수로 (algo_brute_force.js 예제 3) - 고를 개수가 바뀌어도 그대로 쓸 수 있음
// combinations(nums, 3).filter(c => isPrime(c[0] + c[1] + c[2])).length

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4]], expected: 1 },
    { input: [[1, 2, 7, 6, 4]], expected: 4 },
]);
