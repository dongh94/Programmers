/**
 * 완전탐색 (Brute Force)
 * ------------------------------------------------------------
 * 한 줄 요약 : 가능한 경우를 "전부" 만들어 보고, 그중 조건에 맞는 것 / 가장 좋은 것을 고른다
 *
 * ★ 제일 먼저 할 일: 경우의 수를 계산해서 시간 안에 되는지 확인
 *   대략 1초에 단순 연산 1억 번 이하 (JS 는 넉넉히 수천만 번 이내면 안전)
 *
 *  | 입력 크기 N        | 가능한 완전탐색       | 경우의 수 예시          |
 *  |--------------------|-----------------------|-------------------------|
 *  | N ≤ 10             | 순열 n!               | 10! ≈ 363 만            |
 *  | N ≤ 20             | 부분집합 2ⁿ           | 2²⁰ ≈ 105 만            |
 *  | N ≤ 수백           | 3 중 for n³           | 300³ = 2,700 만         |
 *  | N ≤ 수천 ~ 1 만    | 2 중 for n²           | 5,000² = 2,500 만       |
 *  | N ≥ 10 만          | 완전탐색 X            | → 정렬·그리디·이분 탐색·DP 등 다른 패턴 |
 *
 * [문제 신호]
 *  - 입력이 작다 (위 표) ← 가장 강한 신호. 제한사항부터 읽기
 *  - "모든 경우", "순서를 바꿔서", "k 개를 골라서", "가능한 조합 중 최대/최소"
 *  - 똑똑한 방법이 안 떠오르면 → 일단 "다 해 봐도 되나?"부터 계산
 *
 * [무엇을 만들어야 하나?]
 *  | 만들 것   | 순서 중요? | 같은 걸 또 골라도? | 도구 (아래 예제)        | 개수   |
 *  |-----------|------------|--------------------|-------------------------|--------|
 *  | 순열      | O          | X                  | permutations (예제 2)   | nPr    |
 *  | 조합      | X          | X                  | combinations (예제 3)   | nCr    |
 *  | 중복순열  | O          | O                  | product (예제 4)        | nʳ     |
 *  | 부분집합  | X          | -                  | subsets / 비트마스크 (예제 5, 6) | 2ⁿ |
 *
 * [함정]
 *  - 결과에 path 를 그대로 push 하면 전부 같은 배열이 됨 → [...path] 로 복사해서 넣기
 *  - 백트래킹은 "선택 → 재귀 → 선택 취소" 짝을 반드시 맞추기 (used[i] = false, path.pop())
 *  - 같은 값이 여러 개면 순열 결과가 중복 → Set 으로 거르기 (예제 8)
 *  - 경우의 수 계산 없이 짜면 시간초과를 제출하고 나서야 알게 됨
 */

// ============================================================
// 예제 1. 중첩 for - 가장 단순한 완전탐색 (모든 쌍, 모든 세 쌍)
// ============================================================
const nums = [1, 2, 3, 4];
const pairs = [];
for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) { // j = i + 1 부터 → 같은 쌍을 두 번 세지 않음
        pairs.push([nums[i], nums[j]]);
    }
}
console.log(pairs.length, pairs);
// 6 [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

// ============================================================
// 예제 2. 순열 - 순서가 다르면 다른 경우 (n 개 중 r 개를 줄 세우기)
// ============================================================
// 백트래킹 템플릿: 고르기 → 재귀 → 되돌리기
function permutations(arr, r = arr.length) {
    const result = [];
    const used = Array(arr.length).fill(false);
    const path = [];
    const dfs = () => {
        if (path.length === r) {      // 다 골랐으면 결과에 "복사본" 저장
            result.push([...path]);
            return;
        }
        for (let i = 0; i < arr.length; i++) {
            if (used[i]) continue;    // 이미 쓴 건 건너뜀
            used[i] = true;           // 고르기
            path.push(arr[i]);
            dfs();                    // 다음 자리 채우러
            path.pop();               // 되돌리기
            used[i] = false;
        }
    };
    dfs();
    return result;
}
console.log(permutations([1, 2, 3]));
// [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
console.log(permutations(["a", "b", "c"], 2).map(p => p.join("")));
// ["ab", "ac", "ba", "bc", "ca", "cb"]

// ============================================================
// 예제 3. 조합 - 순서 상관없이 r 개 고르기
// ============================================================
// 순열과 차이: "내 다음 위치부터만" 고른다 (start 인자) → [1,2] 와 [2,1] 중 하나만 나옴
function combinations(arr, r) {
    const result = [];
    const path = [];
    const dfs = start => {
        if (path.length === r) {
            result.push([...path]);
            return;
        }
        for (let i = start; i < arr.length; i++) {
            path.push(arr[i]);
            dfs(i + 1);               // i 다음부터
            path.pop();
        }
    };
    dfs(0);
    return result;
}
console.log(combinations([1, 2, 3, 4], 2));
// [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]  ← 예제 1 의 2 중 for 와 같은 결과
console.log(combinations([1, 2, 3, 4, 5], 3).length);
// 10  ← 5C3

