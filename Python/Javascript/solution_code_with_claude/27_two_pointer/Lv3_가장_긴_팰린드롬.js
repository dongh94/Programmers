/**
 * [프로그래머스 Lv.3] 가장 긴 팰린드롬
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (예제 9 - 가운데에서 넓히기, 예제 1 - 팰린드롬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "가장 긴 팰린드롬" 검색
 *
 * [문제 요약]
 *  - 문자열 s 의 부분 문자열 중 팰린드롬(앞뒤를 뒤집어도 같은 문자열)의 최대 길이 반환
 *  - s 길이 최대 2,500
 *
 * [입출력 예]
 *  s            answer
 *  "abcdcba"    7
 *  "abacde"     3     ← "aba"
 *
 * [풀이 아이디어] - 모든 중심에서 양쪽으로 넓히기
 *  1. 중심이 글자 하나인 경우 (홀수 길이: "aba") → left = right = c
 *     중심이 글자 사이인 경우 (짝수 길이: "abba") → left = c, right = c + 1
 *  2. s[left] === s[right] 인 동안 left--, right++
 *  3. 멈췄을 때 길이 = right - left - 1
 *
 * [왜 이 방법?]
 *  - 모든 부분 문자열(n² 개)을 만들고 각각 뒤집어 확인하면 O(n³) ≈ 50 억 → 시간초과
 *  - 중심 2n 개 × 넓히기 최대 n → O(n²) ≈ 600 만
 *
 * [함정]
 *  - 짝수 길이 중심을 빼먹으면 "abba" 같은 경우를 놓침
 *
 * [시간복잡도] O(n²)
 */

function solution(s) {
    const expand = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) { // 2.
            left--;
            right++;
        }
        return right - left - 1;                                        // 3.
    };

    let best = 0;
    for (let c = 0; c < s.length; c++) {
        best = Math.max(best, expand(c, c), expand(c, c + 1));          // 1.
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["abcdcba"], expected: 7 },
    { input: ["abacde"], expected: 3 },
    { input: ["xabbay"], expected: 4 },
    { input: ["a"], expected: 1 },
]);
