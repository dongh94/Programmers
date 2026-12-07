/**
 * 문자열 자르기 / 접근 : slice, substring, at, charAt, str[i]
 * ------------------------------------------------------------
 * 한 줄 요약 : 문자열의 일부를 꺼내기 (문자열은 불변 → 항상 새 문자열 반환)
 * 시그니처   : str.slice(start, end?)       // end 미포함, 음수 OK
 *              str.substring(start, end?)   // end 미포함, 음수는 0 취급
 *              str.at(index)                // 음수 OK (-1 = 마지막)
 *              str[i] / str.charAt(i)
 * 시간복잡도 : 한 글자 접근 O(1), slice O(k)
 *
 * [언제 쓰나]
 *  - 앞 n글자, 뒤 n글자, 가운데 글자 뽑기
 *  - 특정 위치 문자 교체 (불변이라 잘라서 다시 붙여야 함)
 *  - 고민되면 slice 하나만 써도 충분 (substring 보다 동작이 직관적)
 *
 * [함정]
 *  - str[0] = "x" 는 아무 효과 없음 (에러도 안 남) - 문자열은 불변
 *  - 범위 밖: str[100] 은 undefined, str.charAt(100) 은 ""
 *  - substring 은 음수를 0 으로, start > end 면 자리를 바꿈 → 헷갈림 주의
 *  - substr 은 deprecated → 쓰지 말 것
 */

const s = "Hello World";

// 1. 한 글자 접근
console.log(s[0], s.charAt(0), s.at(-1), s[s.length - 1]);
// H H d d

// 2. 앞 n글자
console.log(s.slice(0, 5));
// "Hello"

// 3. start 부터 끝까지
console.log(s.slice(6));
// "World"

// 4. 뒤 n글자 (음수)
console.log(s.slice(-5), s.slice(0, -6));
// "World" "Hello"

// 5. 가운데 글자 (길이가 짝수면 가운데 두 글자)
const middle = str => {
    const mid = Math.floor(str.length / 2);
    return str.length % 2 ? str[mid] : str.slice(mid - 1, mid + 1);
};
console.log(middle("abcde"), middle("qwer"));
// "c" "we"

// 6. 특정 위치 문자 교체 - 잘라서 붙이기
const replaceAt = (str, i, ch) => str.slice(0, i) + ch + str.slice(i + 1);
console.log(replaceAt("hello", 0, "J"));
// "Jello"

// 7. 많이 바꿔야 하면 배열로 바꿔서 수정 후 join
const chars = [..."hello"];
chars[1] = "a";
chars[4] = "!";
console.log(chars.join(""));
// "hall!"

// 8. 일정 길이씩 자르기 ("abcdefg" 를 3글자씩)
const str = "abcdefg";
const pieces = [];
for (let i = 0; i < str.length; i += 3) pieces.push(str.slice(i, i + 3));
console.log(pieces);
// ["abc", "def", "g"]

// 9. 문자열도 비교 연산 가능 (사전순)
console.log("apple" < "banana", "a" < "B");
// true false  ← 대문자("B"=66)가 소문자("a"=97)보다 작음

// [함정 1] 문자열은 불변
const t = "cat";
t[0] = "b";
console.log(t);
// "cat"

// [함정 2] 범위 밖 접근
console.log(s[100], JSON.stringify(s.charAt(100)));
// undefined ""

// [함정 3] slice vs substring - 음수와 순서 뒤바뀜
console.log(JSON.stringify(s.slice(5, 0)), s.substring(5, 0));
// "" "Hello"
console.log(s.slice(-3), s.substring(-3));
// "rld" "Hello World"
