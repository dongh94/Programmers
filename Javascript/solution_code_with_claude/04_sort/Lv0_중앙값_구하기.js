/**
 * [프로그래머스 Lv.0] 중앙값 구하기
 * 관련 개념 : ../../01_basic/basic_sort.js (숫자 오름차순 정렬 sort((a, b) => a - b))
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "중앙값 구하기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 array 가 주어짐 (길이는 항상 홀수, 음수 가능)
 *  - 크기 순으로 줄 세웠을 때 정가운데 있는 값(중앙값)을 반환
 *
 * [입출력 예]
 *  array               return
 *  [1, 2, 7, 10, 11]   7
 *  [9, -1, 0]          0
 *
 * [풀이 아이디어]
 *  1. 숫자 오름차순 정렬                  [9, -1, 0] → [-1, 0, 9]
 *  2. 가운데 인덱스 = Math.floor(길이 / 2)  3 / 2 = 1.5 → 1
 *  3. 그 위치의 값 반환                    → 0
 *
 * [함정]
 *  - sort() 만 쓰면 문자열 순 정렬 : [9, -1, 0].sort() → [-1, 0, 9] 는 우연히 맞지만
 *    [1, 2, 7, 10, 11].sort() → [1, 10, 11, 2, 7] → 가운데가 11 (오답)
 *
 * [시간복잡도] O(n log n)
 */

function solution(array) {
    // 1. 숫자 오름차순 정렬
    const sorted = [...array].sort((a, b) => a - b);

    // 2. 가운데 인덱스
    const middle = Math.floor(sorted.length / 2);

    // 3. 가운데 값
    return sorted[middle];
}

// [다른 풀이] 한 줄 - 길이가 홀수라 length >> 1 (비트 시프트) 도 Math.floor(length / 2) 와 같음
// function solution(array) {
//     return array.sort((a, b) => a - b)[array.length >> 1];
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 7, 10, 11]], expected: 7 },
    { input: [[9, -1, 0]], expected: 0 },
]);
