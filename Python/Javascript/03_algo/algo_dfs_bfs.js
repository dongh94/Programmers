/**
 * DFS / BFS 응용
 * ------------------------------------------------------------
 * 한 줄 요약 : "무엇을 노드(상태)로 볼지"만 정하면, 나머지는 02_ds/ds_graph.js 의 BFS / DFS 템플릿 그대로
 *
 * ※ 그래프 만들기, 기본 BFS / DFS, 격자 BFS, 연결 요소는 02_ds/ds_graph.js 에 있음. 여기선 그 다음 단계
 *
 * [BFS 냐 DFS 냐]
 *  | 문제에서 원하는 것                          | 쓸 것                          | 예제 |
 *  |---------------------------------------------|--------------------------------|------|
 *  | 최소 이동 횟수 / 최단 거리 (간선 비용이 모두 같음) | BFS                       | 2 ~ 4 |
 *  | 모든 경우 / 모든 경로 / 경로 자체를 출력     | DFS + 백트래킹                 | 1, 5 |
 *  | 영역 개수 / 넓이 (플러드 필)                 | 아무거나 (BFS 가 재귀 걱정 없음) | ds_graph 13 |
 *  | 트리에서 아래부터 값을 모아 올리기           | DFS 후위 순회                  | 6    |
 *  | 순서 정하기 (선수 과목)                      | 위상 정렬 (BFS + 진입 차수)    | 7    |
 *  | 두 편으로 나누기                             | BFS 로 2 색 칠하기             | 8    |
 *  | 간선마다 비용이 다른 최단 거리               | 다익스트라 (BFS 아님!)         | 9    |
 *
 * [응용의 핵심 - "상태" 정하기]
 *  - 노드가 꼭 "칸"이나 "번호"일 필요 없음. 문제를 푸는 데 필요한 정보를 묶은 것이 상태
 *    · 숫자 변환: 지금 숫자                          → visited[숫자]
 *    · 열쇠 들고 미로: (행, 열, 열쇠 있나)          → visited[r][c][key]
 *    · 경주로: (행, 열, 들어온 방향)                → cost[r][c][dir]
 *  - 상태를 빠뜨리면 "열쇠 없이 왔던 칸"을 "열쇠 들고" 다시 못 가서 오답
 *  - 상태 수 = 칸 수 × 추가 정보 경우의 수 → 이게 너무 크면 다른 방법
 *
 * [함정]
 *  - BFS 방문 표시는 큐에 "넣을 때" (꺼낼 때 하면 같은 상태가 여러 번 들어감)
 *  - DFS 백트래킹은 "방문 표시 → 재귀 → 표시 해제" 짝 맞추기 (모든 경로를 볼 때만 해제)
 *  - 재귀 DFS 는 깊이 1 만 이상이면 스택 오버플로 → 반복문 DFS 나 BFS 로
 *  - 비용이 다른 간선에 BFS 를 쓰면 "간선 수가 적은 길"을 찾을 뿐, 싼 길이 아님 (예제 9)
 */

// ============================================================
// 예제 1. 선택 트리 DFS - 숫자마다 + / - 를 붙여 target 만들기 (타겟 넘버 축소판)
// ============================================================
// 각 숫자에서 두 갈래 → 깊이 n 의 트리 (2ⁿ 개 잎). "그래프"가 따로 없어도 DFS 는 결정의 트리를 돈다
function countWays(numbers, target) {
    const dfs = (i, sum) => {
        if (i === numbers.length) return sum === target ? 1 : 0;
        return dfs(i + 1, sum + numbers[i]) + dfs(i + 1, sum - numbers[i]);
    };
    return dfs(0, 0);
}
console.log(countWays([1, 1, 1], 1));
// 3   ← +1+1-1, +1-1+1, -1+1+1

// ============================================================
// 예제 2. 다중 시작점 BFS - 여러 곳에서 동시에 퍼지기
// ============================================================
// 시작점을 "모두" 처음 큐에 넣으면, 각 칸까지 "가장 가까운 시작점"과의 거리가 한 번에 나옴
function distFromAll(grid) {
    const R = grid.length, C = grid[0].length;
    const dist = Array.from({ length: R }, () => Array(C).fill(-1));
    const queue = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (grid[r][c] === "S") { dist[r][c] = 0; queue.push([r, c]); } // 시작점 전부
    }
    for (let head = 0; head < queue.length; head++) {
        const [r, c] = queue[head];
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || dist[nr][nc] !== -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            queue.push([nr, nc]);
        }
    }
    return dist;
}
console.log(distFromAll(["S..", "...", "..S"]));
// [[0, 1, 2], [1, 2, 1], [2, 1, 0]]   ← 시작점마다 BFS 를 따로 돌리는 것보다 훨씬 빠름

