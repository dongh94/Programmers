/**
 * Array.prototype.push / pop / shift / unshift  (스택 & 큐)
 * ------------------------------------------------------------
 * 한 줄 요약 : 배열 끝(push/pop) 또는 앞(shift/unshift)에서 넣고 빼기 - 원본 변경
 * 시그니처   : arr.push(...items)    → 새 길이       (끝에 추가)
 *              arr.pop()             → 꺼낸 요소     (끝에서 제거)
 *              arr.unshift(...items) → 새 길이       (앞에 추가)
 *              arr.shift()           → 꺼낸 요소     (앞에서 제거)
 * 시간복잡도 : push / pop     O(1)
 *              shift / unshift O(n) ← 나머지 요소를 전부 한 칸씩 옮김
 *
 * [언제 쓰나]
 *  - 스택(LIFO): push + pop → 괄호 검사, 직전 값 비교, 되돌리기, DFS
 *  - 큐(FIFO)  : push + shift → BFS, 순서대로 처리 (단, 입력이 크면 아래 포인터 방식)
 *
 * [이럴 땐 다른 방법]
 *  - 큐에 요소가 수만 개 이상 → shift 대신 head 포인터 (아래 예제 5)
 *  - 원본을 유지해야 함       → [...arr, x] / arr.slice(1)
 *
 * [함정]
 *  - push 의 반환값은 배열이 아니라 "새 길이"
 *  - 빈 배열에서 pop / shift → 에러가 아니라 undefined
 */

// 1. 스택 - 마지막에 넣은 게 먼저 나옴
const stack = [];
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.pop(), stack);
// 3 [1, 2]

// 2. 스택의 맨 위 확인 (꺼내지 않고 보기)
console.log(stack.at(-1), stack[stack.length - 1]);
// 2 2

// 3. 큐 - 먼저 넣은 게 먼저 나옴
const queue = [1, 2, 3];
queue.push(4);
console.log(queue.shift(), queue);
// 1 [2, 3, 4]

// 4. 스택 활용 - 올바른 괄호 판별
function isValid(s) {
    const st = [];
    for (const c of s) {
        if (c === "(") st.push(c);
        else {
            if (st.length === 0) return false; // 닫을 짝이 없음
            st.pop();
        }
    }
    return st.length === 0; // 남은 여는 괄호가 없어야 함
}
console.log(isValid("(())()"), isValid("())("));
// true false

// 5. 큐를 빠르게 - shift 대신 head 포인터 (BFS 에서 자주 씀)
//    그래프: 1 → 2, 3 / 2 → 4
const graph = { 1: [2, 3], 2: [4], 3: [], 4: [] };
const q = [1];
const visited = new Set([1]);
let head = 0;
while (head < q.length) {
    const cur = q[head++]; // shift() 대신 O(1)
    for (const next of graph[cur]) {
        if (!visited.has(next)) {
            visited.add(next);
            q.push(next);
        }
    }
}
console.log(q);
// [1, 2, 3, 4]  ← 방문 순서

// 6. 앞에 추가 (unshift) - O(n) 이므로 반복문 안에서 많이 쓰면 느림
const d = [2, 3];
d.unshift(0, 1);
console.log(d);
// [0, 1, 2, 3]

// 7. 스택 활용 - 연속된 같은 문자 제거 ("baabaa" → "bb" → "" )
function removePairs(s) {
    const st = [];
    for (const c of s) {
        if (st.at(-1) === c) st.pop();
        else st.push(c);
    }
    return st.join("");
}
console.log(removePairs("baabaa"), removePairs("cdcd"));
// "" "cdcd"

// [함정 1] push 의 반환값은 길이
const len = [].push(5);
console.log(len);
// 1

// [함정 2] 빈 배열에서 꺼내면 undefined
console.log([].pop(), [].shift());
// undefined undefined
