/**
 * Array.prototype.includes / indexOf / lastIndexOf
 * ------------------------------------------------------------
 * 한 줄 요약 : 배열에 "특정 값"이 있는지(includes) / 어디 있는지(indexOf) 확인
 * 시그니처   : arr.includes(value, fromIndex?)    → boolean
 *              arr.indexOf(value, fromIndex?)     → 인덱스, 없으면 -1
 *              arr.lastIndexOf(value, fromIndex?) → 뒤에서부터 찾은 인덱스
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 원시값(숫자, 문자열)이 배열에 있는지 / 몇 번째에 있는지
 *  - 콜백 없이 "값 그대로" 비교하면 될 때
 *
 * [이럴 땐 다른 방법]
 *  - 조건으로 찾아야 함 (v > 3 등)       → some / find / findIndex
 *  - 객체를 찾아야 함                   → some / find (includes 는 참조 비교)
 *  - 반복문 안에서 여러 번 존재 확인     → Set 으로 바꾸고 has() (O(1))
 *
 * [함정]
 *  - indexOf 는 NaN 을 못 찾음 (includes 는 찾음)
 *  - 객체는 내용이 같아도 다른 객체면 false
 *  - 반복문 안의 includes 는 O(n·m) → 입력이 크면 시간초과 원인
 */

const arr = [1, 2, 3, 2];

// 1. 있는지 확인
console.log(arr.includes(2), arr.includes(9));
// true false

// 2. 처음 / 마지막 위치
console.log(arr.indexOf(2), arr.lastIndexOf(2));
// 1 3

// 3. 없으면 -1
console.log(arr.indexOf(9));
// -1

// 4. fromIndex - 특정 위치부터 찾기
console.log(arr.indexOf(2, 2));
// 3

// 5. 특정 값의 "모든" 위치 찾기
const positions = arr.map((v, i) => (v === 2 ? i : -1)).filter(i => i !== -1);
console.log(positions);
// [1, 3]

// 6. 허용된 값인지 검사 (값 목록이 작을 때 깔끔)
const op = "+";
console.log(["+", "-", "*", "/"].includes(op));
// true

// 7. 반복문 안에서 존재 확인 - Set 으로 바꾸면 O(n·m) → O(n + m)
const banned = ["b", "d"];
const bannedSet = new Set(banned);
console.log(["a", "b", "c", "d"].filter(c => !bannedSet.has(c)));
// ["a", "c"]

// [함정 1] NaN
console.log([NaN].includes(NaN), [NaN].indexOf(NaN));
// true -1

// [함정 2] 객체는 참조 비교 → 내용으로 찾으려면 some
const points = [{ x: 1, y: 2 }];
console.log(points.includes({ x: 1, y: 2 }), points.some(p => p.x === 1 && p.y === 2));
// false true

// [함정 3] 타입이 다르면 다른 값 (=== 비교)
console.log([1, 2, 3].includes("1"));
// false
