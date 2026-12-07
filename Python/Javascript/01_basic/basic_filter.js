/**
 * Array.prototype.filter
 * ------------------------------------------------------------
 * 한 줄 요약 : 조건을 통과한 요소만 모아 "새 배열"로 반환 (원본은 그대로)
 * 시그니처   : arr.filter((value, index, array) => boolean)
 * 결과       : 길이 0 ~ arr.length, 요소 값은 그대로 (개수만 줄어듦)
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 조건에 맞는 요소 "여러 개"를 남기고 싶을 때
 *  - 특정 값을 원본 수정 없이 제거할 때
 *  - 조건 만족 개수 세기 : arr.filter(cond).length
 *  - 짝수 / 홀수 / 소수 / 특정 범위 등 조건에 맞는 요소만 추출
 *
 * [이럴 땐 다른 메서드]
 *  - 조건에 맞는 "첫 번째 하나"만 필요    → find / findIndex (찾으면 바로 멈춤)
 *  - 있는지/전부인지 boolean만 필요       → some / every / includes
 *  - 값도 바꿔야 함                       → filter 후 map (또는 reduce 한 번에)
 *
 * [함정]
 *  - 하나도 없으면 undefined가 아니라 빈 배열 [] 반환 → if (result) 는 항상 true
 *  - 중괄호 {}를 쓰면 return 필수. 빠뜨리면 undefined → 전부 걸러짐
 */

const arr = [1, 2, 3, 4, 5];

// 1. 특정 조건에 맞는 요소 추출
const result1 = arr.filter(v => v % 2 === 0);
console.log(result1);
// [2, 4]

// 2. 특정 값 제거
const result2 = arr.filter(v => v !== 3);
console.log(result2);
// [1, 2, 4, 5]

// 3. 여러 조건 적용
const result3 = arr.filter(v => v >= 2 && v <= 4);
console.log(result3);
// [2, 3, 4]

// 3-1. 짝수 or 홀수
const even = arr.filter(v => v % 2 === 0);
const odd = arr.filter(v => v % 2 !== 0);
console.log(even, odd);
// [2, 4] [1, 3, 5]

// 4. 인덱스를 기준으로 추출 (값은 안 쓰므로 _ 로 표기하는 관례)
const result4 = arr.filter((_, i) => i % 2 === 0);
console.log(result4);
// [1, 3, 5]

// 5. 객체의 속성을 기준으로 추출
const users = [
    { name: "Kim", age: 32 },
    { name: "Lee", age: 25 }
];
const result5 = users.filter(user => user.age >= 30);
console.log(result5);
// [{ name: "Kim", age: 32 }]

// 6. 조건 만족 개수 세기 (코테에서 아주 자주 씀) - 
const result6 = arr.filter(v => v % 2 === 0).length;
console.log(result6);
// 2

// 7. falsy 값(0, "", null, undefined, NaN, false) 제거
const result7 = [0, 1, "", null, 2, undefined].filter(Boolean);
console.log(result7);
// [1, 2]

// 8. 중복 제거 - filter + indexOf 는 O(n²) → 데이터 크면 Set 사용
const dup = [3, 1, 3, 2, 1];
const result8a = dup.filter((v, i) => dup.indexOf(v) === i); // O(n²)
const result8b = [...new Set(dup)];                           // O(n), 순서 유지

console.log(result8a, result8b);
// [3, 1, 2] [3, 1, 2]

// 9. 차집합 / 교집합 - 비교 대상은 Set으로 만들어 has() 사용 (includes는 O(n))
const a = [1, 2, 3, 4];
const bSet = new Set([3, 4, 5]);
const diff = a.filter(v => !bSet.has(v));
const inter = a.filter(v => bSet.has(v));
console.log(diff, inter);
// [1, 2] [3, 4]

// [함정] 중괄호 쓰고 return 빠뜨림 → 전부 걸러짐
const wrong = arr.filter(v => { v > 2; });
console.log(wrong);
// []

// [비교] 하나만 찾을 땐 find, 존재 여부만 알고 싶을 땐 some
console.log(users.find(u => u.age >= 30)); // { name: "Kim", age: 32 }  (없으면 undefined)
console.log(arr.some(v => v > 4));          // true
console.log(arr.every(v => v > 0));         // true
