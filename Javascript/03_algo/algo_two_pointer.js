/**
 * 투 포인터 · 슬라이딩 윈도우 (Two Pointers / Sliding Window)
 * ------------------------------------------------------------
 * 한 줄 요약 : 인덱스 두 개(left, right)를 "한 방향으로만" 움직여서
 *              2 중 for O(n²) 를 for 하나 O(n) 로 줄인다
 *
 * 왜 빨라지나?
 *  - 2 중 for: 모든 (i, j) 쌍을 본다 → n² 번
 *  - 투 포인터: left 도 right 도 뒤로 돌아가지 않음 → 둘이 합쳐 최대 2n 번 움직임
 *  - 대신 "이 쌍은 볼 필요 없다"를 보장하는 성질(정렬됨, 모두 양수 등)이 있어야 한다
 *
 * [문제 신호]
 *  - "연속된 부분 수열 / 구간 / 부분 문자열" + 합·개수·길이 조건
 *  - 배열이 정렬되어 있다 (또는 정렬해도 된다) + "두 수의 합", "짝짓기"
 *  - 정렬된 두 배열을 합치기 / 공통 원소 찾기
 *  - N ≥ 수만 인데 2 중 for 가 떠오름 → 투 포인터로 줄일 수 있나?
 *
 * [세 가지 모양]
 *  | 모양                      | 포인터 움직임                        | 예제      |
 *  |---------------------------|--------------------------------------|-----------|
 *  | 양 끝에서 좁히기          | left → , ← right (서로 마주 보며)    | 1, 2      |
 *  | 두 배열에 하나씩          | i 는 A 위, j 는 B 위 (작은 쪽 전진)  | 3, 4      |
 *  | 슬라이딩 윈도우 (같은 방향) | right 로 늘리고, left 로 줄이기      | 5, 6, 7   |
 *  | (덤) 가운데에서 넓히기     | 중심에서 ← left, right →             | 9         |
 *
 * [슬라이딩 윈도우 템플릿]
 *  for (right = 0; right < n; right++) {
 *      창에 arr[right] 넣기
 *      while (창이 조건을 어김) { 창에서 arr[left] 빼기; left++; }
 *      지금 창으로 답 갱신
 *  }
 *
 * [함정]
 *  - 늘였다 줄였다 창은 "넣으면 합이 커지고, 빼면 작아진다"(모두 양수)일 때만 맞음
 *    → 음수가 섞이면 틀림 (예제 8). 그땐 누적합 + Map 이나 완전탐색
 *  - 양 끝 좁히기는 "정렬"이 전제. 정렬 안 하고 쓰면 틀림
 *  - left 를 움직일 때 창에서 빼는 처리(sum -= , count--)를 빼먹기 쉬움
 *  - 고정 길이 창에서 매번 slice + reduce 로 합을 다시 구하면 O(n·k) → 들어온 것 더하고 나간 것 빼기
 */

// ============================================================
// 예제 1. 양 끝에서 좁히기 - 팰린드롬(앞뒤가 같은 문자열) 확인
// ============================================================
function isPalindrome(s) {
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) return false;
        left++;
        right--;
    }
    return true;
}
console.log(isPalindrome("racecar"), isPalindrome("abca"));
// true false   ← [...s].reverse().join("") 와 비교해도 되지만, 이 방식은 새 문자열을 안 만듦

// ============================================================
// 예제 2. 양 끝에서 좁히기 - 정렬된 배열에서 합이 target 인 두 수
// ============================================================
// 합이 작으면 → left 를 오른쪽으로 (더 큰 수로) / 합이 크면 → right 를 왼쪽으로 (더 작은 수로)
function pairSum(sorted, target) {
    let left = 0;
    let right = sorted.length - 1;
    while (left < right) {
        const sum = sorted[left] + sorted[right];
        if (sum === target) return [sorted[left], sorted[right]];
        if (sum < target) left++;
        else right--;
    }
    return null;
}
console.log(pairSum([1, 2, 4, 7, 11, 15], 15), pairSum([1, 2, 3], 10));
// [4, 11] null   ← 2 중 for 면 15 쌍을 다 보지만, 여기선 최대 5 번 움직임

// ============================================================
// 예제 3. 두 배열에 하나씩 - 정렬된 두 배열 합치기 (merge)
// ============================================================
// 두 배열의 맨 앞끼리 비교해서 작은 쪽을 꺼낸다
function merge(a, b) {
    const result = [];
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) result.push(a[i++]);
        else result.push(b[j++]);
    }
    while (i < a.length) result.push(a[i++]); // 남은 것 붙이기
    while (j < b.length) result.push(b[j++]);
    return result;
}
console.log(merge([1, 4, 7], [2, 3, 8, 9]));
// [1, 2, 3, 4, 7, 8, 9]   ← [...a, ...b].sort() 는 O(n log n), 이건 O(n)

