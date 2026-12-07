/**
 * 키-값 저장 : Map  vs  Object (+ Object.keys / values / entries / fromEntries)
 * ------------------------------------------------------------
 * 파일 이름이 basic_hashmap 인 이유: basic_map.js 는 배열의 map() 메서드라서 헷갈리지 않게
 *
 * 한 줄 요약 : 키로 값을 빠르게 저장하고 꺼내는 자료구조 (평균 O(1))
 *
 *  | 비교           | Map                         | Object                        |
 *  |----------------|-----------------------------|-------------------------------|
 *  | 키 타입        | 무엇이든 (숫자는 숫자 그대로) | 문자열 (숫자 키도 문자열이 됨) |
 *  | 크기           | map.size                    | Object.keys(obj).length       |
 *  | 순서           | 삽입 순서                    | 정수 키가 먼저 오름차순 정렬됨 |
 *  | 순회           | for (const [k, v] of map)   | Object.entries(obj)            |
 *  | 읽기/쓰기      | get / set / has / delete     | obj[k] / k in obj / delete     |
 *
 * [언제 쓰나]
 *  - 빈도수 세기, 이름 → 점수 같은 매핑, 이전에 본 위치 기억
 *  - 키가 숫자이거나 자주 추가/삭제 → Map
 *  - 키가 고정된 문자열이고 JSON 처럼 다루고 싶음 → Object
 *
 * [함정]
 *  - obj[1] 과 obj["1"] 은 같은 칸 → Object.keys 하면 문자열 "1"
 *  - "toString" in {} 은 true (상속된 속성) → Map 쓰거나 Object.hasOwn 사용
 *  - map[key] = v 로 쓰면 Map 이 아니라 그냥 객체 속성이 됨 → 반드시 set/get
 */

// ---------- Object ----------

// 1. 키 / 값 / [키, 값] 목록
const score = { kim: 90, lee: 85 };
console.log(Object.keys(score), Object.values(score), Object.entries(score));
// ["kim", "lee"] [90, 85] [["kim", 90], ["lee", 85]]

// 2. 키 존재 확인
console.log("kim" in score, Object.hasOwn(score, "park"));
// true false

// 3. [키, 값] 배열 → 객체
console.log(Object.fromEntries([["a", 1], ["b", 2]]));
// { a: 1, b: 2 }

// 4. 두 배열을 키-값으로 묶기
const names = ["kim", "lee"];
const ages = [32, 25];
console.log(Object.fromEntries(names.map((n, i) => [n, ages[i]])));
// { kim: 32, lee: 25 }

// 5. 값 기준으로 가장 큰 키 찾기
const votes = { a: 3, b: 7, c: 5 };
console.log(Object.entries(votes).sort((x, y) => y[1] - x[1])[0][0]);
// "b"

// ---------- Map ----------

// 6. 기본 조작
const m = new Map();
m.set("a", 1).set("b", 2);
console.log(m.get("a"), m.get("z"), m.has("b"), m.size);
// 1 undefined true 2

// 7. 빈도수 세기 (get 결과가 없으면 0)
const freq = new Map();
for (const c of "hello") freq.set(c, (freq.get(c) ?? 0) + 1);
console.log(freq);
// Map(4) { "h" => 1, "e" => 1, "l" => 2, "o" => 1 }

// 8. 순회 / 배열로 변환
for (const [k, v] of freq) if (v > 1) console.log(k, v);
// l 2
console.log(freq.keys(), freq.values(), freq.entries());
// MapIterator { "h", "e", "l", "o" } MapIterator { 1, 1, 2, 1 } MapIterator { ["h", 1], ["e", 1], ["l", 2], ["o", 1] }
console.log(freq.keys().next().value, freq.values().next().value, freq.entries().next().value);
// h 1 ["h", 1]
console.log(freq.keys().next().done, freq.values().next().done, freq.entries().next().done);
// false false false
console.log([...freq], [...freq.keys()], [...freq.values()]);
// [["h", 1], ["e", 1], ["l", 2], ["o", 1]] ["h", "e", "l", "o"] [1, 1, 2, 1]


// 9. 값 기준 정렬 (빈도 내림차순)
console.log([...freq].sort((a, b) => b[1] - a[1])[0]);
// ["l", 2]

// 10. 숫자 키가 숫자로 유지됨 - 일반 객체는 문자열로 바뀜
const numKey = new Map([[1, "one"]]);
console.log(numKey.get(1), numKey.get("1"));
// "one" undefined

// 11. 활용 - 완주하지 못한 선수 (참가자 중 완주 명단에 없는 한 명, 동명이인 가능)
function notFinished(participant, completion) {
    const count = new Map();
    for (const p of participant) count.set(p, (count.get(p) ?? 0) + 1);
    for (const c of completion) count.set(c, count.get(c) - 1);
    for (const [name, n] of count) if (n > 0) return name;
}
console.log(notFinished(["leo", "kiki", "eden"], ["eden", "kiki"]));
// "leo"
console.log(notFinished(["mislav", "stanko", "mislav", "ana"], ["stanko", "ana", "mislav"]));
// "mislav"

// 12. 활용 - Two Sum: 합이 target 인 두 수의 인덱스 (이전에 본 값 → 위치 기억)
function twoSum(nums, target) {
    const seenAt = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (seenAt.has(need)) return [seenAt.get(need), i];
        seenAt.set(nums[i], i);
    }
    return [];
}
console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]

// 13. Object ↔ Map 변환
console.log(new Map(Object.entries({ x: 1 })), Object.fromEntries(new Map([["y", 2]])));
// Map(1) { "x" => 1 } { y: 2 }

// [함정 1] 객체의 숫자 키는 문자열로 바뀜
const o = {};
o[1] = "a";
console.log(Object.keys(o), typeof Object.keys(o)[0]);
// ["1"] string

// [함정 2] 객체 키 순서 - 정수 키가 먼저, 오름차순
console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 }));
// ["1", "2", "b", "a"]

// [함정 3] 상속된 속성
console.log("toString" in {}, Object.hasOwn({}, "toString"));
// true false

// [함정 4] Map 에 대괄호로 넣으면 Map 에 안 들어감
const wrong = new Map();
wrong["k"] = 1;
console.log(wrong.size, wrong.get("k"));
// 0 undefined
