/**
 * [프로그래머스 Lv.2] H-Index
 * 관련 개념 : ../../01_basic/basic_sort.js (내림차순 정렬 후 "인덱스 = 순위" 로 활용)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "H-Index" 검색
 *
 * [문제 요약]
 *  - 논문별 인용 횟수 배열 citations 가 주어짐 (논문 최대 1000편, 인용 0~10000회)
 *  - H-Index : "h번 이상 인용된 논문이 h편 이상" 이 되는 h 중 가장 큰 값
 *  - 그 최댓값 h 를 반환
 *
 * [입출력 예]
 *  citations          return
 *  [3, 0, 6, 1, 5]    3
 *
 *  예) 3번 이상 인용된 논문 : 3, 6, 5 → 3편 → h = 3 가능
 *      4번 이상 인용된 논문 : 6, 5 → 2편 → h = 4 불가능
 *
 * [풀이 아이디어]
 *  1. 인용 수 내림차순 정렬               [6, 5, 3, 1, 0]
 *  2. 앞에서부터 보면 i번 인덱스 논문은 "i + 1 번째로 많이 인용된 논문"
 *  3. sorted[i] >= i + 1 이면 → i + 1 편이 모두 i + 1 번 이상 인용됨 → h = i + 1 가능
 *       i=0 : 6 >= 1 ✅   i=1 : 5 >= 2 ✅   i=2 : 3 >= 3 ✅   i=3 : 1 >= 4 ❌
 *  4. 처음으로 조건이 깨지는 순간 멈추고, 그때까지의 h 가 답 → 3
 *
 * [함정]
 *  - h 는 citations 안에 있는 값일 필요가 없다 (예: [10, 10] → 2)
 *  - 전부 0 회 인용이면 h = 0
 *
 * [시간복잡도] O(n log n)
 */

function solution(citations) {
    // 1. 많이 인용된 순서로 정렬
    const sorted = [...citations].sort((a, b) => b - a);

    let h = 0;
    for (let i = 0; i < sorted.length; i++) {
        // 3. 상위 (i + 1) 편이 모두 (i + 1) 번 이상 인용됐는지
        if (sorted[i] >= i + 1) {
            h = i + 1;
        } else {
            break; // 4. 한 번 깨지면 뒤는 더 작으니 볼 필요 없음
        }
    }
    return h;
}

// [다른 풀이] filter 로 "조건을 만족하는 위치의 개수" 세기
// 내림차순이라 조건을 만족하는 칸은 항상 앞쪽에 몰려 있으므로, 그 개수가 곧 h
// function solution(citations) {
//     return citations
//         .sort((a, b) => b - a)
//         .filter((c, i) => c >= i + 1).length;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[3, 0, 6, 1, 5]], expected: 3 },
    { input: [[10, 10]], expected: 2 },
    { input: [[0, 0, 0]], expected: 0 },
]);
