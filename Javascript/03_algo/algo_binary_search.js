/**
 * 이분 탐색 · 매개변수 탐색 (Binary Search / Parametric Search)
 * ------------------------------------------------------------
 * 한 줄 요약 : 범위를 매번 절반으로 줄여서 O(log n) 에 찾는다
 *              (100 만 개 → 20 번, 10¹⁸ → 60 번)
 *
 * 두 가지 쓰임
 *  1) 정렬된 배열에서 값/위치 찾기       → lowerBound / upperBound (예제 1 ~ 3)
 *  2) 매개변수 탐색: "답"을 직접 구하기 어려울 때
 *     "답이 x 라면 가능한가?" (예/아니오) 를 빠르게 확인할 수 있고,
 *     x 가 커질수록 "아니오 … 아니오 예 예 … 예" 처럼 한 번만 바뀌면
 *     → 바뀌는 지점을 이분 탐색 (예제 4, 5)
 *
 * [문제 신호]
 *  - 정렬된 배열 + "x 이상인 개수", "x 가 몇 번째"를 여러 번 물어봄
 *  - 답의 범위가 엄청 크다 (최대 10⁹, 10¹⁸) → 하나씩 다 볼 수 없음
 *  - "최솟값의 최댓값", "최댓값의 최솟값", "가장 빨리 끝나는 시간"
 *  - "x 일 때 가능한가?"는 쉽게 확인되는데 x 자체를 구하는 공식이 안 보임
 *
 * [템플릿 3 가지] - 이 셋만 외워 두고 항상 같은 모양으로 쓰기 (lo < hi 반복, 끝나면 lo === hi)
 *  | 찾는 것                         | mid                          | 조건 만족하면 | 아니면       |
 *  |---------------------------------|------------------------------|---------------|--------------|
 *  | x 이상이 처음 나오는 위치       | Math.floor((lo + hi) / 2)    | hi = mid      | lo = mid + 1 |
 *  | 가능한 값 중 가장 작은 것       | Math.floor((lo + hi) / 2)    | hi = mid      | lo = mid + 1 |
 *  | 가능한 값 중 가장 큰 것         | Math.floor((lo + hi + 1) / 2)| lo = mid      | hi = mid - 1 |
 *   ↑ "가장 큰 것"에서 + 1 을 빼먹으면 lo = mid 가 제자리라 무한 루프
 *
 * [함정]
 *  - 정렬 안 된 배열에 쓰면 틀림 (예제 7). 숫자 정렬은 sort((a, b) => a - b)
 *  - lo / hi 범위에 정답이 꼭 들어 있게 잡기 (hi 를 너무 작게 잡으면 정답을 못 봄)
 *  - 범위가 10¹⁸ 근처면 Number 정밀도(2⁵³ ≈ 9 × 10¹⁵)를 넘음
 *    → 보통은 통과하지만, 불안하면 hi 를 문제에 맞게 줄이거나 BigInt
 *  - "가능한가?" 함수가 정말 한 방향으로만 바뀌는지 먼저 확인 (단조성)
 */

// ============================================================
// 예제 1. 기본 - 정렬된 배열에서 값 찾기
// ============================================================
function binarySearch(sorted, target) {
    let lo = 0;
    let hi = sorted.length - 1;
    let steps = 0;
    while (lo <= hi) {
        steps++;
        const mid = Math.floor((lo + hi) / 2);
        if (sorted[mid] === target) return [mid, steps];
        if (sorted[mid] < target) lo = mid + 1; // 오른쪽 절반으로
        else hi = mid - 1;                      // 왼쪽 절반으로
    }
    return [-1, steps];
}
console.log(binarySearch([1, 3, 5, 7, 9, 11], 7), binarySearch([1, 3, 5, 7, 9, 11], 4));
// [3, 3] [-1, 3]   ← [위치, 비교 횟수]
const big = Array.from({ length: 1000000 }, (_, i) => i * 2);
console.log(binarySearch(big, 1234566));
// [617283, 20]   ← 100 만 개에서 20 번 (indexOf 는 61 만 번 비교)

