/**
 * [프로그래머스 Lv.2] 연속 부분 수열 합의 개수
 * 관련 개념 : ../../01_basic/basic_set.js (서로 다른 값의 개수 - Set 에 넣고 size)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "연속 부분 수열 합의 개수" 검색
 *
 * [문제 요약]
 *  - 자연수 배열 elements 가 "원형" 으로 이어져 있음 (마지막 다음이 다시 첫 번째)
 *  - 길이 1 ~ 전체 길이까지, 원형으로 연속된 구간의 합을 전부 구함
 *  - 그 합들 중 "서로 다른 값" 이 몇 개인지 반환
 *  - 길이는 3 ~ 1,000
 *
 * [입출력 예]
 *  elements           return
 *  [7, 9, 1, 1, 4]    18
 *
 *  예) 길이 1: 7, 9, 1, 1, 4 / 길이 2: 16, 10, 2, 5, 11(4+7) ... → 중복 빼면 18개
 *
 * [풀이 아이디어]
 *  1. 시작 위치 start 를 0 ~ n-1 로 하나씩 고른다
 *  2. 거기서부터 한 칸씩 늘려가며 누적합 sum 을 만든다 (길이 1, 2, ..., n)
 *     - 원형이므로 인덱스는 (start + len) % n
 *  3. 만들어지는 합을 전부 Set 에 넣는다 → 중복은 알아서 빠짐
 *  4. set.size 가 답
 *
 * [왜 이 방법?]
 *  - 구간마다 slice + reduce 로 다시 더하면 O(n³) → n=1000 이면 느림
 *  - 시작점마다 누적합을 이어가면 O(n²) = 최대 100만 번
 *
 * [시간복잡도] O(n²)
 */

function solution(elements) {
    const n = elements.length;
    const sums = new Set();

    // 1. 시작 위치
    for (let start = 0; start < n; start++) {
        let sum = 0;

        // 2. 길이를 1 씩 늘리며 누적 (원형 → % n)
        for (let len = 0; len < n; len++) {
            sum += elements[(start + len) % n];
            sums.add(sum); // 3. 중복은 Set 이 걸러줌
        }
    }

    // 4. 서로 다른 합의 개수
    return sums.size;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[7, 9, 1, 1, 4]], expected: 18 },
    { input: [[1, 1, 1]], expected: 3 },
]);
