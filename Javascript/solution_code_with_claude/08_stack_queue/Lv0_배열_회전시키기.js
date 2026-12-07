/**
 * [프로그래머스 Lv.0] 배열 회전시키기
 * 관련 개념 : ../../01_basic/basic_push_pop.js (pop/unshift, shift/push 로 한 칸씩 돌리기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "배열 회전시키기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 numbers 와 방향 문자열 direction ("right" 또는 "left") 이 주어짐
 *  - "right" 면 모든 원소를 오른쪽으로 한 칸 (맨 뒤 원소가 맨 앞으로)
 *  - "left" 면 왼쪽으로 한 칸 (맨 앞 원소가 맨 뒤로)
 *
 * [입출력 예]
 *  numbers                          direction  result
 *  [1, 2, 3]                        "right"    [3, 1, 2]
 *  [4, 455, 6, 4, -1, 45, 6]        "left"     [455, 6, 4, -1, 45, 6, 4]
 *
 * [풀이 아이디어]
 *  - right : 맨 뒤를 pop 으로 꺼내서 → unshift 로 맨 앞에 넣기
 *  - left  : 맨 앞을 shift 로 꺼내서 → push 로 맨 뒤에 넣기
 *
 * [시간복잡도] O(n) (unshift / shift 는 나머지 원소를 한 칸씩 밀어야 해서 O(n))
 */

function solution(numbers, direction) {
    if (direction === "right") {
        // 맨 뒤 → 맨 앞
        const last = numbers.pop();
        numbers.unshift(last);
    } else {
        // 맨 앞 → 맨 뒤
        const first = numbers.shift();
        numbers.push(first);
    }

    return numbers;
}

// [다른 풀이] slice 로 잘라 붙이기 (원본 유지)
// function solution(numbers, direction) {
//     return direction === "right"
//         ? [...numbers.slice(-1), ...numbers.slice(0, -1)]
//         : [...numbers.slice(1), numbers[0]];
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3], "right"], expected: [3, 1, 2] },
    { input: [[4, 455, 6, 4, -1, 45, 6], "left"], expected: [455, 6, 4, -1, 45, 6, 4] },
]);
