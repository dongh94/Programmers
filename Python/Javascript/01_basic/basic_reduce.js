/**
 * Array.prototype.reduce
 * ------------------------------------------------------------
 * 한 줄 요약 : 배열을 돌면서 누적값(acc)을 갱신해 "하나의 값"으로 접음
 * 시그니처   : arr.reduce((acc, cur, index, array) => nextAcc, initialValue)
 * 결과       : 무엇이든 가능 (숫자, 문자열, 배열, 객체, Map ...)
 * 시간복잡도 : O(n)
 *
 * [언제 쓰나]
 *  - 합계 / 곱 / 최댓값처럼 여러 값을 하나로 합칠 때
 *  - 빈도수 세기 (카운팅) ← 코테 최빈출 패턴
 *  - 기준별로 그룹화하거나, 그룹별 집계(개수/합/평균/최대)를 할 때
 *
 * [이럴 땐 다른 메서드 - reduce로 "할 수는 있지만" 읽기 어려워짐]
 *  - 요소 1:1 변환           → map
 *  - 조건에 맞는 것만 남기기 → filter
 *  - 개수 세기 (조건 하나)   → filter(cond).length 도 충분
 *  - 반복 중 중간에 멈춰야 함 → for...of + break (reduce는 못 멈춤)
 *
 * [함정]
 *  - 초기값을 항상 넣는 습관! 빈 배열 + 초기값 없음 → TypeError
 *  - 콜백에서 acc 를 return 하지 않으면 다음 바퀴 acc 가 undefined
 *  - 객체/배열 누적은 acc 를 직접 수정 후 return acc 가 빠름
 *    (매번 {...acc} 로 복사하면 O(n²))
 */

const arr = [1, 2, 3, 4, 5];

// ============================================================
// Part 1. 숫자 하나로 접기
// ============================================================

// 1. 합계
const result1 = arr.reduce((acc, cur) => acc + cur, 0);
console.log(result1);
// 15

// 2. 곱셈 (곱셈의 초기값은 1)
const result2 = arr.reduce((acc, cur) => acc * cur, 1);
console.log(result2);
// 120

// 3. 최댓값 (최솟값은 Math.min + Infinity)
const result3 = arr.reduce((acc, cur) => Math.max(acc, cur), -Infinity);
console.log(result3);
// 5
// 참고: Math.max(...arr) 가 더 짧지만, 요소가 수십만 개 이상이면
//       스프레드 인자 개수 제한으로 RangeError 가 날 수 있음 → 큰 입력은 reduce/for문

// 4. 조건을 만족하는 요소 개수 (filter(v => v % 2 === 0).length 와 같음)
const result4 = arr.reduce((acc, cur) => (cur % 2 === 0 ? acc + 1 : acc), 0);
console.log(result4);
// 2

// ============================================================
// Part 2. 빈도수 세기 (코테 최빈출)
// ============================================================

// 5. 요소별 등장 횟수 - 객체 버전
const fruits = ["apple", "banana", "apple"];
const result5 = fruits.reduce((acc, cur) => {
    acc[cur] = (acc[cur] ?? 0) + 1;
    return acc;
}, {});
console.log(result5);
// { apple: 2, banana: 1 }

// 5-1. Map 버전 - 키가 숫자여도 타입이 유지되고, 크기는 .size 로 바로 확인
const result5_1 = [3, 1, 3].reduce(
    (map, cur) => map.set(cur, (map.get(cur) ?? 0) + 1), // set()은 map 자신을 반환
    new Map()
);
console.log(result5_1);
// Map(2) { 3 => 2, 1 => 1 }
// (객체였다면 키가 "3", "1" 문자열로 바뀜)

// ============================================================
// Part 3. 그룹화 & 그룹별 집계
// ============================================================

const users = [
    { name: "Kim", age: 32 },
    { name: "Lee", age: 25 },
    { name: "Park", age: 38 },
];
// 그룹 기준을 함수로 빼두면 아래 예제들이 짧아지고, 기준 바꾸기도 쉬움
const ageGroup = user => (user.age >= 30 ? "30s" : "20s");

// 6. 그룹화
const result6 = users.reduce((acc, cur) => {
    const key = ageGroup(cur);
    (acc[key] ??= []).push(cur); // 없으면 [] 만들고 push
    return acc;
}, {});
console.log(result6);
// { "30s": [{ Kim, 32 }, { Park, 38 }], "20s": [{ Lee, 25 }] }
// 참고: Node 21+ 에선 Object.groupBy(users, ageGroup) 한 줄로 가능
//       (코테 환경 Node 버전이 낮으면 없을 수 있으니 reduce 패턴을 알아둘 것)

// 7. 그룹별 개수 (= Part 2 빈도수 세기와 같은 패턴, 키만 함수로 계산)
const result7 = users.reduce((acc, cur) => {
    const key = ageGroup(cur);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
}, {});
console.log(result7);
// { "30s": 2, "20s": 1 }

// 8. 그룹별 합계 (7번에서 + 1 대신 + cur.age)
const result8 = users.reduce((acc, cur) => {
    const key = ageGroup(cur);
    acc[key] = (acc[key] ?? 0) + cur.age;
    return acc;
}, {});
console.log(result8);
// { "30s": 70, "20s": 25 }

// 9. 그룹별 평균 - reduce 로 {sum, count} 집계 → 한 번 더 돌면서 나누기
const sumCount = users.reduce((acc, cur) => {
    const key = ageGroup(cur);
    acc[key] ??= { sum: 0, count: 0 };
    acc[key].sum += cur.age;
    acc[key].count += 1;
    return acc;
}, {});
console.log(sumCount);
// { "30s": { sum: 70, count: 2 }, "20s": { sum: 25, count: 1 } }

const result9 = Object.fromEntries(
    Object.entries(sumCount).map(([key, { sum, count }]) => [key, sum / count])
);
console.log(result9);
// { "30s": 35, "20s": 25 }

// 10. 그룹별 최댓값 요소 (최솟값은 < 를 > 로만 바꾸면 됨)
const result10 = users.reduce((acc, cur) => {
    const key = ageGroup(cur);
    if (!acc[key] || acc[key].age < cur.age) {
        acc[key] = cur;
    }
    return acc;
}, {});
console.log(result10);
// { "30s": { name: "Park", age: 38 }, "20s": { name: "Lee", age: 25 } }

// ============================================================
// [안티패턴] reduce 로 할 수 있지만 더 맞는 메서드가 있는 경우
// ============================================================

// 속성 추출 → map 이 의도가 바로 보임
users.reduce((acc, cur) => { acc.push(cur.name); return acc; }, []); // X
users.map(u => u.name);                                               // O

// 조건 추출 → filter
users.reduce((acc, cur) => (cur.age >= 30 ? [...acc, cur] : acc), []); // X (매번 복사 O(n²))
users.filter(u => u.age >= 30);                                        // O

// ============================================================
// [함정] 초기값 없음 + 빈 배열
// ============================================================
try {
    [].reduce((acc, cur) => acc + cur);
} catch (e) {
    console.log(e.constructor.name, "-", e.message);
    // TypeError - Reduce of empty array with no initial value
}
console.log([].reduce((acc, cur) => acc + cur, 0));
// 0  ← 초기값만 있으면 안전
