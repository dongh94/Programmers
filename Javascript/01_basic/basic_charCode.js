/**
 * 문자 ↔ 숫자 코드 : charCodeAt / String.fromCharCode  (+ codePointAt)
 * ------------------------------------------------------------
 * 한 줄 요약 : 문자를 유니코드 숫자로, 숫자를 문자로 바꿈 → 알파벳 "계산"이 가능해짐
 * 시그니처   : str.charCodeAt(index)        → 숫자 (예: "A" → 65)
 *              String.fromCharCode(...codes) → 문자열 (예: 65 → "A")
 * 외워둘 값  : "0" = 48,  "A" = 65,  "a" = 97   (알파벳은 26개 연속)
 * 시간복잡도 : O(1)
 *
 * [언제 쓰나]
 *  - 알파벳을 n칸 밀기 (시저 암호)
 *  - 알파벳 → 0~25 인덱스로 바꿔서 길이 26 배열로 개수 세기
 *  - a~z 문자 목록 만들기
 *
 * [이럴 땐 다른 방법]
 *  - 단순히 소문자인지 확인 → c >= "a" && c <= "z" (문자열끼리 비교 가능)
 *  - 숫자 문자 → 숫자         → Number(c) 가 더 읽기 쉬움
 *
 * [함정]
 *  - 밀어서 z 를 넘어가면 다시 a 로 돌아오게 % 26 처리 필요
 *  - 이모지 등은 charCodeAt 이 반쪽만 줌 → codePointAt
 *  - charCodeAt 은 index 범위를 벗어나면 NaN 반환
 */

// 1. 기본 변환 - index 번째 문자 코드
console.log("A".charCodeAt(0), "a".charCodeAt(0), "0".charCodeAt(0));
// 65 97 48
console.log(String.fromCharCode(65), String.fromCharCode(72, 105));
// "A" "Hi"

// 2. 문자열의 i번째 문자 코드 - "c"
console.log("abc".charCodeAt(2));
// 99

// 3. 알파벳 → 0 ~ 25 인덱스
const toIndex = c => c.charCodeAt(0) - 97;
console.log(toIndex("a"), toIndex("z"));
// 0 25

// 4. a ~ z 문자열 만들기
console.log(Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i)).join(""));
// "abcdefghijklmnopqrstuvwxyz"

// 5. 시저 암호 - 대소문자 유지, 공백은 그대로, z 다음은 a
function caesar(str, n) {
    return [...str].map(c => {
        if (c === " ") return c;
        const base = c >= "a" ? 97 : 65; // 소문자면 'a', 대문자면 'A' 기준
        return String.fromCharCode(((c.charCodeAt(0) - base + n) % 26) + base);
    }).join("");
}
console.log(caesar("a B z", 4));
// "e F d"

// 6. 길이 26 배열로 알파벳 개수 세기
const counts = Array(26).fill(0);
for (const c of "banana") counts[c.charCodeAt(0) - 97]++;
console.log(counts.slice(0, 3), counts[13]);
// [3, 1, 0] 2   ← a:3, b:1, c:0 ... n:2

// 7. 대문자 ↔ 소문자는 32 차이
console.log(String.fromCharCode("a".charCodeAt(0) - 32));
// "A"

// 8. 숫자 문자 → 숫자
console.log("7".charCodeAt(0) - 48, Number("7"));
// 7 7

// [비교] 범위 검사는 문자 비교로 충분
const c = "k";
console.log(c >= "a" && c <= "z");
// true

// [함정] 이모지
console.log("😀".charCodeAt(0), "😀".codePointAt(0));
// 55357 128512
