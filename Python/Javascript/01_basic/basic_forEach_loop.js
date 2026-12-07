/**
 * 반복문 비교 : for / for...of / for...in / forEach
 * ------------------------------------------------------------
 * 한 줄 요약 : 결과 배열이 필요 없고 "그냥 돌면서 처리"할 때 쓰는 도구들
 *
 *  | 문법         | 무엇을 꺼내나      | break | 주 용도                             |
 *  |--------------|--------------------|-------|-------------------------------------|
 *  | for (i)      | 인덱스             | O     | 역순, 건너뛰기, 두 칸씩, 인덱스 계산 |
 *  | for...of     | 값 (배열/문자열/Set/Map) | O | 대부분의 순회 - 기본 선택          |
 *  | for...in     | 객체의 키 (문자열) | O     | 객체 키 순회 (배열엔 쓰지 말 것)    |
 *  | forEach      | 값, 인덱스         | X     | 간단한 부수효과 (출력, 누적)         |
 *
 * [언제 쓰나]
 *  - 중간에 멈춰야 함 (찾으면 끝)       → for / for...of + break
 *  - 인덱스로 이전/다음 요소를 봐야 함  → for (i)
 *  - 값만 필요                          → for...of
 *  - 값과 인덱스 둘 다                  → for (const [i, v] of arr.entries())
 *
 * [이럴 땐 다른 메서드]
 *  - 반복 결과로 새 배열을 만들 것 → map / filter
 *  - 반복 결과로 값 하나를 만들 것 → reduce (또는 for 문 + 변수, 이게 더 읽기 쉬우면 OK)
 *
 * [함정]
 *  - forEach 안의 return 은 "이번 바퀴만 건너뜀"(continue) - 반복을 멈추지 못함
 *  - for...in 으로 배열을 돌면 인덱스가 문자열 "0", "1" ...
 */

const arr = [10, 20, 30];

// 1. for - 인덱스 직접 제어 (역순)
for (let i = arr.length - 1; i >= 0; i--) {
    process.stdout.write(arr[i] + " ");
}
console.log();
// 30 20 10

// 2. for - 인접한 두 요소 비교
const nums = [1, 3, 6, 10];
const diffs = [];
for (let i = 1; i < nums.length; i++) diffs.push(nums[i] - nums[i - 1]);
console.log(diffs);
// [2, 3, 4]

// 3. for...of - 값 순회 (문자열도 가능)
let vowelCount = 0;
for (const ch of "programmers") {
    if ("aeiou".includes(ch)) vowelCount++;
}
console.log(vowelCount);
// 3

// 4. for...of + entries() - 인덱스와 값 같이
for (const [i, v] of arr.entries()) {
    console.log(i, v);
}
// 0 10
// 1 20
// 2 30

// 5. for...of + break - 찾으면 멈춤
let firstOver15;
for (const v of arr) {
    if (v > 15) {
        firstOver15 = v;
        break;
    }
}
console.log(firstOver15);
// 20

// 6. for...in - 객체 키 순회
const score = { kim: 90, lee: 85 };
for (const name in score) {
    console.log(name, score[name]);
}
// kim 90
// lee 85

// 6-1. 객체는 Object.entries + for...of 가 더 깔끔
for (const [name, s] of Object.entries(score)) {
    console.log(`${name}=${s}`);
}
// kim=90
// lee=85

// 7. forEach - 간단한 누적
let sum = 0;
arr.forEach(v => { sum += v; });
console.log(sum);
// 60

// 8. 중첩 반복 한 번에 빠져나오기 - 라벨
outer: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        if (i * j === 2) {
            console.log("found", i, j);
            break outer;
        }
    }
}
// found 1 2

// [함정 1] forEach 의 return 은 continue 처럼 동작 (멈추지 않음)
const visitedInForEach = [];
arr.forEach(v => {
    if (v === 20) return;
    visitedInForEach.push(v);
});
console.log(visitedInForEach);
// [10, 30]  ← 30 까지 계속 돎

// [함정 2] for...in 으로 배열 순회 → 인덱스가 문자열
for (const i in arr) {
    console.log(typeof i, i + 1);
}
// string 01   ← 0 + 1 이 아니라 "0" + 1 
// string 11
// string 21
