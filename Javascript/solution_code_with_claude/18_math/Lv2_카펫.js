/**
 * [프로그래머스 Lv.2] 카펫
 * 관련 개념 : ../../01_basic/basic_math.js (약수 쌍 탐색, √n 까지만)
 * 찾는 법   : 프로그래머스 코딩테스트 연습 > 완전탐색 > "카펫"
 *
 * [문제 요약]
 *  - 카펫은 가운데가 노란색, 테두리 한 줄이 갈색인 직사각형
 *  - 갈색 격자 수 brown, 노란색 격자 수 yellow 가 주어질 때 카펫의 [가로, 세로] 반환
 *  - 가로 ≥ 세로
 *  - 8 ≤ brown ≤ 5,000 / 1 ≤ yellow ≤ 2,000,000
 *
 * [입출력 예]
 *  brown    yellow    return
 *  10       2         [4, 3]
 *  8        1         [3, 3]
 *  24       24        [8, 6]
 *
 * [풀이 아이디어]
 *  1. 노란 영역의 크기를 yw × yh 라고 하면 yw × yh = yellow
 *     → 노란 영역의 세로 yh 를 1 부터 √yellow 까지 시도 (yh ≤ yw 가 되도록)
 *  2. 전체 카펫은 노란 영역보다 가로·세로가 2 씩 큼: (yw + 2) × (yh + 2)
 *  3. 갈색 = 전체 - 노랑 → (yw + 2)(yh + 2) - yellow === brown 이면 정답
 *     (간단히 정리하면 2 × yw + 2 × yh + 4 === brown)
 *
 * [왜 이 방법?]
 *  - 노란 영역의 약수 쌍만 보면 되므로 √yellow ≈ 1415 번이면 끝
 *
 * [시간복잡도] O(√yellow)
 */

function solution(brown, yellow) {
    // 1. 노란 영역 세로(yh)를 작은 쪽부터 시도
    for (let yh = 1; yh * yh <= yellow; yh++) {
        if (yellow % yh !== 0) continue; // 나눠떨어져야 직사각형이 됨

        const yw = yellow / yh; // 노란 영역 가로 (yw ≥ yh)

        // 2. 노란 영역을 갈색 테두리 한 줄이 감싸면 가로·세로 +2
        const width = yw + 2;
        const height = yh + 2;

        // 3. 갈색 개수가 맞는지 확인
        if (width * height - yellow === brown) {
            return [width, height];
        }
    }
}

// [다른 풀이] 전체 넓이(brown + yellow)의 약수 쌍을 탐색
// function solution(brown, yellow) {
//     const total = brown + yellow;
//     for (let height = 3; height * height <= total; height++) {
//         if (total % height !== 0) continue;
//         const width = total / height;
//         if ((width - 2) * (height - 2) === yellow) return [width, height];
//     }
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10, 2], expected: [4, 3] },
    { input: [8, 1], expected: [3, 3] },
    { input: [24, 24], expected: [8, 6] },
]);
