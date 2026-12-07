/**
 * Array.prototype.map
 * ------------------------------------------------------------
 * 한 줄 요약 : 모든 요소를 1:1로 변환한 "새 배열" 반환 (원본은 그대로)
 * 시그니처   : arr.map((value, index, array) => newValue)
 * 결과       : 길이는 항상 arr.length 와 같음 (개수는 그대로, 값만 바뀜)
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 모든 요소를 같은 규칙으로 바꿀 때 (계산, 타입 변환, 모양 변환)
 *  - 객체 배열에서 특정 속성만 뽑을 때
 *  - 입력 문자열을 숫자 배열로 바꿀 때 (코테 단골)
 *
 * [이럴 땐 다른 메서드]
 *  - 일부만 남기고 싶음                 → filter (map은 개수를 못 줄임)
 *  - 결과 배열이 필요 없고 실행만 할 것 → forEach / for...of
 *  - 하나의 값(합계, 객체 등)으로 모음  → reduce
 *
 * [함정]
 *  - 중괄호 {}를 쓰면 return 필수. 빠뜨리면 [undefined, ...]
 *  - 객체를 바로 반환하려면 소괄호로 감싸기: v => ({ value: v })
 *  - arr.map(parseInt) 는 index가 진법(radix)으로 들어가서 깨짐 → map(Number)
 *  - new Array(n).map(...) 은 빈 슬롯이라 콜백이 안 돎 → Array.from 사용
 */

const arr = [1, 2, 3, 4, 5];

// 1. 값 변환
const result1 = arr.map(v => v * 2);
console.log(result1);
// [2, 4, 6, 8, 10]

// 2. 타입 변환 (String / Number 를 콜백으로 바로 넘겨도 됨)
const result2 = arr.map(String);
console.log(result2);
// ["1", "2", "3", "4", "5"]

// 3. 조건에 따른 변환 (조건식 결과 = boolean 배열)
const result3 = arr.map(v => v % 2 === 0);
console.log(result3);
// [false, true, false, true, false]

// 3-1. 조건에 따라 다른 값으로 변환 (삼항 연산자)
const result3_1 = arr.map(v => (v % 2 === 0 ? "짝" : "홀"));
console.log(result3_1);
// ["홀", "짝", "홀", "짝", "홀"]

// 4. 객체로 변환 - 객체 리터럴은 ( ) 로 감싸야 함
const result4 = arr.map((v, i) => ({ value: v, index: i }));
console.log(result4);
// [{ value: 1, index: 0 }, { value: 2, index: 1 }, ...]

// 5. 특정 속성 추출
const users = [{ name: "Kim" }, { name: "Lee" }];
const result5 = users.map(user => user.name);
console.log(result5);
// ["Kim", "Lee"]

// 6. 숫자 문자열 → 숫자 배열 (각 자릿수 다루는 문제에서 자주 씀)
const result6 = [..."12345"].map(Number);   // "12345".split("").map(Number) 와 같음
console.log(result6);
// [1, 2, 3, 4, 5]

// 7. 공백 구분 입력 → 숫자 배열
const result7 = "3 10 7".split(" ").map(Number);
console.log(result7);
// [3, 10, 7]

// 8. 길이 n 배열 만들기 - Array.from(유사배열, mapFn) 이 map 역할
const result8 = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(result8);
// [1, 2, 3, 4, 5]

// 9. 2차원 배열 초기화 (n x m, 0으로 채움)
const grid = Array.from({ length: 2 }, () => Array(3).fill(0));
grid[0][0] = 9;
console.log(grid);
// [[9, 0, 0], [0, 0, 0]]  ← 행마다 별개 배열

// [함정 1] Array(n).fill([]) 은 모든 행이 "같은 배열"을 공유
const badGrid = Array(2).fill([]);
badGrid[0].push(1);
console.log(badGrid);
// [[1], [1]]

// [함정 2] parseInt 를 그대로 넘기면 (value, index) 가 (문자열, 진법) 으로 들어감
console.log(["1", "2", "3"].map(parseInt));
// [1, NaN, NaN]
console.log(["1", "2", "3"].map(Number));
// [1, 2, 3]

// [함정 3] 중괄호 쓰고 return 빠뜨림
console.log(arr.map(v => { v * 2; }));
// [undefined, undefined, undefined, undefined, undefined]

// [함정 4] new Array(n) 은 빈 슬롯이라 map 콜백이 실행되지 않음
console.log(new Array(3).map(() => 0));
// [ <3 empty items> ]
