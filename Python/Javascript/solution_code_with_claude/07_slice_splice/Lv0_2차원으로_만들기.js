/**
 * [프로그래머스 Lv.0] 2차원으로 만들기
 * 관련 개념 : ../../01_basic/basic_slice_splice.js (slice 로 n 개씩 묶기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "2차원으로 만들기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 num_list 와 정수 n 이 주어짐
 *  - 앞에서부터 n 개씩 끊어서 2차원 배열로 만들어 반환
 *  - num_list 의 길이는 항상 n 의 배수
 *
 * [입출력 예]
 *  num_list                                  n   result
 *  [1, 2, 3, 4, 5, 6, 7, 8]                  2   [[1, 2], [3, 4], [5, 6], [7, 8]]
 *  [100, 95, 2, 4, 5, 6, 18, 33, 948]        3   [[100, 95, 2], [4, 5, 6], [18, 33, 948]]
 *
 * [풀이 아이디어]
 *  1. i 를 0, n, 2n, ... 으로 n 씩 건너뛰며 반복
 *  2. slice(i, i + n) 으로 i 부터 n 개를 잘라 결과에 push
 *
 * [시간복잡도] O(N) (전체 원소를 한 번씩 복사)
 */

function solution(num_list, n) {
    const answer = [];

    // 1. n 칸씩 점프
    for (let i = 0; i < num_list.length; i += n) {
        // 2. i 부터 n 개 잘라서 한 줄로
        answer.push(num_list.slice(i, i + n));
    }

    return answer;
}

// [다른 풀이] 줄 수만큼 배열을 만들고 각 줄을 slice 로 채우기
// function solution(num_list, n) {
//     return Array.from({ length: num_list.length / n }, (_, row) =>
//         num_list.slice(row * n, row * n + n)
//     );
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5, 6, 7, 8], 2], expected: [[1, 2], [3, 4], [5, 6], [7, 8]] },
    { input: [[100, 95, 2, 4, 5, 6, 18, 33, 948], 3], expected: [[100, 95, 2], [4, 5, 6], [18, 33, 948]] },
]);
