/**
 * Array.prototype.find / findIndex / findLast / findLastIndex
 * ------------------------------------------------------------
 * 한 줄 요약 : 조건을 만족하는 "첫 번째 하나"의 값(find) 또는 위치(findIndex)를 반환
 * 시그니처   : arr.find((value, index, array) => boolean)
 * 결과       : find      → 요소 하나, 없으면 undefined
 *              findIndex → 인덱스,   없으면 -1
 * 시간복잡도 : O(n), 단 찾는 순간 바로 멈춤
 *
 * [언제 쓰나]
 *  - id 같은 값으로 객체 하나를 찾을 때
 *  - 조건에 맞는 첫 위치를 알아야 수정/삭제할 수 있을 때 (findIndex)
 *  - 뒤에서부터 찾아야 할 때 (findLast / findLastIndex, ES2023)
 *
 * [이럴 땐 다른 메서드]
 *  - 조건 맞는 것 "전부" 필요      → filter
 *  - 있는지 없는지 boolean 만 필요 → some
 *  - 원시값의 위치만 필요          → indexOf (콜백 없이 값으로 비교)
 *
 * [함정]
 *  - find 결과가 0, "" 같은 falsy 값일 수 있음 → if (found) 대신 found !== undefined
 *  - findIndex 결과가 0 일 수 있음 → if (idx) 대신 idx !== -1
 */

const users = [
    { id: 1, name: "Kim", age: 32 },
    { id: 2, name: "Lee", age: 25 },
    { id: 3, name: "Park", age: 38 },
];

// 1. id 로 객체 하나 찾기
console.log(users.find(u => u.id === 2));
// { id: 2, name: "Lee", age: 25 }

// 2. 없으면 undefined
console.log(users.find(u => u.age > 40));
// undefined

// 3. 없을 수도 있는 결과의 속성 접근 - 옵셔널 체이닝 ?. 으로 에러 방지
console.log(users.find(u => u.age > 40)?.name ?? "없음");
// "없음"

// 4. 조건에 맞는 첫 번째 위치
console.log(users.findIndex(u => u.age >= 30));
// 0

// 5. 없으면 -1
console.log(users.findIndex(u => u.age > 40));
// -1

// 6. 뒤에서부터 찾기 (ES2023)
console.log(users.findLast(u => u.age >= 30).name, users.findLastIndex(u => u.age >= 30));
// "Park" 2

// 7. 찾아서 수정하기 - findIndex 로 위치 얻고 그 자리를 바꿈
const idx = users.findIndex(u => u.id === 2);
if (idx !== -1) users[idx] = { ...users[idx], age: 26 };
console.log(users[1]);
// { id: 2, name: "Lee", age: 26 } - 원본 배열 수정됨
console.log("users", users);

// 8. 숫자 배열에서 조건 맞는 첫 값
console.log([3, 8, 12, 5].find(v => v > 7));
// 8

// [함정 1] 찾은 값이 0 이면 if 문에서 false 처리됨
const found = [0, 1, 2].find(v => v < 1);
console.log(found, found ? "찾음(?)" : "못 찾음(?)", found !== undefined ? "찾음" : "못 찾음");
// 0 "못 찾음(?)" "찾음"

// [함정 2] findIndex 결과 0 도 if 문에서 false
const first = [5, 6].findIndex(v => v === 5);
console.log(first, first !== -1);
// 0 true

// [비교] 원시값 위치는 indexOf 가 더 간단
console.log([3, 8, 12].indexOf(12), [3, 8, 12].findIndex(v => v === 12));
// 2 2
