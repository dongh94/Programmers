/**
 * [프로그래머스 Lv.3] 여행경로  (코딩테스트 고득점 Kit - 깊이/너비 우선 탐색(DFS/BFS))
 * 관련 개념 : ../../03_algo/algo_dfs_bfs.js (예제 5 - DFS 백트래킹으로 경로 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "여행경로" 검색
 *
 * [문제 요약]
 *  - 항공권 tickets = [[출발, 도착], ...]. 항상 "ICN" 에서 출발
 *  - 주어진 항공권을 "모두" 한 번씩 사용하는 경로를 공항 이름 배열로 반환
 *  - 가능한 경로가 여럿이면 알파벳 순서가 가장 앞서는 경로
 *  - 항공권 최대 10,000 개 (모든 도시를 방문할 수 없는 경우는 없음)
 *
 * [입출력 예]
 *  tickets                                                                     return
 *  [["ICN","JFK"],["HND","IAD"],["JFK","HND"]]                                 ["ICN","JFK","HND","IAD"]
 *  [["ICN","SFO"],["ICN","ATL"],["SFO","ATL"],["ATL","ICN"],["ATL","SFO"]]     ["ICN","ATL","ICN","SFO","ATL","SFO"]
 *
 * [풀이 아이디어] - "노드"가 아니라 "간선(항공권)"을 한 번씩 쓰는 DFS 백트래킹
 *  1. 항공권을 도착지 알파벳 순으로 정렬 → DFS 가 사전 순으로 먼저 보는 경로가 정답 후보
 *  2. dfs(공항): 아직 안 쓴 항공권 중 이 공항에서 출발하는 것을 하나 쓰고 → 도착 공항으로
 *  3. 항공권을 다 썼으면 성공 → true 를 돌려 바로 끝냄 (처음 찾은 경로가 사전 순 최소)
 *  4. 막다른 길이면 사용 표시를 되돌리고 다른 항공권 시도
 *
 * [함정]
 *  - 탐욕적으로 "알파벳 빠른 곳으로만" 가면 막다른 길에 빠질 수 있음 (예제 2: ICN → ATL → ICN → SFO ...)
 *    → 되돌아가는 백트래킹 필요
 *  - 같은 출발-도착 항공권이 여러 장일 수 있음 → 공항이 아니라 "항공권 인덱스"로 사용 표시
 *
 * [시간복잡도] 최악은 지수지만, 정렬 덕분에 보통 금방 찾음
 */

function solution(tickets) {
    const sorted = [...tickets].sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0)); // 1.
    const used = Array(sorted.length).fill(false);
    const path = ["ICN"];

    const dfs = airport => {
        if (path.length === sorted.length + 1) return true;  // 3.
        for (let i = 0; i < sorted.length; i++) {
            if (used[i] || sorted[i][0] !== airport) continue;
            used[i] = true;                                  // 2.
            path.push(sorted[i][1]);
            if (dfs(sorted[i][1])) return true;
            path.pop();                                      // 4.
            used[i] = false;
        }
        return false;
    };
    dfs("ICN");
    return path;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[["ICN", "JFK"], ["HND", "IAD"], ["JFK", "HND"]]], expected: ["ICN", "JFK", "HND", "IAD"] },
    {
        input: [[["ICN", "SFO"], ["ICN", "ATL"], ["SFO", "ATL"], ["ATL", "ICN"], ["ATL", "SFO"]]],
        expected: ["ICN", "ATL", "ICN", "SFO", "ATL", "SFO"],
    },
    { input: [[["ICN", "AAA"], ["ICN", "BBB"], ["BBB", "ICN"]]], expected: ["ICN", "BBB", "ICN", "AAA"] }, // 막다른 길 AAA 를 먼저 가면 실패
]);
