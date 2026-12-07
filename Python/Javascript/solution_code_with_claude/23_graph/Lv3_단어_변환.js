/**
 * [프로그래머스 Lv.3] 단어 변환  (코딩테스트 고득점 Kit - 깊이/너비 우선 탐색)
 * 관련 개념 : ../../02_ds/ds_graph.js (예제 14 - 숨겨진 그래프, 예제 9 - BFS 거리)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "단어 변환" 검색
 *
 * [문제 요약]
 *  - begin 단어를 target 단어로 바꾸려 함
 *  - 한 번에 한 글자만 바꿀 수 있고, 바뀐 단어는 words 안에 있어야 함
 *  - 최소 몇 번 만에 바꿀 수 있는지 반환, 불가능하면 0
 *  - 단어 길이 3 ~ 10 / words 최대 50 개
 *
 * [입출력 예]
 *  begin   target   words                                         return
 *  "hit"   "cog"    ["hot", "dot", "dog", "lot", "log", "cog"]    4
 *    hit → hot → dot → dog → cog
 *  "hit"   "cog"    ["hot", "dot", "dog", "lot", "log"]           0     ← target 이 words 에 없음
 *
 * [풀이 아이디어]
 *  - 간선이 주어지지 않은 "숨겨진 그래프": 노드 = 단어, 한 글자만 다르면 연결
 *  - 최소 변환 횟수 = 최단 거리 → BFS
 *  1. target 이 words 에 없으면 바로 0
 *  2. 큐에 [begin, 0] 넣고 BFS
 *  3. 꺼낸 단어와 한 글자만 다른 (아직 안 쓴) 단어를 [단어, 횟수 + 1] 로 큐에
 *  4. target 을 꺼내면 그 횟수가 답
 *
 * [시간복잡도] O(words² × 단어 길이) - 최대 50² × 10
 */

function solution(begin, target, words) {
    if (!words.includes(target)) return 0; // 1.

    // 두 단어가 정확히 한 글자만 다른가? = 이웃인가?
    const isNeighbor = (a, b) => {
        let diff = 0;
        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) diff++;
        }
        return diff === 1;
    };

    // 2. BFS
    const visited = new Set([begin]);
    const queue = [[begin, 0]];
    let head = 0;
    while (head < queue.length) {
        const [word, steps] = queue[head++];
        if (word === target) return steps; // 4.

        for (const next of words) {        // 3.
            if (!visited.has(next) && isNeighbor(word, next)) {
                visited.add(next);
                queue.push([next, steps + 1]);
            }
        }
    }
    return 0; // 끝까지 못 감
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], expected: 4 },
    { input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], expected: 0 },
]);
