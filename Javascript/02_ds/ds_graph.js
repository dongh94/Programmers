/**
 * 그래프 (Graph) - 표현하기 + 기본 탐색
 * ------------------------------------------------------------
 * 한 줄 요약 : "점(노드)"과 "점을 잇는 선(간선)"으로 된 관계를 코드로 담는 방법
 *
 * 문제에서 그래프는 보통 이렇게 주어짐 → 먼저 "인접 리스트"로 바꾸는 게 1단계
 *  | 입력 형태                         | 예시                         | 바꿀 것            |
 *  |-----------------------------------|------------------------------|--------------------|
 *  | 간선 목록                         | [[1, 2], [2, 3]]             | 인접 리스트        |
 *  | 가중치 간선 목록                  | [[1, 2, 5]] (1↔2 비용 5)     | [이웃, 비용] 리스트 |
 *  | 인접 행렬                         | computers[i][j] = 1          | 그대로 써도 됨     |
 *  | 2차원 격자 (지도)                 | ["S.#", "..E"]               | 방향 배열로 이웃 계산 |
 *  | 숨겨진 그래프 (단어, 상태)        | 한 글자만 다르면 연결         | 이웃을 함수로 계산 |
 *
 *  | 비교            | 인접 리스트                 | 인접 행렬                   |
 *  |-----------------|-----------------------------|-----------------------------|
 *  | 메모리          | O(노드 + 간선)              | O(노드²) - 노드 1만 개면 1억 칸 |
 *  | 이웃 전부 보기  | 이웃 수만큼 (빠름)          | 항상 노드 수만큼            |
 *  | a-b 연결됐나?   | 이웃을 뒤져야 함            | matrix[a][b] 로 O(1)        |
 *  | 언제            | 대부분의 문제 (기본 선택)   | 노드 ≤ 수백, 플로이드 워셜  |
 *
 * [언제 쓰나] - 문제에서 이런 신호가 보이면 그래프
 *  - "연결", "네트워크", "도로", "전선", "경로", "이동"
 *  - 지도(격자)에서 상하좌우로 움직이기
 *  - "A 가 B 를 이겼다" 같은 관계
 *
 * [함정]
 *  - 노드 번호가 1 부터면 배열 크기를 n + 1 로 (0 번 칸은 비워 둠)
 *  - 무방향(양방향) 그래프는 간선을 "양쪽 다" 넣어야 함
 *  - Array(n).fill([]) 은 모든 칸이 같은 배열 → Array.from({ length: n }, () => [])
 *  - 재귀 DFS 는 깊이 1만 정도부터 "Maximum call stack size exceeded" → 큰 입력은 스택으로 반복 DFS
 *  - 격자 좌표는 (행 r, 열 c) = grid[r][c]. (x, y) 와 헷갈리지 않기
 *  - BFS 는 큐에 "넣을 때" 방문 표시 (꺼낼 때 하면 같은 칸이 여러 번 들어감)
 *
 * ※ BFS / DFS 를 "언제, 어떻게 응용하나"는 03_algo 단계에서 자세히. 여기선 그래프를 만들고 도는 기본만.
 */

// ============================================================
// Part 1. 그래프 만들기
// ============================================================

// 1. 간선 목록 → 인접 리스트 (무방향, 노드 1 ~ n)
const n = 5;
const edges = [[1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
const graph = Array.from({ length: n + 1 }, () => []); // 0 번은 안 씀
for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a); // 양방향이니까 반대쪽도
}
console.log(graph);
// [[], [2, 3], [1, 4], [1, 4], [2, 3, 5], [4]]
//   0     1       2       3        4       5   ← 인덱스 = 노드 번호

