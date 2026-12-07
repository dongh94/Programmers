/**
 * Set
 * ------------------------------------------------------------
 * 한 줄 요약 : 중복 없는 값들의 모음. 있는지 확인(has)이 O(1)
 * 주요 API   : new Set(iterable?)
 *              set.add(v)    → set 자신 (체이닝 가능)
 *              set.has(v)    → boolean
 *              set.delete(v) → 지웠으면 true
 *              set.size      → 개수 (length 아님!)
 *              [...set]      → 배열로
 * 시간복잡도 : add / has / delete 평균 O(1)
 *
 * [언제 쓰나]
 *  - 중복 제거
 *  - "이미 봤나?" 확인 (방문 체크, 중복 등장 확인)
 *  - 배열의 includes 를 반복문 안에서 쓰고 있다면 → Set 으로 바꾸면 빨라짐
 *  - 교집합 / 합집합 / 차집합
 *
 * [이럴 땐 다른 자료구조]
 *  - 값마다 개수나 정보를 붙여야 함 → Map
 *  - 순서/인덱스로 접근해야 함       → 배열 (Set 은 set[0] 불가)
 *
 * [함정]
 *  - 객체/배열은 참조로 비교 → 좌표 [x, y] 는 문자열 키 `${x},${y}` 로 저장
 *  - 1 과 "1" 은 다른 값
 *  - new Set("abc") 는 문자 단위로 쪼개짐 → {"a", "b", "c"}
 *  - 크기는 .size (length 는 undefined)
 */

// 1. 중복 제거 (삽입 순서 유지)
console.log([...new Set([3, 1, 3, 2, 1])]);
// [3, 1, 2]

// 2. 문자열 중복 문자 제거
console.log([...new Set("banana")].join(""));
// "ban"

// 3. 기본 조작
const set = new Set();
set.add(1).add(2).add(2);
console.log(set.size, set.has(2), set.delete(2), set.has(2));
// 2 true true false

// 4. 서로 다른 값의 개수
console.log(new Set(["a", "b", "a", "c"]).size);
// 3

// 5. 중복이 있는지
const arr = [1, 2, 3, 2];
console.log(new Set(arr).size !== arr.length);
// true

// 6. 처음으로 중복 등장한 값 (본 적 있는지 체크)
const seen = new Set();
let firstDup;
for (const v of [5, 3, 7, 3, 5]) {
    if (seen.has(v)) { firstDup = v; break; }
    seen.add(v);
}
console.log(firstDup);
// 3

// 7. 집합 연산 (Node 22+ 에는 set.intersection 등이 있지만 코테 환경 고려해 filter 사용)
const A = new Set([1, 2, 3, 4]);
const B = new Set([3, 4, 5]);
const union = new Set([...A, ...B]);
const inter = [...A].filter(v => B.has(v));
const diff = [...A].filter(v => !B.has(v));
console.log([...union], inter, diff);
// [1, 2, 3, 4, 5] [3, 4] [1, 2]

// 8. 순회 - for...of 로 값 꺼내기
for (const v of new Set(["x", "y"])) console.log(v);
// x
// y

// 9. 좌표 방문 체크 - 문자열 키로
const visited = new Set();
visited.add(`${1},${2}`);
console.log(visited.has("1,2"), visited.has(`${2},${1}`));
// true false

// [함정 1] 배열/객체는 참조 비교
const pts = new Set();
pts.add([1, 2]);
console.log(pts.has([1, 2]));
// false  ← 다른 배열 객체

// [함정 2] 타입이 다르면 다른 값
console.log(new Set([1, "1"]));
console.log(new Set([1, "1"]).size);
// 2


// [함정 3] 문자열을 그대로 넘기면 문자 단위로 쪼개짐
console.log([...new Set("abc")], [...new Set(["abc"])]);
// ["a", "b", "c"] ["abc"]

// [함정 4] length 가 아니라 size
console.log(new Set([1, 2]).length, new Set([1, 2]).size);
// undefined 2
