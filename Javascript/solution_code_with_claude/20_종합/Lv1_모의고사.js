/**
 * [프로그래머스 Lv.1] 모의고사
 * 관련 개념 : ../../01_basic/basic_filter.js (점수 세기, 최고점인 사람 고르기)
 *             ../../01_basic/basic_math.js   (% 나머지로 반복 패턴 순환, Math.max)
 *             ../../01_basic/basic_map.js    (사람별 점수 배열 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습 > 완전탐색 > "모의고사"
 *
 * [문제 요약]
 *  - 수포자 3명이 정해진 패턴으로 찍음
 *    · 1번: 1, 2, 3, 4, 5 반복
 *    · 2번: 2, 1, 2, 3, 2, 4, 2, 5 반복
 *    · 3번: 3, 3, 1, 1, 2, 2, 4, 4, 5, 5 반복
 *  - 정답 배열 answers 가 주어질 때, 가장 많이 맞힌 사람 번호를 배열로 반환
 *  - 최고점이 여러 명이면 번호 오름차순으로 모두 반환
 *  - 문제 수 최대 10,000 / 답은 1 ~ 5
 *
 * [입출력 예]
 *  answers          return
 *  [1,2,3,4,5]      [1]
 *  [1,3,2,4,2]      [1,2,3]
 *
 * [풀이 아이디어]
 *  1. 세 사람의 패턴을 배열로 준비
 *  2. 각 패턴마다 answers 를 돌며 맞힌 개수 세기
 *     - i 번째 문제의 찍은 답 = pattern[i % pattern.length]  ← 나머지로 패턴 반복
 *  3. 최고 점수(Math.max)를 구하고, 그 점수인 사람 번호만 골라냄
 *     (번호 순서대로 확인하므로 자동으로 오름차순)
 *
 * [시간복잡도] O(n) (사람 3명 × 문제 n개)
 */

function solution(answers) {
    // 1. 수포자별 찍기 패턴
    const patterns = [
        [1, 2, 3, 4, 5],
        [2, 1, 2, 3, 2, 4, 2, 5],
        [3, 3, 1, 1, 2, 2, 4, 4, 5, 5],
    ];

    // 2. 사람별 맞힌 개수
    const scores = patterns.map(pattern =>
        answers.filter((answer, i) => answer === pattern[i % pattern.length]).length
    );

    // 3. 최고 점수인 사람 번호(1부터) 모으기
    const best = Math.max(...scores);
    const winners = [];
    scores.forEach((score, i) => {
        if (score === best) winners.push(i + 1);
    });

    return winners;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 4, 5]], expected: [1] },
    { input: [[1, 3, 2, 4, 2]], expected: [1, 2, 3] },
]);
