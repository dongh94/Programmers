/**
 * [프로그래머스 Lv.2] 의상
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 종류별 개수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "의상" 검색
 *
 * [문제 요약]
 *  - clothes 는 [의상 이름, 의상 종류] 쌍의 배열
 *  - 하루에 종류별로 최대 1 개씩 입을 수 있음 (그 종류를 아예 안 입어도 됨)
 *  - 단, 최소 한 개는 입어야 함
 *  - 서로 다른 옷 조합의 수를 반환
 *
 * [입출력 예]
 *  clothes                                                                                return
 *  [["yellow_hat","headgear"],["blue_sunglasses","eyewear"],["green_turban","headgear"]]  5
 *  [["crow_mask","face"],["blue_sunglasses","face"],["smoky_makeup","face"]]              3
 *
 * [풀이 아이디어]
 *  1. 종류별 옷 개수를 Map 에 센다              (headgear → 2, eyewear → 1)
 *  2. 종류마다 선택지 = 개수 + 1 ("안 입음" 포함)  (headgear 3가지, eyewear 2가지)
 *  3. 전체 조합 = 선택지들의 곱                  (3 × 2 = 6)
 *  4. "아무것도 안 입은" 1 가지를 뺀다           (6 - 1 = 5)
 *
 * [함정]
 *  - 옷 이름은 답과 상관없음 → 종류만 세면 됨
 *  - 모든 경우를 직접 나열하면 조합이 폭발함 → 곱셈으로 계산
 *
 * [시간복잡도] O(n)
 */

function solution(clothes) {
    const countByType = new Map();

    // 1. 종류별 개수
    for (const [, type] of clothes) {
        countByType.set(type, (countByType.get(type) || 0) + 1);
    }

    // 2~3. (개수 + 1) 을 전부 곱하기
    let combinations = 1;
    for (const count of countByType.values()) {
        combinations *= count + 1;
    }

    // 4. 하나도 안 입은 경우 제외
    return combinations - 1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [[["yellow_hat", "headgear"], ["blue_sunglasses", "eyewear"], ["green_turban", "headgear"]]],
        expected: 5,
    },
    {
        input: [[["crow_mask", "face"], ["blue_sunglasses", "face"], ["smoky_makeup", "face"]]],
        expected: 3,
    },
]);
