/**
 * 덱 (Deque, Double-Ended Queue)
 * ------------------------------------------------------------
 * 한 줄 요약 : 앞과 뒤 "양쪽 끝"에서 넣고 빼기가 모두 O(1) 인 자료구조
 * 주요 연산  : pushBack(v) / popBack()     → 뒤에서 넣기 / 빼기   O(1)
 *              pushFront(v) / popFront()   → 앞에서 넣기 / 빼기   O(1)
 *              peekFront() / peekBack()    → 양 끝 보기 (안 꺼냄) O(1)
 *              get(i) / size() / toArray()
 *
 * ★ JS 에는 덱이 내장되어 있지 않음 (파이썬 collections.deque 같은 게 없음)
 *   배열로 흉내 내면: push / pop 은 O(1) 이지만 shift / unshift 는 O(n)
 *   → 앞쪽 연산이 많고 데이터가 크면 아래 Deque 클래스를 쓴다
 *
 * [언제 쓰나] - 문제에서 이런 신호가 보이면 덱
 *  - "맨 앞을 꺼내서 맨 뒤로 보낸다" (회전, 순서대로 돌기)      → popFront + pushBack
 *  - 큐인데 데이터가 수만 개 이상 (BFS, 시뮬레이션)             → shift 대신 popFront
 *  - 양쪽 끝을 둘 다 다뤄야 함 (회문 검사, 양 끝 비교)
 *  - 구간을 한 칸씩 밀면서 최댓값/최솟값 유지 (슬라이딩 윈도우) → 단조 덱 (예제 7)
 *
 * [이럴 땐 다른 방법]
 *  - 앞에서 "꺼내기만" 하는 큐          → 배열 + head 포인터가 더 간단 (01_basic/basic_push_pop.js 예제 5)
 *  - 뒤에서만 넣고 빼는 스택            → 그냥 배열 push / pop
 *  - 데이터가 작음 (수천 개 이하)       → 배열 shift / unshift 도 충분히 통과
 *  - 가장 작은/큰 값을 꺼내야 함        → 덱이 아니라 힙 (02_ds/ds_heap.js)
 *
 * [함정]
 *  - 큰 입력에서 배열 shift() 를 반복하면 O(n²) → 시간초과의 흔한 원인
 *  - 덱은 "양 끝"만 빠름. 중간 삽입/삭제는 여전히 느림
 *  - 빈 덱에서 pop → undefined. 꺼내기 전에 size() 확인
 */

// ============================================================
// 구현
// ============================================================
//
// 아이디어: 배열 대신 "객체 + 두 개의 번호표(head, tail)"
//   - 값이 들어 있는 칸은 head 이상, tail 미만  →  [head, tail)
//   - 앞에 넣으면 head 를 1 줄이고 그 칸에 저장 (음수 번호도 OK)
//   - 뒤에 넣으면 tail 칸에 저장하고 tail 을 1 늘림
//   - 값을 옮기지 않고 번호표만 움직이니까 전부 O(1)
//
//   pushBack(1), pushBack(2), pushFront(0)
//     번호:   -1   0   1
//     값  :    0   1   2       head = -1, tail = 2, size = tail - head = 3

class Deque {
    constructor(iterable = []) {
        this.items = {};
        this.head = 0; // 맨 앞 값의 번호
        this.tail = 0; // 맨 뒤 값의 "다음" 번호
        for (const v of iterable) this.pushBack(v);
    }

    size() {
        return this.tail - this.head;
    }

    isEmpty() {
        return this.size() === 0;
    }

    pushBack(value) {
        this.items[this.tail] = value;
        this.tail++;
    }

    pushFront(value) {
        this.head--;
        this.items[this.head] = value;
    }

