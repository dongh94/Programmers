/**
 * [프로그래머스 Lv.2] 할인 행사
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 빈도수 세기 → 원하는 개수와 비교)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "할인 행사" 검색
 *
 * [문제 요약]
 *  - 마트에서 회원 가입하면 가입일부터 10 일 동안 매일 할인 상품 1 개씩 살 수 있음
 *  - 원하는 상품 목록 want 와, 각 상품을 원하는 개수 number 가 같은 위치로 주어짐
 *    (number 의 합은 항상 10)
 *  - discount[i] = i+1 번째 날 할인하는 상품
 *  - 가입한 날부터 10 일 동안 원하는 상품을 원하는 개수만큼 "전부" 살 수 있는 가입일 수를 반환
 *  - 그런 날이 없으면 0
 *
 * [입출력 예]
 *  want                                       number           discount                                       return
 *  ["banana","apple","rice","pork","pot"]     [3,2,2,2,1]      ["chicken","apple","apple","banana","rice",
 *                                                               "apple","pork","banana","pork","rice","pot",
 *                                                               "banana","apple","banana"]                     3
 *  ["apple"]                                  [10]             ["banana" × 10]                                0
 *
 * [풀이 아이디어]
 *  1. 가입일 start 를 0 부터 (discount.length - 10) 까지 하나씩 본다
 *  2. 그 날부터 10 일치 상품을 slice 해서 Map 으로 개수를 센다
 *  3. want 의 모든 상품이 number 만큼 있는지 every 로 확인
 *  4. 만족하면 답 + 1
 *
 * [왜 이 방법?]
 *  - number 합이 10 이라 10 일 동안 "원하는 것만 정확히" 사야 함 → 10 일치 개수만 비교하면 됨
 *  - 구간이 10 으로 고정이라 매번 새로 세도 O(10 × 날짜 수) 로 충분
 *
 * [시간복잡도] O(10 × discount.length)
 */

function solution(want, number, discount) {
    let answer = 0;

    // 1. 가능한 가입일 (10 일을 채울 수 있는 날까지만)
    for (let start = 0; start + 10 <= discount.length; start++) {
        // 2. 10 일치 할인 상품 개수 세기
        const count = new Map();
        for (const item of discount.slice(start, start + 10)) {
            count.set(item, (count.get(item) || 0) + 1);
        }

        // 3. 원하는 상품을 원하는 개수만큼 살 수 있나
        const canBuyAll = want.every((item, i) => (count.get(item) || 0) >= number[i]);

        // 4. 가능하면 + 1
        if (canBuyAll) answer++;
    }

    return answer;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [
            ["banana", "apple", "rice", "pork", "pot"],
            [3, 2, 2, 2, 1],
            ["chicken", "apple", "apple", "banana", "rice", "apple", "pork",
             "banana", "pork", "rice", "pot", "banana", "apple", "banana"],
        ],
        expected: 3,
    },
    {
        input: [
            ["apple"],
            [10],
            ["banana", "banana", "banana", "banana", "banana", "banana", "banana", "banana", "banana", "banana"],
        ],
        expected: 0,
    },
]);
