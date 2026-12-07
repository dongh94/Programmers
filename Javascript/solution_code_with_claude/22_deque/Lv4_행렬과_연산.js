/**
 * [프로그래머스 Lv.4] 행렬과 연산  (2022 KAKAO TECH INTERNSHIP) ★ 도전 문제
 * 관련 개념 : ../../02_ds/ds_deque.js (덱 안에 덱 넣기, 양 끝 pushFront/popBack)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "행렬과 연산" 검색
 *
 * [문제 요약]
 *  - r × c 행렬 rc (r, c ≥ 2)에 연산을 차례로 적용한 결과 행렬을 반환
 *  - "ShiftRow" : 모든 행을 한 칸 아래로 (마지막 행은 맨 위로)
 *  - "Rotate"   : 바깥 테두리 원소들을 시계 방향으로 한 칸씩 회전
 *  - 원소 수(r × c)와 연산 수가 각각 최대 100,000
 *    → 연산마다 행렬 전체를 옮기면 최대 100,000 × 100,000 → 시간초과
 *
 * [입출력 예]
 *  rc                                  operations               result
 *  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]   ["Rotate", "ShiftRow"]   [[8, 9, 6], [4, 1, 2], [7, 5, 3]]
 *    Rotate   → [[4, 1, 2], [7, 5, 3], [8, 9, 6]]
 *    ShiftRow → [[8, 9, 6], [4, 1, 2], [7, 5, 3]]
 *
 * [풀이 아이디어] - 행렬을 세 조각의 덱으로 나눈다
 *
 *     left   middle(행마다 덱)   right
 *      1   |   2               |   3
 *      4   |   5               |   6
 *      7   |   8               |   9
 *
 *  - left  : 첫 번째 열 (덱)
 *  - right : 마지막 열 (덱)
 *  - middle: 행마다 "가운데 부분"을 담은 덱들의 덱
 *
 *  ShiftRow (마지막 행을 맨 위로) → 세 덱 모두 popBack 한 걸 pushFront   O(1)
 *  Rotate (테두리 시계 방향) → 네 모서리에서 값 하나씩만 옮기면 됨         O(1)
 *    1) 왼쪽 열 맨 위   → 첫 행 가운데의 맨 앞     (위쪽 줄이 오른쪽으로 밀림)
 *    2) 첫 행 가운데 맨 뒤 → 오른쪽 열 맨 위       (오른쪽 열이 아래로 밀림)
 *    3) 오른쪽 열 맨 아래 → 마지막 행 가운데 맨 뒤 (아래쪽 줄이 왼쪽으로 밀림)
 *    4) 마지막 행 가운데 맨 앞 → 왼쪽 열 맨 아래   (왼쪽 열이 위로 밀림)
 *  마지막에 세 조각을 다시 행렬로 합친다
 *
 * [함정]
 *  - c = 2 이면 가운데가 비어 있음 → 1) 에서 넣은 값이 2) 에서 바로 빠지므로 그대로 동작
 *  - Rotate 네 단계의 순서가 바뀌면 값이 꼬임 → 모서리 값을 "옮기기 전에" 꺼내는 순서대로
 *
 * [시간복잡도] O(r × c + 연산 수)
 */

function solution(rc, operations) {
    const rows = rc.length;
    const cols = rc[0].length;

    // 행렬 → 세 조각
    const left = new Deque(rc.map(row => row[0]));
    const right = new Deque(rc.map(row => row[cols - 1]));
    const middle = new Deque(rc.map(row => new Deque(row.slice(1, cols - 1))));

    for (const op of operations) {
        if (op === "ShiftRow") {
            // 마지막 행을 맨 위로
            left.pushFront(left.popBack());
            right.pushFront(right.popBack());
            middle.pushFront(middle.popBack());
        } else {
            // Rotate: 테두리를 시계 방향으로 한 칸
            const top = middle.peekFront();
            const bottom = middle.peekBack();
            top.pushFront(left.popFront());     // 1) 왼쪽 열 맨 위 → 첫 행 가운데 앞
            right.pushFront(top.popBack());     // 2) 첫 행 가운데 뒤 → 오른쪽 열 맨 위
            bottom.pushBack(right.popBack());   // 3) 오른쪽 열 맨 아래 → 마지막 행 가운데 뒤
            left.pushBack(bottom.popFront());   // 4) 마지막 행 가운데 앞 → 왼쪽 열 맨 아래
        }
    }

    // 세 조각 → 행렬
    const answer = [];
    for (let i = 0; i < rows; i++) {
        answer.push([left.get(i), ...middle.get(i).toArray(), right.get(i)]);
    }
    return answer;
}

