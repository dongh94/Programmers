/**
 * [프로그래머스 Lv.2] 올바른 괄호
 * 관련 개념 : ../../01_basic/basic_push_pop.js (스택으로 여는 괄호 짝 맞추기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "올바른 괄호" 검색 (스택/큐 분류)
 *
 * [문제 요약]
 *  - '(' 와 ')' 로만 이루어진 문자열 s 가 주어짐
 *  - 모든 '(' 가 뒤에 오는 ')' 와 올바르게 짝지어지면 true, 아니면 false
 *  - 길이 최대 10만
 *
 * [입출력 예]
 *  s          answer
 *  "()()"     true
 *  "(())()"   true
 *  ")()("     false
 *  "(()("     false
 *
 * [풀이 아이디어]
 *  1. '(' 를 만나면 스택에 push
 *  2. ')' 를 만나면 짝이 될 '(' 를 pop
 *     - 그런데 스택이 비어 있으면 짝이 없음 → 바로 false
 *  3. 끝까지 다 봤을 때 스택이 비어 있어야 true (남은 '(' 는 짝 없음)
 *
 * [왜 이 방법?]
 *  - 닫는 괄호는 "가장 최근에 열린" 괄호와 짝 → 스택(LIFO)
 *  - 괄호 종류가 하나뿐이라 아래 다른 풀이처럼 숫자 하나(카운터)로도 충분
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    const stack = [];

    for (const ch of s) {
        if (ch === "(") {
            // 1. 여는 괄호는 쌓기
            stack.push(ch);
        } else {
            // 2. 닫는 괄호인데 짝이 없으면 실패
            if (stack.length === 0) return false;
            stack.pop();
        }
    }

    // 3. 남은 여는 괄호가 없어야 성공
    return stack.length === 0;
}

// [다른 풀이] 카운터 - 스택에 '(' 만 들어가니 "개수"만 알면 됨
// function solution(s) {
//     let open = 0;
//     for (const ch of s) {
//         open += ch === "(" ? 1 : -1;
//         if (open < 0) return false; // 닫는 게 더 많아진 순간 실패
//     }
//     return open === 0;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["()()"], expected: true },
    { input: ["(())()"], expected: true },
    { input: [")()("], expected: false },
    { input: ["(()("], expected: false },
]);
