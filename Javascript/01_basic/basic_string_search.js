/**
 * 문자열 검색 : includes, indexOf, lastIndexOf, startsWith, endsWith, match
 * ------------------------------------------------------------
 * 한 줄 요약 : 문자열 안에 특정 부분 문자열이 있는지 / 어디 있는지 / 몇 번 나오는지
 * 시그니처   : str.includes(sub, from?)       → boolean
 *              str.indexOf(sub, from?)        → 위치, 없으면 -1
 *              str.startsWith(sub) / endsWith(sub) → boolean
 *              str.match(regex)               → 매칭 배열 또는 null
 * 시간복잡도 : 대략 O(n·m) (n: 문자열 길이, m: 찾는 문자열 길이)
 *
 * [언제 쓰나]
 *  - 포함 여부 → includes
 *  - 위치가 필요 → indexOf (반복하면 모든 위치)
 *  - 접두사 / 접미사 → startsWith / endsWith (전화번호 목록, 파일 확장자)
 *  - 패턴(숫자들, 영단어 등)을 뽑아야 함 → match + 정규식 g 플래그
 *
 * [함정]
 *  - match(/.../g) 는 하나도 없으면 [] 가 아니라 null → (str.match(re) ?? []).length
 *  - 대소문자 구분함 → 둘 다 toLowerCase() 후 비교
 *  - split 으로 세는 방법은 "겹치는" 경우를 못 셈 ("aaa" 안의 "aa" = 2번인데 1로 나옴)
 */

const s = "hello world hello";

// 1. 포함 여부
console.log(s.includes("world"), s.includes("World"));
// true false

// 2. 접두사 / 접미사
console.log(s.startsWith("hello"), s.endsWith("hello"), "photo.png".endsWith(".png"));
// true true true

// 3. 위치
console.log(s.indexOf("hello"), s.lastIndexOf("hello"), s.indexOf("xyz"));
// 0 12 -1

// 4. 두 번째 등장 위치 - from 인자
console.log(s.indexOf("hello", 1));
// 12

// 5. 모든 위치 찾기 (겹치는 것 포함)
const findAll = (str, sub) => {
    const result = [];
    let i = str.indexOf(sub);
    while (i !== -1) {
        result.push(i);
        i = str.indexOf(sub, i + 1); // i + sub.length 로 하면 안 겹치게 셈
    }
    return result;
};
console.log(findAll(s, "hello"), findAll("aaa", "aa"));
// [0, 12] [0, 1]

// 6. 등장 횟수 (안 겹치는 경우) - split 활용
console.log(s.split("hello").length - 1);
// 2

// 7. 대소문자 무시하고 검색
console.log("Hello World".toLowerCase().includes("world"));
// true

// 8. 정규식으로 숫자만 뽑기
console.log("a1b22c333".match(/\d+/g));
// ["1", "22", "333"]

// 9. 뽑은 숫자 합계
console.log("a1b22c333".match(/\d+/g).map(Number).reduce((a, c) => a + c, 0));
// 356

// 10. 정규식으로 포함 여부 - test
console.log(/^[0-9]+$/.test("12345"), /^[0-9]+$/.test("12a45"));
// true false

// [함정] match 결과가 없으면 null
console.log("abc".match(/\d/g), ("abc".match(/\d/g) ?? []).length);
// null 0
