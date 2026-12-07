/**
 * [프로그래머스 Lv.1] 햄버거 만들기
 * 관련 개념 : ../../01_basic/basic_push_pop.js (스택 맨 위 4개가 1,2,3,1 이면 pop 4번)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "햄버거 만들기" 검색
 *
 * [문제 요약]
 *  - 재료가 쌓이는 순서 ingredient 배열이 주어짐 (1 = 빵, 2 = 야채, 3 = 고기)
 *  - 아래에서부터 빵-야채-고기-빵 (1, 2, 3, 1) 순서로 연속해서 쌓이면 햄버거 하나 포장
 *  - 포장한 재료는 사라지고, 남은 재료 위에 이어서 쌓임 → 새로 1,2,3,1 이 생길 수 있음
 *  - 포장한 햄버거 개수를 반환
 *  - 재료 개수는 최대 100만 → 배열을 매번 잘라 붙이거나 문자열 replace 반복은 느림
 *
 * [입출력 예]
 *  ingredient                         result
 *  [2, 1, 1, 2, 3, 1, 2, 3, 1]        2
 *  [1, 3, 2, 1, 2, 1, 3, 1, 2]        0
 *
 * [풀이 아이디어]
 *  1. 재료를 하나씩 스택에 push
 *  2. 방금 넣은 게 빵(1)이고, 스택 맨 위 4개가 1, 2, 3, 1 이면
 *  3. 4번 pop 하고 개수 + 1
 *  → 포장 후 아래에 남은 재료와 다음 재료가 이어지는 것도 스택이 자연스럽게 처리
 *
 * [왜 이 방법?]
 *  - 포장 = "맨 위에서 빼기", 이어 쌓기 = "맨 위에 넣기" → 스택 그대로
 *  - 각 재료는 최대 한 번 push, 한 번 pop → O(n)
 *
 * [시간복잡도] O(n)
 */

function solution(ingredient) {
    const stack = [];
    let count = 0;

    for (const item of ingredient) {
        // 1. 쌓기
        stack.push(item);

        // 2. 맨 위 4개가 빵-야채-고기-빵 인가? (아래 → 위 순서)
        const n = stack.length;
        if (
            n >= 4 &&
            stack[n - 4] === 1 &&
            stack[n - 3] === 2 &&
            stack[n - 2] === 3 &&
            stack[n - 1] === 1
        ) {
            // 3. 포장 → 4개 빼기
            stack.pop();
            stack.pop();
            stack.pop();
            stack.pop();
            count++;
        }
    }

    return count;
}

// [다른 풀이] 4개 빼기를 splice 로 한 번에 (끝에서 4개라 빠름)
//     if (stack.slice(-4).join("") === "1231") { stack.splice(-4); count++; }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 1, 1, 2, 3, 1, 2, 3, 1]], expected: 2 },
    { input: [[1, 3, 2, 1, 2, 1, 3, 1, 2]], expected: 0 },
    { input: [[1, 1, 2, 3, 1, 2, 3, 1]], expected: 2 },
]);
