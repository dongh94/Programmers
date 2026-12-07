/**
 * [프로그래머스 Lv.1] 제일 작은 수 제거하기
 * 관련 개념 : ../../01_basic/basic_slice_splice.js (indexOf 로 위치 찾고 splice 로 하나 삭제)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "제일 작은 수 제거하기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 arr 에서 가장 작은 수 하나를 뺀 배열을 반환 (나머지 순서는 그대로)
 *  - 빼고 나서 빈 배열이 되면 [-1] 을 반환
 *  - 원소 값은 서로 다름
 *
 * [입출력 예]
 *  arr            return
 *  [4, 3, 2, 1]   [4, 3, 2]
 *  [10]           [-1]
 *
 * [풀이 아이디어]
 *  1. 원소가 1개뿐이면 빼면 비니까 바로 [-1]
 *  2. Math.min(...arr) 로 최솟값을 구하고, indexOf 로 그 위치를 찾는다
 *  3. splice(위치, 1) 로 그 자리 "1개"를 지운다 (원본이 바뀜)
 *
 * [함정]
 *  - sort 해서 맨 앞을 빼면 "나머지 순서"가 망가짐 → 순서 유지가 조건
 *  - splice 의 반환값은 "지운 요소들"! return arr.splice(...) 하면 [1] 이 나옴
 *    → splice 한 뒤 arr 를 반환해야 함
 *  - Math.min(...arr) 는 배열이 아주 크면(수십만 이상) 스택 오류 가능 → 그땐 reduce 로 최솟값
 *
 * [시간복잡도] O(n)
 */

function solution(arr) {
    // 1. 하나뿐이면 빼고 나면 빈 배열
    if (arr.length === 1) return [-1];

    // 2. 최솟값과 그 위치
    const min = Math.min(...arr);
    const minIndex = arr.indexOf(min);

    // 3. 그 자리에서 1개 삭제 (원본 변경)
    arr.splice(minIndex, 1);

    return arr;
}

// [다른 풀이] 원본을 안 바꾸는 filter - 값이 서로 다르니 최솟값만 걸러짐
// function solution(arr) {
//     if (arr.length === 1) return [-1];
//     const min = Math.min(...arr);
//     return arr.filter(v => v !== min);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[4, 3, 2, 1]], expected: [4, 3, 2] },
    { input: [[10]], expected: [-1] },
    { input: [[3, 1, 2]], expected: [3, 2] },
]);
