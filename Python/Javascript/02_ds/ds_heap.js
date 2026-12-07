/**
 * 힙 (Heap) = 우선순위 큐 (Priority Queue)
 * ------------------------------------------------------------
 * 한 줄 요약 : 값을 계속 넣고 빼면서도 "지금 가장 작은(큰) 값"을 빠르게 꺼내는 자료구조
 * 주요 연산  : push(v) → 넣기     O(log n)
 *              pop()   → 가장 우선인 값 꺼내기 O(log n)
 *              peek()  → 가장 우선인 값 보기 (안 꺼냄) O(1)
 *              size()  → 개수 O(1)
 *
 * ★ JS 에는 힙이 내장되어 있지 않음 (파이썬 heapq, 자바 PriorityQueue 같은 게 없음)
 *   → 아래 Heap 클래스를 이해하고, 코테에서는 통째로 복사해서 쓴다
 *
 * [언제 쓰나] - 문제에서 이런 신호가 보이면 힙
 *  - "가장 작은 두 개를 꺼내 섞어서 다시 넣는다"         (값이 계속 바뀌면서 최솟값 반복)
 *  - "매번 가장 큰 값을 1 줄인다"                          (최댓값 반복)
 *  - "실행 시간이 짧은 작업부터 처리"                      (스케줄링)
 *  - "상위 k 개만 유지"                                    (크기 k 짜리 최소 힙)
 *  - 최단 경로(다익스트라) - "지금까지 가장 가까운 노드부터"
 *
 * [이럴 땐 다른 방법]
 *  - 최솟값을 딱 한 번만 구함            → Math.min / reduce  O(n)
 *  - 값 추가 없이 정렬된 순서로 한 번 돎 → sort 한 번         O(n log n)
 *  - 들어온 순서대로 꺼냄                → 큐 (01_basic/basic_push_pop.js)
 *
 * [왜 sort 로는 안 되나?]
 *  - 값을 넣을 때마다 sort 하면 매번 O(n log n) → 전체 O(n² log n) → 시간초과
 *  - 힙은 넣기/빼기가 O(log n) → 전체 O(n log n)
 *
 * [함정]
 *  - 힙 내부 배열은 "정렬된 상태가 아님". data[0] 만 최솟값이 보장됨
 *    (data[1] 이 두 번째로 작은 값이라는 보장 없음 → 두 번째 값은 pop 한 번 하고 peek)
 *  - 비교함수 방향: (a, b) => a - b 는 최소 힙, (a, b) => b - a 는 최대 힙 (sort 와 같은 규칙)
 *  - 빈 힙에서 pop / peek → undefined. 꺼내기 전에 size() 확인
 */

// ============================================================
// 구현
// ============================================================
//
// 힙은 "완전 이진 트리"를 배열 하나로 표현한다. 인덱스 공식만 외우면 됨:
//   부모 = Math.floor((i - 1) / 2)
//   왼쪽 자식 = 2 * i + 1
//   오른쪽 자식 = 2 * i + 2
//
//   배열 [1, 3, 2, 7, 4]  ←→  트리       1
//                                       /   \
//                                      3     2
//                                     / \
//                                    7   4
//   규칙: 부모는 항상 자식보다 작다(최소 힙). 형제끼리는 순서 상관없음.

class Heap {
    // compare(a, b) < 0 이면 a 가 더 우선 (위로 감). 기본은 최소 힙
    constructor(compare = (a, b) => a - b) {
        this.data = [];
        this.compare = compare;
    }

    size() {
        return this.data.length;
    }

    peek() {
        return this.data[0];
    }

    // 넣기: 맨 끝에 붙이고 → 부모보다 우선이면 계속 위로 올림 (bubble up)
    push(value) {
        this.data.push(value);
        let i = this.data.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.compare(this.data[i], this.data[parent]) >= 0) break; // 부모가 이미 우선이면 멈춤
            [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
            i = parent;
        }
    }

    // 빼기: 루트를 꺼내고 → 맨 끝 값을 루트로 옮긴 뒤 → 자식 중 더 우선인 쪽과 계속 바꾸며 내림 (bubble down)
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
                if (best === i) break; // 자식들보다 우선이면 제자리
                [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                i = best;
            }
        }
        return top;
    }
}

