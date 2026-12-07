/**
 * [프로그래머스 Lv.1] 추억 점수
 * 관련 개념 : ../../01_basic/basic_hashmap.js (두 배열을 키-값으로 묶기 → 이름으로 점수 바로 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "추억 점수" 검색
 *
 * [문제 요약]
 *  - 이름 배열 name 과, 같은 위치의 그리움 점수 배열 yearning 이 주어짐
 *  - 사진 목록 photo 가 주어지고, 사진마다 찍힌 사람 이름 배열이 들어 있음
 *  - 사진의 추억 점수 = 찍힌 사람들의 그리움 점수 합
 *  - name 에 없는 사람은 0 점
 *  - 사진마다 추억 점수를 배열로 반환
 *
 * [입출력 예]
 *  name                          yearning         photo                                                    return
 *  ["may","kein","kain","radi"]  [5,10,1,3]       [["may","kein","kain","radi"],["may","kein","brin","deny"],
 *                                                  ["kon","kain","may","coni"]]                            [19, 15, 6]
 *  ["kali","mari","don"]         [11,1,55]        [["kali","mari","don"],["pony","tom","teddy"],
 *                                                  ["con","mona","don"]]                                   [67, 0, 55]
 *  ["may","kein","kain","radi"]  [5,10,1,3]       [["may"],["kein","deny","may"],["kon","coni"]]           [5, 15, 0]
 *
 * [풀이 아이디어]
 *  1. 이름 → 점수 Map 을 만든다                 (may → 5, kein → 10, ...)
 *  2. 사진마다 사람 점수를 더한다 (없는 사람은 get 결과가 undefined → || 0)
 *
 * [왜 이 방법?]
 *  - 사람마다 name.indexOf 로 찾으면 매번 O(이름 수)
 *  - Map 으로 미리 만들어 두면 점수 찾기가 O(1)
 *
 * [시간복잡도] O(이름 수 + 사진 속 전체 사람 수)
 */

function solution(name, yearning, photo) {
    // 1. 이름 → 그리움 점수
    const score = new Map();
    name.forEach((person, i) => score.set(person, yearning[i]));

    // 2. 사진별 점수 합 (모르는 사람은 0 점)
    return photo.map(people =>
        people.reduce((sum, person) => sum + (score.get(person) || 0), 0)
    );
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [
            ["may", "kein", "kain", "radi"],
            [5, 10, 1, 3],
            [["may", "kein", "kain", "radi"], ["may", "kein", "brin", "deny"], ["kon", "kain", "may", "coni"]],
        ],
        expected: [19, 15, 6],
    },
    {
        input: [
            ["kali", "mari", "don"],
            [11, 1, 55],
            [["kali", "mari", "don"], ["pony", "tom", "teddy"], ["con", "mona", "don"]],
        ],
        expected: [67, 0, 55],
    },
    {
        input: [
            ["may", "kein", "kain", "radi"],
            [5, 10, 1, 3],
            [["may"], ["kein", "deny", "may"], ["kon", "coni"]],
        ],
        expected: [5, 15, 0],
    },
]);