// ============================================================
// 예제 2. lowerBound / upperBound - "처음 나오는 위치"
// ============================================================
// lowerBound(x) = x 이상이 처음 나오는 위치 / upperBound(x) = x 초과가 처음 나오는 위치
function lowerBound(sorted, x) {
    let lo = 0;
    let hi = sorted.length;          // 끝 다음 위치까지 (전부 x 보다 작으면 length)
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (sorted[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
function upperBound(sorted, x) {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (sorted[mid] > x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
const nums = [1, 2, 2, 2, 5, 7];
console.log(lowerBound(nums, 2), upperBound(nums, 2), lowerBound(nums, 6), lowerBound(nums, 8));
// 1 4 5 6   ← 2 는 1 ~ 3 번 / 6 이 들어갈 자리는 5 번 / 8 은 끝(6)

// ============================================================
// 예제 3. 개수 세기 - 정렬해 두면 "x 이상", "a ~ b 사이" 개수가 O(log n)
// ============================================================
console.log(
    upperBound(nums, 2) - lowerBound(nums, 2), // 2 의 개수
    nums.length - lowerBound(nums, 3),          // 3 이상인 개수
    upperBound(nums, 5) - lowerBound(nums, 2)   // 2 ~ 5 사이 개수
);
// 3 2 4   ← filter 로 세면 매번 O(n). 질문이 10 만 번이면 차이가 큼

// ============================================================
// 예제 4. 매개변수 탐색 (가장 큰 값) - 나무 자르기
// ============================================================
// 나무들을 높이 H 에서 자르면 H 보다 높은 부분을 가져감. 최소 need 만큼 가져가려면 H 의 최댓값은?
// H 가 낮을수록 많이 가져감 → "가능: 예 예 예 … 예 아니오 아니오" → 마지막 "예"를 찾기
function maxCutHeight(trees, need) {
    const canGet = H => trees.reduce((sum, t) => sum + Math.max(0, t - H), 0) >= need;
    let lo = 0;
    let hi = Math.max(...trees);
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2); // 가장 큰 값 → + 1
        if (canGet(mid)) lo = mid;                 // 가능 → 더 높여 보기
        else hi = mid - 1;
    }
    return lo;
}
console.log(maxCutHeight([20, 15, 10, 17], 7));
// 15   ← (20 - 15) + (17 - 15) = 7

// ============================================================
// 예제 5. 매개변수 탐색 (가장 작은 값) - 모두 처리하는 최소 시간
// ============================================================
// 심사대마다 한 명 처리 시간 times. n 명을 모두 심사하는 최소 시간은?
// 시간 T 동안 처리 가능한 사람 수 = Σ floor(T / t) → T 가 클수록 많음 → 처음 "예"를 찾기
function minTime(n, times) {
    const canFinish = T => times.reduce((sum, t) => sum + Math.floor(T / t), 0) >= n;
    let lo = 1;
    let hi = Math.min(...times) * n;               // 가장 빠른 심사대 하나로 다 해도 이 시간이면 끝
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canFinish(mid)) hi = mid;              // 가능 → 더 줄여 보기
        else lo = mid + 1;
    }
    return lo;
}
console.log(minTime(6, [7, 10]));
// 28   ← 28 분이면 7 분 심사대 4 명 + 10 분 심사대 2 명

// ============================================================
// 예제 6. 실수 범위 - 정해진 횟수만큼 반으로 줄이기
// ============================================================
function sqrtBinary(x) {
    let lo = 0;
    let hi = Math.max(1, x);
    for (let i = 0; i < 100; i++) {                // 실수는 lo === hi 가 안 되니 횟수로 멈춤
        const mid = (lo + hi) / 2;
        if (mid * mid <= x) lo = mid;
        else hi = mid;
    }
    return lo;
}
console.log(sqrtBinary(2).toFixed(6));
// "1.414214"

// ============================================================
// 예제 7. 함정 - 정렬 안 된 배열 / 문자열 정렬
// ============================================================
console.log(binarySearch([5, 1, 4, 2, 3], 1)[0]);
// -1   ← 1 이 있는데 못 찾음 (정렬이 전제)
const wrongSorted = [10, 9, 1].sort();
console.log(wrongSorted, binarySearch(wrongSorted, 9)[0], binarySearch([10, 9, 1].sort((a, b) => a - b), 9)[0]);
// [1, 10, 9] -1 1   ← 기본 sort 는 문자열 순서라 10 이 9 앞에 옴
