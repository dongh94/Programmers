/**
 * 동적 계획법 (DP, Dynamic Programming)
 * ------------------------------------------------------------
 * 한 줄 요약 : 큰 문제를 작은 문제로 나누고, 작은 문제의 답을 "저장해 두고 다시 쓴다"
 *
 * 완전탐색 · 그리디와 비교
 *  | 완전탐색                  | 그리디                       | DP                                 |
 *  |---------------------------|------------------------------|------------------------------------|
 *  | 모든 경우를 다 봄         | 지금 가장 좋은 것 하나만     | 모든 경우를 보되, 같은 계산은 한 번만 |
 *  | 항상 정답, 느림           | 빠름, 반례 있으면 틀림        | 항상 정답, 빠름 (표 크기만큼)       |
 *
 * [DP 가 되는 조건]
 *  1. 같은 작은 문제가 여러 번 나온다 (fib(3) 을 fib(5) 도 fib(4) 도 부름)
 *  2. 큰 문제의 답을 작은 문제의 답으로 만들 수 있다 (점화식)
 *
 * [문제 신호]
 *  - "경우의 수" + "1,234,567 로 나눈 나머지" ← 거의 확실히 DP
 *  - "최대 / 최소"인데 그리디 반례가 있음 (algo_greedy.js 예제 2)
 *  - 완전탐색하면 2ⁿ, n! 인데 n 이 수십 ~ 수천
 *  - 격자에서 오른쪽/아래로만 이동, 삼각형 위에서 아래로
 *
 * [DP 짜는 3 단계] ★ 코드 전에 주석으로 먼저 적기
 *  1. dp[i] 가 무엇인지 "한 문장"으로 정의     예) dp[i] = i 번째 계단까지 오르는 방법의 수
 *  2. 점화식: dp[i] 를 더 작은 dp 로            예) dp[i] = dp[i - 1] + dp[i - 2]
 *  3. 초기값 + 계산 순서 (작은 것부터)          예) dp[0] = 1, dp[1] = 1, i = 2 → n
 *
 * [자주 나오는 모양]
 *  | 모양                  | dp 정의                               | 예제 |
 *  |-----------------------|---------------------------------------|------|
 *  | 1 차원 (계단, 타일)   | dp[i] = i 까지의 답                   | 1, 2 |
 *  | 2 차원 격자           | dp[r][c] = (r, c) 까지의 답           | 3    |
 *  | 동전 (경우의 수)      | dp[금액] = 그 금액을 만드는 방법 수    | 4    |
 *  | 0/1 배낭              | dp[무게] = 그 무게 이하로 얻는 최대 가치 | 5    |
 *  | 두 문자열             | dp[i][j] = 앞 i 글자, 앞 j 글자의 답  | 6    |
 *  | 고르기 / 안 고르기    | dp[i] = i 까지 봤을 때 최대 (이웃 금지) | 7    |
 *  | 증가 수열             | dp[i] = i 로 끝나는 가장 긴 길이       | 8    |
 *
 * [함정]
 *  - "나머지로 나눈 값" 문제는 더할 때마다 % 하기 (마지막에만 하면 중간에 수가 너무 커짐)
 *  - 배낭에서 무게를 작은 쪽부터 돌면 같은 물건을 여러 번 쓰게 됨 → 큰 쪽부터 (예제 9)
 *  - 동전 문제는 for 순서에 따라 "조합"인지 "순서 있는 경우"인지 달라짐 (예제 4)
 *  - 재귀 + 메모는 깊이가 1 만을 넘으면 스택 오버플로 → 반복문(표)으로
 */

// ============================================================
// 예제 1. 피보나치 - 그냥 재귀 vs 메모 vs 표
// ============================================================
let naiveCalls = 0;
const fibNaive = n => { naiveCalls++; return n < 2 ? n : fibNaive(n - 1) + fibNaive(n - 2); };

let memoCalls = 0;
const memo = new Map();
const fibMemo = n => {                       // 위에서 아래로 (top-down): 필요한 것만 계산 + 저장
    memoCalls++;
    if (n < 2) return n;
    if (memo.has(n)) return memo.get(n);
    const v = fibMemo(n - 1) + fibMemo(n - 2);
    memo.set(n, v);
    return v;
};

function fibTable(n) {                       // 아래에서 위로 (bottom-up): 작은 것부터 표 채우기
    const dp = [0, 1];
    for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[n];
}
console.log(fibNaive(25), fibMemo(25), fibTable(25));
console.log(naiveCalls, memoCalls);
// 75025 75025 75025
// 242785 49   ← 같은 답인데 호출 수가 약 5,000 배 차이

// ============================================================
// 예제 2. 계단 오르기 - 한 번에 1 칸 또는 2 칸
// ============================================================
// dp[i] = i 번째 칸까지 오르는 방법 수
// i 칸에 도착하는 마지막 걸음은 (i - 1 에서 1 칸) 또는 (i - 2 에서 2 칸) → dp[i] = dp[i - 1] + dp[i - 2]
function climb(n) {
    const dp = Array(n + 1).fill(0);
    dp[0] = 1;                    // 아무것도 안 하는 방법 1 가지
    dp[1] = 1;
    for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[n];
}
console.log(climb(4), climb(5));
// 5 8   ← 모양은 피보나치와 같음. "마지막 한 걸음"을 기준으로 나누는 게 핵심