// 2. 방향 그래프 + 들어오는 간선 수(진입 차수)
const directed = Array.from({ length: 5 }, () => []);
const indegree = Array(5).fill(0);
for (const [from, to] of [[1, 2], [1, 3], [3, 2], [2, 4]]) {
    directed[from].push(to); // 한쪽 방향만
    indegree[to]++;
}
console.log(directed.slice(1), indegree.slice(1));
// [[2, 3], [4], [2], []] [0, 2, 1, 1]  ← 2 번 노드로 들어오는 간선이 2 개

// 3. 가중치 그래프 - [이웃, 비용] 으로 저장
const weighted = Array.from({ length: 4 }, () => []);
for (const [a, b, cost] of [[1, 2, 5], [1, 3, 2], [2, 3, 1]]) {
    weighted[a].push([b, cost]);
    weighted[b].push([a, cost]);
}
console.log(weighted[1], weighted[3]);
// [[2, 5], [3, 2]] [[1, 2], [2, 1]]

// 4. 인접 행렬 (노드 0 ~ n-1) - 연결 여부를 O(1) 로 확인
const size = 3;
const matrix = Array.from({ length: size }, () => Array(size).fill(0));
for (const [a, b] of [[0, 1], [1, 2]]) {
    matrix[a][b] = 1;
    matrix[b][a] = 1;
}
console.log(matrix, matrix[0][2] === 1);
// [[0, 1, 0], [1, 0, 1], [0, 1, 0]] false

// 5. 인접 행렬 → 인접 리스트 (행렬에서 이웃 찾기를 빠르게)
const fromMatrix = matrix.map(row => row.map((v, j) => (v === 1 ? j : -1)).filter(j => j !== -1));
console.log(fromMatrix);
// [[1], [0, 2], [1]]

// ============================================================
// Part 2. 격자(지도)도 그래프다
// ============================================================

// 6. 상하좌우 이동 - 방향 배열 + 범위 검사
const grid = ["S.#", "..#", "#.E"];
const rows = grid.length;
const cols = grid[0].length;
const dr = [-1, 1, 0, 0]; // 위, 아래, 왼쪽, 오른쪽
const dc = [0, 0, -1, 1];
const inRange = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols;

function neighbors(r, c) {
    const result = [];
    for (let d = 0; d < 4; d++) {
        const nr = r + dr[d];
        const nc = c + dc[d];
        if (inRange(nr, nc) && grid[nr][nc] !== "#") result.push([nr, nc]);
    }
    return result;
}
console.log(neighbors(1, 1), neighbors(0, 0));
// [[0, 1], [2, 1], [1, 0]] [[1, 0], [0, 1]]   ← (1, 2) 는 벽, (−1, 0) 등은 범위 밖

// 7. 지도에서 특정 문자 위치 찾기
function findPos(map, ch) {
    for (let r = 0; r < map.length; r++) {
        const c = map[r].indexOf(ch);
        if (c !== -1) return [r, c];
    }
    return null;
}
console.log(findPos(grid, "S"), findPos(grid, "E"));
// [0, 0] [2, 2]

// 8. 대각선 포함 8 방향
const dr8 = [-1, -1, -1, 0, 0, 1, 1, 1];
const dc8 = [-1, 0, 1, -1, 1, -1, 0, 1];
console.log(dr8.length);
// 8

// ============================================================
// Part 3. 기본 탐색 (그래프를 제대로 만들었는지 확인하는 용도)
// ============================================================

// 9. BFS - 시작점에서 가까운 순서로 방문 + 최단 거리(간선 수)
function bfs(start) {
    const dist = Array(n + 1).fill(-1); // -1 = 아직 안 감
    dist[start] = 0;
    const queue = [start];
    let head = 0;                        // shift 대신 포인터 (01_basic/basic_push_pop.js 예제 5)
    while (head < queue.length) {
        const cur = queue[head++];
        for (const next of graph[cur]) {
            if (dist[next] === -1) {     // 넣을 때 방문 표시
                dist[next] = dist[cur] + 1;
                queue.push(next);
            }
        }
    }
    return { order: queue, dist };
}
console.log(bfs(1));
// { order: [1, 2, 3, 4, 5], dist: [-1, 0, 1, 1, 2, 3] }

