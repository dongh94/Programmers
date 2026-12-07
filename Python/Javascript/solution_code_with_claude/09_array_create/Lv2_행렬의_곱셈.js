/**
 * [프로그래머스 Lv.2] 행렬의 곱셈
 * 관련 개념 : ../../01_basic/basic_array_create.js (Array.from 으로 결과 크기의 2차원 배열 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "행렬의 곱셈" 검색
 *
 * [문제 요약]
 *  - 2차원 배열 arr1, arr2 가 주어지면 두 행렬을 곱한 결과(arr1 × arr2)를 반환
 *  - 곱할 수 있는 크기만 주어짐 (arr1 의 열 개수 === arr2 의 행 개수)
 *  - 결과 크기 = (arr1 의 행 개수) x (arr2 의 열 개수)
 *
 * [입출력 예]
 *  arr1                            arr2                            return
 *  [[1,4],[3,2],[4,1]]             [[3,3],[3,3]]                   [[15,15],[15,15],[15,15]]
 *  [[2,3,2],[4,2,4],[3,1,4]]       [[5,4,3],[2,4,1],[3,1,1]]       [[22,22,11],[36,28,18],[29,20,14]]
 *
 * [풀이 아이디어]
 *  1. 결과 행 개수 rows = arr1.length, 열 개수 cols = arr2[0].length
 *  2. Array.from 으로 rows x cols 배열을 만들고, 칸 [i][j] 값을 바로 계산해서 채운다
 *  3. [i][j] = arr1 의 i 번째 행 과 arr2 의 j 번째 열을 한 칸씩 곱해서 모두 더한 값
 *       = arr1[i][0]*arr2[0][j] + arr1[i][1]*arr2[1][j] + ...
 *
 * [왜 이 방법?]
 *  - Array.from 의 만드는 함수가 (_, i) 로 "몇 번째 칸인지"를 알려주므로
 *    "i 행 j 열 값을 계산하는 공식"을 그대로 옮겨 적으면 끝
 *
 * [시간복잡도] O(행 x 열 x 공통길이)  → 최대 100x100x100
 */

function solution(arr1, arr2) {
    const rows = arr1.length;      // 결과 행 개수
    const cols = arr2[0].length;   // 결과 열 개수
    const common = arr2.length;    // 곱해서 더할 개수 (= arr1[0].length)

    return Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => {
            // i 행 × j 열 → 한 칸씩 곱해서 더하기
            let sum = 0;
            for (let k = 0; k < common; k++) {
                sum += arr1[i][k] * arr2[k][j];
            }
            return sum;
        })
    );
}

// [다른 풀이] map 으로 행을 돌고, 열마다 reduce 로 합 구하기
// function solution(arr1, arr2) {
//     return arr1.map(row =>
//         arr2[0].map((_, j) => row.reduce((sum, value, k) => sum + value * arr2[k][j], 0))
//     );
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[1, 4], [3, 2], [4, 1]], [[3, 3], [3, 3]]], expected: [[15, 15], [15, 15], [15, 15]] },
    {
        input: [[[2, 3, 2], [4, 2, 4], [3, 1, 4]], [[5, 4, 3], [2, 4, 1], [3, 1, 1]]],
        expected: [[22, 22, 11], [36, 28, 18], [29, 20, 14]],
    },
    { input: [[[1, 2]], [[3], [4]]], expected: [[11]] }, // 1x2 × 2x1 → 1x1
]);
