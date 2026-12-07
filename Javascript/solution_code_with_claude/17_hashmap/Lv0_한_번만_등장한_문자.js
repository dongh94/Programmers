/**
 * [프로그래머스 Lv.0] 한 번만 등장한 문자
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 빈도수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "한 번만 등장한 문자" 검색
 *
 * [문제 요약]
 *  - 소문자로 된 문자열 s 가 주어짐
 *  - s 에서 딱 한 번만 나온 글자들을 "사전 순으로 정렬" 해서 이어 붙인 문자열을 반환
 *  - 그런 글자가 하나도 없으면 빈 문자열 ""
 *
 * [입출력 예]
 *  s              return
 *  "abcabcadc"    "d"
 *  "abdc"         "abcd"
 *  "hello"        "eho"
 *
 * [풀이 아이디어]
 *  1. 글자마다 몇 번 나왔는지 Map 에 센다       ("hello" → h:1, e:1, l:2, o:1)
 *  2. 개수가 1 인 글자만 골라낸다               (h, e, o)
 *  3. 사전 순 정렬 후 붙인다                    ("eho")
 *
 * [시간복잡도] O(n + k log k)  (k = 한 번만 나온 글자 수, 최대 26)
 */

function solution(s) {
    const count = new Map();

    // 1. 글자별 등장 횟수
    for (const ch of s) {
        count.set(ch, (count.get(ch) || 0) + 1);
    }

    // 2. 한 번만 나온 글자 모으기
    const once = [];
    for (const [ch, n] of count) {
        if (n === 1) once.push(ch);
    }

    // 3. 사전 순 정렬 후 문자열로
    return once.sort().join("");
}

// [다른 풀이] indexOf(처음 위치) === lastIndexOf(마지막 위치) 면 한 번만 나온 글자
// function solution(s) {
//     return s
//         .split("")
//         .filter(ch => s.indexOf(ch) === s.lastIndexOf(ch))
//         .sort()
//         .join("");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["abcabcadc"], expected: "d" },
    { input: ["abdc"], expected: "abcd" },
    { input: ["hello"], expected: "eho" },
    { input: ["aabb"], expected: "" },
]);
