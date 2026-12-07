/**
 * [프로그래머스 Lv.0] 문자열 계산하기
 * 관련 개념 : ../../01_basic/basic_split_join.js (split(" ") 로 공백 기준 토큰 나누기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "문자열 계산하기" 검색 (Lv.0, 코딩테스트 입문)
 *
 * [문제 요약]
 *  - "3 + 4" 처럼 숫자와 연산자가 공백 하나로 구분된 수식 문자열 my_string 이 주어짐
 *  - 연산자는 + 와 - 만 나옴, 수식은 항상 올바른 형태
 *  - 계산 결과(정수)를 반환
 *
 * [입출력 예]
 *  my_string    result
 *  "3 + 4"      7
 *
 * [풀이 아이디어]
 *  1. split(" ") 으로 쪼갠다          "3 + 4 - 2" → ["3", "+", "4", "-", "2"]
 *  2. 첫 숫자를 결과값으로 시작
 *  3. 그 뒤로 (연산자, 숫자) 쌍씩 2칸씩 건너뛰며 더하거나 뺀다
 *
 * [함정]
 *  - split 결과는 전부 "문자열" → Number() 로 바꾸지 않으면 "3" + "4" = "34" 가 됨
 *  - eval 은 동작은 하지만 보안상/학습상 피하는 게 좋음
 *
 * [시간복잡도] O(n)
 */

function solution(my_string) {
    // 1. 공백 기준으로 토큰 나누기
    const tokens = my_string.split(" ");

    // 2. 첫 숫자로 시작
    let result = Number(tokens[0]);

    // 3. [연산자, 숫자] 쌍씩 처리 (인덱스 1, 3, 5 ... 가 연산자)
    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const value = Number(tokens[i + 1]);

        if (operator === "+") result += value;
        else result -= value;
    }

    return result;
}

// [다른 풀이] "- " 를 "+ -" 로 바꾸면 모두 덧셈이 됨 → split + reduce
// function solution(my_string) {
//     return my_string
//         .split(" - ").join(" + -")   // "3 - 4" → "3 + -4"
//         .split(" + ")
//         .reduce((sum, n) => sum + Number(n), 0);
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["3 + 4"], expected: 7 },
    { input: ["10 - 3 + 2"], expected: 9 },
    { input: ["1 - 5"], expected: -4 }, // 결과가 음수
]);
