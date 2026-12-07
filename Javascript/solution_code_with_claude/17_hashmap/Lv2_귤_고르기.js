/**
 * [프로그래머스 Lv.2] 귤 고르기
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 빈도수 세기 + 값 기준 내림차순 정렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "귤 고르기" 검색
 *
 * [문제 요약]
 *  - 귤 크기 배열 tangerine 과, 상자에 담을 귤 개수 k 가 주어짐
 *  - k 개를 골라 담을 때, 담긴 귤의 "서로 다른 크기 종류 수" 를 최소로 만들고 싶음
 *  - 그 최솟값을 반환
 *  - k 는 tangerine 길이 이하
 *
 * [입출력 예]
 *  k    tangerine                   return
 *  6    [1, 3, 2, 5, 4, 5, 2, 3]    3
 *  4    [1, 3, 2, 5, 4, 5, 2, 3]    2
 *  2    [1, 1, 1, 1, 2, 2, 2, 3]    1
 *
 * [풀이 아이디어]
 *  1. 크기별 개수를 Map 에 센다          (2 → 2, 3 → 2, 5 → 2, 1 → 1, 4 → 1)
 *  2. 개수만 꺼내서 많은 순으로 정렬     ([2, 2, 2, 1, 1])
 *  3. 많은 종류부터 담으면서 k 개 이상이 되는 순간의 종류 수가 답
 *     (k=6: 2 → 4 → 6 ✔ → 3 종류)
 *
 * [왜 이 방법?]
 *  - 종류 수를 줄이려면 "한 종류에 귤이 많은 것" 부터 담는 게 이득 (그리디)
 *
 * [시간복잡도] O(n + m log m)  (m = 크기 종류 수)
 */

function solution(k, tangerine) {
    // 1. 크기별 개수
    const countBySize = new Map();
    for (const size of tangerine) {
        countBySize.set(size, (countBySize.get(size) || 0) + 1);
    }

    // 2. 개수만 꺼내서 내림차순
    const counts = [...countBySize.values()].sort((a, b) => b - a);

    // 3. 많은 것부터 담기
    let packed = 0;
    let kinds = 0;
    for (const count of counts) {
        packed += count;
        kinds++;
        if (packed >= k) break; // k 개 채웠으면 끝
    }

    return kinds;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [6, [1, 3, 2, 5, 4, 5, 2, 3]], expected: 3 },
    { input: [4, [1, 3, 2, 5, 4, 5, 2, 3]], expected: 2 },
    { input: [2, [1, 1, 1, 1, 2, 2, 2, 3]], expected: 1 },
]);
