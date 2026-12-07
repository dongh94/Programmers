/**
 * [프로그래머스 Lv.1] 시저 암호
 * 관련 개념 : ../../01_basic/basic_charCode.js (시저 암호 - 대소문자 유지, 공백 그대로, z 다음은 a)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "시저 암호" 검색
 *
 * [문제 요약]
 *  - 알파벳 대소문자와 공백으로 된 문자열 s, 자연수 n(1 ~ 25) 이 주어짐
 *  - 각 알파벳을 n 칸 뒤의 알파벳으로 밀어서 반환
 *  - 대문자는 대문자로, 소문자는 소문자로 유지 / z 다음은 다시 a (Z 다음은 A)
 *  - 공백은 밀지 않고 그대로
 *
 * [입출력 예]
 *  s          n    return
 *  "AB"       1    "BC"
 *  "z"        1    "a"
 *  "a B z"    4    "e F d"
 *
 * [풀이 아이디어]
 *  1. 공백이면 그대로 둔다
 *  2. 기준 코드(base) 정하기: 소문자면 97("a"), 대문자면 65("A")
 *  3. 알파벳 순번(0 ~ 25) = 코드 - base
 *  4. 새 순번 = (순번 + n) % 26   ← 26 으로 나눈 나머지라서 z 다음이 a 로 돌아옴
 *  5. 새 코드 = base + 새 순번 → 문자로
 *
 * [함정]
 *  - 그냥 코드 + n 만 하면 "z"(122) + 1 = 123 = "{" 같은 기호가 나옴 → % 26 필수
 *
 * [시간복잡도] O(n)
 */

function solution(s, n) {
    return s
        .split("")
        .map(ch => {
            // 1. 공백은 그대로
            if (ch === " ") return ch;

            // 2. 소문자면 "a"(97), 대문자면 "A"(65) 기준
            const base = ch === ch.toLowerCase() ? 97 : 65;

            // 3~4. 0 ~ 25 순번으로 바꿔서 n 칸 이동, 26 넘으면 처음으로
            const index = ch.charCodeAt(0) - base;
            const newIndex = (index + n) % 26;

            // 5. 다시 문자로
            return String.fromCharCode(base + newIndex);
        })
        .join("");
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["AB", 1], expected: "BC" },
    { input: ["z", 1], expected: "a" },
    { input: ["a B z", 4], expected: "e F d" },
    { input: ["Zz", 25], expected: "Yy" },
]);
