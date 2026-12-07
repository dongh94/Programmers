/**
 * [프로그래머스 Lv.2] 큰 수 만들기  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../03_algo/algo_greedy.js (예제 7 - 앞자리부터 결정, 스택)
 *             ../../01_basic/basic_push_pop.js (스택)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "큰 수 만들기" 검색
 *
 * [문제 요약]
 *  - 숫자 문자열 number 에서 k 개의 숫자를 지워 (순서는 유지) 만들 수 있는 가장 큰 수를 문자열로 반환
 *  - number 최대 1,000,000 자리
 *
 * [입출력 예]
 *  number          k   return
 *  "1924"          2   "94"
 *  "1231234"       3   "3234"
 *  "4177252841"    4   "775841"
 *
 * [풀이 아이디어]
 *  - 큰 수 = 앞자리가 클수록 큼 → 앞자리를 최대한 크게 만드는 게 최우선
 *  1. 숫자를 앞에서부터 스택에 쌓는다
 *  2. 새 숫자가 스택 맨 위보다 크면, 맨 위를 지운다 (지울 기회가 남아 있는 동안 반복)
 *     → 큰 숫자가 앞으로 당겨짐
 *  3. 다 돌았는데 덜 지웠으면 (예: "54321") 뒤에서 잘라낸다
 *
 * [함정]
 *  - 조합으로 k 개를 지우는 모든 경우를 보면 100 만 자리에서 불가능
 *  - "앞 구간에서 최댓값 찾기"를 매번 반복하면 O(n²) → 시간초과 가능. 스택은 O(n)
 *  - 3 번(덜 지운 경우)을 빼먹으면 "9999" 같은 입력에서 오답
 *
 * [시간복잡도] O(n)
 */

function solution(number, k) {
    const stack = [];
    let remove = k;

    for (const ch of number) {                                  // 1.
        while (remove > 0 && stack.length > 0 && stack[stack.length - 1] < ch) {
            stack.pop();                                        // 2. 작은 앞자리 지우기
            remove--;
        }
        stack.push(ch);
    }
    return stack.slice(0, number.length - k).join("");          // 3.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["1924", 2], expected: "94" },
    { input: ["1231234", 3], expected: "3234" },
    { input: ["4177252841", 4], expected: "775841" },
    { input: ["9999", 2], expected: "99" },
]);
