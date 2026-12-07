/**
 * [프로그래머스 Lv.2] 더 맵게  (코딩테스트 고득점 Kit - 힙)
 * 관련 개념 : ../../02_ds/ds_heap.js (예제 8 - 가장 작은 두 개 꺼내서 섞고 다시 넣기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "더 맵게" 검색
 *
 * [문제 요약]
 *  - 음식들의 스코빌 지수 배열 scoville, 목표 K
 *  - 가장 덜 매운 음식 + (두 번째로 덜 매운 음식 × 2) 로 새 음식 하나를 만든다
 *  - 모든 음식이 K 이상이 될 때까지 섞어야 하는 최소 횟수 반환
 *  - 음식이 하나 남았는데도 K 미만이면 불가능 → -1
 *  - scoville 길이 최대 1,000,000
 *
 * [입출력 예]
 *  scoville                  K    return
 *  [1, 2, 3, 9, 10, 12]      7    2
 *    1 + 2*2 = 5  → [3, 5, 9, 10, 12]
 *    3 + 5*2 = 13 → [9, 10, 12, 13]  ← 전부 7 이상, 2 번
 *
 * [풀이 아이디어]
 *  1. 전부 최소 힙에 넣는다
 *  2. 가장 작은 값(peek)이 K 이상이 될 때까지 반복:
 *     - 남은 게 1 개뿐이면 더 못 섞음 → -1
 *     - 두 개 pop → 섞은 값 push → 횟수 + 1
 *
 * [왜 이 방법?]
 *  - 섞을 때마다 sort 하면 O(n² log n) → 100만 개에서 확실히 시간초과
 *  - 힙은 섞기 한 번이 O(log n)
 *
 * [시간복잡도] O(n log n)
 */

function solution(scoville, K) {
    // 1. 최소 힙 만들기
    const heap = new Heap();
    for (const s of scoville) heap.push(s);

    let count = 0;
    // 2. 가장 덜 매운 게 K 미만인 동안 계속 섞기
    while (heap.peek() < K) {
        if (heap.size() < 2) return -1; // 섞을 재료가 없음

        const first = heap.pop();   // 가장 덜 매운
        const second = heap.pop();  // 두 번째로 덜 매운
        heap.push(first + second * 2);
        count++;
    }
    return count;
}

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
    { input: [[1, 2, 3, 9, 10, 12], 7], expected: 2 },
    { input: [[1, 1], 100], expected: -1 },
    { input: [[10, 20], 5], expected: 0 },
]);
