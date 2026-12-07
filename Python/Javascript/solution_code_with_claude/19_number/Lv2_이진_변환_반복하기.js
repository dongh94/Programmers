/**
 * [프로그래머스 Lv.2] 이진 변환 반복하기
 * 관련 개념 : ../../01_basic/basic_number.js (length.toString(2) 로 길이를 2진수 문자열로)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "이진 변환 반복하기" 검색
 *
 * [문제 요약]
 *  - 0 과 1 로만 된 문자열 s 에 "이진 변환"을 반복
 *    · 이진 변환: ① 모든 0 을 지움 ② 남은 길이 c 를 2진수 문자열로 바꾼 것이 새 s
 *  - s 가 "1" 이 될 때까지 반복
 *  - [변환 횟수, 지운 0 의 총 개수] 반환
 *  - s 길이 1 ~ 150,000, s 에는 1 이 최소 하나 있음
 *
 * [입출력 예]
 *  s                 result
 *  "110010101001"    [3, 8]
 *  "01110"           [3, 3]
 *  "1111111"         [4, 1]
 *
 * [풀이 아이디어]
 *  1. s 가 "1" 이 아닌 동안 반복
 *  2. 1 만 남긴 길이(ones)를 구한다 → 지운 0 개수 = s.length - ones
 *  3. s = ones.toString(2), 변환 횟수 +1
 *
 * [시간복잡도] O(n) (첫 변환 이후 길이가 log 단위로 급격히 줄어듦)
 */

function solution(s) {
    let rounds = 0;       // 변환 횟수
    let removedZeros = 0; // 지운 0 의 총 개수

    while (s !== "1") {
        // 1. 0 을 모두 지운 뒤 남은 길이 (= 1 의 개수)
        const ones = s.split("0").join("").length;

        // 2. 지운 0 의 개수 누적
        removedZeros += s.length - ones;

        // 3. 길이를 2진수 문자열로 → 새 s
        s = ones.toString(2);
        rounds++;
    }

    return [rounds, removedZeros];
}

// [다른 풀이] 1 의 개수를 filter 로 세기
// const ones = s.split("").filter(ch => ch === "1").length;
// (replaceAll 을 쓴다면: s.replaceAll("0", "").length  ← split/join 과 같은 결과)

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["110010101001"], expected: [3, 8] },
    { input: ["01110"], expected: [3, 3] },
    { input: ["1111111"], expected: [4, 1] },
    { input: ["1"], expected: [0, 0] },
]);
