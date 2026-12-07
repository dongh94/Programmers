/**
 * [프로그래머스 Lv.1] 행렬의 덧셈
 * 관련 개념 : ../../01_basic/basic_map.js (map 안에서 map - 2차원 배열 변환, 콜백의 index 활용)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "행렬의 덧셈" 검색
 *
 * [문제 요약]
 *  - 크기가 같은 2차원 배열(행렬) arr1, arr2 가 주어짐
 *  - 같은 위치(같은 행, 같은 열)의 값끼리 더한 행렬을 반환
 *  - 행렬은 1열짜리일 수도 있음 (예: [[1],[2]])
 *
 * [입출력 예]
 *  arr1              arr2              return
 *  [[1,2],[2,3]]     [[3,4],[5,6]]     [[4,6],[7,9]]
 *  [[1],[2]]         [[3],[4]]         [[4],[6]]
 *
 * [풀이 아이디어]
 *  1. 바깥 map : arr1 의 각 행(row)과 행 번호 i 를 받는다
 *  2. 안쪽 map : 그 행의 각 값(value)과 열 번호 j 를 받는다
 *  3. arr2 의 같은 위치 arr2[i][j] 를 더한다
 *
 * [왜 이 방법?]
 *  - 결과 행렬의 모양이 입력과 똑같음 → "모양 유지 + 값만 변환" = map
 *  - map 콜백의 두 번째 인자(index)로 다른 배열의 같은 위치를 찾을 수 있다
 *
 * [시간복잡도] O(행 × 열)
 */

function solution(arr1, arr2) {
    // 1. 행 단위로 돌면서
    return arr1.map((row, i) =>
        // 2. 그 행의 칸 단위로 돌면서
        row.map((value, j) => value + arr2[i][j]) // 3. 같은 위치끼리 더하기
    );
}

// [다른 풀이] 이중 for 문 - map 이 익숙하지 않을 때 동작 확인용
// function solution(arr1, arr2) {
//     const answer = [];
//     for (let i = 0; i < arr1.length; i++) {
//         const row = [];
//         for (let j = 0; j < arr1[i].length; j++) {
//             row.push(arr1[i][j] + arr2[i][j]);
//         }
//         answer.push(row);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[1, 2], [2, 3]], [[3, 4], [5, 6]]], expected: [[4, 6], [7, 9]] },
    { input: [[[1], [2]], [[3], [4]]], expected: [[4], [6]] },
]);
