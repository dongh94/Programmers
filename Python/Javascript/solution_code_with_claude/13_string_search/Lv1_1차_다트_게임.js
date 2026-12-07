/**
 * [프로그래머스 Lv.1] [1차] 다트 게임
 * 관련 개념 : ../../01_basic/basic_string_search.js (match + 정규식으로 "점수|보너스|옵션" 묶음 잘라내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "다트 게임" 검색 (2018 KAKAO BLIND RECRUITMENT)
 *
 * [문제 요약]
 *  - 다트를 3번 던진 결과가 "1S2D*3T" 같은 문자열 dartResult 로 주어짐. 총점을 반환
 *  - 한 번 던진 기록 = 점수(0~10) + 보너스(S/D/T) + 옵션(*, #, 또는 없음)
 *  - 보너스 : S → 점수¹, D → 점수², T → 점수³
 *  - 옵션 * (스타상) : 이번 점수와 "바로 전" 점수를 각각 2배 (첫 번째면 이번 것만 2배)
 *  - 옵션 # (아차상) : 이번 점수를 마이너스로
 *  - 스타상끼리 겹치면 4배, 스타상과 아차상이 겹치면 -2배가 됨 (그냥 곱하면 자연스럽게 됨)
 *  - 점수 10 은 두 글자 "10" 이라는 점 주의
 *
 * [입출력 예]
 *  dartResult    answer
 *  "1S2D*3T"     37      (1¹×2 + 2²×2 + 3³)
 *  "1D2S#10S"    9       (1² + 2¹×(-1) + 10¹)
 *  "1D2S0T"      3
 *  "1S*2T*3S"    23      (1¹×2×2 + 2³×2 + 3¹)
 *  "1D#2S*3S"    5       (1²×(-1)×2 + 2¹×2 + 3¹)
 *  "1T2D3D#"     -4
 *  "1D2S3T*"     59      (1² + 2¹×2 + 3³×2)
 *
 * [풀이 아이디어]
 *  1. 정규식 /(\d+)([SDT])([*#]?)/g 로 던진 기록 3개를 통째로 뽑는다
 *       "1D2S#10S".match(...) → ["1D", "2S#", "10S"]   ← \d+ 덕분에 10 이 한 덩어리로 잡힘
 *  2. 각 기록을 다시 같은 정규식(g 없이)으로 match 해서 [점수, 보너스, 옵션] 으로 분리
 *  3. 점수 ** (S:1, D:2, T:3) 을 scores 배열에 push
 *  4. 옵션이 * 면 이번 점수 × 2, 바로 전 점수가 있으면 그것도 × 2
 *     옵션이 # 면 이번 점수 × -1
 *  5. scores 를 모두 더한다
 *
 * [함정]
 *  - 한 글자씩 읽으면 "10" 을 1 과 0 으로 잘못 나누기 쉬움 → 정규식 \d+ 로 해결
 *  - 스타상은 "바로 전 기록"까지 바꾸므로 점수를 바로 더하지 말고 배열에 모아뒀다가 마지막에 합산
 *
 * [시간복잡도] O(n)
 */

function solution(dartResult) {
    const bonusPower = { S: 1, D: 2, T: 3 };
    const scores = [];

    // 1. 던진 기록 단위로 자르기  ex) ["1S", "2D*", "3T"]
    const throws = dartResult.match(/\d+[SDT][*#]?/g);

    for (const record of throws) {
        // 2. [전체, 점수, 보너스, 옵션] 으로 분리
        const [, score, bonus, option] = record.match(/(\d+)([SDT])([*#]?)/);

        // 3. 보너스 적용
        scores.push(Number(score) ** bonusPower[bonus]);

        const last = scores.length - 1;

        // 4. 옵션 적용
        if (option === "*") {
            scores[last] *= 2;
            if (last > 0) scores[last - 1] *= 2; // 바로 전 점수도 2배
        } else if (option === "#") {
            scores[last] *= -1;
        }
    }

    // 5. 총점
    return scores.reduce((sum, n) => sum + n, 0);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["1S2D*3T"], expected: 37 },
    { input: ["1D2S#10S"], expected: 9 },
    { input: ["1D2S0T"], expected: 3 },
    { input: ["1S*2T*3S"], expected: 23 },
    { input: ["1D#2S*3S"], expected: 5 },
    { input: ["1T2D3D#"], expected: -4 },
    { input: ["1D2S3T*"], expected: 59 },
]);
