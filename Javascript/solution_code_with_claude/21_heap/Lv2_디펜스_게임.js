/**
 * [프로그래머스 Lv.2] 디펜스 게임
 * 관련 개념 : ../../02_ds/ds_heap.js (예제 7 - 크기 k 짜리 최소 힙)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "디펜스 게임" 검색
 *
 * [문제 요약]
 *  - 병사 n 명, 무적권 k 번, 라운드마다 적의 수 enemy[i]
 *  - 라운드마다 적의 수만큼 병사를 써서 막거나, 무적권 1 개를 써서 병사 소모 없이 막음
 *  - 병사가 모자라면 그 라운드에서 게임 끝
 *  - 최대 몇 라운드까지 막을 수 있는지 반환 (전부 막으면 enemy.length)
 *  - enemy 길이 최대 1,000,000
 *
 * [입출력 예]
 *  n    k    enemy                     result
 *  7    3    [4, 2, 4, 5, 3, 3, 1]     5
 *  2    4    [3, 3, 3, 3]              4
 *
 * [풀이 아이디어]
 *  - 핵심: 무적권은 "지금까지 나온 적 중 가장 큰 k 개"에 쓰는 게 최선
 *    → 나중에 큰 적이 나오면 무적권을 "그쪽으로 옮긴 셈" 치면 됨
 *  1. 최소 힙 = 무적권을 쓴 라운드들의 적 수 (최대 k 개 유지)
 *  2. 라운드마다 적 수를 힙에 넣고, k 개를 넘으면 가장 작은 적을 pop
 *     → 그 라운드는 무적권 대신 병사로 막은 것으로 처리: n -= pop 값
 *  3. n 이 음수가 되면 이번 라운드는 못 막음 → 지금까지 막은 라운드 수(i) 반환
 *
 * [함정]
 *  - 앞에서부터 큰 적에만 무적권을 쓰는 단순 그리디는 "뒤에 더 큰 적"을 놓침
 *  - 매 라운드 정렬하면 O(n² log n) → 시간초과
 *
 * [시간복잡도] O(m log k) (m = 라운드 수)
 */

function solution(n, k, enemy) {
    const shielded = new Heap(); // 무적권을 쓴 라운드의 적 수 (작은 게 위)

    for (let i = 0; i < enemy.length; i++) {
        shielded.push(enemy[i]);                  // 일단 무적권으로 막았다고 치고

        if (shielded.size() > k) {
            n -= shielded.pop();                  // 무적권이 모자라면 가장 약한 라운드는 병사로
        }
        if (n < 0) return i;                      // 병사 부족 → i 번째 라운드에서 실패 (0 ~ i-1 까지 막음)
    }
    return enemy.length;                          // 전부 막음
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
    { input: [7, 3, [4, 2, 4, 5, 3, 3, 1]], expected: 5 },
    { input: [2, 4, [3, 3, 3, 3]], expected: 4 },
]);
