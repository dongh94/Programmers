/**
 * [프로그래머스 Lv.1] 체육복  (코딩테스트 고득점 Kit - 탐욕법)
 * 관련 개념 : ../../03_algo/algo_greedy.js (앞 번호부터 차례로 결정)
 *             ../../01_basic/basic_set.js (여벌 목록을 Set 으로)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "체육복" 검색
 *
 * [문제 요약]
 *  - 학생 n 명 (1 ~ n), 도난당한 학생 lost, 여벌이 있는 학생 reserve
 *  - 여벌 있는 학생은 "바로 앞 번호나 바로 뒷 번호" 학생에게만 빌려줄 수 있음
 *  - 여벌 있는 학생이 도난당했다면 자기가 입어야 해서 빌려줄 수 없음
 *  - 체육 수업을 들을 수 있는 최대 학생 수 반환
 *
 * [입출력 예]
 *  n    lost      reserve      return
 *  5    [2, 4]    [1, 3, 5]    5
 *  5    [2, 4]    [3]          4
 *  3    [3]       [1]          2
 *
 * [풀이 아이디어]
 *  1. lost 와 reserve 둘 다에 있는 학생은 자기 걸 입음 → 양쪽에서 제외
 *  2. 남은 도난 학생을 번호 순으로 보면서
 *     - 앞 번호(l - 1)에게 여벌이 있으면 먼저 빌림
 *     - 없으면 뒷 번호(l + 1)에게 빌림
 *  - 왜 앞 번호 먼저? 번호 순으로 처리하니까 앞 번호 여벌은 "지금 아니면 쓸 데가 없음"
 *    뒷 번호 여벌은 다음 학생을 위해 아껴 두는 게 이득
 *
 * [함정]
 *  - 1 번 처리를 빼먹으면 "도난당한 여벌 학생"이 남에게 빌려주는 오답
 *  - lost 가 정렬되어 있다는 보장이 없음 → 정렬 필수
 *
 * [시간복잡도] O(n log n)
 */

function solution(n, lost, reserve) {
    // 1. 겹치는 학생 제외
    const realLost = lost.filter(s => !reserve.includes(s)).sort((a, b) => a - b);
    const spare = new Set(reserve.filter(s => !lost.includes(s)));

    let canAttend = n - realLost.length;
    // 2. 번호 순으로 앞 → 뒤 우선 빌리기
    for (const l of realLost) {
        if (spare.has(l - 1)) {
            spare.delete(l - 1);
            canAttend++;
        } else if (spare.has(l + 1)) {
            spare.delete(l + 1);
            canAttend++;
        }
    }
    return canAttend;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [5, [2, 4], [1, 3, 5]], expected: 5 },
    { input: [5, [2, 4], [3]], expected: 4 },
    { input: [3, [3], [1]], expected: 2 },
    { input: [5, [4, 2], [3, 5]], expected: 5 },
    { input: [3, [1, 2], [2, 3]], expected: 2 },
]);
