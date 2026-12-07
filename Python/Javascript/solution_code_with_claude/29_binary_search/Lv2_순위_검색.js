/**
 * [프로그래머스 Lv.2] 순위 검색  (2021 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_binary_search.js (예제 2, 3 - lowerBound 로 "x 이상인 개수")
 *             ../../01_basic/basic_hashmap.js (조건 조합 → 점수 목록)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "순위 검색" 검색
 *
 * [문제 요약]
 *  - 지원자 info: "언어 직군 경력 소울푸드 점수" (예: "java backend junior pizza 150")
 *  - 질문 query: "언어 and 직군 and 경력 and 소울푸드 점수" ("-" 는 상관없음)
 *  - 질문마다 조건을 모두 만족하고 점수가 X 이상인 지원자 수를 배열로 반환
 *  - info 최대 50,000 개, query 최대 100,000 개
 *
 * [입출력 예]
 *  info  = ["java backend junior pizza 150", "python frontend senior chicken 210",
 *           "python frontend senior chicken 150", "cpp backend senior pizza 260",
 *           "java backend junior chicken 80", "python backend senior chicken 50"]
 *  query = ["java and backend and junior and pizza 100", "python and frontend and senior and chicken 200",
 *           "cpp and - and senior and pizza 250", "- and backend and senior and - 150",
 *           "- and - and - and chicken 100", "- and - and - and - 150"]
 *  result = [1, 1, 1, 1, 2, 4]
 *
 * [풀이 아이디어]
 *  - 질문마다 지원자 전체를 보면 10 만 × 5 만 = 50 억 → 시간초과
 *  1. 지원자 한 명은 "-" 를 섞은 16 가지(2⁴) 질문 조건에 해당됨
 *     예) java backend junior pizza → "java backend junior pizza", "- backend junior pizza", ..., "- - - -"
 *     → 16 개 키 모두에 이 사람 점수를 넣는다 (Map: 키 → 점수 배열)
 *  2. 각 점수 배열을 오름차순 정렬
 *  3. 질문은 키 하나로 바로 점수 배열을 찾고, lowerBound(X) 로 "X 이상인 개수" = 길이 - 위치
 *
 * [함정]
 *  - 점수 배열을 질문마다 filter 하면 다시 느려짐 → 정렬 + 이분 탐색
 *  - query 를 나눌 때 " and " 를 먼저 없애고 공백으로 split
 *
 * [시간복잡도] O(info × 16 + 정렬 + query × log(info))
 */

function solution(info, query) {
    // 1. 16 가지 키에 점수 넣기
    const scores = new Map();
    for (const line of info) {
        const parts = line.split(" ");
        const score = Number(parts.pop());
        for (let mask = 0; mask < 16; mask++) {
            const key = parts.map((p, i) => (mask & (1 << i) ? "-" : p)).join(" ");
            if (!scores.has(key)) scores.set(key, []);
            scores.get(key).push(score);
        }
    }
    // 2. 정렬
    for (const list of scores.values()) list.sort((a, b) => a - b);

    // 3. 질문마다 lowerBound
    const lowerBound = (sorted, x) => {
        let lo = 0;
        let hi = sorted.length;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (sorted[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    };
    return query.map(q => {
        const parts = q.replace(/ and /g, " ").split(" ");
        const x = Number(parts.pop());
        const list = scores.get(parts.join(" ")) ?? [];
        return list.length - lowerBound(list, x);
    });
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const info = [
    "java backend junior pizza 150", "python frontend senior chicken 210", "python frontend senior chicken 150",
    "cpp backend senior pizza 260", "java backend junior chicken 80", "python backend senior chicken 50",
];
const query = [
    "java and backend and junior and pizza 100", "python and frontend and senior and chicken 200",
    "cpp and - and senior and pizza 250", "- and backend and senior and - 150",
    "- and - and - and chicken 100", "- and - and - and - 150",
];
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [info, query], expected: [1, 1, 1, 1, 2, 4] },
]);