// ============================================================
// 예제 4. 중복순열 - 같은 걸 여러 번 골라도 됨 (각 자리마다 n 가지)
// ============================================================
function product(arr, r) {
    const result = [];
    const path = [];
    const dfs = () => {
        if (path.length === r) {
            result.push([...path]);
            return;
        }
        for (const v of arr) {        // used 체크 없음
            path.push(v);
            dfs();
            path.pop();
        }
    };
    dfs();
    return result;
}
console.log(product(["O", "X"], 3).map(p => p.join("")));
// ["OOO", "OOX", "OXO", "OXX", "XOO", "XOX", "XXO", "XXX"]
console.log(product([10, 20, 30, 40], 3).length);
// 64  ← 4³ (예: 상품 3 개에 할인율 4 가지 중 하나씩)

// ============================================================
// 예제 5. 부분집합 - 각 원소를 "넣는다 / 안 넣는다" 두 갈래
// ============================================================
function subsets(arr) {
    const result = [];
    const path = [];
    const dfs = i => {
        if (i === arr.length) {
            result.push([...path]);
            return;
        }
        path.push(arr[i]);  // i 번째를 넣는 경우
        dfs(i + 1);
        path.pop();         // i 번째를 안 넣는 경우
        dfs(i + 1);
    };
    dfs(0);
    return result;
}
console.log(subsets([1, 2, 3]));
// [[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]

// ============================================================
// 예제 6. 부분집합 - 비트마스크 (재귀 없이 for 하나로)
// ============================================================
// 0 ~ 2ⁿ - 1 의 각 숫자를 2 진수로 보면, i 번째 비트가 1 이면 i 번째 원소를 넣은 것
//   mask = 5 = 101(2) → 0 번, 2 번 원소 선택
const items = ["a", "b", "c"];
const bitSubsets = [];
for (let mask = 0; mask < 1 << items.length; mask++) {   // 1 << 3 = 8
    const picked = items.filter((_, i) => mask & (1 << i)); // i 번째 비트가 켜져 있나?
    bitSubsets.push(picked.join("") || "(없음)");
}
console.log(bitSubsets);
// ["(없음)", "a", "b", "ab", "c", "ac", "bc", "abc"]

// ============================================================
// 예제 7. 가지치기 - 볼 필요 없는 갈래는 일찍 끊기 (백트래킹의 핵심)
// ============================================================
// 1 ~ 10 중 서로 다른 수를 골라 합이 10 이 되는 조합 찾기
const candidates = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // 정렬되어 있어야 아래 break 가 맞음
let callsNoPrune = 0;
let callsPrune = 0;
const found = [];
function sumTo(start, sum, path, prune) {
    prune ? callsPrune++ : callsNoPrune++;
    if (sum === 10) {
        if (prune) found.push([...path]);
        return;
    }
    for (let i = start; i < candidates.length; i++) {
        if (prune && sum + candidates[i] > 10) break; // 이미 넘으면 뒤는 더 큼 → 볼 필요 없음
        path.push(candidates[i]);
        sumTo(i + 1, sum + candidates[i], path, prune);
        path.pop();
    }
}
sumTo(0, 0, [], false);
sumTo(0, 0, [], true);
console.log(found.map(f => f.join("+")));
// ["1+2+3+4", "1+2+7", "1+3+6", "1+4+5", "1+9", "2+3+5", "2+8", "3+7", "4+6", "10"]
console.log(callsNoPrune, callsPrune);
// 851 43  ← 같은 답을 약 1/20 의 호출로 (입력이 커질수록 차이가 더 벌어짐)

// ============================================================
// 예제 8. 숫자 카드로 만들 수 있는 모든 수 - 길이 1 ~ n 순열 + Set 으로 중복 제거
// ============================================================
const cards = "011";
const madeNumbers = new Set();
for (let len = 1; len <= cards.length; len++) {
    for (const p of permutations([...cards], len)) {
        madeNumbers.add(Number(p.join(""))); // "01" → 1 처럼 앞의 0 정리
    }
}
console.log([...madeNumbers].sort((a, b) => a - b));
// [0, 1, 10, 11, 101, 110]

// ============================================================
// 예제 9. 경우의 수 감 잡기
// ============================================================
const factorial = k => (k <= 1 ? 1 : k * factorial(k - 1));
console.log(factorial(8), factorial(10), 2 ** 20, 4 ** 7);
// 40320 3628800 1048576 16384

// [함정] path 를 복사하지 않고 넣으면 → 나중에 path 가 비워지면서 결과가 전부 빈 배열
const wrong = [];
const p = [];
const wrongDfs = depth => {
    if (depth === 2) { wrong.push(p); return; } // 복사 안 함!
    for (const v of [1, 2]) { p.push(v); wrongDfs(depth + 1); p.pop(); }
};
wrongDfs(0);
console.log(wrong);
// [[], [], [], []]  ← 전부 같은 배열 p 를 가리키고, 마지막엔 비어 있음

module.exports = { permutations, combinations, product, subsets };
