/**
 * 숫자 변환 / 판별 : Number, parseInt, toString(radix), Number.isInteger, toFixed, BigInt
 * ------------------------------------------------------------
 * 한 줄 요약 : 문자열 ↔ 숫자 변환, 진법 변환, 정수·NaN 판별, 큰 수 처리
 * 주요 API   : Number(str)              → 전체가 숫자여야 변환 (아니면 NaN)
 *              parseInt(str, radix)     → 앞에서부터 숫자인 부분까지만, radix 진법으로
 *              num.toString(radix)      → radix 진법 문자열로
 *              Number.isInteger / Number.isNaN
 *              num.toFixed(digits)      → 소수점 자리 고정 "문자열"
 *
 * [언제 쓰나]
 *  - 입력 문자열 → 숫자: Number (기본), 부분 파싱이 필요할 때만 parseInt
 *  - 10진수 ↔ 2진수/16진수 (이진 변환 반복하기, 비트 문제)
 *  - 숫자 뒤집기, 자릿수 배열 (String 으로 바꿨다가 다시 Number)
 *  - 2^53 넘는 큰 정수 계산 → BigInt
 *
 * [함정]
 *  - Number("") 와 Number(" ") 는 0 (NaN 이 아님)
 *  - NaN === NaN 은 false → Number.isNaN 사용
 *  - 전역 isNaN("abc") 은 true (변환 후 검사), Number.isNaN("abc") 은 false
 *  - toFixed 는 문자열을 반환하고, 반올림이 기대와 다를 수 있음 ((1.005).toFixed(2) = "1.00")
 *  - 문자열 숫자끼리 비교하면 사전순: "10" < "9" 는 true
 *  - 5.toString() 은 문법 에러 → (5).toString()
 */

// 1. 문자열 → 숫자
console.log(Number("42"), Number(" 7 "), Number("12a"), +"5");
// 42 7 NaN 5

// 2. parseInt / parseFloat - 앞에서부터 숫자인 부분만
console.log(parseInt("12a"), parseInt("a12"), parseFloat("3.14abc"), parseInt("3.99"));
// 12 NaN 3.14 3

// 3. 10진수 → n진수 문자열
console.log((10).toString(2), (255).toString(16), (8).toString(8));
// "1010" "ff" "10"

// 4. n진수 문자열 → 10진수
console.log(parseInt("1010", 2), parseInt("ff", 16));
// 10 255

// 5. 2진수에서 1의 개수
console.log((13).toString(2), [...(13).toString(2)].filter(c => c === "1").length);
// "1101" 3

// 6. 숫자 → 자릿수 배열 → 합
const digits = [...String(12345)].map(Number);
console.log(digits, digits.reduce((a, c) => a + c, 0));
// [1, 2, 3, 4, 5] 15

// 7. 숫자 뒤집기 (뒤의 0 은 사라짐)
console.log(Number([...String(12340)].reverse().join("")));
// 4321

// 8. 정수 판별
console.log(Number.isInteger(5), Number.isInteger(5.0), Number.isInteger(5.5), Number.isInteger("5"));
// true true false false

// 9. NaN 판별
console.log(NaN === NaN, Number.isNaN(NaN), isNaN("abc"), Number.isNaN("abc"));
// false true true false

// 10. 소수점 자리 고정 (문자열 반환)
const fixed = (3.14159).toFixed(2);
console.log(fixed, typeof fixed, Number(fixed));
// "3.14" string 3.14

// 11. 소수점 아래 버림 / 정수 부분만
console.log(Math.floor(3.789 * 100) / 100, Math.trunc(3.789));
// 3.78 3

// 12. 안전한 정수 범위와 BigInt
console.log(Number.MAX_SAFE_INTEGER, 9007199254740993 === 9007199254740992);
// 9007199254740991 true  ← 범위를 넘으면 다른 수가 같게 취급됨
console.log(2n ** 64n, BigInt("12345678901234567890") + 1n);
// 18446744073709551616n 12345678901234567891n
console.log(String(2n ** 64n));
// "18446744073709551616"  ← 출력할 땐 n 없이

// 13. 숫자 문자열끼리 크기 비교는 반드시 숫자로 변환 후
console.log("10" < "9", Number("10") < Number("9"));
// true false

// [함정 1] 빈 문자열과 공백은 0
console.log(Number(""), Number(" "), Number(null), Number(undefined));
// 0 0 0 NaN

// [함정 2] toFixed 반올림 (부동소수점 때문)
console.log((1.005).toFixed(2), (1.5).toFixed(0), (2.5).toFixed(0));
// "1.00" "2" "3"

// [함정 3] 숫자 리터럴에 바로 메서드 호출
console.log((5).toString(), 5..toString());
// "5" "5"
