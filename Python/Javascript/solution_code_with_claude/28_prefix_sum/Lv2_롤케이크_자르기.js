/**
 * [프로그래머스 Lv.2] 롤케이크 자르기
 * 관련 개념 : ../../03_algo/algo_prefix_sum.js (앞에서부터 / 뒤에서부터 쌓아 둔 값으로 한 번에 비교)
 *             ../../01_basic/basic_hashmap.js · basic_set.js
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "롤케이크 자르기" 검색
 *
 * [문제 요약]
 *  - 롤케이크 위 토핑 번호 배열 topping. 한 번 잘라서 형(왼쪽)과 동생(오른쪽)이 나눠 가짐
 *  - 두 조각의 "토핑 종류 수"가 같아지는 자르는 위치의 개수 반환
 *  - topping 최대 1,000,000 개
 *
 * [입출력 예]
 *  topping                     result
 *  [1, 2, 1, 3, 1, 4, 1, 2]    2
 *  [1, 2, 3, 1, 4]             0
 *
 * [풀이 아이디어] - 자르는 위치를 왼쪽부터 한 칸씩 옮기며, 종류 수를 "갱신"만 한다
 *  1. 처음엔 전부 동생 것 → 동생 쪽 토핑별 개수를 Map 으로 센다
 *  2. 토핑을 하나씩 형 쪽으로 넘긴다
 *     - 형 쪽 Set 에 추가 (종류 수 = Set 크기)
 *     - 동생 쪽 개수 - 1, 0 이 되면 Map 에서 삭제 (종류 수 = Map 크기)
 *  3. 두 크기가 같으면 + 1
 *
 * [왜 이 방법?]
 *  - 자를 때마다 양쪽을 new Set(slice) 로 새로 세면 O(n²) → 100 만에서 시간초과
 *  - "앞에서부터의 종류 수"를 한 칸씩 갱신 = 누적합과 같은 생각 (매번 처음부터 다시 세지 않기)
 *
 * [시간복잡도] O(n)
 */

function solution(topping) {
    const right = new Map();                        // 1. 동생 쪽
    for (const t of topping) right.set(t, (right.get(t) ?? 0) + 1);
    const left = new Set();                         //    형 쪽

    let ways = 0;
    for (let i = 0; i < topping.length - 1; i++) {  // 마지막 뒤는 자르는 위치가 아님
        const t = topping[i];                       // 2. 형에게 넘기기
        left.add(t);
        right.set(t, right.get(t) - 1);
        if (right.get(t) === 0) right.delete(t);

        if (left.size === right.size) ways++;       // 3.
    }
    return ways;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 1, 3, 1, 4, 1, 2]], expected: 2 },
    { input: [[1, 2, 3, 1, 4]], expected: 0 },
]);
