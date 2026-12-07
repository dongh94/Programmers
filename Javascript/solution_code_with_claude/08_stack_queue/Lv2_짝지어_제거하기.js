/**
 * [프로그래머스 Lv.2] 짝지어 제거하기
 * 관련 개념 : ../../01_basic/basic_push_pop.js (스택 맨 위와 같으면 pop - 붙어 있는 짝 지우기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "짝지어 제거하기" 검색
 *
 * [문제 요약]
 *  - 소문자 문자열 s 가 주어짐
 *  - 같은 글자 2개가 "붙어 있으면" 둘을 지우고 앞뒤를 이어 붙이는 과정을 반복
 *  - 결국 문자열을 전부 지울 수 있으면 1, 아니면 0
 *  - 길이 최대 100만 → 실제로 문자열을 잘라 붙이며 반복하면 시간초과
 *
 * [입출력 예]
 *  s          result
 *  "baabaa"   1        (b aa baa → bb aa → aa → 빈 문자열)
 *  "cdcd"     0
 *
 * [풀이 아이디어]
 *  1. 글자를 하나씩 보면서
 *  2. 스택 맨 위(stack[stack.length - 1])와 같으면 짝이니까 pop
 *  3. 다르면 push
 *  4. 끝나고 스택이 비었으면 1, 아니면 0
 *
 * [왜 이 방법?]
 *  - 짝을 지우면 "그 앞 글자"와 "다음 글자"가 새로 붙음
 *    → 스택 맨 위 = 지금까지 남은 글자 중 가장 마지막 = 다음 글자와 붙게 될 글자
 *  - 각 글자는 최대 한 번 push, 한 번 pop → O(n)
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    const stack = [];

    for (const ch of s) {
        // 2. 맨 위와 같으면 짝 → 지우기
        if (stack.length > 0 && stack[stack.length - 1] === ch) {
            stack.pop();
        } else {
            // 3. 아니면 쌓기
            stack.push(ch);
        }
    }

    // 4. 다 지워졌나?
    return stack.length === 0 ? 1 : 0;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["baabaa"], expected: 1 },
    { input: ["cdcd"], expected: 0 },
    { input: ["a"], expected: 0 },
]);
