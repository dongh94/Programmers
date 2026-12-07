/**
 * [프로그래머스 Lv.2] JadenCase 문자열 만들기
 * 관련 개념 : ../../01_basic/basic_split_join.js (split(" ") 로 단어 나누기 → 단어별 변환 → join(" "))
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "JadenCase 문자열 만들기" 검색
 *
 * [문제 요약]
 *  - JadenCase = 모든 단어의 첫 글자는 대문자, 나머지 글자는 소문자
 *  - 첫 글자가 숫자/특수문자면 그대로 두고, 나머지만 소문자로
 *  - 단어 사이에 공백이 여러 개 연속될 수 있음 → 공백 개수는 그대로 유지해야 함
 *
 * [입출력 예]
 *  s                          return
 *  "3people unFollowed me"    "3people Unfollowed Me"
 *  "for the last week"        "For The Last Week"
 *
 * [풀이 아이디어]
 *  1. split(" ") 으로 단어 배열 (연속 공백은 빈 문자열 "" 로 남음)
 *  2. 단어마다  첫 글자.toUpperCase() + 나머지.toLowerCase()
 *  3. join(" ") 으로 이어 붙이면 원래 공백 개수가 그대로 복원됨
 *
 * [함정]
 *  - 연속 공백! "a  b".split(" ") → ["a", "", "b"]
 *    빈 문자열 "" 에서 word[0] 은 undefined → word[0].toUpperCase() 하면 에러
 *    → word.charAt(0) 은 빈 문자열이면 "" 를 돌려주므로 안전
 *  - split(/\s+/) 이나 trim() 을 쓰면 공백 개수가 바뀌어서 오답
 *  - "숫자로 시작하는 단어"는 toUpperCase() 해도 숫자 그대로라 따로 처리할 필요 없음
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    return s
        .split(" ") // 1. 단어로 나누기 (연속 공백 → "")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // 2. 첫 글자만 대문자
        .join(" "); // 3. 공백 그대로 복원
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["3people unFollowed me"], expected: "3people Unfollowed Me" },
    { input: ["for the last week"], expected: "For The Last Week" },
    { input: ["hello  WORLD "], expected: "Hello  World " }, // 연속 공백, 끝 공백 유지
]);
