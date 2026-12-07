/**
 * [프로그래머스 Lv.0] 문자열 밀기
 * 관련 개념 : ../../01_basic/basic_string_slice.js (slice(-1) 로 마지막 글자, slice(0, -1) 로 나머지 자르기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 밀기" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - 문자열을 "민다" = 모든 글자를 오른쪽으로 한 칸 옮기고, 맨 끝 글자는 맨 앞으로 보냄
 *      "hello" → "ohell"
 *  - 문자열 A, B 가 주어질 때, A 를 최소 몇 번 밀어야 B 가 되는지 반환
 *  - 아무리 밀어도 B 가 안 되면 -1, 처음부터 같으면 0
 *  - A 와 B 의 길이는 같음
 *
 * [입출력 예]
 *  A          B          result
 *  "hello"    "ohell"    1
 *  "apple"    "elppa"    -1
 *  "atat"     "tata"     1
 *  "abc"      "abc"      0
 *
 * [풀이 아이디어]
 *  1. 0 번 ~ (길이 - 1) 번까지 차례로 밀어 보면서
 *  2. 현재 문자열이 B 와 같으면 그때의 횟수를 반환
 *  3. 한 번 밀기 = 마지막 글자 slice(-1) + 나머지 slice(0, -1)
 *  4. 길이만큼 밀면 원래대로 돌아오므로, 그 안에 못 찾으면 -1
 *
 * [시간복잡도] O(n²) (최대 n 번 밀기 × 매번 n 글자 복사, n ≤ 100)
 */

function solution(A, B) {
    let current = A;

    for (let count = 0; count < A.length; count++) {
        // 2. 같아졌으면 지금까지 민 횟수
        if (current === B) return count;

        // 3. 한 칸 밀기: 마지막 글자를 맨 앞으로
        current = current.slice(-1) + current.slice(0, -1);
    }

    // 4. 한 바퀴 다 돌아도 못 만들면 -1
    return -1;
}

// [다른 풀이] B 를 두 번 이어 붙이면, A 를 민 모든 결과가 그 안에 들어 있음
//   "ohell" + "ohell" = "ohellohell" 에서 "hello" 가 시작하는 위치 = 민 횟수
// function solution(A, B) {
//     return (B + B).indexOf(A);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["hello", "ohell"], expected: 1 },
    { input: ["apple", "elppa"], expected: -1 },
    { input: ["atat", "tata"], expected: 1 },
    { input: ["abc", "abc"], expected: 0 },
]);
