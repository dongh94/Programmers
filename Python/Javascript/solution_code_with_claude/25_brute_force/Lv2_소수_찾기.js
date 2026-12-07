/**
 * [프로그래머스 Lv.2] 소수 찾기  (코딩테스트 고득점 Kit - 완전탐색)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 2 - 순열, 예제 8 - 숫자 카드로 만들 수 있는 모든 수)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "소수 찾기" 검색 (Lv.1 "소수 찾기" 와 다른 문제)
 *
 * [문제 요약]
 *  - 숫자 카드 조각들이 문자열 numbers 로 주어짐 (길이 1 ~ 7)
 *  - 조각들을 붙여서(일부만 써도 됨) 만들 수 있는 소수가 몇 개인지 반환
 *  - "011" 과 "11" 은 같은 수 11 로 취급
 *
 * [입출력 예]
 *  numbers   return
 *  "17"      3       ← 7, 17, 71
 *  "011"     2       ← 11, 101
 *
 * [풀이 아이디어]
 *  - 경우의 수: 길이 1 ~ 7 짜리 순열 전부 = 최대 7! + 7!/1! + ... ≈ 13,700 → 충분
 *  1. 길이 1 ~ n 순열을 모두 만들어 숫자로 바꾼다
 *  2. Set 에 넣어 중복 제거 ("011" 의 두 1 때문에 같은 수가 여러 번 나옴, "01" = 1)
 *  3. 소수만 센다
 *
 * [시간복잡도] O(n! × n × √최댓값)
 */

function solution(numbers) {
    const made = new Set();
    const cards = numbers.split("");
    const used = Array(cards.length).fill(false);

    // 1. 지금까지 붙인 문자열 current 에서 카드 하나씩 더 붙여 보기 (모든 길이의 순열)
    const dfs = current => {
        if (current.length > 0) made.add(Number(current)); // 2. 만들 때마다 기록
        for (let i = 0; i < cards.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            dfs(current + cards[i]);
            used[i] = false;
        }
    };
    dfs("");

    // 3. 소수 세기
    const isPrime = x => {
        if (x < 2) return false;
        for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
        return true;
    };
    return [...made].filter(isPrime).length;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["17"], expected: 3 },
    { input: ["011"], expected: 2 },
]);
