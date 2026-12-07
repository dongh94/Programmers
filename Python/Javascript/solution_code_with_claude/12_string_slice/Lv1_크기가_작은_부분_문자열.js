/**
 * [프로그래머스 Lv.1] 크기가 작은 부분문자열
 * 관련 개념 : ../../01_basic/basic_string_slice.js (slice(i, i + 길이) 로 같은 길이 부분 문자열 잘라내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "크기가 작은 부분문자열" 검색
 *
 * [문제 요약]
 *  - 숫자로 된 문자열 t, p 가 주어짐 (p 길이 ≤ 18, t 길이 ≤ 10,000, p 는 0 으로 시작하지 않음)
 *  - t 안에서 p 와 길이가 같은 "연속된" 부분 문자열을 전부 뽑음
 *  - 그중 숫자로 봤을 때 p 이하인 것의 개수를 반환
 *  - 부분 문자열은 "0" 으로 시작할 수 있음 (예: "02" → 2)
 *
 * [입출력 예]
 *  t                 p        result
 *  "3141592"         "271"    2
 *  "500220839878"    "7"      8
 *  "10203"           "15"     3
 *
 * [풀이 아이디어]
 *  1. 시작 위치 i 를 0 부터 (t 길이 - p 길이) 까지 옮기며
 *  2. t.slice(i, i + p 길이) 로 같은 길이의 조각을 잘라낸다
 *  3. 조각 <= p 이면 count + 1  ← 문자열끼리 그대로 비교!
 *
 * [왜 문자열 비교? (Number 를 쓰면 안 되는 이유)]
 *  - JS 의 Number 는 2^53 - 1 (약 9 × 10^15, 16자리) 까지만 정확함
 *  - p 는 최대 18자리 → Number("999999999999999999") 는 1000000000000000000 으로 반올림됨
 *    → 서로 다른 두 수가 같은 값이 되어 비교가 틀릴 수 있음
 *  - "길이가 같은" 숫자 문자열은 사전순 비교 결과 = 숫자 크기 비교 결과
 *      "02" < "15"  (첫 글자 "0" < "1")   "271" < "314" (첫 글자 "2" < "3")
 *    앞자리 0 도 문제없음 (길이가 같으니 자리수가 맞춰져 있음)
 *  - 또는 BigInt(조각) <= BigInt(p) 로 비교해도 정확함 (아래 [다른 풀이])
 *
 * [시간복잡도] O(t 길이 × p 길이)
 */

function solution(t, p) {
    const len = p.length;
    let count = 0;

    // 1. 같은 길이 조각을 하나씩 잘라보기
    for (let i = 0; i <= t.length - len; i++) {
        const piece = t.slice(i, i + len); // 2. 조각

        // 3. 길이가 같으니 문자열 비교 = 숫자 비교
        if (piece <= p) count++;
    }

    return count;
}

// [다른 풀이] BigInt 로 큰 정수도 정확하게 비교
// function solution(t, p) {
//     const len = p.length;
//     const limit = BigInt(p);
//     let count = 0;
//     for (let i = 0; i <= t.length - len; i++) {
//         if (BigInt(t.slice(i, i + len)) <= limit) count++;
//     }
//     return count;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["3141592", "271"], expected: 2 },
    { input: ["500220839878", "7"], expected: 8 },
    { input: ["10203", "15"], expected: 3 },
    // 18자리: Number 로 바꾸면 둘 다 1e18 이 되어 "같다"로 잘못 셀 수 있는 경우
    { input: ["999999999999999999", "999999999999999998"], expected: 0 },
]);
