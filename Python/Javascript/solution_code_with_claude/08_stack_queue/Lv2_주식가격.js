/**
 * [프로그래머스 Lv.2] 주식가격
 * 관련 개념 : ../../01_basic/basic_push_pop.js (스택에 "아직 가격이 안 떨어진 시점"의 인덱스를 쌓기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "주식가격" 검색 (스택/큐 분류)
 *
 * [문제 요약]
 *  - 초 단위로 기록된 주식 가격 배열 prices 가 주어짐
 *  - 각 시점마다 "가격이 떨어지지 않은 기간이 몇 초인지" 배열로 반환
 *  - 바로 다음 초에 떨어져도 1초는 버틴 것으로 침
 *  - 끝까지 안 떨어지면 마지막 시점까지의 시간
 *
 * [입출력 예]
 *  prices             return
 *  [1, 2, 3, 2, 3]    [4, 3, 1, 1, 0]
 *   - 3초 시점의 3 은 1초 뒤 2 로 떨어짐 → 1
 *   - 마지막 3 은 뒤가 없음 → 0
 *
 * [풀이 아이디어]
 *  1. 스택에는 "아직 가격이 떨어진 적 없는 시점의 인덱스"를 쌓는다
 *  2. 새 시점 i 의 가격이, 스택 맨 위 시점의 가격보다 작으면
 *     → 그 시점은 i 에서 처음 떨어진 것 → 답 = i - 그 시점, pop
 *     (맨 위가 더 이상 안 떨어질 때까지 반복)
 *  3. i 를 스택에 push
 *  4. 끝까지 남은 시점들은 한 번도 안 떨어짐 → 답 = 마지막 인덱스 - 그 시점
 *
 * [왜 이 방법?]
 *  - 이중 for 문(각 시점마다 뒤를 다 훑기)도 통과는 하지만 O(n²)
 *  - 스택 방식은 각 인덱스가 한 번 push, 한 번 pop → O(n)
 *  - 스택 안 가격은 항상 아래 → 위로 "같거나 커지는" 순서 (단조 스택)
 *
 * [시간복잡도] O(n)
 */

function solution(prices) {
    const n = prices.length;
    const answer = new Array(n).fill(0);
    const stack = []; // 아직 안 떨어진 시점들의 인덱스

    for (let i = 0; i < n; i++) {
        // 2. 지금 가격이 맨 위 시점보다 떨어졌으면 그 시점 확정
        while (stack.length > 0 && prices[i] < prices[stack[stack.length - 1]]) {
            const top = stack.pop();
            answer[top] = i - top;
        }

        // 3. 지금 시점 쌓기
        stack.push(i);
    }

    // 4. 끝까지 안 떨어진 시점들
    while (stack.length > 0) {
        const top = stack.pop();
        answer[top] = n - 1 - top;
    }

    return answer;
}

// [다른 풀이] 이중 for 문 - 이해하기 쉬움, O(n²)
// function solution(prices) {
//     return prices.map((price, i) => {
//         let sec = 0;
//         for (let j = i + 1; j < prices.length; j++) {
//             sec++;
//             if (prices[j] < price) break; // 떨어지면 그 1초까지 세고 멈춤
//         }
//         return sec;
//     });
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 2, 3]], expected: [4, 3, 1, 1, 0] },
    { input: [[5, 4, 3, 2, 1]], expected: [1, 1, 1, 1, 0] },
]);