// ============================================================
// 사용 예제
// ============================================================

// 1. 최소 힙 - 아무 순서로 넣어도 작은 것부터 나옴
const minHeap = new Heap();
[5, 1, 8, 3, 2].forEach(v => minHeap.push(v));
console.log(minHeap.peek(), minHeap.size());
// 1 5
const out1 = [];
while (minHeap.size() > 0) out1.push(minHeap.pop());
console.log(out1);
// [1, 2, 3, 5, 8]

// 2. 최대 힙 - 비교함수만 반대로
const maxHeap = new Heap((a, b) => b - a);
[5, 1, 8, 3, 2].forEach(v => maxHeap.push(v));
console.log(maxHeap.pop(), maxHeap.pop());
// 8 5

// 3. 내부 배열은 정렬된 상태가 아님 (루트만 보장)
const h = new Heap();
[4, 7, 1, 9, 2, 3].forEach(v => h.push(v));
console.log(h.data);
// [1, 2, 3, 9, 7, 4]  ← 뒤쪽 9, 7, 4 를 보면 정렬된 배열이 아님. 맨 앞(최솟값)만 보장

// 4. 넣고 빼기를 섞어도 항상 "현재" 최솟값
const mix = new Heap();
mix.push(10);
mix.push(4);
console.log(mix.pop());
// 4
mix.push(1);
mix.push(7);
console.log(mix.pop(), mix.pop(), mix.pop());
// 1 7 10

// 5. 객체/배열 힙 - 작업 시간이 짧은 순, 같으면 요청 시각이 빠른 순
const jobs = new Heap((a, b) => a.duration - b.duration || a.requestAt - b.requestAt);
jobs.push({ name: "A", requestAt: 0, duration: 3 });
jobs.push({ name: "B", requestAt: 2, duration: 1 });
jobs.push({ name: "C", requestAt: 1, duration: 1 });
console.log(jobs.pop().name, jobs.pop().name, jobs.pop().name);
// C B A

// 6. [값, 인덱스] 튜플 힙 - 값이 같으면 인덱스가 작은 것 먼저
const tuple = new Heap((a, b) => a[0] - b[0] || a[1] - b[1]);
[[3, 0], [1, 1], [3, 2], [1, 3]].forEach(t => tuple.push(t));
console.log(tuple.pop(), tuple.pop(), tuple.pop());
// [1, 1] [1, 3] [3, 0]

// 7. 상위 k 개 유지 - 크기 k 짜리 "최소" 힙
//    새 값을 넣고 k 개를 넘으면 가장 작은 걸 버린다 → 남는 건 큰 값 k 개, peek() 은 그중 k 번째로 큰 값
function topK(nums, k) {
    const heap = new Heap();
    for (const v of nums) {
        heap.push(v);
        if (heap.size() > k) heap.pop();
    }
    return heap;
}
const top3 = topK([5, 1, 9, 3, 7, 6], 3);
console.log(top3.peek(), [...top3.data].sort((a, b) => b - a));
// 6 [9, 7, 6]  ← 3번째로 큰 값 = 6

// 8. 두 개 꺼내서 합친 뒤 다시 넣기 (더 맵게 / 카드 합치기 유형)
//    가장 작은 두 수를 꺼내 더하고, 그 합을 비용으로 누적한 뒤 다시 넣기 - 하나 남을 때까지
const cards = new Heap();
[10, 20, 40].forEach(v => cards.push(v));
let cost = 0;
while (cards.size() > 1) {
    const merged = cards.pop() + cards.pop();
    cost += merged;
    cards.push(merged);
}
console.log(cost);
// 100  ← (10 + 20) = 30, (30 + 40) = 70 → 30 + 70

// 9. 빈 힙
console.log(new Heap().pop(), new Heap().peek());
// undefined undefined

// [비교] 정렬로 같은 결과를 내려면 매번 sort → 느림
//   arr.push(v); arr.sort((a, b) => a - b); arr.shift();   ← 한 번에 O(n log n) + O(n)
//   heap.push(v); heap.pop();                              ← 한 번에 O(log n)
//   값이 수십만 번 들어오면 차이가 시간초과 / 통과를 가른다

module.exports = { Heap };
