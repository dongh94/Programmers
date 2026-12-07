/**
 * [프로그래머스 Lv.2] k진수에서 소수 개수 구하기  (2022 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../01_basic/basic_number.js     (n.toString(k) 로 k진수 변환, Number 변환)
 *             ../../01_basic/basic_split_join.js ("0" 기준으로 split)
 *             ../../01_basic/basic_filter.js     (빈 문자열 걸러내기, 소수만 세기)
 *             ../../01_basic/basic_math.js       (√n 까지만 나눠보는 소수 판별)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "k진수에서 소수 개수 구하기" 검색
 *
 * [문제 요약]
 *  - 양의 정수 n 을 k 진수로 바꾼 문자열에서, 아래 조건의 "소수 P" 가 몇 개인지 반환
 *    · P 는 0 을 포함하지 않는 부분 숫자이고, 양옆이 0 이거나 문자열의 끝
 *      (즉, "0" 으로 나눈 조각들)
 *    · P 를 "10진수로 읽었을 때" 소수여야 함
 *  - 같은 소수가 여러 번 나오면 모두 셈
 *  - 1 ≤ n ≤ 1,000,000 / 3 ≤ k ≤ 10
 *
 * [입출력 예]
 *  n         k     result
 *  437674    3     3        (3진수 "211020101011" → 211, 2, 11 이 소수)
 *  110011    10    2        ("110011" → 11, 11)
 *
 * [풀이 아이디어]
 *  1. n.toString(k) 로 k진수 문자열을 만든다
 *  2. split("0") 으로 조각내기
 *     - "00" 처럼 0 이 연달아 있으면 빈 문자열 "" 이 생김 → 걸러낸다
 *  3. 각 조각을 Number 로 바꿔서 소수인지 판별하고 개수를 센다
 *     - 1 은 소수가 아님
 *     - 소수 판별은 2 부터 √num 까지 나눠보기
 *
 * [왜 이 방법? — 숫자가 커지는 문제]
 *  - n = 1,000,000 을 3진수로 바꾸면 13자리 → 10진수로 읽으면 최대 약 1.2조 (10^12 대)
 *  - 그래서 체(에라토스테네스)처럼 표를 만드는 방식은 메모리가 터짐
 *  - 대신 √num 까지만 나눠보면 √(10^12) ≈ 100만 번 → 조각 수가 적어 충분히 빠름
 *  - Number 는 2^53(약 9천조)까지 정확한 정수라서 10^12 대는 BigInt 없이 안전
 *
 * [시간복잡도] O(조각 수 × √(가장 큰 조각))
 */

// 소수 판별: 2 ~ √num 사이에 약수가 없으면 소수
function isPrime(num) {
    if (num < 2) return false; // 0, 1 은 소수 아님
    for (let d = 2; d * d <= num; d++) {
        if (num % d === 0) return false;
    }
    return true;
}

function solution(n, k) {
    // 1. k진수 문자열
    const converted = n.toString(k);

    // 2. "0" 으로 나누고 빈 문자열 제거
    const pieces = converted.split("0").filter(piece => piece !== "");

    // 3. 10진수로 읽어서 소수만 세기
    return pieces.filter(piece => isPrime(Number(piece))).length;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [437674, 3], expected: 3 },
    { input: [110011, 10], expected: 2 },
]);