// ============================================================
// 예제 3. 숨겨진 그래프 BFS - 숫자 자체가 노드 (x → x + 1, x → x × 2)
// ============================================================
function minOps(start, goal) {
    const dist = new Map([[start, 0]]);
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
        const x = queue[head];
        if (x === goal) return dist.get(x);
        for (const next of [x + 1, x * 2]) {
            if (next > goal || dist.has(next)) continue; // goal 보다 커지면 되돌아올 수 없음 → 버림
            dist.set(next, dist.get(x) + 1);
            queue.push(next);
        }
    }
    return -1;
}
console.log(minOps(2, 9), minOps(3, 2));
// 3 -1   ← 2 → 4 → 8 → 9 / 줄이는 연산이 없음

// ============================================================
// 예제 4. 상태를 늘린 BFS - 열쇠(K)를 주워야 문(D)을 지날 수 있는 통로
// ============================================================
// 같은 칸이라도 "열쇠 없이 온 것"과 "열쇠 들고 온 것"은 다른 상태 → visited[칸][열쇠]
function escape(corridor) {
    const n = corridor.length;
    const start = corridor.indexOf("S");
    const visited = Array.from({ length: n }, () => [false, false]);
    visited[start][0] = true;
    const queue = [[start, 0, 0]]; // [위치, 열쇠 있나(0/1), 이동 횟수]
    for (let head = 0; head < queue.length; head++) {
        const [pos, key, moves] = queue[head];
        if (corridor[pos] === "E") return moves;
        for (const next of [pos - 1, pos + 1]) {
            if (next < 0 || next >= n) continue;
            if (corridor[next] === "D" && key === 0) continue;    // 열쇠 없으면 문 통과 불가
            const nextKey = corridor[next] === "K" ? 1 : key;      // 열쇠 줍기
            if (visited[next][nextKey]) continue;
            visited[next][nextKey] = true;
            queue.push([next, nextKey, moves + 1]);
        }
    }
    return -1;
}
console.log(escape("K.S.D.E"), escape("..S.D.E"));
// 8 -1   ← 왼쪽 K 까지 2 칸 + 되돌아 E 까지 6 칸 / 열쇠가 없으면 문을 못 지남
//           (visited[칸] 하나만 쓰면 첫 번째도 K 에서 되돌아오는 길이 이미 방문이라 막혀서 -1)

// ============================================================
// 예제 5. DFS 백트래킹 - 1 에서 4 까지 가는 모든 경로
// ============================================================
function allPaths(edges, from, to) {
    const graph = {};
    for (const [a, b] of edges) (graph[a] ??= []).push(b);
    const result = [];
    const path = [from];
    const onPath = new Set([from]);
    const dfs = node => {
        if (node === to) { result.push([...path]); return; }
        for (const next of graph[node] ?? []) {
            if (onPath.has(next)) continue;      // 같은 경로에서 다시 방문 X (사이클 방지)
            onPath.add(next); path.push(next);   // 고르기
            dfs(next);
            onPath.delete(next); path.pop();     // 되돌리기 → 다른 경로에서는 또 지나갈 수 있음
        }
    };
    dfs(from);
    return result;
}
console.log(allPaths([[1, 2], [1, 3], [2, 4], [3, 4], [2, 3]], 1, 4));
// [[1, 2, 4], [1, 2, 3, 4], [1, 3, 4]]   ← 최단 경로 BFS 와 달리 visited 를 "풀어 줌"

