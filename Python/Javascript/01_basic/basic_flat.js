/**
 * Array.prototype.flat / flatMap
 * ------------------------------------------------------------
 * 한 줄 요약 : flat    → 중첩 배열을 지정한 깊이만큼 펼침
 *              flatMap → map 한 뒤 1단계 flat (map + flat(1))
 * 시그니처   : arr.flat(depth = 1)
 *              arr.flatMap((value, index, array) => 배열 또는 값)
 * 결과       : 새 배열 (원본 유지)
 * 시간복잡도 : O(전체 요소 수)
 *
 * [언제 쓰나]
 *  - 2차원 격자를 1차원으로 펼쳐서 합계·개수·최댓값 구할 때
 *  - 요소 하나를 여러 개로 늘리거나(1:N), 없애거나(1:0) 하면서 변환할 때 (flatMap)
 *  - 두 배열의 모든 조합 만들기
 *
 * [이럴 땐 다른 메서드]
 *  - 1:1 변환 → map
 *  - 그냥 걸러내기만 → filter
 *
 * [함정]
 *  - flat() 기본 깊이는 1 → 깊게 중첩되면 flat(Infinity)
 *  - flatMap 은 1단계만 펼침 (깊이 지정 불가)
 */

// 1. 기본 1단계
console.log([1, [2, [3, [4]]]].flat());
// [1, 2, [3, [4]]]

// 2. 깊이 지정
console.log([1, [2, [3, [4]]]].flat(2));
// [1, 2, 3, [4]]

// 3. 끝까지 전부
console.log([1, [2, [3, [4]]]].flat(Infinity));
// [1, 2, 3, 4]

// 4. 2차원 격자 → 1차원 → 합계 / 최댓값
const grid = [[1, 2], [3, 4], [5, 6]];
const flatGrid = grid.flat();
console.log(flatGrid.reduce((a, c) => a + c, 0), Math.max(...flatGrid));
// 21 6

// 5. 2차원 격자에서 특정 값 개수
console.log([[1, 0], [0, 1]].flat().filter(v => v === 1).length);
// 2

// 6. flatMap - 문장 배열 → 단어 배열
console.log(["a b", "c d"].flatMap(s => s.split(" ")));
// ["a", "b", "c", "d"]

// 7. flatMap - filter + map 을 한 번에 (빈 배열을 반환하면 제거됨)
console.log([1, 2, 3, 4].flatMap(v => (v % 2 === 0 ? [v * 10] : [])));
// [20, 40]

// 8. flatMap - 요소를 여러 개로 늘리기 (1:N)
console.log([1, 2].flatMap(v => [v, v]));
// [1, 1, 2, 2]

// 9. 두 배열의 모든 조합
console.log([1, 2].flatMap(a => ["x", "y"].map(b => a + b)));
// ["1x", "1y", "2x", "2y"]

// 10. 빈 슬롯은 제거됨
console.log([1, , 3].flat());
// [1, 3]

// [함정] flatMap 은 1단계만 펼침
console.log([[1], [2]].flatMap(v => [v]));
// [[1], [2]]
