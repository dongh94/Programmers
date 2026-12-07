/**
 * [프로그래머스 Lv.1] 카드 뭉치
 * 관련 개념 : ../../01_basic/basic_push_pop.js (큐 - 앞에서부터 꺼내기, shift 대신 인덱스 포인터)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "카드 뭉치" 검색
 *
 * [문제 요약]
 *  - 단어 카드 뭉치 cards1, cards2 와 만들고 싶은 문장 단어 배열 goal 이 주어짐
 *  - 규칙: 두 뭉치 중 하나를 골라 "맨 앞 카드"만 꺼낼 수 있음, 순서를 건너뛰거나 바꿀 수 없음
 *  - 카드를 다 안 써도 됨
 *  - goal 순서대로 만들 수 있으면 "Yes", 아니면 "No"
 *  - 각 뭉치 안 단어, 두 뭉치 사이 단어는 겹치지 않음 (어느 뭉치 것인지 헷갈릴 일 없음)
 *
 * [입출력 예]
 *  cards1                       cards2           goal                                      result
 *  ["i", "drink", "water"]      ["want", "to"]   ["i", "want", "to", "drink", "water"]     "Yes"
 *  ["i", "water", "drink"]      ["want", "to"]   ["i", "want", "to", "drink", "water"]     "No"
 *
 * [풀이 아이디어]
 *  1. 각 뭉치를 큐로 보고, "지금 맨 앞이 몇 번째 카드인지" 포인터 i1, i2 를 둔다
 *  2. goal 의 단어를 순서대로 보며
 *     - cards1 맨 앞과 같으면 i1++ (꺼냄)
 *     - cards2 맨 앞과 같으면 i2++
 *     - 둘 다 아니면 만들 수 없음 → "No"
 *  3. 끝까지 통과하면 "Yes"
 *
 * [왜 이 방법?]
 *  - "맨 앞에서만 꺼낸다" = 큐(FIFO)
 *  - shift() 로 진짜 꺼내도 되지만, shift 는 매번 나머지를 당겨서 O(n)
 *    → 인덱스만 옮기면 원본도 안 바뀌고 O(1)
 *
 * [시간복잡도] O(goal 길이)
 */

function solution(cards1, cards2, goal) {
    // 1. 각 뭉치의 "맨 앞" 위치
    let i1 = 0;
    let i2 = 0;

    for (const word of goal) {
        // 2. 어느 뭉치의 맨 앞과 같은지
        if (cards1[i1] === word) {
            i1++;
        } else if (cards2[i2] === word) {
            i2++;
        } else {
            return "No";
        }
    }

    // 3. 전부 순서대로 꺼낼 수 있었음
    return "Yes";
}

// [다른 풀이] shift 로 진짜 꺼내기 - 큐 동작이 눈에 더 잘 보임 (데이터가 작아서 충분)
// function solution(cards1, cards2, goal) {
//     for (const word of goal) {
//         if (cards1[0] === word) cards1.shift();
//         else if (cards2[0] === word) cards2.shift();
//         else return "No";
//     }
//     return "Yes";
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["i", "drink", "water"], ["want", "to"], ["i", "want", "to", "drink", "water"]], expected: "Yes" },
    { input: [["i", "water", "drink"], ["want", "to"], ["i", "want", "to", "drink", "water"]], expected: "No" },
]);