// ============================================================
// 예제 6. 트리 DFS 후위 순회 - 서브트리 크기 (자식들 결과를 모아 부모에게)
// ============================================================
function subtreeSizes(n, edges, root = 1) {
    const tree = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of edges) { tree[a].push(b); tree[b].push(a); }
    const size = Array(n + 1).fill(0);
    const dfs = (node, parent) => {
        size[node] = 1;                                  // 나 자신
        for (const child of tree[node]) {
            if (child === parent) continue;              // 부모로 되돌아가지 않기 (트리라 visited 대신)
            dfs(child, node);
            size[node] += size[child];                   // 자식 결과를 "다녀온 뒤에" 더함 = 후위
        }
    };
    dfs(root, 0);
    return size.slice(1);
}
console.log(subtreeSizes(5, [[1, 2], [1, 3], [2, 4], [2, 5]]));
// [5, 3, 1, 1, 1]   ← 2 번 아래에는 {2, 4, 5}. 간선 하나를 끊으면 생기는 두 덩어리 크기 = size, n - size

// ============================================================
// 예제 7. 위상 정렬 - 선수 과목 순서 (진입 차수가 0 인 것부터 BFS)
// ============================================================
function topoSort(n, edges) {          // [a, b] = a 를 먼저 들어야 b
    const graph = Array.from({ length: n + 1 }, () => []);
    const indeg = Array(n + 1).fill(0);
    for (const [a, b] of edges) { graph[a].push(b); indeg[b]++; }
    const queue = [];
    for (let v = 1; v <= n; v++) if (indeg[v] === 0) queue.push(v);
    for (let head = 0; head < queue.length; head++) {
        for (const next of graph[queue[head]]) {
            if (--indeg[next] === 0) queue.push(next);   // 선수 과목을 다 들었으면 이제 가능
        }
    }
    return queue.length === n ? queue : null;            // 다 못 넣었으면 사이클
}
console.log(topoSort(4, [[1, 2], [1, 3], [3, 4], [2, 4]]), topoSort(3, [[1, 2], [2, 3], [3, 1]]));
// [1, 2, 3, 4] null   ← 1 → 2 → 3 → 1 은 서로가 선수 과목이라 시작 불가

// ============================================================
// 예제 8. 이분 그래프 판별 - 이웃끼리 다른 색으로 칠할 수 있나 (BFS 2 색)
// ============================================================
function isBipartite(n, edges) {
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const color = Array(n + 1).fill(-1);
    for (let s = 1; s <= n; s++) {                        // 떨어진 덩어리마다
        if (color[s] !== -1) continue;
        color[s] = 0;
        const queue = [s];
        for (let head = 0; head < queue.length; head++) {
            const v = queue[head];
            for (const next of graph[v]) {
                if (color[next] === -1) { color[next] = 1 - color[v]; queue.push(next); }
                else if (color[next] === color[v]) return false; // 이웃이 같은 색 → 실패
            }
        }
    }
    return true;
}
console.log(isBipartite(4, [[1, 2], [2, 3], [3, 4], [4, 1]]), isBipartite(3, [[1, 2], [2, 3], [3, 1]]));
// true false   ← 사각형은 번갈아 칠하기 가능 / 삼각형(홀수 사이클)은 불가

// ============================================================
// 예제 9. 함정 - 간선 비용이 다르면 BFS 가 아니라 다익스트라
// ============================================================
// 다익스트라: "지금까지 확정 안 된 노드 중 가장 가까운 것"을 하나씩 확정
// (노드가 적으면 아래처럼 매번 훑어도 O(V²). 노드가 많으면 힙 → 02_ds/ds_heap.js, 23_graph/Lv2_배달.js)
function dijkstra(n, edges, start) {
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [a, b, w] of edges) { graph[a].push([b, w]); graph[b].push([a, w]); }
    const dist = Array(n + 1).fill(Infinity);
    const done = Array(n + 1).fill(false);
    dist[start] = 0;
    for (let k = 0; k < n; k++) {
        let v = -1;
        for (let i = 1; i <= n; i++) if (!done[i] && (v === -1 || dist[i] < dist[v])) v = i;
        if (dist[v] === Infinity) break;
        done[v] = true;
        for (const [next, w] of graph[v]) dist[next] = Math.min(dist[next], dist[v] + w);
    }
    return dist.slice(1);
}
console.log(dijkstra(3, [[1, 2, 10], [1, 3, 1], [3, 2, 1]], 1));
// [0, 2, 1]   ← BFS 는 1 → 2 직행(간선 1 개, 비용 10)을 먼저 찾지만, 1 → 3 → 2 (비용 2) 가 더 쌈
