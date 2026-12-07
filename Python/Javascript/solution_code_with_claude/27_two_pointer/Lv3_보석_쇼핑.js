/**
 * [프로그래머스 Lv.3] 보석 쇼핑  (2020 카카오 인턴십)
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (예제 7 - 늘였다 줄였다 창 + 개수 관리)
 *             ../../01_basic/basic_hashmap.js (창 안 보석 개수를 Map 으로)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "보석 쇼핑" 검색
 *
 * [문제 요약]
 *  - 진열대 번호 순서대로 보석 이름 배열 gems
 *  - 모든 종류의 보석을 1 개 이상 포함하는 "가장 짧은 연속 구간"을 [시작 번호, 끝 번호] 로 반환 (번호는 1 부터)
 *  - 가장 짧은 구간이 여러 개면 시작 번호가 가장 작은 것
 *  - gems 최대 100,000 개
 *
 * [입출력 예]
 *  gems                                                                    result
 *  ["DIA","RUBY","RUBY","DIA","DIA","EMERALD","SAPPHIRE","DIA"]            [3, 7]
 *  ["AA","AB","AC","AA","AC"]                                              [1, 3]
 *  ["XYZ","XYZ","XYZ"]                                                     [1, 1]
 *  ["ZZZ","YYY","NNNN","YYY","BBB"]                                        [1, 5]
 *
 * [풀이 아이디어]
 *  1. 전체 보석 종류 수 = new Set(gems).size
 *  2. right 로 늘리며 Map 에 개수 + 1
 *  3. 창 안 종류 수(Map 의 size)가 전체와 같은 동안:
 *     - 지금 창이 더 짧으면 답 갱신
 *     - left 보석 개수 - 1 (0 이 되면 Map 에서 삭제) 하고 left++ → 줄여 보기
 *
 * [함정]
 *  - 개수가 0 이 된 보석을 Map 에서 delete 안 하면 size 가 줄지 않아 오답
 *  - 같은 길이면 앞의 구간 → 비교를 < 로
 *  - 답은 1 번부터 → 인덱스 + 1
 *
 * [시간복잡도] O(n)
 */

function solution(gems) {
    const kinds = new Set(gems).size;    // 1.
    const count = new Map();
    let left = 0;
    let best = [0, gems.length - 1];

    for (let right = 0; right < gems.length; right++) {
        count.set(gems[right], (count.get(gems[right]) ?? 0) + 1); // 2.

        while (count.size === kinds) {   // 3. 다 모였으면 줄여 보기
            if (right - left < best[1] - best[0]) best = [left, right];
            const g = gems[left];
            count.set(g, count.get(g) - 1);
            if (count.get(g) === 0) count.delete(g);
            left++;
        }
    }
    return [best[0] + 1, best[1] + 1];
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["DIA", "RUBY", "RUBY", "DIA", "DIA", "EMERALD", "SAPPHIRE", "DIA"]], expected: [3, 7] },
    { input: [["AA", "AB", "AC", "AA", "AC"]], expected: [1, 3] },
    { input: [["XYZ", "XYZ", "XYZ"]], expected: [1, 1] },
    { input: [["ZZZ", "YYY", "NNNN", "YYY", "BBB"]], expected: [1, 5] },
]);
