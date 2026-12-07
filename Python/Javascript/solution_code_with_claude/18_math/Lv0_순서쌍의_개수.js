/**
 * [프로그래머스 Lv.0] 순서쌍의 개수
 * 관련 개념 : ../../01_basic/basic_math.js (Math.sqrt 까지만 돌며 약수 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "순서쌍의 개수" 검색
 *
 * [문제 요약]
 *  - 자연수 n 이 주어질 때, a × b = n 이 되는 자연수 순서쌍 (a, b) 의 개수를 반환
 *  - (2, 10) 과 (10, 2) 는 서로 다른 순서쌍
 *  - 1 ≤ n ≤ 1,000,000
 *
 * [입출력 예]
 *  n      result
 *  20     6
 *  100    9
 *
 * [풀이 아이디어]
 *  1. a 가 정해지면 b = n / a 로 딱 하나 → 순서쌍 개수 = n 의 약수 개수
 *  2. i 를 1 부터 √n 까지만 돌면서 n % i === 0 이면 약수 짝 (i, n / i) 발견
 *     - i 와 n / i 가 다르면 2개, 같으면(i * i === n) 1개
 *     (n = 100: 1·100, 2·50, 4·25, 5·20 → 8개 + 10·10 → 1개 = 9)
 *
 * [왜 이 방법?]
 *  - 1 ~ n 을 다 돌아도 n ≤ 100만 이라 통과하지만,
 *    약수는 항상 √n 기준으로 짝을 이루므로 √n 까지만 보면 1000번이면 끝
 *
 * [시간복잡도] O(√n)
 */

function solution(n) {
    let count = 0;

    // i * i <= n 인 동안만 (= i ≤ √n)
    for (let i = 1; i * i <= n; i++) {
        if (n % i !== 0) continue; // 약수가 아니면 건너뜀

        // 짝이 되는 약수가 자기 자신이면 1개, 아니면 2개
        count += i * i === n ? 1 : 2;
    }

    return count;
}

// [다른 풀이] 1 ~ n 을 모두 확인 (단순하지만 O(n))
// function solution(n) {
//     let count = 0;
//     for (let a = 1; a <= n; a++) {
//         if (n % a === 0) count++;
//     }
//     return count;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [20], expected: 6 },
    { input: [100], expected: 9 },
    { input: [1], expected: 1 },
]);
