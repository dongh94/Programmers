/**
 * 문자열 변환 : toUpperCase/toLowerCase, replace/replaceAll, trim, repeat, padStart/padEnd
 * ------------------------------------------------------------
 * 한 줄 요약 : 문자열을 바꾼 "새 문자열"을 반환 (원본은 절대 안 바뀜)
 * 시그니처   : str.replace(pattern, replacement)     // 문자열 pattern 이면 첫 번째만
 *              str.replaceAll(pattern, replacement)  // 전부
 *              str.repeat(n)
 *              str.padStart(targetLength, padString) / padEnd(...)
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 대소문자 통일 후 비교 / 대소문자 뒤집기
 *  - 특정 문자(모음, 숫자 등) 제거·치환
 *  - 같은 문자열 반복 (별 찍기, 구분선)
 *  - 자릿수 맞추기 (2진수 8자리, 시간 "09:05")
 *
 * [함정]
 *  - 반환값을 안 받으면 아무 일도 안 일어남: s.toUpperCase(); 만 쓰면 s 는 그대로
 *  - replace("a", ...) 는 첫 번째 하나만 바꿈 → replaceAll 또는 정규식 /a/g
 *  - replaceAll 에 정규식을 넘길 땐 g 플래그 필수 (없으면 TypeError)
 */

// 1. 대소문자 변환
console.log("Hello".toUpperCase(), "Hello".toLowerCase());
// "HELLO" "hello"

// 2. 대소문자 뒤집기
const swapCase = str =>
    [...str].map(c => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("");
console.log(swapCase("aBc"));
// "AbC"

// 3. replace - 첫 번째만
console.log("a-b-c".replace("-", "+"));
// "a+b-c"

// 4. replaceAll / 정규식 g - 전부
console.log("a-b-c".replaceAll("-", "+"), "a-b-c".replace(/-/g, "+"));
// "a+b+c" "a+b+c"

// 5. 정규식으로 특정 문자 제거 - 모음 제거, 숫자 제거
console.log("programmers".replace(/[aeiou]/g, ""), "a1b2c3".replace(/[0-9]/g, ""));
// "prgrmmrs" "abc"

// 6. 여러 문자 한꺼번에 제거 (공백 전부 제거)
console.log(" a b  c ".replace(/\s/g, ""));
// "abc"

// 7. 앞뒤 공백 제거
console.log(`[${"  hi  ".trim()}] [${"  hi  ".trimStart()}] [${"  hi  ".trimEnd()}]`);
// [hi] [hi  ] [  hi]

// 8. 반복
console.log("ab".repeat(3), JSON.stringify("*".repeat(0)));
// "ababab" ""

// 9. 별 찍기 (직각삼각형)
for (let i = 1; i <= 3; i++) console.log("*".repeat(i));
// *
// **
// ***

// 10. 자릿수 맞추기 - 앞을 0 으로
console.log("5".padStart(3, "0"), "7".padEnd(3, "*"));
// "005" "7**"

// 11. 2진수 8자리
console.log((5).toString(2).padStart(8, "0"));
// "00000101"

// 12. 시간 포맷 "HH:MM"
const h = 9, m = 5;
console.log(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
// "09:05"

// 13. 이미 목표 길이보다 길면 그대로
console.log("12345".padStart(3, "0"));
// "12345"

// [함정 1] 반환값을 안 받음
let word = "hello";
word.toUpperCase();
console.log(word);
// "hello"
word = word.toUpperCase();
console.log(word);
// "HELLO"

// [함정 2] replaceAll + g 없는 정규식
try {
    "a-b".replaceAll(/-/, "+");
} catch (e) {
    console.log(e.constructor.name);
    // TypeError
}
