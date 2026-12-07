/**
 * [프로그래머스 Lv.1] 가운데 글자 가져오기
 * 관련 개념 : ../../01_basic/basic_string_slice.js (slice(시작, 끝) 으로 가운데 구간 자르기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "가운데 글자 가져오기" 검색
 *
 * [문제 요약]
 *  - 문자열 s 의 가운데 글자를 반환
 *  - 길이가 홀수면 가운데 1글자, 짝수면 가운데 2글자
 *
 * [입출력 예]
 *  s          return
 *  "abcde"    "c"
 *  "qwer"     "we"
 *
 * [풀이 아이디어]
 *  1. 가운데 위치 mid = Math.floor(길이 / 2)
 *       "abcde"(5) → mid 2 → "c"
 *       "qwer"(4)  → mid 2 → 가운데 두 글자는 인덱스 1, 2
 *  2. 홀수면 slice(mid, mid + 1), 짝수면 slice(mid - 1, mid + 1)
 *
 * [시간복잡도] O(1)
 */

function solution(s) {
    // 1. 가운데 위치
    const mid = Math.floor(s.length / 2);

    // 2. 홀수 → 1글자, 짝수 → 2글자
    if (s.length % 2 === 1) {
        return s.slice(mid, mid + 1);
    }
    return s.slice(mid - 1, mid + 1);
}

// [다른 풀이] 시작점을 하나의 식으로: 짝수일 때만 한 칸 앞에서 시작
// function solution(s) {
//     const start = Math.ceil(s.length / 2) - 1;
//     const length = s.length % 2 === 0 ? 2 : 1;
//     return s.slice(start, start + length);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["abcde"], expected: "c" },
    { input: ["qwer"], expected: "we" },
    { input: ["a"], expected: "a" }, // 1글자
]);
