/**
 * [프로그래머스 Lv.0] 컨트롤 제트
 * 관련 개념 : ../../01_basic/basic_push_pop.js (스택 - push 로 쌓고 "Z" 면 pop 으로 되돌리기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "컨트롤 제트" 검색
 *
 * [문제 요약]
 *  - 숫자와 "Z" 가 공백 하나로 구분된 문자열 s 가 주어짐
 *  - 숫자는 더하고, "Z" 는 "바로 전에 더한 숫자"를 취소 (Ctrl+Z 처럼)
 *  - 최종 합을 반환. 숫자는 음수일 수도 있음
 *  - "Z" 가 맨 앞에 오는 경우는 없음 (취소할 게 항상 있음)
 *
 * [입출력 예]
 *  s                  result
 *  "1 2 Z 3"          4
 *  "10 20 30 40"      100
 *  "10 Z 20 Z 1"      1
 *  "10 Z 20 Z"        0
 *  "-1 -2 -3 Z"       -3
 *
 * [풀이 아이디어]
 *  1. split(" ") 으로 토큰 배열을 만든다
 *  2. 숫자면 스택에 push, "Z" 면 pop (가장 최근 것을 꺼내 버림)
 *  3. 끝나고 스택에 남은 숫자들을 모두 더한다
 *
 * [왜 이 방법?]
 *  - "가장 최근 것부터 취소" = 나중에 들어간 게 먼저 나오는 스택(LIFO) 그 자체
 *  - "Z Z" 처럼 연속 취소가 나와도 스택이면 자연스럽게 처리됨
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    const stack = [];

    // 1. 공백으로 나누기
    for (const token of s.split(" ")) {
        if (token === "Z") {
            // 2-1. 직전 숫자 취소
            stack.pop();
        } else {
            // 2-2. 숫자는 쌓기 ("-3" 같은 음수도 Number 로 변환됨)
            stack.push(Number(token));
        }
    }

    // 3. 남은 숫자 합
    return stack.reduce((sum, num) => sum + num, 0);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["1 2 Z 3"], expected: 4 },
    { input: ["10 20 30 40"], expected: 100 },
    { input: ["10 Z 20 Z 1"], expected: 1 },
    { input: ["10 Z 20 Z"], expected: 0 },
    { input: ["-1 -2 -3 Z"], expected: -3 },
    { input: ["1 2 Z Z 5"], expected: 5 },
]);
