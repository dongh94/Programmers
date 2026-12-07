/**
 * [프로그래머스 Lv.1] 가장 가까운 같은 글자
 * 관련 개념 : ../../01_basic/basic_includes_indexOf.js (lastIndexOf 로 "앞쪽에서 가장 가까운" 위치 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "가장 가까운 같은 글자" 검색
 *
 * [문제 요약]
 *  - 영어 소문자 문자열 s 가 주어짐
 *  - 각 글자마다 "자기보다 앞에 있는 같은 글자 중 가장 가까운 것"까지의 거리를 구함
 *  - 앞에 같은 글자가 없으면 -1
 *  - 결과를 숫자 배열로 반환
 *
 * [입출력 예]
 *  s          result
 *  "banana"   [-1, -1, -1, 2, 2, 2]
 *  "foobar"   [-1, -1, 1, -1, -1, -1]
 *
 * [풀이 아이디어]
 *  1. i 번째 글자에 대해, 앞부분 s.slice(0, i) 를 잘라낸다
 *  2. 앞부분에서 lastIndexOf(글자) → 뒤에서부터 찾으니 "가장 가까운" 위치
 *  3. 없으면(-1) -1, 있으면 i - 위치 가 거리
 *
 * [함정]
 *  - s.lastIndexOf(ch, i - 1) 로 쓰고 싶어지지만, i = 0 일 때 fromIndex 가 -1 이 되면
 *    문자열 lastIndexOf 는 음수를 0 으로 취급해서 자기 자신(0번)을 찾아버림
 *    → slice 로 앞부분만 잘라서 찾는 게 안전하고 읽기도 쉬움
 *
 * [시간복잡도] O(n²) - 문자열 길이가 짧아서 충분 (다른 풀이는 O(n))
 */

function solution(s) {
    const answer = [];

    for (let i = 0; i < s.length; i++) {
        // 1. 지금 글자보다 앞부분만
        const before = s.slice(0, i);

        // 2. 앞부분에서 같은 글자의 "마지막" 위치 = 가장 가까운 위치
        const prevIndex = before.lastIndexOf(s[i]);

        // 3. 없으면 -1, 있으면 거리
        answer.push(prevIndex === -1 ? -1 : i - prevIndex);
    }

    return answer;
}

// [다른 풀이] 글자별 "마지막으로 본 위치"를 객체에 기록 → O(n)
// function solution(s) {
//     const lastSeen = {};
//     return [...s].map((ch, i) => {
//         const result = ch in lastSeen ? i - lastSeen[ch] : -1;
//         lastSeen[ch] = i;
//         return result;
//     });
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["banana"], expected: [-1, -1, -1, 2, 2, 2] },
    { input: ["foobar"], expected: [-1, -1, 1, -1, -1, -1] },
    { input: ["aaa"], expected: [-1, 1, 1] },
]);
