/**
 * Math 객체 + 자주 쓰는 수학 패턴
 * ------------------------------------------------------------
 * 한 줄 요약 : 올림/내림/반올림, 최대·최소, 거듭제곱, 제곱근 등 계산 도구 모음
 * 주요 API   : Math.floor / ceil / round / trunc
 *              Math.max / min / abs
 *              Math.pow(a, b) (= a ** b) / Math.sqrt
 *
 * [언제 쓰나]
 *  - 정수 나눗셈의 몫: Math.floor(a / b) (양수일 때)
 *  - 올림 나눗셈 (n명을 k명씩 → 몇 그룹?): Math.ceil(n / k)
 *  - 제곱수 판별, 소수 판별 (√n 까지만 검사)
 *  - 최대공약수(GCD) / 최소공배수(LCM)
 *
 * [함정]
 *  - 음수에서 floor 와 trunc 가 다름: floor(-3.7) = -4, trunc(-3.7) = -3
 *  - Math.round(-2.5) 는 -3 이 아니라 -2 (항상 +∞ 방향으로 반올림)
 *  - 음수 나머지: -7 % 3 은 -1 (수학의 2 가 아님)
 *  - 0.1 + 0.2 !== 0.3 (부동소수점 오차)
 *  - Math.max() / Math.max(...[]) 는 -Infinity
 */

// 1. 내림 / 올림 / 반올림 / 버림
console.log(Math.floor(3.7), Math.ceil(3.2), Math.round(3.5), Math.trunc(3.7));
// 3 4 4 3

// 2. 몫과 나머지
console.log(Math.floor(7 / 2), 7 % 2);
// 3 1

// 3. 올림 나눗셈 - 23개를 5개씩 담으면 상자 몇 개?
console.log(Math.ceil(23 / 5));
// 5

// 4. 짝수 / 홀수
const n = 7;
console.log(n % 2 === 0 ? "짝" : "홀");
// "홀"

// 5. 최대 / 최소 / 절댓값
console.log(Math.max(1, 5, 3), Math.min(...[4, 2, 8]), Math.abs(-5));
// 5 2 5

// 6. 거듭제곱 / 제곱근
console.log(Math.pow(2, 10), 2 ** 10, Math.sqrt(16));
// 1024 1024 4

// 7. 제곱수 판별
const isSquare = x => Number.isInteger(Math.sqrt(x));
console.log(isSquare(16), isSquare(15));
// true false

// 8. 자릿수 합 (문자열 안 쓰고 계산으로)
let num = 1234, digitSum = 0;
while (num > 0) {
    digitSum += num % 10;
    num = Math.floor(num / 10);
}
console.log(digitSum);
// 10

// 9. 최대공약수 / 최소공배수 (유클리드 호제법)
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);
console.log(gcd(12, 18), lcm(12, 18));
// 6 36

// 10. 소수 판별 - √x 까지만 나눠보면 됨 O(√n)
const isPrime = x => {
    if (x < 2) return false;
    for (let i = 2; i * i <= x; i++) if (x % i === 0) return false;
    return true;
};
console.log([1, 2, 9, 11, 25, 29].filter(isPrime));
// [2, 11, 29]

// 11. 1 ~ n 사이 소수 전부 - 에라토스테네스의 체 O(n log log n)
const sieve = limit => {
    const isP = Array(limit + 1).fill(true);
    isP[0] = isP[1] = false;
    for (let i = 2; i * i <= limit; i++) {
        if (!isP[i]) continue;
        for (let j = i * i; j <= limit; j += i) isP[j] = false;
    }
    return [...isP.keys()].filter(i => isP[i]); // 인덱스 중 소수인 것만
};
console.log(sieve(20));
// [2, 3, 5, 7, 11, 13, 17, 19]

// 12. 약수 구하기 - √n 까지만 돌면서 짝으로 추가
const divisors = x => {
    const result = [];
    for (let i = 1; i * i <= x; i++) {
        if (x % i === 0) {
            result.push(i);
            if (i !== x / i) result.push(x / i);
        }
    }
    return result.sort((a, b) => a - b);
};
console.log(divisors(12));
// [1, 2, 3, 4, 6, 12]

// 13. 두 점 사이 거리
console.log(Math.hypot(3, 4), Math.sqrt(3 ** 2 + 4 ** 2));
// 5 5

// 14. min ~ max 범위의 랜덤 정수 (양 끝 포함)
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const r = randInt(1, 6);
console.log(r >= 1 && r <= 6);
// true

// [함정 1] 음수에서 floor vs trunc
console.log(Math.floor(-3.7), Math.trunc(-3.7));
// -4 -3

// [함정 2] 음수 반올림
console.log(Math.round(2.5), Math.round(-2.5));
// 3 -2

// [함정 3] 음수 나머지 → 항상 양수로 만들기
console.log(-7 % 3, ((-7 % 3) + 3) % 3);
// -1 2

// [함정 4] 부동소수점
console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3, Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
// 0.30000000000000004 false true

// [함정 5] 빈 값의 max / min
console.log(Math.max(), Math.min(...[]));
// -Infinity Infinity
