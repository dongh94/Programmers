/**
 * [프로그래머스 Lv.1] 문자열 나누기
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (구간의 시작 포인터를 옮겨 가며 자르기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 나누기" 검색
 *
 * [문제 요약]
 *  - 문자열 s 의 첫 글자를 x 라 하고, 왼쪽부터 읽으면서 x 인 글자 수 / x 가 아닌 글자 수를 센다
 *  - 두 수가 같아지는 순간 거기까지 잘라내고, 남은 부분에서 같은 과정을 반복
 *  - 끝까지 읽었는데 두 수가 다르면 남은 부분도 하나로 친다
 *  - 잘라낸 조각의 개수 반환
 *
 * [입출력 예]
 *  s                   result
 *  "banana"            3      ← "ba" / "na" / "na"
 *  "abracadabra"       6
 *  "aaabbaccccabba"    3
 *
 * [풀이 아이디어]
 *  - start = 지금 조각의 시작 위치 (왼쪽 포인터), i = 지금 읽는 위치 (오른쪽 포인터)
 *  1. x = s[start]. i 를 한 칸씩 늘리며 same / diff 를 센다
 *  2. same === diff 가 되면 조각 + 1, start = i + 1 로 옮기고 카운트 초기화
 *  3. 끝났을 때 start 가 끝에 도달하지 못했으면 남은 조각 + 1
 *
 * [시간복잡도] O(n)
 */

function solution(s) {
    let pieces = 0;
    let start = 0;
    let same = 0;
    let diff = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === s[start]) same++; // 1.
        else diff++;

        if (same === diff) {           // 2. 여기서 자르기
            pieces++;
            start = i + 1;
            same = 0;
            diff = 0;
        }
    }
    if (start < s.length) pieces++;    // 3. 남은 조각
    return pieces;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["banana"], expected: 3 },
    { input: ["abracadabra"], expected: 6 },
    { input: ["aaabbaccccabba"], expected: 3 },
]);
