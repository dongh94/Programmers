/**
 * [프로그래머스 Lv.0] 최빈값 구하기
 * 관련 개념 : ../../01_basic/basic_reduce.js (reduce 로 빈도수 객체 만들기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "최빈값 구하기" 검색
 *
 * [문제 요약]
 *  - 정수 배열 array 가 주어짐
 *  - 가장 많이 나온 값(최빈값)을 반환
 *  - 가장 많이 나온 값이 2개 이상이면(공동 1등) -1 을 반환
 *
 * [입출력 예]
 *  array                 return
 *  [1, 2, 3, 3, 3, 4]    3
 *  [1, 1, 2, 2]          -1
 *  [1]                   1
 *
 * [풀이 아이디어]
 *  1. reduce 로 { 값: 등장 횟수 } 객체를 만든다     [1,2,3,3,3,4] → {1:1, 2:1, 3:3, 4:1}
 *  2. 가장 큰 등장 횟수(maxCount)를 찾는다          → 3
 *  3. 등장 횟수가 maxCount 인 값들만 골라낸다       → ["3"]
 *  4. 1개면 그 값을 숫자로 반환, 2개 이상이면 -1
 *
 * [함정]
 *  - 객체의 키는 항상 문자열 → Object.entries 로 꺼낸 값은 "3" 이라서 Number() 로 바꿔야 함
 *  - 공동 1등 체크를 빼먹기 쉬움
 *
 * [시간복잡도] O(n)
 */

function solution(array) {
    // 1. 값별 등장 횟수 세기
    const count = array.reduce((acc, num) => {
        acc[num] = (acc[num] || 0) + 1;
        return acc; // reduce 콜백은 꼭 acc 를 반환해야 다음 차례로 넘어감
    }, {});

    // 2. 가장 큰 등장 횟수
    const maxCount = Math.max(...Object.values(count));

    // 3. 그 횟수만큼 나온 값들 (키는 문자열!)
    const modes = Object.keys(count).filter(key => count[key] === maxCount);

    // 4. 하나면 숫자로 반환, 여러 개면 -1
    return modes.length === 1 ? Number(modes[0]) : -1;
}

// [다른 풀이] Map 으로 세기 - 키가 숫자 그대로 유지됨
// function solution(array) {
//     const count = new Map();
//     for (const num of array) count.set(num, (count.get(num) || 0) + 1);
//
//     const maxCount = Math.max(...count.values());
//     const modes = [...count].filter(([, c]) => c === maxCount);
//     return modes.length === 1 ? modes[0][0] : -1;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[1, 2, 3, 3, 3, 4]], expected: 3 },
    { input: [[1, 1, 2, 2]], expected: -1 },
    { input: [[1]], expected: 1 },
]);
