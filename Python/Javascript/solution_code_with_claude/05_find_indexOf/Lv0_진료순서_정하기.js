/**
 * [프로그래머스 Lv.0] 진료순서 정하기
 * 관련 개념 : ../../01_basic/basic_includes_indexOf.js (정렬한 복사본에서 indexOf 로 순위 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "진료순서 정하기" 검색
 *
 * [문제 요약]
 *  - 환자들의 응급도 숫자 배열 emergency 가 주어짐
 *  - 응급도가 "클수록" 먼저 진료 → 각 환자가 몇 번째로 진료받는지 배열로 반환
 *  - 응급도 값은 서로 겹치지 않음 (그래서 indexOf 로 위치를 하나로 특정할 수 있음)
 *
 * [입출력 예]
 *  emergency               result
 *  [3, 76, 24]             [3, 1, 2]
 *  [1, 2, 3, 4, 5, 6, 7]   [7, 6, 5, 4, 3, 2, 1]
 *  [30, 10, 23, 6, 100]    [2, 4, 3, 5, 1]
 *
 * [풀이 아이디어]
 *  1. 응급도를 내림차순으로 정렬한 "복사본"을 만든다   ([76, 24, 3])
 *  2. 원래 배열을 돌며, 각 값이 정렬본의 몇 번째인지 indexOf 로 찾는다
 *  3. 인덱스는 0부터니까 +1 한 것이 진료 순서
 *
 * [함정]
 *  - emergency.sort() 를 바로 하면 원본 순서가 사라짐 → [...emergency] 로 복사 후 정렬
 *  - sort() 는 기본이 "문자열" 정렬 → (a, b) => b - a 꼭 넣기
 *
 * [시간복잡도] O(n²) (map 안의 indexOf) - n 이 작아서 충분
 */

function solution(emergency) {
    // 1. 응급도 큰 순서로 정렬한 복사본
    const sorted = [...emergency].sort((a, b) => b - a);

    // 2~3. 정렬본에서의 위치 + 1 = 진료 순서
    return emergency.map(value => sorted.indexOf(value) + 1);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[3, 76, 24]], expected: [3, 1, 2] },
    { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [7, 6, 5, 4, 3, 2, 1] },
    { input: [[30, 10, 23, 6, 100]], expected: [2, 4, 3, 5, 1] },
]);