    popFront() {
        if (this.isEmpty()) return undefined;
        const value = this.items[this.head];
        delete this.items[this.head]; // 메모리 정리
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

    peekFront() {
        return this.isEmpty() ? undefined : this.items[this.head];
    }

    peekBack() {
        return this.isEmpty() ? undefined : this.items[this.tail - 1];
    }

    // 앞에서 i 번째 값 (0 부터)
    get(i) {
        return i >= 0 && i < this.size() ? this.items[this.head + i] : undefined;
    }

    toArray() {
        const result = [];
        for (let i = this.head; i < this.tail; i++) result.push(this.items[i]);
        return result;
    }
}

// ============================================================
// 사용 예제
// ============================================================

// 1. 기본 - 양쪽에서 넣고 빼기
const dq = new Deque();
dq.pushBack(1);
dq.pushBack(2);
dq.pushFront(0);
console.log(dq.toArray(), dq.size(), dq.head, dq.tail);
// [0, 1, 2] 3 -1 2
console.log(dq.popFront(), dq.popBack(), dq.toArray());
// 0 2 [1]

// 2. 큐로 쓰기 (pushBack + popFront) - 배열 shift 의 O(1) 대체
const queue = new Deque([1, 2, 3]);
queue.pushBack(4);
console.log(queue.popFront(), queue.popFront(), queue.toArray());
// 1 2 [3, 4]

// 3. 스택으로 쓰기 (pushBack + popBack) - 배열 push/pop 과 같음
const stack = new Deque();
stack.pushBack("a");
stack.pushBack("b");
console.log(stack.popBack(), stack.peekBack());
// "b" "a"

// 4. 회전 - 앞을 꺼내 뒤로 (왼쪽으로 k 칸)
const rotate = (deque, k) => {
    for (let i = 0; i < k; i++) deque.pushBack(deque.popFront());
};
const r = new Deque([1, 2, 3, 4, 5]);
rotate(r, 2);
console.log(r.toArray());
// [3, 4, 5, 1, 2]

// 4-1. 반대 방향 회전 - 뒤를 꺼내 앞으로 (오른쪽으로 1 칸)
r.pushFront(r.popBack());
console.log(r.toArray());
// [2, 3, 4, 5, 1]

// 5. 인덱스 접근
console.log(r.get(0), r.get(4), r.get(9));
// 2 1 undefined

// 6. 회문 판별 - 양 끝에서 하나씩 꺼내 비교
const isPalindrome = str => {
    const d = new Deque(str);
    while (d.size() > 1) {
        if (d.popFront() !== d.popBack()) return false;
    }
    return true;
};
console.log(isPalindrome("level"), isPalindrome("abca"));
// true false

// 7. 슬라이딩 윈도우 최댓값 - "단조 덱"
//    크기 k 구간을 한 칸씩 밀면서 매번 최댓값을 구하기 (매번 Math.max 하면 O(n·k))
//    덱에는 "인덱스"를 넣고, 값이 앞에서부터 내림차순이 되게 유지
//      - 새 값보다 작은 뒤쪽 값들은 앞으로 최댓값이 될 일이 없으니 popBack
//      - 구간을 벗어난 앞쪽 인덱스는 popFront
//      - 그러면 항상 peekFront 가 현재 구간의 최댓값 위치
function slidingMax(nums, k) {
    const d = new Deque(); // 인덱스 저장
    const result = [];
    for (let i = 0; i < nums.length; i++) {
        while (!d.isEmpty() && nums[d.peekBack()] <= nums[i]) d.popBack(); // 나보다 작은 건 필요 없음
        d.pushBack(i);
        if (d.peekFront() <= i - k) d.popFront();                           // 구간 밖으로 나감
        if (i >= k - 1) result.push(nums[d.peekFront()]);                    // 구간이 다 찼으면 기록
    }
    return result;
}
console.log(slidingMax([1, 3, -1, -3, 5, 3, 6, 7], 3));
// [3, 3, 5, 5, 6, 7]

// 8. 시뮬레이션 - n 명이 원으로 서서 k 번째 사람이 계속 빠짐 (요세푸스)
const josephus = (n, k) => {
    const people = new Deque(Array.from({ length: n }, (_, i) => i + 1));
    const order = [];
    while (!people.isEmpty()) {
        rotate(people, k - 1);          // k-1 명은 뒤로 보내고
        order.push(people.popFront());  // k 번째 사람 제거
    }
    return order;
};
console.log(josephus(7, 3));
// [3, 6, 2, 7, 5, 1, 4]

// 9. 빈 덱
const empty = new Deque();
console.log(empty.popFront(), empty.popBack(), empty.peekFront(), empty.size());
// undefined undefined undefined 0

// [비교] 배열 vs 덱 - 앞에서 꺼내기
//   arr.shift()       → 나머지 요소를 전부 한 칸씩 당김 O(n). 10만 번이면 최대 50억 번 이동
//   deque.popFront()  → 번호표(head)만 1 증가 O(1)

module.exports = { Deque };
