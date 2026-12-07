/**
 * [프로그래머스 Lv.2] 두 큐 합 같게 만들기  (2022 KAKAO TECH INTERNSHIP)
 * 관련 개념 : ../../02_ds/ds_deque.js (예제 2 - 큐로 쓰기)
 * 다른 버전 : ../27_two_pointer/Lv2_두_큐_합_같게_만들기_투포인터.js  ← 두 큐를 이어 붙이고 포인터만 움직이는 버전
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "두 큐 합 같게 만들기" 검색
 *
 * [문제 요약]
 *  - 길이가 같은 두 큐 queue1, queue2 (원소는 자연수)
 *  - 작업 1 번 = 한 큐에서 맨 앞 원소를 꺼내(pop) 다른 큐 맨 뒤에 넣기(insert)
 *  - 두 큐의 합을 같게 만드는 최소 작업 횟수 반환, 불가능하면 -1
 *  - 각 큐 길이 최대 300,000
 *
 * [입출력 예]
 *  queue1          queue2           result
 *  [3, 2, 7, 2]    [4, 6, 5, 1]     2
 *  [1, 2, 1, 2]    [1, 10, 1, 2]    7
 *  [1, 1]          [1, 5]           -1
 *
 * [풀이 아이디어] - 그리디
 *  1. 전체 합이 홀수면 절대 반으로 못 나눔 → -1
 *  2. 합이 큰 쪽에서 맨 앞을 꺼내 작은 쪽으로 옮긴다 (큰 쪽을 줄여야 같아지니까)
 *  3. 합이 같아지면 그때까지의 횟수가 답
 *  4. 너무 많이 옮겼는데도 안 되면 불가능 → -1
 *     (원소들이 한 바퀴 이상 돌아 처음 상태로 되돌아올 만큼 = 전체 길이 × 2 정도면 충분)
 *
 * [함정]
 *  - 배열 shift() 를 쓰면 30 만 개에서 O(n²) → 시간초과. 덱(또는 포인터) 필수
 *  - 합을 매번 reduce 로 다시 구하면 느림 → 옮길 때 더하고 빼서 유지
 *  - 종료 조건(횟수 제한)이 없으면 -1 인 경우 무한 루프
 *
 * [시간복잡도] O(n)
 */

function solution(queue1, queue2) {
    const q1 = new Deque(queue1);
    const q2 = new Deque(queue2);
    let sum1 = queue1.reduce((a, c) => a + c, 0);
    let sum2 = queue2.reduce((a, c) => a + c, 0);

    // 1. 전체 합이 홀수면 불가능
    if ((sum1 + sum2) % 2 !== 0) return -1;

    const limit = (queue1.length + queue2.length) * 2; // 4. 이 이상 옮기면 불가능으로 판단
    for (let count = 0; count <= limit; count++) {
        if (sum1 === sum2) return count; // 3. 같아짐

        // 2. 합이 큰 쪽에서 작은 쪽으로 하나 옮기기
        if (sum1 > sum2) {
            const v = q1.popFront();
            q2.pushBack(v);
            sum1 -= v;
            sum2 += v;
        } else {
            const v = q2.popFront();
            q1.pushBack(v);
            sum2 -= v;
            sum1 += v;
        }
    }
    return -1;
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
    { input: [[3, 2, 7, 2], [4, 6, 5, 1]], expected: 2 },
    { input: [[1, 2, 1, 2], [1, 10, 1, 2]], expected: 7 },
    { input: [[1, 1], [1, 5]], expected: -1 },
]);
