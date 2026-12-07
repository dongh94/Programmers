/**
 * [프로그래머스 Lv.1] 이상한 문자 만들기
 * 관련 개념 : ../../01_basic/basic_split_join.js (split(" ") 로 단어 나누기 → 단어 안에서 split("") → join)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "이상한 문자 만들기" 검색
 *
 * [문제 요약]
 *  - 공백으로 단어가 구분된 문자열 s 가 주어짐 (공백이 여러 개 연속일 수도 있음)
 *  - "각 단어마다" 짝수 번째 글자(0부터 셈)는 대문자, 홀수 번째 글자는 소문자로 바꿈
 *  - 인덱스는 단어마다 0 부터 다시 셈 (문자열 전체 기준 아님!)
 *  - 공백은 그대로 유지해서 반환
 *
 * [입출력 예]
 *  s                    return
 *  "try hello world"    "TrY HeLlO WoRlD"
 *
 * [풀이 아이디어]
 *  1. split(" ") 으로 단어 배열을 만든다
 *  2. 단어마다 split("") → map 으로 (index 짝수 ? 대문자 : 소문자) → join("")
 *  3. 바뀐 단어들을 join(" ") 으로 다시 이어 붙인다
 *
 * [함정]
 *  - 인덱스를 문자열 전체 기준으로 세면 두 번째 단어부터 틀림 → 단어 단위로 끊어서 처리
 *  - split(/\s+/) 나 trim() 을 쓰면 연속 공백/앞뒤 공백이 사라짐
 *    → split(" ") 은 공백 2개 사이를 빈 문자열 "" 로 남겨주므로 join(" ") 하면 원래 공백이 그대로 복원됨
 *       "a  b".split(" ") → ["a", "", "b"] → join(" ") → "a  b"
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    return s
        .split(" ") // 1. 단어로 나누기 (연속 공백은 "" 로 남음)
        .map(word =>
            word
                .split("") // 2. 단어 안에서 글자로 나누기 (인덱스가 0부터 다시 시작)
                .map((char, i) => (i % 2 === 0 ? char.toUpperCase() : char.toLowerCase()))
                .join("")
        )
        .join(" "); // 3. 단어 사이 공백 복원
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["try hello world"], expected: "TrY HeLlO WoRlD" },
    { input: ["  ab  cd "], expected: "  Ab  Cd " }, // 연속/앞뒤 공백 유지
]);
