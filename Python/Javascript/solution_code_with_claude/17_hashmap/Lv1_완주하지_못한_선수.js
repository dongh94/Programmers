/**
 * [프로그래머스 Lv.1] 완주하지 못한 선수
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 빈도수 세기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "완주하지 못한 선수" 검색
 *
 * [문제 요약]
 *  - 마라톤 참가자 이름 배열 participant 와, 완주한 사람 이름 배열 completion 이 주어짐
 *  - 딱 한 명만 완주하지 못했을 때, 그 사람의 이름을 반환
 *  - 동명이인이 있을 수 있음 ← 이게 핵심 함정
 *
 * [입출력 예]
 *  participant                                  completion                         return
 *  ["leo", "kiki", "eden"]                      ["eden", "kiki"]                   "leo"
 *  ["marina", "josipa", "nikola", "vinko", "filipa"]
 *                                               ["josipa", "filipa", "marina", "nikola"]  "vinko"
 *  ["mislav", "stanko", "mislav", "ana"]        ["stanko", "ana", "mislav"]        "mislav"
 *
 * [풀이 아이디어]
 *  1. 참가자 이름마다 "몇 명인지"를 Map 에 센다      (mislav → 2)
 *  2. 완주자 이름마다 1씩 뺀다                       (mislav → 1)
 *  3. 값이 0 보다 큰 이름이 완주 못 한 사람
 *  → 동명이인도 "개수"로 처리되니 자연스럽게 해결됨
 *
 * [왜 이 방법?]
 *  - participant.filter(p => !completion.includes(p)) 는 동명이인을 못 잡고,
 *    includes 가 O(n) 이라 전체 O(n²) → 참가자 10만 명이면 시간초과
 *  - Map 은 get/set 이 O(1) 이라 전체 O(n)
 *
 * [시간복잡도] O(n)
 */

function solution(participant, completion) {
    const count = new Map();

    // 1. 참가자 이름별 인원 수
    for (const name of participant) {
        count.set(name, (count.get(name) || 0) + 1);
    }

    // 2. 완주자는 한 명씩 빼기
    for (const name of completion) {
        count.set(name, count.get(name) - 1);
    }

    // 3. 남은 사람 찾기
    for (const [name, n] of count) {
        if (n > 0) return name;
    }
}

// [다른 풀이] 둘 다 정렬한 뒤 같은 위치를 비교 - 처음 달라지는 곳이 답 (O(n log n))
// function solution(participant, completion) {
//     participant.sort();
//     completion.sort();
//     for (let i = 0; i < participant.length; i++) {
//         if (participant[i] !== completion[i]) return participant[i];
//     }
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["leo", "kiki", "eden"], ["eden", "kiki"]], expected: "leo" },
    {
        input: [["marina", "josipa", "nikola", "vinko", "filipa"], ["josipa", "filipa", "marina", "nikola"]],
        expected: "vinko",
    },
    { input: [["mislav", "stanko", "mislav", "ana"], ["stanko", "ana", "mislav"]], expected: "mislav" },
]);
