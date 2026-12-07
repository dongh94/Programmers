/**
 * [프로그래머스 Lv.0] 인덱스 바꾸기
 * 관련 개념 : ../../01_basic/basic_split_join.js (split("") 로 배열화 → 자리 바꾸기 → join(""))
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "인덱스 바꾸기" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - 문자열 my_string 과 정수 num1, num2 가 주어짐
 *  - my_string 의 num1 번째 글자와 num2 번째 글자(0부터 셈)를 맞바꾼 문자열을 반환
 *  - 공백도 한 글자로 취급
 *
 * [입출력 예]
 *  my_string       num1   num2   result
 *  "hello"         1      2      "hlelo"
 *  "I love you"    3      6      "I l veoyou"
 *
 * [풀이 아이디어]
 *  1. split("") 으로 글자 배열을 만든다
 *  2. 배열에서 두 칸의 값을 맞바꾼다 (구조 분해 할당 [a, b] = [b, a])
 *  3. join("") 으로 다시 문자열로
 *
 * [왜 이 방법?]
 *  - 문자열은 my_string[1] = "x" 처럼 한 글자만 바꿀 수 없음 (불변, 대입해도 무시됨)
 *  - 배열은 칸 단위로 바꿀 수 있으니 "배열로 바꿨다가 → 다시 문자열로"
 *
 * [시간복잡도] O(n)
 */

function solution(my_string, num1, num2) {
    // 1. 글자 배열로
    const chars = my_string.split("");

    // 2. 두 칸 맞바꾸기
    [chars[num1], chars[num2]] = [chars[num2], chars[num1]];

    // 3. 다시 문자열로
    return chars.join("");
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["hello", 1, 2], expected: "hlelo" },
    { input: ["I love you", 3, 6], expected: "I l veoyou" },
]);
