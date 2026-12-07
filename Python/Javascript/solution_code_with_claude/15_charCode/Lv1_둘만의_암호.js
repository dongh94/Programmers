/**
 * [프로그래머스 Lv.1] 둘만의 암호
 * 관련 개념 : ../../01_basic/basic_charCode.js (charCodeAt / fromCharCode 로 다음 알파벳 구하기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "둘만의 암호" 검색
 *
 * [문제 요약]
 *  - 소문자 문자열 s, 소문자 문자열 skip, 자연수 index 가 주어짐
 *  - s 의 각 글자를 알파벳 순서로 index 칸 뒤의 글자로 바꿈
 *  - 이동할 때 skip 에 들어 있는 알파벳은 "없는 글자" 취급 (칸 수에 세지 않고 건너뜀)
 *  - z 를 넘어가면 다시 a 부터
 *  - skip 의 글자는 s 에 나오지 않음
 *
 * [입출력 예]
 *  s          skip      index    return
 *  "aukks"    "wbqd"    5        "happy"
 *
 *  예) "a" 에서 5칸: b(skip) c d(skip) e f g h → c, e, f, g, h 로 5칸 → "h"
 *
 * [풀이 아이디어]
 *  1. 글자 하나마다 "한 칸씩" 직접 이동해 본다
 *  2. 다음 글자 = (현재 순번 + 1) % 26 → z 다음은 a
 *  3. 그 글자가 skip 에 있으면 칸 수로 세지 않는다
 *  4. 센 칸이 index 가 되면 멈춤 → 그 글자가 답
 *
 * [왜 이 방법?]
 *  - 코드 + index 로 한 번에 계산하면 중간에 낀 skip 글자 수를 따로 세야 해서 복잡함
 *  - index ≤ 20 정도로 작아서 한 칸씩 걸어가도 충분히 빠름
 *
 * [시간복잡도] O(s.length × (index + skip.length))
 */

function solution(s, skip, index) {
    return s
        .split("")
        .map(ch => {
            let code = ch.charCodeAt(0);
            let moved = 0; // 실제로 센 칸 수

            while (moved < index) {
                // 2. 한 칸 앞으로 (z 다음은 a)
                code = 97 + ((code - 97 + 1) % 26);

                // 3. skip 에 있는 글자는 세지 않고 건너뜀
                const next = String.fromCharCode(code);
                if (skip.includes(next)) continue;

                moved++;
            }

            // 4. index 칸 이동한 글자
            return String.fromCharCode(code);
        })
        .join("");
}

// [다른 풀이] skip 을 뺀 알파벳 목록을 먼저 만들고, 그 안에서 인덱스로 이동
// function solution(s, skip, index) {
//     const alphabet = "abcdefghijklmnopqrstuvwxyz"
//         .split("")
//         .filter(ch => !skip.includes(ch));       // 사용할 수 있는 글자만
//     return s
//         .split("")
//         .map(ch => alphabet[(alphabet.indexOf(ch) + index) % alphabet.length])
//         .join("");
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["aukks", "wbqd", 5], expected: "happy" },
    { input: ["z", "a", 1], expected: "b" },
]);
