/**
 * [프로그래머스 Lv.2] 괄호 회전하기
 * 관련 개념 : ../../02_ds/ds_deque.js (예제 4 - 회전)
 *             ../../01_basic/basic_push_pop.js (예제 4 - 스택으로 괄호 검사)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "괄호 회전하기" 검색
 *
 * [문제 요약]
 *  - (), [], {} 세 종류 괄호로 된 문자열 s
 *  - s 를 왼쪽으로 x 칸 회전시킨 문자열 (0 ≤ x < s 길이) 중에서
 *    올바른 괄호 문자열이 되는 x 의 개수를 반환
 *  - 올바른 괄호: 여는 괄호와 닫는 괄호의 종류와 순서가 모두 맞아야 함
 *  - s 길이 1 ~ 1,000
 *
 * [입출력 예]
 *  s            result
 *  "[](){}"     3
 *  "}]()[{"     2
 *  "[)(]"       0
 *  "}}}"        0
 *
 * [풀이 아이디어]
 *  1. 문자열을 덱에 넣는다
 *  2. s 길이만큼 반복:
 *     - 지금 덱 내용이 올바른 괄호인지 스택으로 검사
 *     - 왼쪽으로 1 칸 회전 (popFront → pushBack)
 *  3. 올바른 경우를 센다
 *
 * [스택 검사 방법]
 *  - 여는 괄호는 push
 *  - 닫는 괄호가 오면 스택 맨 위가 "짝이 맞는 여는 괄호"인지 확인 후 pop, 아니면 실패
 *  - 끝났을 때 스택이 비어 있어야 성공
 *
 * [시간복잡도] O(n²) - 회전 n 번 × 검사 n
 */

function solution(s) {
    const rotated = new Deque(s); // 1. 글자 단위로 덱에
    let count = 0;

    for (let x = 0; x < s.length; x++) {
        if (isValid(rotated.toArray())) count++; // 2-1. 검사
        rotated.pushBack(rotated.popFront());    // 2-2. 왼쪽으로 1 칸 회전
    }
    return count;
}

// 올바른 괄호 문자열인지 스택으로 검사
function isValid(chars) {
    const pair = { ")": "(", "]": "[", "}": "{" }; // 닫는 괄호 → 짝이 되는 여는 괄호
    const stack = [];
    for (const ch of chars) {
        if (ch === "(" || ch === "[" || ch === "{") {
            stack.push(ch);
        } else {
            if (stack[stack.length - 1] !== pair[ch]) return false; // 짝이 안 맞거나 비어 있음
            stack.pop();
        }
    }
    return stack.length === 0;
}

// [다른 풀이] 덱 없이 문자열 slice 로 회전
// function solution(s) {
//     let count = 0;
//     for (let x = 0; x < s.length; x++) {
//         if (isValid(s.slice(x) + s.slice(0, x))) count++;
//     }
//     return count;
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
    { input: ["[](){}"], expected: 3 },
    { input: ["}]()[{"], expected: 2 },
    { input: ["[)(]"], expected: 0 },
    { input: ["}}}"], expected: 0 },
]);
