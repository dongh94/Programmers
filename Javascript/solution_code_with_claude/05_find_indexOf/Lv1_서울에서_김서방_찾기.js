/**
 * [프로그래머스 Lv.1] 서울에서 김서방 찾기
 * 관련 개념 : ../../01_basic/basic_includes_indexOf.js (indexOf 로 값의 위치 찾기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "서울에서 김서방 찾기" 검색
 *
 * [문제 요약]
 *  - 이름 문자열 배열 seoul 이 주어짐
 *  - "Kim" 이 몇 번 인덱스에 있는지 찾아 "김서방은 x에 있다" 문자열로 반환
 *  - "Kim" 은 반드시 딱 한 번 들어 있음
 *
 * [입출력 예]
 *  seoul            return
 *  ["Jane", "Kim"]  "김서방은 1에 있다"
 *
 * [풀이 아이디어]
 *  1. seoul.indexOf("Kim") 으로 위치를 구한다
 *  2. 템플릿 리터럴로 문장을 만든다
 *
 * [왜 이 방법?]
 *  - 원시값(문자열)을 "값 그대로" 찾는 거라 콜백이 필요 없음 → indexOf
 *  - 조건으로 찾아야 했다면 findIndex(name => ...) 를 썼을 것
 *
 * [시간복잡도] O(n)
 */

function solution(seoul) {
    // 1. "Kim" 의 위치
    const index = seoul.indexOf("Kim");

    // 2. 문장 만들기
    return `김서방은 ${index}에 있다`;
}

// [다른 풀이] findIndex 는 "조건"으로 찾을 때 - 여기선 indexOf 가 더 간단
// function solution(seoul) {
//     return `김서방은 ${seoul.findIndex(name => name === "Kim")}에 있다`;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["Jane", "Kim"]], expected: "김서방은 1에 있다" },
    { input: [["Kim"]], expected: "김서방은 0에 있다" },
]);