// ---------- 덱 (../../02_ds/ds_deque.js 와 같은 코드 - 제출할 땐 이 클래스까지 같이 붙여넣기) ----------
class Deque {
    constructor(iterable = []) {
        this.items = {};
        this.head = 0;
        this.tail = 0;
        for (const v of iterable) this.pushBack(v);
    }
    size() { return this.tail - this.head; }
    isEmpty() { return this.size() === 0; }
    pushBack(value) { this.items[this.tail] = value; this.tail++; }
    pushFront(value) { this.head--; this.items[this.head] = value; }
    popFront() {
        if (this.isEmpty()) return undefined;
        const value = this.items[this.head];
        delete this.items[this.head];
        this.head++;
        return value;
    }
    popBack() {
        if (this.isEmpty()) return undefined;
        this.tail--;
        const value = this.items[this.tail];
        delete this.items[this.tail];
        return value;
    }
    peekFront() { return this.isEmpty() ? undefined : this.items[this.head]; }
    peekBack() { return this.isEmpty() ? undefined : this.items[this.tail - 1]; }
    get(i) { return i >= 0 && i < this.size() ? this.items[this.head + i] : undefined; }
    toArray() {
        const result = [];
        for (let i = this.head; i < this.tail; i++) result.push(this.items[i]);
        return result;
    }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], ["Rotate", "ShiftRow"]],
        expected: [[8, 9, 6], [4, 1, 2], [7, 5, 3]],
    },
    {
        input: [[[1, 2], [3, 4]], ["Rotate"]],
        expected: [[3, 1], [4, 2]],
    },
]);

// [추가 검증] 행렬을 직접 돌리는 느린 풀이와 랜덤 입력으로 결과 비교
function slowSolution(rc, operations) {
    let m = rc.map(row => [...row]);
    const r = m.length, c = m[0].length;
    for (const op of operations) {
        if (op === "ShiftRow") {
            m = [m[r - 1], ...m.slice(0, r - 1)];
        } else {
            // 테두리를 시계 방향 순서로 꺼내서, 한 칸 밀어 다시 넣기
            const pos = [];
            for (let j = 0; j < c; j++) pos.push([0, j]);
            for (let i = 1; i < r; i++) pos.push([i, c - 1]);
            for (let j = c - 2; j >= 0; j--) pos.push([r - 1, j]);
            for (let i = r - 2; i >= 1; i--) pos.push([i, 0]);
            const vals = pos.map(([i, j]) => m[i][j]);
            vals.unshift(vals.pop());
            pos.forEach(([i, j], k) => { m[i][j] = vals[k]; });
        }
    }
    return m;
}
let same = 0;
for (let t = 0; t < 300; t++) {
    const r = 2 + Math.floor(Math.random() * 4);
    const c = 2 + Math.floor(Math.random() * 4);
    const rc = Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => i * c + j));
    const ops = Array.from({ length: 1 + Math.floor(Math.random() * 10) }, () =>
        Math.random() < 0.5 ? "Rotate" : "ShiftRow"
    );
    if (JSON.stringify(solution(rc, ops)) === JSON.stringify(slowSolution(rc, ops))) same++;
}
console.log(`랜덤 비교 (느린 풀이와 결과 비교): ${same}/300 통과`);
if (same !== 300) process.exitCode = 1;
