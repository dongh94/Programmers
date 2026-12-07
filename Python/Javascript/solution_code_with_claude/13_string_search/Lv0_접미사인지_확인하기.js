/**
 * [프로그래머스 Lv.0] 접미사인지 확인하기
 * 관련 개념 : ../../01_basic/basic_string_search.js (endsWith 로 끝부분 확인)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "접미사인지 확인하기" 검색 (Lv.0, 코딩 기초 트레이닝)
 *
 * [문제 요약]
 *  - 접미사 = 문자열의 어떤 위치부터 끝까지 잘라낸 부분  ("banana" → "a", "na", "ana", ..., "banana")
 *  - 문자열 my_string, is_suffix 가 주어짐
 *  - is_suffix 가 my_string 의 접미사면 1, 아니면 0 반환
 *
 * [입출력 예]
 *  my_string    is_suffix    result
 *  "banana"     "ana"        1
 *  "banana"     "nan"        0
 *  "banana"     "wxyz"       0
 *  "banana"     "abanana"    0
 *
 * [풀이 아이디어]
 *  1. my_string.endsWith(is_suffix) → "이 문자열로 끝나는가?" (true / false)
 *  2. true 면 1, false 면 0
 *
 * [함정]
 *  - "nan" 은 banana 안에 "들어 있긴" 하지만 끝이 아님 → includes 를 쓰면 틀림
 *  - is_suffix 가 원래 문자열보다 길면("abanana") 당연히 접미사가 아님 → endsWith 가 알아서 false
 *
 * [시간복잡도] O(m) (m = is_suffix 길이)
 */

function solution(my_string, is_suffix) {
    // 끝이 is_suffix 로 끝나면 1, 아니면 0
    return my_string.endsWith(is_suffix) ? 1 : 0;
}

// [다른 풀이] 뒤에서 같은 길이만큼 잘라서 비교 (slice 음수 인덱스)
//   주의: is_suffix 가 더 길면 slice(-길이) 가 전체를 돌려주므로 길이 체크가 필요
// function solution(my_string, is_suffix) {
//     if (is_suffix.length > my_string.length) return 0;
//     return my_string.slice(-is_suffix.length) === is_suffix ? 1 : 0;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["banana", "ana"], expected: 1 },
    { input: ["banana", "nan"], expected: 0 },
    { input: ["banana", "wxyz"], expected: 0 },
    { input: ["banana", "abanana"], expected: 0 },
    { input: ["banana", "banana"], expected: 1 }, // 자기 자신도 접미사
]);
