/**
 * [프로그래머스 Lv.2] 다리를 지나는 트럭  (코딩테스트 고득점 Kit - 스택/큐)
 * 관련 개념 : ../../02_ds/ds_deque.js (예제 2 - 큐로 쓰기: pushBack + popFront)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "다리를 지나는 트럭" 검색
 *
 * [문제 요약]
 *  - 트럭들이 정해진 순서(truck_weights)대로 일차선 다리를 건넘
 *  - 다리에는 최대 bridge_length 대까지 올라갈 수 있고, 무게 합은 weight 이하여야 함
 *  - 트럭은 1 초에 1 칸 이동, 다리를 건너는 데 bridge_length 초가 걸림
 *  - 모든 트럭이 다리를 다 건너는 데 걸리는 최소 시간(초) 반환
 *
 * [입출력 예]
 *  bridge_length   weight   truck_weights                       return
 *  2               10       [7, 4, 5, 6]                        8
 *  100             100      [10]                                101
 *  100             100      [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]   110
 *
 * [풀이 아이디어]
 *  - 다리를 "길이 bridge_length 인 큐"로 보고, 빈칸은 0 으로 채운다
 *  1. 큐를 0 으로 bridge_length 칸 채워 시작
 *  2. 1 초마다:
 *     - 맨 앞 칸이 다리를 빠져나감 (popFront) → 다리 위 무게에서 뺌
 *     - 다음 트럭이 올라갈 수 있으면(무게 합 ≤ weight) 그 트럭을, 아니면 0 을 pushBack
 *  3. 마지막 트럭이 올라간 시각 + bridge_length 초 후에 다 건넘
 *
 * [왜 0 으로 채우나?]
 *  - 큐의 길이가 항상 bridge_length 로 유지되니까
 *    "언제 내리는지"를 따로 계산할 필요 없이 popFront 만 하면 됨
 *
 * [시간복잡도] O(트럭 수 × bridge_length) 최악 - 문제 제한 안에서 충분
 */

function solution(bridge_length, weight, truck_weights) {
    const bridge = new Deque(new Array(bridge_length).fill(0)); // 1. 빈 다리
    let time = 0;
    let onBridge = 0; // 다리 위 무게 합
    let next = 0;     // 다음에 올라갈 트럭 번호

    while (next < truck_weights.length) {
        time++;
        onBridge -= bridge.popFront(); // 2-1. 맨 앞 칸이 다리를 빠져나감

        const truck = truck_weights[next];
        if (onBridge + truck <= weight) {
            bridge.pushBack(truck);    // 2-2. 트럭 진입
            onBridge += truck;
            next++;
        } else {
            bridge.pushBack(0);        // 2-2. 무거워서 대기 → 빈칸
        }
    }

    // 3. 마지막 트럭이 다리를 끝까지 건너는 시간
    return time + bridge_length;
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
    { input: [2, 10, [7, 4, 5, 6]], expected: 8 },
    { input: [100, 100, [10]], expected: 101 },
    { input: [100, 100, [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]], expected: 110 },
]);
