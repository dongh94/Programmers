/**
 * [프로그래머스 Lv.3] 디스크 컨트롤러  (코딩테스트 고득점 Kit - 힙)
 * 관련 개념 : ../../02_ds/ds_heap.js (예제 5 - 객체/배열 힙, 여러 기준 비교)
 *             ../../01_basic/basic_sort.js (요청 시각 순 정렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "디스크 컨트롤러" 검색
 *
 * [문제 요약]
 *  - jobs[i] = [요청 시각, 소요 시간]. 디스크는 한 번에 작업 하나만, 시작하면 끝까지 처리
 *  - 디스크가 놀고 있으면, 대기 중인 작업 중
 *    소요 시간 짧은 것 → 요청 시각 빠른 것 → 작업 번호 작은 것 순으로 하나를 시작
 *  - 반환 시간 = 끝난 시각 - 요청 시각. 모든 작업의 반환 시간 평균을 "소수점 버림"해서 반환
 *
 * [입출력 예]
 *  jobs                          return
 *  [[0, 3], [1, 9], [2, 6]]      9
 *    0초에 0번 시작 → 3초 끝 (반환 3)
 *    3초에 대기: 1번(9), 2번(6) → 짧은 2번 → 9초 끝 (반환 7)
 *    9초에 1번 → 18초 끝 (반환 17)      → (3 + 7 + 17) / 3 = 9
 *
 * [풀이 아이디어]
 *  1. 작업을 요청 시각 순으로 정렬 (번호를 같이 기억)
 *  2. time = 현재 시각, next = 아직 대기열에 안 넣은 작업 위치
 *  3. 반복 (끝낸 작업 수 < 전체):
 *     - 요청 시각 ≤ time 인 작업을 전부 힙(대기열)에 넣는다
 *     - 힙이 비었으면 디스크가 노는 중 → time 을 다음 작업 요청 시각으로 점프
 *     - 아니면 힙에서 하나 꺼내 처리: time += 소요 시간, 반환 시간 누적
 *  4. Math.floor(합 / 개수)
 *
 * [함정]
 *  - 대기 중인 작업이 없을 때 time 을 점프시키지 않으면 무한 루프
 *  - 처음부터 "소요 시간 순으로만" 정렬하면 아직 요청 안 된 작업을 먼저 처리하게 됨 → 오답
 *
 * [시간복잡도] O(n log n)
 */

function solution(jobs) {
    // 1. [요청 시각, 소요 시간, 번호] 로 만들고 요청 시각 순 정렬
    const sorted = jobs.map(([req, dur], id) => [req, dur, id]).sort((a, b) => a[0] - b[0]);

    // 대기열: 소요 시간 → 요청 시각 → 번호 순으로 우선
    const waiting = new Heap((a, b) => a[1] - b[1] || a[0] - b[0] || a[2] - b[2]);

    let time = 0;
    let next = 0;       // 다음에 대기열로 들어올 작업 위치
    let done = 0;
    let totalTurnaround = 0;

    while (done < sorted.length) {
        // 3-1. 지금까지 요청된 작업을 전부 대기열로
        while (next < sorted.length && sorted[next][0] <= time) {
            waiting.push(sorted[next]);
            next++;
        }

        if (waiting.size() === 0) {
            // 3-2. 디스크가 놀고 있음 → 다음 요청 시각으로 이동
            time = sorted[next][0];
            continue;
        }

        // 3-3. 가장 우선인 작업 처리
        const [req, dur] = waiting.pop();
        time += dur;
        totalTurnaround += time - req;
        done++;
    }

    // 4. 평균 (소수점 버림)
    return Math.floor(totalTurnaround / jobs.length);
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
    { input: [[[0, 3], [1, 9], [2, 6]]], expected: 9 },
    { input: [[[0, 10], [2, 10], [9, 10], [15, 2]]], expected: 14 },
    { input: [[[0, 1], [5, 2]]], expected: 1 },
]);
