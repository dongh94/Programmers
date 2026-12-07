/**
 * [프로그래머스 Lv.3] 이중우선순위큐  (코딩테스트 고득점 Kit - 힙)
 * 관련 개념 : ../../02_ds/ds_heap.js (최소 힙 + 최대 힙 두 개)
 *             ../../01_basic/basic_hashmap.js (값별 남은 개수 Map - "지연 삭제")
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "이중우선순위큐" 검색
 *
 * [문제 요약]
 *  - 명령어 배열 operations 를 차례로 실행
 *    "I 숫자" → 숫자 삽입 / "D 1" → 최댓값 삭제 / "D -1" → 최솟값 삭제
 *  - 비어 있을 때 삭제 명령은 무시
 *  - 끝난 뒤 비어 있으면 [0, 0], 아니면 [최댓값, 최솟값] 반환
 *
 * [입출력 예]
 *  operations                                                              return
 *  ["I 16", "I -5643", "D -1", "D 1", "D 1", "I 123", "D -1"]              [0, 0]
 *  ["I -45", "I 653", "D 1", "I -642", "I 45", "I 97", "D 1", "D -1", "I 333"]
 *                                                                          [333, -45]
 *
 * [풀이 아이디어]
 *  - 힙 하나로는 한쪽 끝만 빠르게 꺼낼 수 있음 → 최소 힙, 최대 힙 두 개에 똑같이 넣는다
 *  - 문제: 최대 힙에서 지운 값이 최소 힙에는 아직 남아 있음
 *    → "지연 삭제": Map 에 값별 "실제로 살아있는 개수"를 기록해 두고,
 *      꺼낼 때 개수가 0 인 값(이미 다른 힙에서 지워진 값)은 버리고 다시 꺼낸다
 *  1. I x  : 두 힙에 push, alive[x]++, size++
 *  2. D 1  : 최대 힙에서 살아있는 값이 나올 때까지 pop → alive--, size--
 *     D -1 : 최소 힙에서 같은 방식
 *  3. 끝나면 size 가 0 이면 [0, 0], 아니면 두 힙에서 살아있는 꼭대기 값
 *
 * [다른 방법이 더 쉬운 경우]
 *  - 이 문제는 명령어 수가 작아서 배열 + sort 로도 통과함 (아래 [다른 풀이])
 *  - 하지만 "양쪽 끝을 다 꺼내야 하는 힙" 은 두 힙 + 지연 삭제가 정석
 *
 * [시간복잡도] O(m log m) (m = 명령어 수)
 */

function solution(operations) {
    const minHeap = new Heap((a, b) => a - b);
    const maxHeap = new Heap((a, b) => b - a);
    const alive = new Map(); // 값 → 아직 큐에 남아 있는 개수
    let size = 0;

    // 살아있는 값이 나올 때까지 꺼내기 (이미 지워진 값은 버림)
    const popAlive = heap => {
        while (heap.size() > 0) {
            const v = heap.pop();
            if (alive.get(v) > 0) {
                alive.set(v, alive.get(v) - 1);
                return v;
            }
        }
    };
    // 살아있는 꼭대기 값 보기 (죽은 값은 치우고)
    const peekAlive = heap => {
        while (heap.size() > 0 && !(alive.get(heap.peek()) > 0)) heap.pop();
        return heap.peek();
    };

    for (const op of operations) {
        const [cmd, numStr] = op.split(" ");
        const num = Number(numStr);

        if (cmd === "I") {
            minHeap.push(num);
            maxHeap.push(num);
            alive.set(num, (alive.get(num) || 0) + 1);
            size++;
        } else if (size > 0) {          // 비어 있으면 삭제 무시
            popAlive(num === 1 ? maxHeap : minHeap);
            size--;
        }
    }

    if (size === 0) return [0, 0];
    return [peekAlive(maxHeap), peekAlive(minHeap)];
}

// [다른 풀이] 배열 + 정렬 (명령어가 적을 때만)
// function solution(operations) {
//     const q = [];
//     for (const op of operations) {
//         const [cmd, n] = op.split(" ");
//         if (cmd === "I") { q.push(Number(n)); q.sort((a, b) => a - b); }
//         else if (q.length) n === "1" ? q.pop() : q.shift();
//     }
//     return q.length ? [q[q.length - 1], q[0]] : [0, 0];
// }

// ---------- 힙 (../../02_ds/ds_heap.js 와 같은 코드 - 제출할 땐 이 클래스까지 같이 붙여넣기) ----------
class Heap {
    constructor(compare = (a, b) => a - b) {
        this.data = [];
        this.compare = compare;
    }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(value) {
        this.data.push(value);
        let i = this.data.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.compare(this.data[i], this.data[parent]) >= 0) break;
            [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
            i = parent;
        }
    }
    pop() {
        if (this.data.length === 0) return undefined;
        const top = this.data[0];
        const last = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = last;
            let i = 0;
            const n = this.data.length;
            while (true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;
                let best = i;
                if (left < n && this.compare(this.data[left], this.data[best]) < 0) best = left;
                if (right < n && this.compare(this.data[right], this.data[best]) < 0) best = right;
                if (best === i) break;
                [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                i = best;
            }
        }
        return top;
    }
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["I 16", "I -5643", "D -1", "D 1", "D 1", "I 123", "D -1"]], expected: [0, 0] },
    {
        input: [["I -45", "I 653", "D 1", "I -642", "I 45", "I 97", "D 1", "D -1", "I 333"]],
        expected: [333, -45],
    },
    { input: [["I 5", "I 5", "D 1", "D -1"]], expected: [0, 0] },
    { input: [["I 5", "I 5", "D 1"]], expected: [5, 5] },
]);
