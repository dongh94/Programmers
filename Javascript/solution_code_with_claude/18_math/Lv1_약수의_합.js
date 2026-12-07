/**
 * [프로그래머스 Lv.1] 약수의 합
 * 관련 개념 : ../../01_basic/basic_math.js (√n 까지만 돌며 약수 짝 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "약수의 합" 검색
 *
 * [문제 요약]
 *  - 정수 n 의 약수를 모두 더한 값을 반환
 *  - 0 ≤ n ≤ 3000  ← n 이 0 일 수 있음 (약수 없음 → 0)
 *
 * [입출력 예]
 *  n     return
 *  12    28
 *  5     6
 *
 * [풀이 아이디어]
 *  1. i 를 1 부터 √n 까지 돈다
 *  2. n % i === 0 이면 i 와 n / i 가 둘 다 약수 → 둘 다 더함
 *  3. 단, i === n / i (제곱수의 중간 약수) 면 한 번만 더함
 *     (12: 1+12, 2+6, 3+4 = 28)
 *
 * [함정]
 *  - n = 0 이면 반복문이 한 번도 돌지 않아 0 이 반환됨 (원하는 결과)
 *  - 제곱수(예: 16)에서 4 를 두 번 더하지 않도록 주의
 *
 * [시간복잡도] O(√n)
 */

function solution(n) {
    let sum = 0;

    for (let i = 1; i * i <= n; i++) {
        if (n % i !== 0) continue; // 약수가 아니면 건너뜀

        const pair = n / i; // 짝이 되는 약수
        sum += i;
        if (pair !== i) sum += pair; // 같은 수면 한 번만
    }

    return sum;
}

// [다른 풀이] 1 ~ n 을 다 돌며 filter + reduce (n ≤ 3000 이라 충분)
// function solution(n) {
//     return Array.from({ length: n }, (_, i) => i + 1)
//         .filter(d => n % d === 0)
//         .reduce((acc, d) => acc + d, 0);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [12], expected: 28 },
    { input: [5], expected: 6 },
    { input: [0], expected: 0 },
    { input: [16], expected: 31 },
]);
