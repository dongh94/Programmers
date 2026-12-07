/**
 * [프로그래머스 Lv.1] K번째수
 * 관련 개념 : ../../01_basic/basic_sort.js (slice 로 잘라낸 복사본을 숫자 정렬)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "K번째수" 검색
 *
 * [문제 요약]
 *  - 배열 array 와, [i, j, k] 명령들이 담긴 commands 가 주어짐
 *  - 명령 하나 = array 의 i번째 ~ j번째를 잘라서 정렬한 뒤 k번째 수를 구하기
 *  - i, j, k 는 1 부터 세는 번호 (인덱스는 0 부터라 1 씩 빼야 함)
 *  - 각 명령의 결과를 순서대로 담은 배열을 반환
 *
 * [입출력 예]
 *  array                    commands                             return
 *  [1, 5, 2, 6, 3, 7, 4]    [[2, 5, 3], [4, 4, 1], [1, 7, 3]]    [5, 6, 3]
 *
 *  예) [2, 5, 3] : 2~5번째 [5, 2, 6, 3] → 정렬 [2, 3, 5, 6] → 3번째 = 5
 *
 * [풀이 아이디어]
 *  1. commands 를 map 으로 돌며 [i, j, k] 를 구조 분해
 *  2. array.slice(i - 1, j) 로 i~j번째 잘라내기
 *     (slice 의 끝 인덱스는 "포함 안 함" → j번째(인덱스 j-1)까지 포함하려면 j 를 넣는다)
 *  3. 숫자 오름차순 정렬 (a - b)
 *  4. k번째 = 인덱스 k - 1
 *
 * [함정]
 *  - sort() 만 쓰면 문자열 정렬이라 [10, 9] 같은 경우 틀림 → (a, b) => a - b 필수
 *  - slice 는 복사본을 만들어서 원본 array 는 그대로 → 다음 명령에 영향 없음
 *
 * [시간복잡도] O(명령 수 × n log n)
 */

function solution(array, commands) {
    return commands.map(([i, j, k]) => {
        // 2. i번째 ~ j번째 잘라내기 (복사본)
        const part = array.slice(i - 1, j);

        // 3. 숫자 오름차순 정렬
        part.sort((a, b) => a - b);

        // 4. k번째 값
        return part[k - 1];
    });
}

// [다른 풀이] 한 줄로 이어 쓰기
// function solution(array, commands) {
//     return commands.map(([i, j, k]) => array.slice(i - 1, j).sort((a, b) => a - b)[k - 1]);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 5, 2, 6, 3, 7, 4], [[2, 5, 3], [4, 4, 1], [1, 7, 3]]], expected: [5, 6, 3] },
]);
