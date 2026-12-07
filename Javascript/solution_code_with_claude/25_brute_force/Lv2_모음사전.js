/**
 * [프로그래머스 Lv.2] 모음사전  (코딩테스트 고득점 Kit - 완전탐색)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 4 - 중복순열, 사전 순서대로 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "모음사전" 검색
 *
 * [문제 요약]
 *  - 알파벳 A, E, I, O, U 만으로 만든 길이 1 ~ 5 의 모든 단어가 사전 순으로 실려 있음
 *    ("A" 가 1 번, "AA" 가 2 번, ..., "UUUUU" 가 마지막)
 *  - 단어 word 가 몇 번째인지 반환
 *
 * [입출력 예]
 *  word      result
 *  "AAAAE"   6
 *  "AAAE"    10
 *  "I"       1563
 *  "EIO"     1189
 *
 * [풀이 아이디어]
 *  - 전체 단어 수: 5 + 25 + 125 + 625 + 3125 = 3,905 개 → 전부 만들어도 충분
 *  1. DFS 로 "현재 단어 뒤에 A, E, I, O, U 를 순서대로 붙이기"
 *     → 만들어지는 순서가 곧 사전 순서 (A → AA → AAA → ... → AAAAE → AAAE ...)
 *  2. 만들 때마다 번호를 매기다가 word 가 나오면 그 번호가 답
 *
 * [다른 방법]
 *  - 자리마다 "뒤에 올 수 있는 단어 수" (781, 156, 31, 6, 1) 를 곱해 수학으로 바로 계산 가능
 *    하지만 완전탐색으로 생각하면 실수할 곳이 없음
 *
 * [시간복잡도] O(3,905) - 상수
 */

function solution(word) {
    const vowels = ["A", "E", "I", "O", "U"];
    const dictionary = [];

    // 1. 사전 순서대로 모든 단어 만들기
    const dfs = current => {
        if (current.length > 0) dictionary.push(current);
        if (current.length === 5) return;
        for (const v of vowels) dfs(current + v);
    };
    dfs("");

    // 2. 몇 번째인지 (1 번부터)
    return dictionary.indexOf(word) + 1;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["AAAAE"], expected: 6 },
    { input: ["AAAE"], expected: 10 },
    { input: ["I"], expected: 1563 },
    { input: ["EIO"], expected: 1189 },
]);
