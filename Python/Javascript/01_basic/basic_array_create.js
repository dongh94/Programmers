/**
 * 배열 만들기 / 합치기 : Array.from, Array(n).fill, Array.of, concat, 스프레드(...)
 * ------------------------------------------------------------
 * 한 줄 요약 : 원하는 길이·값으로 배열을 새로 만들거나, 여러 배열을 합침
 * 시그니처   : Array.from(iterable 또는 { length }, mapFn?)
 *              Array(n).fill(value, start?, end?)
 *              arr.concat(...arrays)  /  [...a, ...b]
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 길이 n 배열을 0 이나 특정 값으로 초기화 (DP 테이블, 방문 배열)
 *  - 1 ~ n 범위 배열 만들기
 *  - 문자열 / Set / Map 을 배열로 바꾸기 (Array.from 또는 [...x])
 *  - 2차원 배열 초기화 (격자, DP)
 *
 * [함정]
 *  - Array(n) 만 쓰면 "빈 슬롯" → map/forEach 콜백이 실행되지 않음
 *  - Array(n).fill([]) / fill({}) 는 모든 칸이 "같은 객체"를 공유
 *  - Array(3) 은 길이 3 배열, Array(1, 2) 는 [1, 2] (인자 개수에 따라 의미가 다름)
 *  - arr.push(...huge) / [...a, ...b] 에서 요소가 수십만 개면 RangeError 가능 → concat
 *  - concat 은 배열만 펼치고, 스프레드는 모든 iterable 펼침
 *  - concat 기본 개념, 심화 개념
 */

// 1. 빈 슬롯 배열 (그대로는 거의 안 씀)
console.log(Array(3));
// [ <3 empty items> ]

// 2. 같은 값으로 채우기
console.log(Array(3).fill(0));
// [0, 0, 0]

// 3. 일부 구간만 채우기 fill(value, start, end) - end 미포함
console.log(Array(5).fill(0).fill(7, 1, 3));
// [0, 7, 7, 0, 0]

// 4. 인덱스 기반으로 채우기
console.log(Array.from({ length: 5 }, (_, i) => i));
// [0, 1, 2, 3, 4]

// 5. 1 ~ n 범위
const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);
console.log(range(3, 7));
// [3, 4, 5, 6, 7]

// 6. 다른 자료형 → 배열
console.log(Array.from("abc"), [..."abc"]);
// ["a", "b", "c"] ["a", "b", "c"]
console.log(Array.from(new Set([1, 1, 2])), [...new Map([["a", 1]])]);
// [1, 2] [["a", 1]]

// 7. 2차원 배열 (n x m)
const grid = Array.from({ length: 2 }, () => Array(3).fill(0));
grid[0][1] = 5;
console.log(grid);
// [[0, 5, 0], [0, 0, 0]]

// 8. 방문 배열 - 1번부터 쓰려면 n+1 크기
const n = 4;
const visited = Array(n + 1).fill(false);
console.log(visited.length);
// 5

// 9. 배열 합치기
const a = [1, 2];
const b = [3, 4];
console.log(a.concat(b), [...a, ...b], [0, ...a, 99]);
// [1, 2, 3, 4] [1, 2, 3, 4] [0, 1, 2, 99]

// 10. concat 은 배열을 한 단계만 펼침
console.log([1].concat([2], [[3]], 4));
// [1, 2, [3], 4]

// 11. Array.of - 인자를 그대로 요소로
console.log(Array.of(3), Array(3).length);
// [3] 3

// [함정 1] 빈 슬롯은 map 이 안 돎
console.log(Array(3).map(() => 1), Array(3).fill().map(() => 1));
// [ <3 empty items> ] [1, 1, 1]

// [함정 2] 객체로 fill 하면 모두 같은 참조
const shared = Array(2).fill([]);
shared[0].push("x");
console.log(shared);
// [["x"], ["x"]]

// [함정 3] concat 기본 개념
const arr = [1,2];
console.log(arr.concat([3, 4], 5, [[6]]));
// [1, 2, 3, 4, 5, [6]] 

// [함정 4] concat 심화 개념 - 배열만 펼치고, 스프레드는 모든 iterable 펼침
console.log(arr.concat(new Set([3, 4]), 5, [[6]]));
// [1, 2, Set(2) { 3, 4 }, 5, [6]]
console.log([...arr, ...new Set([3, 4]), 5, [[6]]]);
// [1, 2, 3, 4, 5, [[6]]]

