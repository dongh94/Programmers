/**
 * [프로그래머스 Lv.0] 배열의 유사도
 * 관련 개념 : ../../01_basic/basic_includes_indexOf.js (filter + includes 로 공통 원소 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열의 유사도" 검색
 *
 * [문제 요약]
 *  - 문자열 배열 s1, s2 가 주어짐
 *  - 두 배열에 "같이 들어 있는" 원소가 몇 개인지 반환
 *  - 각 배열 안에는 중복 원소가 없음
 *
 * [입출력 예]
 *  s1                 s2                              result
 *  ["a", "b", "c"]    ["com", "b", "d", "p", "c"]     2
 *  ["n", "omg"]       ["m", "dot"]                    0
 *
 * [풀이 아이디어]
 *  1. s1 의 원소 중 s2 에도 있는 것만 filter 로 남긴다 (includes 로 존재 확인)
 *  2. 남은 개수(length)가 답
 *
 * [왜 이 방법?]
 *  - "원시값이 배열에 있나?" → 콜백 없이 값으로 비교하는 includes 가 가장 읽기 쉬움
 *  - 배열이 크다면 s2 를 Set 으로 바꿔 has() 쓰는 게 빠름 (아래 다른 풀이)
 *
 * [시간복잡도] O(n·m) - 길이가 작아서 충분
 */

function solution(s1, s2) {
    // 1. s1 원소 중 s2 에도 있는 것만 남기기
    const common = s1.filter(item => s2.includes(item));

    // 2. 공통 원소 개수
    return common.length;
}

// [다른 풀이] Set 으로 바꾸면 존재 확인이 O(1)
// function solution(s1, s2) {
//     const set2 = new Set(s2);
//     return s1.filter(item => set2.has(item)).length;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["a", "b", "c"], ["com", "b", "d", "p", "c"]], expected: 2 },
    { input: [["n", "omg"], ["m", "dot"]], expected: 0 },
]);