// ============================================================
// 예제 4. 두 배열에 하나씩 - 공통 원소 (중복 포함 교집합)
// ============================================================
// 같으면 둘 다 전진 / 다르면 작은 쪽만 전진 (작은 쪽은 상대 배열 뒤에 짝이 있을 수 없음)
function common(a, b) {
    const x = [...a].sort((p, q) => p - q);
    const y = [...b].sort((p, q) => p - q);
    const result = [];
    let i = 0;
    let j = 0;
    while (i < x.length && j < y.length) {
        if (x[i] === y[j]) {
            result.push(x[i]);
            i++;
            j++;
        } else if (x[i] < y[j]) i++;
        else j++;
    }
    return result;
}
console.log(common([1, 2, 2, 3, 5], [2, 2, 2, 5, 6]));
// [2, 2, 5]   ← 2 는 양쪽에 공통으로 2 개. Set 교집합이면 [2, 5] 로 개수가 사라짐

// ============================================================
// 예제 5. 고정 길이 창 - 연속된 k 개의 합 중 최댓값
// ============================================================
// 창을 한 칸 밀 때: 들어오는 값 더하고, 나가는 값 빼기
function maxWindowSum(arr, k) {
    let sum = 0;
    for (let i = 0; i < k; i++) sum += arr[i]; // 첫 창
    let best = sum;
    for (let right = k; right < arr.length; right++) {
        sum += arr[right] - arr[right - k];     // 들어온 것 + , 나간 것 -
        best = Math.max(best, sum);
    }
    return best;
}
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3));
// 9   ← [5, 1, 3]

// ============================================================
// 예제 6. 늘였다 줄였다 창 - 합이 target 인 연속 구간의 개수 (모두 양수)
// ============================================================
function countSubarrays(arr, target) {
    let left = 0;
    let sum = 0;
    let count = 0;
    for (let right = 0; right < arr.length; right++) {
        sum += arr[right];                       // 늘리기
        while (sum > target && left <= right) {  // 너무 크면 줄이기
            sum -= arr[left];
            left++;
        }
        if (sum === target) count++;
    }
    return count;
}
console.log(countSubarrays([1, 2, 3, 4, 5], 5), countSubarrays([1, 1, 1, 1], 2));
// 2 3   ← [2, 3], [5] / [1, 1] 이 3 군데

// ============================================================
// 예제 7. 늘였다 줄였다 창 - 같은 글자가 없는 가장 긴 부분 문자열
// ============================================================
// 창 안 글자를 Set 으로 관리. 겹치는 글자가 들어오면 겹치지 않을 때까지 왼쪽을 줄인다
function longestUnique(s) {
    const inWindow = new Set();
    let left = 0;
    let best = 0;
    for (let right = 0; right < s.length; right++) {
        while (inWindow.has(s[right])) {
            inWindow.delete(s[left]);
            left++;
        }
        inWindow.add(s[right]);
        best = Math.max(best, right - left + 1); // 창 길이
    }
    return best;
}
console.log(longestUnique("abcabcbb"), longestUnique("pwwkew"));
// 3 3   ← "abc" / "wke"

// ============================================================
// 예제 8. 함정 - 음수가 있으면 늘였다 줄였다 창이 틀린다
// ============================================================
// 줄였을 때 합이 오히려 커질 수 있어서 "줄이면 작아진다"는 전제가 깨짐
function countSlow(arr, target) {             // 2 중 for 로 정답 확인
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        let sum = 0;
        for (let j = i; j < arr.length; j++) {
            sum += arr[j];
            if (sum === target) count++;
        }
    }
    return count;
}
console.log(countSubarrays([5, -3, 2], 2), countSlow([5, -3, 2], 2));
// 0 2   ← 정답은 [5, -3], [2] 두 개인데 창은 5 를 보자마자 버려서 못 찾음

// ============================================================
// 예제 9. 가운데에서 넓히기 - 가장 긴 팰린드롬 부분 문자열
// ============================================================
// 모든 중심(글자 하나 / 글자 사이)에서 양쪽이 같은 동안 넓힌다 → O(n²) 지만 코드가 짧고 n ≤ 2,500 이면 충분
function longestPalindrome(s) {
    let best = "";
    const expand = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return s.slice(left + 1, right);        // 넓히다 멈춘 바로 안쪽
    };
    for (let c = 0; c < s.length; c++) {
        for (const p of [expand(c, c), expand(c, c + 1)]) { // 홀수 길이 / 짝수 길이
            if (p.length > best.length) best = p;
        }
    }
    return best;
}
console.log(longestPalindrome("abacde"), longestPalindrome("xabbay"));
// "aba" "abba"
