/**
 * [프로그래머스 Lv.3] 야근 지수
 * 관련 개념 : ../../02_ds/ds_heap.js (예제 2 - 최대 힙: 가장 큰 값을 반복해서 꺼내기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "야근 지수" 검색
 *
 * [문제 요약]
 *  - 남은 일의 양 배열 works, 퇴근까지 남은 시간 n (1 시간에 일 1 만큼 처리)
 *  - 야근 피로도 = 남은 일의 양을 각각 제곱해서 더한 값
 *  - n 시간 동안 일을 잘 처리해서 피로도를 최소로 만들 때 그 값 반환
 *  - works 길이 최대 20,000 / n 최대 1,000,000
 *
 * [입출력 예]
 *  works        n    result
 *  [4, 3, 3]    4    12     ← [2, 2, 2] → 4 + 4 + 4
 *  [2, 1, 2]    1    6      ← [1, 1, 2] → 1 + 1 + 4
 *  [1, 1]       3    0      ← 일을 다 끝낼 수 있음
 *
 * [풀이 아이디어]
 *  - 제곱의 합을 줄이려면 "가장 큰 값"을 줄이는 게 항상 최선 (큰 수일수록 제곱이 크게 줄어듦)
 *  1. 최대 힙에 전부 넣는다
 *  2. n 번: 가장 큰 일을 꺼내 1 줄이고 다시 넣는다 (0 이면 더 할 일 없음 → 멈춤)
 *  3. 남은 값들의 제곱 합
 *
 * [함정]
 *  - 일의 총량이 n 이하면 전부 끝낼 수 있음 → 0 (먼저 걸러두면 깔끔)
 *  - 매번 Math.max + indexOf 로 찾으면 O(n × works) = 최대 200 억 → 시간초과
 *
 * [시간복잡도] O(n log m) (m = works 길이)
 */

function solution(n, works) {
    // 0. 다 끝낼 수 있으면 피로도 0
    const total = works.reduce((a, c) => a + c, 0);
    if (total <= n) return 0;

    // 1. 최대 힙
    const heap = new Heap((a, b) => b - a);
    for (const w of works) heap.push(w);

    // 2. n 시간 동안 가장 큰 일을 1 씩 줄이기
    for (let i = 0; i < n; i++) {
        const biggest = heap.pop();
        heap.push(biggest - 1);
    }

    // 3. 제곱 합
    return heap.data.reduce((sum, w) => sum + w * w, 0);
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
    { input: [4, [4, 3, 3]], expected: 12 },
    { input: [1, [2, 1, 2]], expected: 6 },
    { input: [3, [1, 1]], expected: 0 },
]);
