/**
 * [프로그래머스 Lv.2] 최댓값과 최솟값
 * 관련 개념 : ../../01_basic/basic_split_join.js (split(" ") → 숫자로 변환 → 결과를 문자열로 조립)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "최댓값과 최솟값" 검색
 *
 * [문제 요약]
 *  - 공백으로 구분된 정수들이 담긴 문자열 s 가 주어짐 (음수 포함)
 *  - 그중 가장 작은 수와 가장 큰 수를 "최솟값 최댓값" 형태의 문자열로 반환
 *
 * [입출력 예]
 *  s               return
 *  "1 2 3 4"       "1 4"
 *  "-1 -2 -3 -4"   "-4 -1"
 *  "-1 -1"         "-1 -1"
 *
 * [풀이 아이디어]
 *  1. split(" ") 으로 쪼개고 map(Number) 로 숫자 배열로 바꾼다
 *  2. Math.min(...배열), Math.max(...배열) 로 최솟값/최댓값
 *  3. [min, max].join(" ") 으로 문자열 조립
 *
 * [함정]
 *  - 문자열 그대로 비교/정렬하면 "-1" 과 "-4", "10" 과 "9" 비교가 틀어짐 → 꼭 숫자로 변환
 *  - 순서가 "최솟값 최댓값" 임에 주의
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    // 1. 숫자 배열로
    const numbers = s.split(" ").map(Number);

    // 2. 최솟값, 최댓값
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);

    // 3. "최솟값 최댓값" 문자열로
    return [min, max].join(" ");
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["1 2 3 4"], expected: "1 4" },
    { input: ["-1 -2 -3 -4"], expected: "-4 -1" },
    { input: ["-1 -1"], expected: "-1 -1" },
]);
