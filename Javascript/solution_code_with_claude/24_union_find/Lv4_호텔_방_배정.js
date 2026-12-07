/**
 * [프로그래머스 Lv.4] 호텔 방 배정  (2019 카카오 개발자 겨울 인턴십) ★ 도전 문제
 * 관련 개념 : ../../02_ds/ds_union_find.js (예제 7 - Map 버전, 예제 8 - 경로 압축)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "호텔 방 배정" 검색
 *
 * [문제 요약]
 *  - 방 번호 1 ~ k (k 최대 10^12), 손님이 순서대로 원하는 방 번호를 냄 (room_number, 최대 20 만 명)
 *  - 원하는 방이 비어 있으면 그 방, 차 있으면 "원하는 번호보다 큰 빈 방 중 가장 작은 방"을 배정
 *  - 손님 순서대로 배정된 방 번호 배열 반환
 *
 * [입출력 예]
 *  k     room_number            result
 *  10    [1, 3, 4, 1, 3, 1]     [1, 3, 4, 2, 5, 6]
 *    4 번째 손님: 1 차 있음 → 2 / 5 번째: 3, 4 차 있음 → 5 / 6 번째: 1~5 차 있음 → 6
 *
 * [풀이 아이디어] - "다음 빈 방"을 가리키는 유니온 파인드
 *  - next 맵: 방 x 가 차 있으면 next[x] = "x 다음으로 확인할 방"
 *  - find(x): next 를 따라가다 next 에 없는(= 빈) 방이 나오면 그 방이 답
 *  1. 손님마다 room = find(원하는 방)
 *  2. room 배정, next[room] = room + 1 (다음 손님은 room + 1 부터 확인)
 *  3. find 하면서 지나간 방들은 찾은 빈 방을 바로 가리키게 (경로 압축)
 *     → 같은 구간을 다시 물어도 한 번에 점프
 *
 * [함정]
 *  - k 가 10^12 라 배열로 못 만듦 → Map 에 "찬 방만" 저장
 *  - 경로 압축이 없으면 [1, 1, 1, ...] 같은 입력에서 매번 끝까지 따라가 O(n²) → 시간초과
 *  - 재귀 find 는 사슬이 20 만까지 길어질 수 있어 스택 오버플로 → 반복문으로
 *
 * [시간복잡도] 거의 O(n) (n = 손님 수)
 */

function solution(k, room_number) {
    const next = new Map(); // 차 있는 방 → 다음으로 확인할 방

    // 빈 방 찾기 + 경로 압축
    const find = x => {
        const path = [];
        while (next.has(x)) {   // x 가 차 있으면 다음으로
            path.push(x);
            x = next.get(x);
        }
        for (const p of path) next.set(p, x); // 3. 지나온 방들이 빈 방 x 를 바로 가리키게
        return x;
    };

    const answer = [];
    for (const want of room_number) {
        const room = find(want);      // 1.
        answer.push(room);
        next.set(room, room + 1);     // 2. 이제 찼으니 다음 방을 가리킴
    }
    return answer;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [10, [1, 3, 4, 1, 3, 1]], expected: [1, 3, 4, 2, 5, 6] },
    { input: [10, [5, 5, 5, 1]], expected: [5, 6, 7, 1] },
]);
