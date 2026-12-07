/**
 * [프로그래머스 Lv.1] 명예의 전당 (1)
 * 관련 개념 : ../../02_ds/ds_heap.js (예제 7 - 크기 k 짜리 최소 힙으로 "상위 k 개" 유지)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "명예의 전당 (1)" 검색
 *
 * [문제 요약]
 *  - 매일 가수 한 명의 점수가 나옴 (score 배열, 하루에 하나)
 *  - 명예의 전당에는 지금까지 점수 중 상위 k 개만 올라감 (k 일 전까지는 전부 올라감)
 *  - 매일 "명예의 전당에서 가장 낮은 점수"를 기록해서 배열로 반환
 *
 * [입출력 예]
 *  k    score                                      result
 *  3    [10, 100, 20, 150, 1, 100, 200]            [10, 10, 10, 20, 20, 100, 100]
 *  4    [0, 300, 40, 300, 20, 70, 150, 50, 500, 1000]
 *                                                  [0, 0, 0, 0, 20, 40, 70, 70, 150, 300]
 *
 * [풀이 아이디어]
 *  1. 최소 힙을 명예의 전당으로 쓴다 (peek = 전당에서 가장 낮은 점수)
 *  2. 오늘 점수를 넣고, k 명을 넘으면 가장 낮은 점수를 pop 해서 탈락시킨다
 *  3. 매일 peek() 값을 기록
 *
 * [왜 이 방법?]
 *  - 이 문제는 score 길이가 1,000 이하라 매일 sort 해도 통과함 (아래 [다른 풀이])
 *  - 하지만 "상위 k 개 유지"는 힙의 대표 패턴이라 입력이 커지는 문제를 위해 연습해 두기 좋음
 *
 * [시간복잡도] O(n log k)
 */

function solution(k, score) {
    const hall = new Heap(); // 최소 힙 = 명예의 전당
    const answer = [];

    for (const s of score) {
        hall.push(s);                       // 1. 오늘 점수 등록
        if (hall.size() > k) hall.pop();    // 2. k 명 초과 → 가장 낮은 점수 탈락
        answer.push(hall.peek());           // 3. 전당 최하위 점수 기록
    }
    return answer;
}

// [다른 풀이] 매일 정렬 - 입력이 작을 때는 이게 더 간단
// function solution(k, score) {
//     const hall = [];
//     return score.map(s => {
//         hall.push(s);
//         hall.sort((a, b) => b - a);   // 내림차순
//         if (hall.length > k) hall.pop(); // 맨 뒤(가장 낮은 점수) 탈락
//         return hall[hall.length - 1];
//     });
// }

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
    { input: [3, [10, 100, 20, 150, 1, 100, 200]], expected: [10, 10, 10, 20, 20, 100, 100] },
    {
        input: [4, [0, 300, 40, 300, 20, 70, 150, 50, 500, 1000]],
        expected: [0, 0, 0, 0, 20, 40, 70, 70, 150, 300],
    },
]);
