/**
 * Array.prototype.some / every
 * ------------------------------------------------------------
 * 한 줄 요약 : some  → 하나라도 조건을 만족하면 true
 *              every → 모두 조건을 만족해야 true
 * 시그니처   : arr.some((value, index, array) => boolean)
 * 결과       : boolean
 * 시간복잡도 : O(n), 답이 정해지는 순간 바로 멈춤 (단락 평가)
 *
 * [언제 쓰나]
 *  - "~인 게 있나?" → some,  "전부 ~인가?" → every
 *  - 유효성 검사 (모든 문자가 숫자인지, 모든 값이 범위 안인지)
 *  - filter(...).length > 0 을 쓰고 있다면 some 으로 바꾸기 (끝까지 안 돌아도 됨)
 *
 * [이럴 땐 다른 메서드]
 *  - 원시값 하나가 있는지만 → includes
 *  - 조건 맞는 요소 자체가 필요 → find / filter
 *
 * [함정]
 *  - 빈 배열: [].some(...) 은 false, [].every(...) 는 true (반례가 없으므로 참)
 */

const arr = [1, 2, 3, 4, 5];

// 1. 하나라도 4보다 큰 게 있나?
console.log(arr.some(v => v > 4));
// true

// 2. 전부 양수인가?
console.log(arr.every(v => v > 0));
// true

// 3. 전부 짝수인가?
console.log(arr.every(v => v % 2 === 0));
// false

// 4. 단락 평가 - 답이 나오면 바로 멈춤 (몇 번 돌았는지 세기)
let count = 0;
arr.some(v => { count++; return v === 2; });
console.log(count);
// 2  ← 2를 찾자마자 멈춤, 5번 다 돌지 않음

// 5. 문자열의 모든 문자가 숫자인가?
const isAllDigits = s => [...s].every(c => c >= "0" && c <= "9");
console.log(isAllDigits("1234"), isAllDigits("12a4"));
// true false

// 6. 오름차순으로 정렬되어 있나? (인덱스로 이전 값과 비교)
const isSorted = a => a.every((v, i) => i === 0 || a[i - 1] <= v);
console.log(isSorted([1, 2, 2, 5]), isSorted([1, 3, 2]));
// true false

// 7. 2차원 배열에 0 이 하나라도 있나?
const grid = [[1, 2], [3, 0]];
console.log(grid.some(row => row.includes(0)));
// true

// 8. 객체 배열 - 미성년자가 있나? 전원 성인인가?
const users = [{ age: 32 }, { age: 17 }];
console.log(users.some(u => u.age < 19), users.every(u => u.age >= 19));
// true false

// [함정] 빈 배열
console.log([].some(v => v > 0), [].every(v => v > 0));
// false true

// [비교] 중복이 있는지는 some 보다 Set 크기 비교가 간단하고 빠름 (O(n))
const dup = [1, 2, 3, 2];
console.log(new Set(dup).size !== dup.length);
// true
