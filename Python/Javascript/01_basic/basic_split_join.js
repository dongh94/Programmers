/**
 * String.prototype.split / Array.prototype.join
 * ------------------------------------------------------------
 * 한 줄 요약 : split → 문자열을 구분자로 잘라 "배열"로
 *              join  → 배열을 구분자로 이어 "문자열"로
 * 시그니처   : str.split(separator?, limit?)   // separator 는 문자열 또는 정규식
 *              arr.join(separator = ",")
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 입력 문자열 파싱 ("1 2 3" → [1, 2, 3], 여러 줄 입력)
 *  - 문자열을 배열로 바꿔서 배열 메서드(map/filter/sort/reverse) 쓰고 다시 합치기
 *    → 문자열 문제의 기본 패턴:  str.split("") → 배열 메서드 → .join("")
 *
 * [함정]
 *  - join() 의 기본 구분자는 "," → 이어 붙이려면 join("")
 *  - 공백이 연속이면 split(" ") 결과에 빈 문자열 "" 이 섞임 → split(/\s+/)
 *  - "".split(",") 은 [] 가 아니라 [""] (길이 1)
 *  - 이모지 같은 문자는 split("") 하면 깨짐 → [...str] 사용
 */

// ---------- split ----------

// 1. 구분자로 자르기
console.log("a,b,c".split(","));
// ["a", "b", "c"]

// 2. 한 글자씩
console.log("abc".split(""));
// ["a", "b", "c"]

// 3. 공백 구분 숫자 입력 → 숫자 배열
console.log("3 10 7".split(" ").map(Number));
// [3, 10, 7]

// 4. 여러 줄 입력 → 2차원 숫자 배열
console.log("1 2\n3 4".split("\n").map(line => line.split(" ").map(Number)));
// [[1, 2], [3, 4]]

// 5. 연속 공백 / 앞뒤 공백 처리 - trim + 정규식
console.log("  a b   c ".trim().split(/\s+/));
// ["a", "b", "c"]

// 6. limit - 앞에서 n개만
console.log("a,b,c,d".split(",", 2));
// ["a", "b"]

// 7. 여러 구분자 한 번에 (정규식)
console.log("a-b_c d".split(/[-_ ]/));
// ["a", "b", "c", "d"]

// 8. 특정 문자 개수 세기 - 그 문자로 잘린 조각 수 - 1
console.log("banana".split("a").length - 1);
// 3

// ---------- join ----------

// 9. 기본 구분자는 ","
console.log(["a", "b", "c"].join());
// "a,b,c"

// 10. 이어 붙이기 / 공백 / 다른 구분자
console.log(["a", "b", "c"].join(""), ["a", "b", "c"].join(" "), ["2024", "01", "05"].join("-"));
// "abc" "a b c" "2024-01-05"

// 11. split → 배열 메서드 → join 패턴 (단어마다 첫 글자 대문자)
console.log("hello js world".split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" "));
// "Hello Js World"

// 12. 숫자 배열도 join 하면 문자열
console.log([1, 0, 1].join(""), typeof [1, 0, 1].join(""));
// "101" string

// [함정 1] 연속 공백
console.log("a b  c".split(" "));
// ["a", "b", "", "c"]

// [함정 2] 빈 문자열 split
console.log("".split(","), "".split(",").length);
// [""] 1

// [함정 3] null / undefined 는 join 할 때 빈 문자열이 됨
console.log([null, undefined, 1].join("-"));
// "--1"

// [함정 4] 이모지(서로게이트 문자)
console.log("😀a".split("").length, [..."😀a"].length);
// 3 2
