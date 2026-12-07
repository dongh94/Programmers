/**
 * [프로그래머스 Lv.1] 숫자 문자열과 영단어
 * 관련 개념 : ../../01_basic/basic_string_transform.js (replaceAll / split·join 으로 전부 바꾸기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "숫자 문자열과 영단어" 검색
 *
 * [문제 요약]
 *  - 숫자 일부가 영단어("zero" ~ "nine")로 바뀐 문자열 s 가 주어짐
 *  - 영단어를 다시 숫자로 돌려놓은 "숫자(number)" 를 반환 (문자열 아님!)
 *  - 같은 영단어가 여러 번 나올 수 있음, 결과는 0 으로 시작하지 않음
 *
 * [입출력 예]
 *  s                      return
 *  "one4seveneight"       1478
 *  "23four5six7"          234567
 *  "2three45sixseven"     234567
 *  "123"                  123
 *
 * [풀이 아이디어]
 *  1. 배열 words 의 인덱스 = 그 단어가 뜻하는 숫자   (words[7] === "seven")
 *  2. 0 ~ 9 를 돌면서 s 안의 words[i] 를 전부 i 로 바꾼다
 *  3. 마지막에 Number() 로 숫자 변환
 *
 * [함정]
 *  - replace("one", "1") 은 첫 번째 "one" 만 바꿈 → "oneone" 같은 입력에서 틀림
 *    → replaceAll 또는 split(word).join(digit) 사용
 *  - 반환 타입이 number → 문자열 그대로 반환하면 오답
 *
 * [시간복잡도] O(10 × n)
 */

function solution(s) {
    const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

    for (let i = 0; i < words.length; i++) {
        // words[i] 를 전부 숫자 i 로
        s = s.replaceAll(words[i], String(i));
        // replaceAll 이 없는 환경이라면 → s = s.split(words[i]).join(String(i));
    }

    // 문자열 → 숫자
    return Number(s);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["one4seveneight"], expected: 1478 },
    { input: ["23four5six7"], expected: 234567 },
    { input: ["2three45sixseven"], expected: 234567 },
    { input: ["123"], expected: 123 },
    { input: ["oneoneone"], expected: 111 },
]);
