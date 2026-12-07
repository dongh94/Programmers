/**
 * [프로그래머스 Lv.1] 대충 만든 자판
 * 관련 개념 : ../../01_basic/basic_includes_indexOf.js (문자열 indexOf 로 "몇 번 눌러야 하는지" 구하기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "대충 만든 자판" 검색
 *
 * [문제 요약]
 *  - keymap : 자판 키마다 "누르는 횟수 순서대로 나오는 문자들"이 적힌 문자열 배열
 *    (예: "ABACD" 키는 1번 → A, 2번 → B, 3번 → A ...)
 *  - targets : 만들고 싶은 문자열 배열
 *  - 각 target 을 만드는 데 필요한 "최소" 키 입력 횟수를 배열로 반환
 *  - target 의 글자 중 하나라도 어떤 키로도 못 치면 그 target 은 -1
 *
 * [입출력 예]
 *  keymap               targets             result
 *  ["ABACD", "BCEFD"]   ["ABCD", "AABB"]    [9, 4]
 *  ["AA"]               ["B"]               [-1]
 *  ["AGZ", "BSSS"]      ["ASA", "BGZ"]      [4, 6]
 *
 * [풀이 아이디어]
 *  1. 글자 하나를 치는 최소 횟수 = 모든 키에서 key.indexOf(글자) + 1 중 가장 작은 값
 *     (indexOf 는 "처음" 나오는 위치라서 그 키에서의 최소 횟수가 바로 나옴)
 *  2. target 의 글자들의 최소 횟수를 모두 더한다
 *  3. 어떤 키에도 없는 글자(모두 -1)가 나오면 그 target 은 바로 -1
 *
 * [시간복잡도] O(T · L · K · M)  (target 수 · target 길이 · 키 수 · 키 길이) - 모두 100 이하라 충분
 *               미리 글자별 최소 횟수 표를 만들면 더 빠름 (아래 다른 풀이)
 */

// 글자 하나를 치는 최소 횟수 (못 치면 -1)
function minPress(keymap, ch) {
    let min = Infinity;

    for (const key of keymap) {
        const index = key.indexOf(ch); // 이 키에서 처음 나오는 위치
        if (index !== -1) {
            min = Math.min(min, index + 1); // 0번 위치 = 1번 누름
        }
    }

    return min === Infinity ? -1 : min;
}

function solution(keymap, targets) {
    return targets.map(target => {
        let total = 0;

        for (const ch of target) {
            // 1. 이 글자를 치는 최소 횟수
            const press = minPress(keymap, ch);

            // 3. 못 치는 글자가 있으면 이 target 은 실패
            if (press === -1) return -1;

            // 2. 누적
            total += press;
        }

        return total;
    });
}

// [다른 풀이] 글자별 최소 횟수 표를 먼저 만들어 두기
// function solution(keymap, targets) {
//     const best = {};
//     keymap.forEach(key => {
//         [...key].forEach((ch, i) => {
//             if (best[ch] === undefined || i + 1 < best[ch]) best[ch] = i + 1;
//         });
//     });
//     return targets.map(target => {
//         let total = 0;
//         for (const ch of target) {
//             if (best[ch] === undefined) return -1;
//             total += best[ch];
//         }
//         return total;
//     });
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["ABACD", "BCEFD"], ["ABCD", "AABB"]], expected: [9, 4] },
    { input: [["AA"], ["B"]], expected: [-1] },
    { input: [["AGZ", "BSSS"], ["ASA", "BGZ"]], expected: [4, 6] },
]);
