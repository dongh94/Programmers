/**
 * [프로그래머스 Lv.1] 문자열 내 마음대로 정렬하기
 * 관련 개념 : ../../01_basic/basic_sort.js (문자열 비교 localeCompare + 기준 2개 정렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 내 마음대로 정렬하기" 검색
 *
 * [문제 요약]
 *  - 소문자 문자열 배열 strings 와 정수 n 이 주어짐
 *  - 각 문자열의 n번째 인덱스 글자를 기준으로 오름차순 정렬
 *  - 그 글자가 같으면 문자열 전체를 사전순으로 비교해 앞에 둔다
 *  - 모든 문자열의 길이는 n 보다 큼
 *
 * [입출력 예]
 *  strings                    n    return
 *  ["sun", "bed", "car"]      1    ["car", "bed", "sun"]
 *  ["abce", "abcd", "cdx"]    2    ["abcd", "abce", "cdx"]
 *
 *  예) 2번째 예제 : 인덱스 2 글자가 c, c, x → "abce" 와 "abcd" 가 같음 → 전체 사전순으로 abcd 먼저
 *
 * [풀이 아이디어]
 *  1. 비교함수에서 a[n] 과 b[n] 을 먼저 비교
 *  2. 다르면 그 글자 순서대로 (localeCompare)
 *  3. 같으면 문자열 전체를 사전순으로 비교
 *
 * [왜 이 방법?]
 *  - 문자열끼리는 a - b 를 할 수 없다 (NaN)
 *    → a.localeCompare(b) 가 음수/0/양수를 돌려줘서 비교함수에 그대로 쓸 수 있다
 *  - 소문자만 있으므로 localeCompare 결과 = 알파벳 순서
 *
 * [시간복잡도] O(m log m × 문자열 길이) (m = 문자열 개수)
 */

function solution(strings, n) {
    return [...strings].sort((a, b) => {
        // 1~2. n번째 글자가 다르면 그 글자로 비교
        if (a[n] !== b[n]) return a[n].localeCompare(b[n]);

        // 3. 같으면 문자열 전체 사전순
        return a.localeCompare(b);
    });
}

// [다른 풀이] 정렬 후 다시 정렬 - JS 의 sort 는 "안정 정렬"(Node 11+)이라
// 먼저 전체 사전순으로 정렬해 두고, n번째 글자로 한 번 더 정렬하면 같은 글자끼리는 사전순이 유지됨
// function solution(strings, n) {
//     return strings
//         .sort()                                     // 1차 : 전체 사전순
//         .sort((a, b) => a[n].localeCompare(b[n]));  // 2차 : n번째 글자 (같으면 순서 유지)
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["sun", "bed", "car"], 1], expected: ["car", "bed", "sun"] },
    { input: [["abce", "abcd", "cdx"], 2], expected: ["abcd", "abce", "cdx"] },
]);