// ============================================================
// 예제 3. 격자 경로 - 오른쪽 / 아래로만 이동하는 방법 수
// ============================================================
// dp[r][c] = (0, 0) 에서 (r, c) 까지 오는 방법 수 = 위에서 온 수 + 왼쪽에서 온 수
function gridPaths(R, C, blocked = []) {
    const dp = Array.from({ length: R }, () => Array(C).fill(0));
    const isBlocked = (r, c) => blocked.some(([br, bc]) => br === r && bc === c);
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            if (isBlocked(r, c)) continue;           // 막힌 칸은 0 그대로
            if (r === 0 && c === 0) { dp[r][c] = 1; continue; }
            dp[r][c] = (r > 0 ? dp[r - 1][c] : 0) + (c > 0 ? dp[r][c - 1] : 0);
        }
    }
    return dp[R - 1][C - 1];
}
console.log(gridPaths(3, 3), gridPaths(3, 3, [[1, 1]]));
// 6 2   ← 가운데가 막히면 테두리 두 길만

// ============================================================
// 예제 4. 동전 - 금액을 만드는 방법 수 (for 순서가 뜻을 바꿈)
// ============================================================
// dp[x] = x 원을 만드는 방법 수
function coinCombos(amount, coins) {        // 동전 바깥 → 같은 동전 묶음은 한 번만 셈 (1+2+2 와 2+1+2 는 같은 것)
    const dp = Array(amount + 1).fill(0);
    dp[0] = 1;
    for (const coin of coins) {
        for (let x = coin; x <= amount; x++) dp[x] += dp[x - coin];
    }
    return dp[amount];
}
function coinOrders(amount, coins) {        // 금액 바깥 → 순서가 다르면 다른 경우 (계단 오르기와 같은 모양)
    const dp = Array(amount + 1).fill(0);
    dp[0] = 1;
    for (let x = 1; x <= amount; x++) {
        for (const coin of coins) if (coin <= x) dp[x] += dp[x - coin];
    }
    return dp[amount];
}
console.log(coinCombos(5, [1, 2, 5]), coinOrders(5, [1, 2, 5]));
// 4 9   ← {5}, {2,2,1}, {2,1,1,1}, {1×5} / 순서까지 다르게 세면 9

// ============================================================
// 예제 5. 0/1 배낭 - 무게 제한 안에서 가치 최대 (물건은 하나씩)
// ============================================================
// dp[w] = 무게 합이 w 이하일 때 최대 가치
// 물건 하나를 볼 때마다: 안 넣으면 dp[w], 넣으면 dp[w - 무게] + 가치
function knapsack(items, cap) {
    const dp = Array(cap + 1).fill(0);
    for (const [weight, value] of items) {
        for (let w = cap; w >= weight; w--) {           // ★ 큰 무게부터 → 이 물건을 두 번 넣지 않음
            dp[w] = Math.max(dp[w], dp[w - weight] + value);
        }
    }
    return dp[cap];
}
console.log(knapsack([[6, 13], [4, 8], [3, 6], [5, 12]], 7));
// 14   ← 무게 4 + 3 (가치 8 + 6). 가치/무게 비율이 가장 좋은 것부터 넣는 그리디(12/5 먼저)면 12

// ============================================================
// 예제 6. 두 문자열 - 최장 공통 부분 수열 (LCS)
// ============================================================
// dp[i][j] = a 의 앞 i 글자와 b 의 앞 j 글자의 LCS 길이
//   마지막 글자가 같으면 dp[i - 1][j - 1] + 1, 다르면 둘 중 하나를 버린 것 중 큰 값
function lcs(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = a[i - 1] === b[j - 1]
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[a.length][b.length];
}
console.log(lcs("ABCBDAB", "BDCABA"));
// 4   ← 예: "BCBA"

// ============================================================
// 예제 7. 고르기 / 안 고르기 - 이웃한 두 개는 같이 못 고를 때 최대 합
// ============================================================
// dp[i] = 0 ~ i 번째까지 봤을 때 최대 합
//   i 를 안 고르면 dp[i - 1], 고르면 dp[i - 2] + arr[i]
function noAdjacent(arr) {
    if (arr.length === 1) return arr[0];
    const dp = [arr[0], Math.max(arr[0], arr[1])];
    for (let i = 2; i < arr.length; i++) dp[i] = Math.max(dp[i - 1], dp[i - 2] + arr[i]);
    return dp[arr.length - 1];
}
console.log(noAdjacent([2, 7, 9, 3, 1]));
// 12   ← 2 + 9 + 1. 원형(처음과 끝도 이웃)이면 "첫 번째 포함 / 미포함" 두 번 계산 (31_dp/Lv3_스티커_모으기_2.js)

// ============================================================
// 예제 8. 가장 긴 증가 부분 수열 (LIS) - O(n²)
// ============================================================
// dp[i] = arr[i] 로 "끝나는" 가장 긴 증가 수열 길이
function lis(arr) {
    const dp = Array(arr.length).fill(1);
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < i; j++) {
            if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
        }
    }
    return Math.max(...dp);
}
console.log(lis([10, 9, 2, 5, 3, 7, 101, 18]));
// 4   ← 예: 2, 3, 7, 18. 답은 dp[n - 1] 이 아니라 dp 전체의 최댓값

// ============================================================
// 예제 9. 함정 - 배낭에서 무게를 작은 쪽부터 돌면?
// ============================================================
function knapsackWrong(items, cap) {
    const dp = Array(cap + 1).fill(0);
    for (const [weight, value] of items) {
        for (let w = weight; w <= cap; w++) {           // 작은 무게부터
            dp[w] = Math.max(dp[w], dp[w - weight] + value);
        }
    }
    return dp[cap];
}
console.log(knapsack([[2, 3]], 6), knapsackWrong([[2, 3]], 6));
// 3 9   ← 물건이 1 개인데 dp[2] 를 고친 값을 dp[4], dp[6] 이 또 써서 3 번 넣은 셈
//         (같은 물건을 무한히 쓸 수 있는 문제라면 오히려 이게 정답 = 예제 4 의 coinCombos 모양)
