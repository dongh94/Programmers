/**
 * [프로그래머스 Lv.2] 영어 끝말잇기
 * 관련 개념 : ../../01_basic/basic_set.js (본 적 있는지 체크 - set.has / set.add)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "영어 끝말잇기" 검색
 *
 * [문제 요약]
 *  - n 명이 1번부터 순서대로 돌아가며 영어 끝말잇기를 함
 *  - 실제로 말한 단어 순서대로 배열 words 가 주어짐
 *  - 탈락 조건: ① 앞 단어의 마지막 글자로 시작하지 않음  ② 이미 나온 단어를 또 말함
 *  - 처음 탈락하는 사람의 [번호, 자기 몇 번째 차례인지] 를 반환
 *  - 아무도 탈락하지 않으면 [0, 0]
 *
 * [입출력 예]
 *  n   words                                                               return
 *  3   ["tank", "kick", "know", "wheel", "land", "dream",
 *       "mother", "robot", "tank"]                                         [3, 3]
 *  5   ["hello", "observe", "effect", "take", "either", "recognize",
 *       "encourage", "ensure", "establish", "hang", "gather", "refer",
 *       "reference", "estimate", "executive"]                              [0, 0]
 *  2   ["hello", "one", "even", "never", "now", "world", "draw"]           [1, 3]
 *
 * [풀이 아이디어]
 *  1. 이미 나온 단어를 Set 에 모은다
 *  2. i 번째 단어(0부터)를 말한 사람 = (i % n) + 1
 *     그 사람의 차례 = Math.floor(i / n) + 1
 *  3. i ≥ 1 이면 앞 단어 끝 글자와 내 첫 글자 비교
 *  4. 끝말이 안 맞거나 Set 에 이미 있으면 → [사람, 차례] 반환
 *  5. 끝까지 통과하면 [0, 0]
 *
 * [왜 이 방법?]
 *  - "이미 나왔나?" 를 배열 includes 로 하면 매번 O(n), Set.has 는 O(1)
 *
 * [시간복잡도] O(단어 수)
 */

function solution(n, words) {
    const used = new Set();

    for (let i = 0; i < words.length; i++) {
        const word = words[i];

        // 2. 누가, 몇 번째 차례에 말했나
        const person = (i % n) + 1;
        const turn = Math.floor(i / n) + 1;

        // 3. 끝말이 이어지는지 (첫 단어는 검사 X)
        const prevWord = words[i - 1];
        const isChainBroken = i > 0 && prevWord[prevWord.length - 1] !== word[0];

        // 4. 탈락 조건 확인
        if (isChainBroken || used.has(word)) {
            return [person, turn];
        }

        used.add(word);
    }

    // 5. 아무도 탈락 안 함
    return [0, 0];
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [3, ["tank", "kick", "know", "wheel", "land", "dream", "mother", "robot", "tank"]],
        expected: [3, 3],
    },
    {
        input: [
            5,
            ["hello", "observe", "effect", "take", "either", "recognize", "encourage", "ensure",
             "establish", "hang", "gather", "refer", "reference", "estimate", "executive"],
        ],
        expected: [0, 0],
    },
    { input: [2, ["hello", "one", "even", "never", "now", "world", "draw"]], expected: [1, 3] },
]);
