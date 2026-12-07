/**
 * Array.prototype.sort / reverse  (+ toSorted, toReversed)
 * ------------------------------------------------------------
 * 한 줄 요약 : 배열 정렬(sort) / 뒤집기(reverse) - "원본을 직접 바꿈"
 * 시그니처   : arr.sort((a, b) => number)
 *              반환값 < 0 : a 가 앞 / > 0 : b 가 앞 / 0 : 순서 유지
 * 결과       : 정렬된 "원본 배열 자신"을 반환 (복사본 아님)
 * 시간복잡도 : sort O(n log n), reverse O(n)
 *
 * [언제 쓰나]
 *  - 크기순 / 길이순 / 사전순 정렬
 *  - 여러 기준 정렬 (점수 내림차순 → 같으면 이름 오름차순)
 *  - 정렬 후 앞·뒤에서 k개 뽑기, 그리디 문제의 전처리
 *
 * [이럴 땐 다른 방법]
 *  - 최댓값/최솟값 하나만 필요 → Math.max / reduce (O(n) 이 더 빠름)
 *  - 원본을 보존해야 함        → [...arr].sort() 또는 arr.toSorted() (ES2023)
 *
 * [함정]
 *  - 비교함수 없이 sort() 하면 "문자열"로 비교 → [10, 1, 2].sort() = [1, 10, 2]
 *  - 원본이 바뀜. 반환값도 같은 배열이라 복사본이라고 착각하기 쉬움
 *  - 비교함수는 boolean 이 아니라 "숫자"를 반환해야 함 ((a, b) => a > b 는 틀림)
 *  - toSorted / toReversed 는 ES2023 → 코테 환경 Node 버전에 따라 없을 수 있음
 */

const nums = [10, 1, 5, 2];

// 1. 숫자 오름차순
console.log([...nums].sort((a, b) => a - b));
// [1, 2, 5, 10]

// 2. 숫자 내림차순
console.log([...nums].sort((a, b) => b - a));
// [10, 5, 2, 1]

// 3. 문자열 사전순 - 기본 sort 가 문자열 비교라 그대로 쓰면 됨
const words = ["banana", "apple", "cherry"];
console.log([...words].sort());
// ["apple", "banana", "cherry"]

// 3-1. 문자열 사전 역순
console.log([...words].sort().reverse());
// ["cherry", "banana", "apple"]

// 3-2. 문자열 비교함수를 직접 쓸 때 - a - b 는 문자열에선 NaN 이라 동작 안 함
console.log([...words].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
// ["apple", "banana", "cherry"]
console.log([...words].sort((a, b) => b.localeCompare(a)));
// ["cherry", "banana", "apple"]

// 4. 문자열 길이순 (같은 길이면 원래 순서 유지 - sort 는 안정 정렬)
console.log(["ccc", "a", "bb", "d"].sort((a, b) => a.length - b.length));
// ["a", "d", "bb", "ccc"]

// 5. 객체 배열 - 여러 기준 정렬
//    점수 내림차순, 같으면 이름 오름차순. || 는 앞 결과가 0(동점)일 때만 뒤를 비교
const students = [
    { name: "Kim", score: 90 },
    { name: "Lee", score: 95 },
    { name: "Ahn", score: 90 },
];
students.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
console.log(students.map(s => `${s.name}:${s.score}`));
// ["Lee:95", "Ahn:90", "Kim:90"]

// 6. 정렬 후 상위 k개
const top2 = [...nums].sort((a, b) => b - a).slice(0, 2);
console.log(top2);
// [10, 5]

// 7. 문자열 안의 문자 정렬 (애너그램 판별에 자주 씀)
const sortChars = s => [...s].sort().join("");
console.log(sortChars("listen"), sortChars("silent"), sortChars("listen") === sortChars("silent"));
// eilnst eilnst true

// 8. 문자열 뒤집기 - 문자열엔 reverse 가 없어서 배열로 바꿨다가 다시 합침
console.log([..."hello"].reverse().join(""));
// "olleh"

// 9. 2차원 배열 정렬 - [시작, 끝] 구간을 시작 기준, 같으면 끝 기준
const ranges = [[3, 5], [1, 4], [1, 2]];
ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
console.log(ranges);
// [[1, 2], [1, 4], [3, 5]]

// [함정 1] 비교함수 없이 숫자 정렬
console.log([10, 1, 2, 21].sort());
// [1, 10, 2, 21]  ← "10" < "2" (문자열 비교)

// [함정 2] 원본이 바뀌고, 반환값도 원본 그 자체
const original = [3, 1, 2];
const sorted = original.sort((a, b) => a - b);
console.log(original, sorted === original);
// [1, 2, 3] true

// [참고] 원본을 안 바꾸는 버전 (ES2023)
console.log(original.toSorted((a, b) => b - a), original);
// [3, 2, 1] [1, 2, 3]

// [함정 3] 대문자가 소문자보다 먼저 옴 (유니코드 순서: A=65, a=97)
console.log(["b", "B", "a", "A"].sort());
// ["A", "B", "a", "b"]
