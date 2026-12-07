/**
 * [프로그래머스 Lv.0] 특이한 정렬
 * 관련 개념 : ../../01_basic/basic_sort.js (비교함수에 "기준 2개" 넣기 - 1차 기준이 같으면 2차 기준)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "특이한 정렬" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 와 기준 정수 n 이 주어짐 (numbers 원소는 서로 다름)
 *  - n 과의 거리(차이의 절댓값)가 가까운 순서로 정렬해 반환
 *  - 거리가 같으면 "더 큰 수"를 앞에 둔다
 *
 * [입출력 예]
 *  numbers                                    n     return
 *  [1, 2, 3, 4, 5, 6]                         4     [4, 5, 3, 6, 2, 1]
 *  [10000, 20, 36, 47, 40, 6, 10, 7000]       30    [36, 40, 20, 47, 10, 6, 7000, 10000]
 *
 * [풀이 아이디어]
 *  1. 각 수의 거리 = Math.abs(수 - n)
 *  2. 비교함수에서 먼저 거리로 비교 (작은 거리 먼저 → distA - distB)
 *  3. 거리가 같으면(차이가 0) 큰 수 먼저 → b - a
 *     예) n = 4 일 때 5 와 3 은 둘 다 거리 1 → 5 가 앞
 *
 * [왜 이 방법?]
 *  - 비교함수가 음수면 a 가 앞, 양수면 b 가 앞, 0 이면 "같음"
 *  - "1차 기준 || 2차 기준" 패턴 : 1차 결과가 0(같음)일 때만 || 뒤의 2차 기준이 쓰인다
 *
 * [시간복잡도] O(n log n)
 */

function solution(numbers, n) {
    return [...numbers].sort((a, b) => {
        // 1. 각 수와 n 의 거리
        const distA = Math.abs(a - n);
        const distB = Math.abs(b - n);

        // 2. 거리가 다르면 가까운 것 먼저
        if (distA !== distB) return distA - distB;

        // 3. 거리가 같으면 큰 수 먼저
        return b - a;
    });
}

// [다른 풀이] || 로 기준 두 개를 한 줄에 - 앞쪽이 0 일 때만 뒤쪽이 계산됨
// function solution(numbers, n) {
//     return numbers.sort((a, b) => Math.abs(a - n) - Math.abs(b - n) || b - a);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5, 6], 4], expected: [4, 5, 3, 6, 2, 1] },
    {
        input: [[10000, 20, 36, 47, 40, 6, 10, 7000], 30],
        expected: [36, 40, 20, 47, 10, 6, 7000, 10000],
    },
]);
