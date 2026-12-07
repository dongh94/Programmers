/**
 * [프로그래머스 Lv.1] 로또의 최고 순위와 최저 순위
 * 관련 개념 : ../../01_basic/basic_filter.js (filter + includes 로 맞힌 개수, filter 로 0 의 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "로또의 최고 순위와 최저 순위" 검색
 *
 * [문제 요약]
 *  - 내가 산 로또 번호 6개 lottos (알아볼 수 없는 번호는 0 으로 표시)
 *  - 당첨 번호 6개 win_nums
 *  - 0 이 무엇이었을지에 따라 가능한 "최고 순위"와 "최저 순위"를 [최고, 최저] 로 반환
 *  - 순위 : 6개 일치 1등, 5개 2등, 4개 3등, 3개 4등, 2개 5등, 1개 이하 6등(낙첨)
 *  - 번호는 중복되지 않음 (0 은 여러 개일 수 있음)
 *
 * [입출력 예]
 *  lottos                    win_nums                   return
 *  [44, 1, 0, 0, 31, 25]     [31, 10, 45, 1, 6, 19]     [3, 5]
 *  [0, 0, 0, 0, 0, 0]        [38, 19, 20, 40, 15, 25]   [1, 6]
 *  [45, 4, 35, 20, 3, 9]     [20, 9, 3, 45, 4, 35]      [1, 1]
 *
 * [풀이 아이디어]
 *  1. 확실히 맞힌 개수 = lottos 중 win_nums 에 들어 있는 번호 개수
 *  2. 0 의 개수 = lottos 중 0 인 것의 개수
 *  3. 최고 : 0 이 전부 맞았다고 치면 → 맞힌 개수 + 0 의 개수
 *     최저 : 0 이 전부 틀렸다고 치면 → 맞힌 개수
 *  4. 맞힌 개수 → 순위 변환 : 7 - 개수, 단 1개 이하는 6등
 *
 * [함정]
 *  - 0 개 일치를 7 - 0 = 7 등으로 만들면 오답 → 최대 6등으로 막아야 함
 *  - 0 은 win_nums 에 절대 없으므로 includes 로 셀 때 자연스럽게 빠진다
 *
 * [시간복잡도] O(6 × 6) → 사실상 상수
 */

function solution(lottos, win_nums) {
    // 1. 확실히 맞힌 번호 개수
    const matched = lottos.filter(num => win_nums.includes(num)).length;

    // 2. 지워진 번호(0) 개수
    const zeros = lottos.filter(num => num === 0).length;

    // 4. 맞힌 개수 → 순위 (1개 이하면 6등)
    const toRank = count => Math.min(7 - count, 6);

    // 3. [최고 순위, 최저 순위]
    return [toRank(matched + zeros), toRank(matched)];
}

// [다른 풀이] 순위표 배열을 미리 만들어 인덱스로 찾기 (index = 맞힌 개수)
// function solution(lottos, win_nums) {
//     const rank = [6, 6, 5, 4, 3, 2, 1];
//     const matched = lottos.filter(num => win_nums.includes(num)).length;
//     const zeros = lottos.filter(num => num === 0).length;
//     return [rank[matched + zeros], rank[matched]];
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[44, 1, 0, 0, 31, 25], [31, 10, 45, 1, 6, 19]], expected: [3, 5] },
    { input: [[0, 0, 0, 0, 0, 0], [38, 19, 20, 40, 15, 25]], expected: [1, 6] },
    { input: [[45, 4, 35, 20, 3, 9], [20, 9, 3, 45, 4, 35]], expected: [1, 1] },
]);
