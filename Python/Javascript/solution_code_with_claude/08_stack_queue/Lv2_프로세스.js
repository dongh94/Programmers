/**
 * [프로그래머스 Lv.2] 프로세스
 * 관련 개념 : ../../01_basic/basic_push_pop.js (큐 - shift 로 꺼내고, 조건 안 맞으면 push 로 맨 뒤에)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "프로세스" 검색 (스택/큐 분류)
 *
 * [문제 요약]
 *  - priorities : 대기 큐에 있는 프로세스들의 우선순위 (숫자가 클수록 중요)
 *  - 실행 규칙: 큐 맨 앞을 꺼냄 → 큐에 그보다 우선순위가 높은 게 하나라도 남아 있으면
 *              다시 맨 뒤에 넣음, 없으면 그 프로세스를 실행(완전히 빠짐)
 *  - location : 궁금한 프로세스의 처음 위치(인덱스)
 *  - 그 프로세스가 "몇 번째로 실행되는지" 반환 (1부터 셈)
 *
 * [입출력 예]
 *  priorities            location   return
 *  [2, 1, 3, 2]          2          1
 *  [1, 1, 9, 1, 1, 1]    0          5
 *
 * [풀이 아이디어]
 *  1. 우선순위만 넣으면 같은 값끼리 구분이 안 됨
 *     → { index, priority } 객체로 큐를 만든다
 *  2. 큐 맨 앞을 shift 로 꺼낸다
 *  3. 남은 큐에 더 높은 우선순위가 있으면(some) → push 로 맨 뒤에 다시 넣기
 *  4. 없으면 실행 → 실행 순서 + 1, 그게 찾던 index 면 순서를 반환
 *
 * [함정]
 *  - 우선순위 값만 큐에 넣으면 [1, 1, 9, 1, 1, 1] 처럼 같은 값이 여러 개일 때
 *    어떤 게 location 의 프로세스인지 모름 → 원래 인덱스를 같이 들고 다녀야 함
 *
 * [시간복잡도] O(n²) 정도 (n ≤ 100 이라 shift/some 반복도 충분)
 */

function solution(priorities, location) {
    // 1. 원래 위치를 같이 기억하는 큐
    const queue = priorities.map((priority, index) => ({ index, priority }));
    let order = 0; // 지금까지 실행된 개수

    while (queue.length > 0) {
        // 2. 맨 앞 꺼내기
        const current = queue.shift();

        // 3. 나보다 중요한 게 남아 있나?
        const hasHigher = queue.some(p => p.priority > current.priority);

        if (hasHigher) {
            // 맨 뒤로 다시
            queue.push(current);
        } else {
            // 4. 실행
            order++;
            if (current.index === location) return order;
        }
    }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[2, 1, 3, 2], 2], expected: 1 },
    { input: [[1, 1, 9, 1, 1, 1], 0], expected: 5 },
]);