// 10. DFS (재귀) - 한 방향으로 끝까지 갔다가 돌아옴
const visitedRec = Array(n + 1).fill(false);
const dfsOrder = [];
function dfs(cur) {
    visitedRec[cur] = true;
    dfsOrder.push(cur);
    for (const next of graph[cur]) {
        if (!visitedRec[next]) dfs(next);
    }
}
dfs(1);
console.log(dfsOrder);
// [1, 2, 4, 3, 5]

// 11. DFS (스택) - 재귀 깊이 제한이 없음. 이웃을 거꾸로 넣으면 재귀와 같은 순서
function dfsStack(start) {
    const visited = Array(n + 1).fill(false);
    const order = [];
    const stack = [start];
    while (stack.length > 0) {
        const cur = stack.pop();
        if (visited[cur]) continue;
        visited[cur] = true;
        order.push(cur);
        for (let i = graph[cur].length - 1; i >= 0; i--) {
            if (!visited[graph[cur][i]]) stack.push(graph[cur][i]);
        }
    }
    return order;
}
console.log(dfsStack(1));
// [1, 2, 4, 3, 5]

// 12. 격자 BFS - S 에서 E 까지 최소 이동 횟수
function gridBfs(start, goal) {
    const dist = Array.from({ length: rows }, () => Array(cols).fill(-1));
    dist[start[0]][start[1]] = 0;
    const queue = [start];
    let head = 0;
    while (head < queue.length) {
        const [r, c] = queue[head++];
        for (const [nr, nc] of neighbors(r, c)) {
            if (dist[nr][nc] === -1) {
                dist[nr][nc] = dist[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }
    return dist[goal[0]][goal[1]];
}
console.log(gridBfs(findPos(grid, "S"), findPos(grid, "E")));
// 4

// 13. 연결 요소(따로 떨어진 덩어리) 개수와 크기
function components(nodeCount, edgeList) {
    const g = Array.from({ length: nodeCount + 1 }, () => []);
    for (const [a, b] of edgeList) { g[a].push(b); g[b].push(a); }
    const visited = Array(nodeCount + 1).fill(false);
    const sizes = [];
    for (let s = 1; s <= nodeCount; s++) {
        if (visited[s]) continue;      // 이미 다른 덩어리에서 방문함
        visited[s] = true;
        const stack = [s];
        let count = 0;
        while (stack.length > 0) {
            const cur = stack.pop();
            count++;
            for (const next of g[cur]) {
                if (!visited[next]) { visited[next] = true; stack.push(next); }
            }
        }
        sizes.push(count);
    }
    return sizes;
}
const sizes = components(6, [[1, 2], [2, 3], [4, 5]]);
console.log(sizes.length, sizes);
// 3 [3, 2, 1]  ← {1,2,3}, {4,5}, {6}

// 14. 숨겨진 그래프 - 간선이 안 주어지고 "규칙"으로 이웃이 정해짐 (한 글자만 다르면 이웃)
const oneDiff = (a, b) => [...a].filter((ch, i) => ch !== b[i]).length === 1;
console.log(["dot", "dog", "lot", "hit"].filter(w => oneDiff("hot", w)));
// ["dot", "lot", "hit"]

// [함정 1] fill([]) 로 만든 인접 리스트
const bad = Array(3).fill([]);
bad[1].push(2);
console.log(bad);
// [[2], [2], [2]]  ← 모든 노드가 같은 배열을 공유

// [함정 2] 재귀가 너무 깊으면 에러 (노드가 한 줄로 10만 개 이어진 그래프 등)
const depth = k => (k === 0 ? 0 : 1 + depth(k - 1));
try {
    depth(1000000);
} catch (e) {
    console.log(e.constructor.name);
    // RangeError  ← Maximum call stack size exceeded
}
