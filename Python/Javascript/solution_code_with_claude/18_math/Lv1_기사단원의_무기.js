/**
 * [프로그래머스 Lv.1] 기사단원의 무기
 * 관련 개념 : ../../01_basic/basic_math.js (√n 까지만 돌며 약수 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "기사단원의 무기" 검색
 *
 * [문제 요약]
 *  - 기사 1번 ~ number 번이 있고, 각 기사의 공격력 = 자기 번호의 약수 개수
 *  - 공격력이 limit 을 넘는 기사는 공격력 대신 power 를 사용
 *  - 공격력 1 = 철 1kg 일 때, 필요한 철의 총 무게를 반환
 *  - 1 ≤ number ≤ 100,000 / 2 ≤ limit ≤ 100 / 1 ≤ power ≤ limit
 *
 * [입출력 예]
 *  number    limit    power    result
 *  5         3        2        10
 *  10        3        2        21
 *
 *  예1) 약수 개수: 1→1, 2→2, 3→2, 4→3, 5→2 → 모두 3 이하 → 1+2+2+3+2 = 10
 *  예2) 6→4, 8→4, 10→4 가 limit(3) 초과 → 각각 2 로 대체 → 21
 *
 * [풀이 아이디어]
 *  1. 1 ~ number 각각에 대해 약수 개수를 센다
 *     - i 를 1 부터 √k 까지만 돌며, 나눠떨어지면 (i, k / i) 짝 → 2개 (같으면 1개)
 *  2. 개수가 limit 보다 크면 power 로 바꿔서 더함
 *
 * [왜 이 방법?]
 *  - 약수를 1 ~ k 전부 확인하면 number = 10만 일 때 약 50억 번 → 시간초과
 *  - √k 까지만 보면 약 10만 × 316 ≈ 3천만 번 → 통과
 *
 * [시간복잡도] O(number × √number)
 */

// k 의 약수 개수 (√k 까지만 확인)
function countDivisors(k) {
    let count = 0;
    for (let i = 1; i * i <= k; i++) {
        if (k % i !== 0) continue;
        count += i * i === k ? 1 : 2; // 짝이 자기 자신이면 1개
    }
    return count;
}

function solution(number, limit, power) {
    let totalIron = 0;

    for (let knight = 1; knight <= number; knight++) {
        // 1. 기사 번호의 약수 개수 = 공격력
        const attack = countDivisors(knight);

        // 2. 제한 초과면 power 사용
        totalIron += attack > limit ? power : attack;
    }

    return totalIron;
}

// [다른 풀이] 체(sieve) 방식: i 의 배수마다 "약수 1개 추가" → O(n log n)
// function solution(number, limit, power) {
//     const divisorCount = new Array(number + 1).fill(0);
//     for (let i = 1; i <= number; i++) {
//         for (let m = i; m <= number; m += i) divisorCount[m]++;
//     }
//     let total = 0;
//     for (let k = 1; k <= number; k++) {
//         total += divisorCount[k] > limit ? power : divisorCount[k];
//     }
//     return total;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, 3, 2], expected: 10 },
    { input: [10, 3, 2], expected: 21 },
]);
