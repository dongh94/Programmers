/**
 * Array.prototype.slice / splice
 * ------------------------------------------------------------
 * 한 줄 요약 : slice  → 일부를 "잘라서 복사" (원본 유지)
 *              splice → 원본에서 "삭제/삽입/교체" (원본 변경)
 * 시그니처   : arr.slice(start?, end?)                        // end 는 미포함
 *              arr.splice(start, deleteCount?, ...itemsToAdd)  // 두 번째 인자는 "개수"
 * 결과       : slice  → 잘라낸 새 배열
 *              splice → "삭제된 요소들"의 배열 (원본은 바뀐 상태)
 * 시간복잡도 : 둘 다 O(n)
 *
 * [언제 쓰나]
 *  - slice  : 앞/뒤 k개, 구간 추출, 배열 복사, n개씩 묶기
 *  - splice : 배열 중간에 끼워 넣기, 중간 요소 지우기 (원본을 바꿔도 될 때)
 *
 * [이럴 땐 다른 방법]
 *  - 원본 유지하면서 특정 인덱스 삭제 → filter((_, i) => i !== k) / toSpliced (ES2023)
 *  - 맨 끝/맨 앞 추가·삭제            → push / pop / shift / unshift
 *
 * [함정]
 *  - slice(1, 3) 은 인덱스 1, 2 만 (3 미포함)
 *  - splice(1, 3) 은 인덱스 1부터 "3개" (slice 와 두 번째 인자 의미가 다름)
 *  - 반복문 돌면서 splice 하면 인덱스가 밀려서 요소를 건너뜀
 */

const arr = [1, 2, 3, 4, 5];

// ---------- slice (원본 유지) ----------

// 1. 구간 자르기 [start, end)
console.log(arr.slice(1, 3));
// [2, 3]

// 2. start 부터 끝까지
console.log(arr.slice(2));
// [3, 4, 5]

// 3. 음수 인덱스 - 뒤에서부터
console.log(arr.slice(-2), arr.slice(0, -1));
// [4, 5] [1, 2, 3, 4]

// 4. 얕은 복사 (원본 보호용, [...arr] 와 같음)
const copy = arr.slice();
copy[0] = 99;
console.log(arr[0], copy[0]);
// 1 99

// 5. n개씩 묶기 (chunk)
const chunk = (a, n) =>
    Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
console.log(chunk([1, 2, 3, 4, 5, 6, 7], 3));
// [[1, 2, 3], [4, 5, 6], [7]]

// 6. 범위를 넘어가도 에러 없이 가능한 만큼만
console.log(arr.slice(3, 100));
// [4, 5]

// ---------- splice (원본 변경) ----------

// 7. 삭제 - 인덱스 1부터 2개
const a = [1, 2, 3, 4, 5];
const removed = a.splice(1, 2);
console.log(a, removed);
// [1, 4, 5] [2, 3]

// 8. 삽입 - deleteCount 를 0 으로
a.splice(1, 0, "x");
console.log(a);
// [1, "x", 4, 5]

// 9. 교체 - 1개 지우고 그 자리에 넣기
a.splice(0, 1, "y");
console.log(a);
// ["y", "x", 4, 5]

// 10. 원본 유지하면서 인덱스 2 삭제
console.log(arr.filter((_, i) => i !== 2));
// [1, 2, 4, 5]

// [함정 1] 반복문 안에서 splice → 인덱스가 밀려서 하나 건너뜀
const b = [1, 2, 2, 3];
for (let i = 0; i < b.length; i++) {
    if (b[i] === 2) b.splice(i, 1);
}
console.log(b);
// [1, 2, 3]  ← 2 가 하나 남음
// 해결: 뒤에서부터 돌거나(for i = len-1 → 0), 그냥 filter 사용

// [함정 2] slice 와 splice 의 두 번째 인자
const c = [10, 20, 30, 40, 50];
console.log(c.slice(1, 3), [...c].splice(1, 3));
// [20, 30] [20, 30, 40]
