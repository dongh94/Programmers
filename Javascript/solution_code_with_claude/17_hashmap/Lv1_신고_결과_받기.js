/**
 * [프로그래머스 Lv.1] 신고 결과 받기
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 으로 빈도수 세기 + 이름 → 인덱스 찾기)
 *             ../../01_basic/basic_set.js 도 함께 사용 (중복 신고 제거)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "신고 결과 받기" 검색
 *
 * [문제 요약]
 *  - 유저 ID 배열 id_list, 신고 기록 배열 report("신고한사람 신고당한사람"), 정수 k 가 주어짐
 *  - 같은 사람이 같은 사람을 여러 번 신고해도 1 번으로 침
 *  - 서로 다른 사람에게 k 번 이상 신고당한 유저는 정지됨
 *  - 정지된 유저를 신고했던 사람들은 결과 메일을 1 통씩 받음
 *  - id_list 순서대로 각 유저가 받은 메일 수를 배열로 반환
 *
 * [입출력 예]
 *  id_list                            report                                           k   return
 *  ["muzi","frodo","apeach","neo"]    ["muzi frodo","apeach frodo","frodo neo",
 *                                      "muzi neo","apeach muzi"]                       2   [2, 1, 1, 0]
 *  ["con","ryan"]                     ["ryan con","ryan con","ryan con","ryan con"]    3   [0, 0]
 *
 * [풀이 아이디어]
 *  1. new Set(report) 로 중복 신고를 없앤다         ("ryan con" 4번 → 1번)
 *  2. 신고당한 횟수를 Map 에 센다                   (frodo → 2, neo → 2, muzi → 1)
 *  3. 다시 신고 목록을 돌면서,
 *     신고당한 사람이 k 번 이상이면 → 신고한 사람의 메일 수 + 1
 *  4. 메일 수는 id_list 순서 배열에 담아야 하므로 "이름 → 인덱스" Map 을 만들어 둔다
 *
 * [함정]
 *  - 중복 신고를 안 지우면 두 번째 예제에서 con 이 4번 신고당한 걸로 세져 정지됨 → 오답
 *  - 자기 메일 수를 셀 때 id_list.indexOf 를 쓰면 매번 O(n) → Map 으로 O(1)
 *
 * [시간복잡도] O(id 수 + report 수)
 */

function solution(id_list, report, k) {
    // 1. 중복 신고 제거
    const uniqueReports = [...new Set(report)];

    // 2. 유저별 신고당한 횟수
    const reportedCount = new Map();
    for (const r of uniqueReports) {
        const [, target] = r.split(" ");
        reportedCount.set(target, (reportedCount.get(target) || 0) + 1);
    }

    // 4. 이름 → id_list 인덱스
    const indexOf = new Map();
    id_list.forEach((id, i) => indexOf.set(id, i));

    // 3. 정지된 사람을 신고했으면 메일 + 1
    const mail = new Array(id_list.length).fill(0);
    for (const r of uniqueReports) {
        const [reporter, target] = r.split(" ");
        if (reportedCount.get(target) >= k) {
            mail[indexOf.get(reporter)]++;
        }
    }

    return mail;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [
            ["muzi", "frodo", "apeach", "neo"],
            ["muzi frodo", "apeach frodo", "frodo neo", "muzi neo", "apeach muzi"],
            2,
        ],
        expected: [2, 1, 1, 0],
    },
    { input: [["con", "ryan"], ["ryan con", "ryan con", "ryan con", "ryan con"], 3], expected: [0, 0] },
]);
