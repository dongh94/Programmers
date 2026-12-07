/**
 * [프로그래머스 Lv.2] 메뉴 리뉴얼  (2021 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 3 - 조합)
 *             ../../01_basic/basic_hashmap.js (조합별 등장 횟수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "메뉴 리뉴얼" 검색
 *
 * [문제 요약]
 *  - orders: 손님별로 주문한 단품 메뉴들 (알파벳 대문자 문자열)
 *  - course: 만들고 싶은 코스 요리의 메뉴 개수들
 *  - 각 코스 크기마다, 그 크기의 메뉴 조합 중 "가장 많은 손님이 함께 주문한" 조합을 코스로
 *    (최소 2 명 이상이 주문했어야 함, 최다 횟수가 같으면 모두)
 *  - 결과를 사전 순으로 정렬해서 반환. 조합 안의 메뉴도 알파벳 순
 *
 * [입출력 예]
 *  orders                                                course       result
 *  ["ABCFG","AC","CDE","ACDE","BCFG","ACDEH"]            [2, 3, 4]    ["AC","ACDE","BCFG","CDE"]
 *  ["ABCDE","AB","CD","ADE","XYZ","XYZ","ACD"]           [2, 3, 5]    ["ACD","AD","ADE","CD","XYZ"]
 *  ["XYZ","XWY","WXA"]                                   [2, 3, 4]    ["WX","XY"]
 *
 * [풀이 아이디어]
 *  - 주문 하나는 최대 10 글자 → 조합 수 최대 10C5 = 252 → 전부 만들어도 충분
 *  1. 코스 크기 c 마다:
 *     - 모든 주문에서 c 개짜리 조합을 전부 만들어 Map 으로 횟수 세기
 *       (주문 문자열을 먼저 정렬해야 "XW" 와 "WX" 가 같은 조합으로 세어짐)
 *     - 최다 횟수가 2 이상이면, 그 횟수인 조합들을 결과에
 *  2. 결과 사전 순 정렬
 *
 * [함정]
 *  - 주문 안의 글자를 정렬하지 않으면 같은 조합이 다르게 세어짐 (3 번째 예제)
 *
 * [시간복잡도] O(주문 수 × 조합 수 × 코스 종류)
 */

function solution(orders, course) {
    const result = [];

    for (const c of course) {
        const count = new Map();

        for (const order of orders) {
            const menu = [...order].sort(); // 알파벳 순으로 정렬해 두기
            // 조합 만들기 (algo_brute_force.js 예제 3)
            const dfs = (start, path) => {
                if (path.length === c) {
                    const key = path.join("");
                    count.set(key, (count.get(key) || 0) + 1);
                    return;
                }
                for (let i = start; i < menu.length; i++) {
                    path.push(menu[i]);
                    dfs(i + 1, path);
                    path.pop();
                }
            };
            dfs(0, []);
        }

        // 1. 최다 횟수 (2 이상) 인 조합들
        const max = Math.max(0, ...count.values());
        if (max < 2) continue;
        for (const [combo, n] of count) {
            if (n === max) result.push(combo);
        }
    }

    return result.sort(); // 2.
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["ABCFG", "AC", "CDE", "ACDE", "BCFG", "ACDEH"], [2, 3, 4]], expected: ["AC", "ACDE", "BCFG", "CDE"] },
    { input: [["ABCDE", "AB", "CD", "ADE", "XYZ", "XYZ", "ACD"], [2, 3, 5]], expected: ["ACD", "AD", "ADE", "CD", "XYZ"] },
    { input: [["XYZ", "XWY", "WXA"], [2, 3, 4]], expected: ["WX", "XY"] },
]);
