/**
 * [프로그래머스 Lv.0] 공 던지기
 * 관련 개념 : ../../02_ds/ds_deque.js (예제 4 - 회전: 앞을 꺼내 뒤로 보내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "공 던지기" 검색
 *
 * [문제 요약]
 *  - 사람들이 원으로 서 있고 번호 배열 numbers 가 순서대로 주어짐
 *  - 첫 번째 사람부터 시작해서, 공은 항상 "한 명 건너뛴 오른쪽 사람"에게 던짐 (2 칸씩 이동)
 *  - k 번째로 공을 던지는 사람의 번호를 반환
 *
 * [입출력 예]
 *  numbers               k    result
 *  [1, 2, 3, 4]          2    3
 *  [1, 2, 3, 4, 5, 6]    5    3
 *  [1, 2, 3]             3    2
 *
 * [풀이 아이디어]
 *  1. 덱의 맨 앞 = 지금 공을 든 사람
 *  2. 공을 한 번 던지면 2 칸 회전 (앞 사람 2 명을 뒤로 보냄)
 *  3. 첫 번째 던지는 사람은 이미 맨 앞이니 k - 1 번 회전 후 맨 앞 사람이 답
 *
 * [더 간단한 방법]
 *  - 원형으로 도는 문제는 나머지 연산 % 로 바로 계산 가능 (아래 [다른 풀이])
 *  - k 번째 던지는 사람의 위치 = 2 × (k - 1) 을 n 으로 나눈 나머지
 *  - 이 문제는 덱의 "회전"을 손으로 익히는 연습용으로 보면 좋음
 *
 * [시간복잡도] O(k) - 덱 / O(1) - 나머지 연산
 */

function solution(numbers, k) {
    const circle = new Deque(numbers); // 1. 맨 앞 사람이 공을 들고 시작

    for (let throwCount = 1; throwCount < k; throwCount++) {
        // 2. 한 명 건너뛰고 던지기 = 앞에서 2 명을 뒤로 보냄
        circle.pushBack(circle.popFront());
        circle.pushBack(circle.popFront());
    }
    return circle.peekFront(); // 3. k 번째로 던지는 사람
}

// [다른 풀이] 나머지 연산으로 위치 바로 계산
// function solution(numbers, k) {
//     return numbers[(2 * (k - 1)) % numbers.length];
// }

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
    { input: [[1, 2, 3, 4], 2], expected: 3 },
    { input: [[1, 2, 3, 4, 5, 6], 5], expected: 3 },
    { input: [[1, 2, 3], 3], expected: 2 },
]);
