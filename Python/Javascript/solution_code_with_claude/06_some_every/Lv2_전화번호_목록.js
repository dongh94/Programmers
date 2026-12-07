/**
 * [프로그래머스 Lv.2] 전화번호 목록
 * 관련 개념 : ../../01_basic/basic_some_every.js (정렬 후 some + startsWith 로 "접두어인 쌍이 하나라도 있나?")
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "전화번호 목록" 검색 (해시 분류)
 *
 * [문제 요약]
 *  - 전화번호 문자열 배열 phone_book 이 주어짐 (번호끼리 중복 없음)
 *  - 어떤 번호가 다른 번호의 "접두어"(앞부분)인 경우가 하나라도 있으면 false
 *  - 그런 경우가 없으면 true
 *  - 번호 개수는 최대 100만 개 → 모든 쌍 비교(O(n²))는 시간초과
 *
 * [입출력 예]
 *  phone_book                                  return
 *  ["119", "97674223", "1195524421"]           false
 *  ["123", "456", "789"]                       true
 *  ["12", "123", "1235", "567", "88"]          false
 *
 * [풀이 아이디어]
 *  1. 문자열 기준으로 정렬한다 (sort() 기본 = 사전순)
 *     → "119", "1195524421", "97674223" 처럼 접두어 관계인 번호는 "바로 옆"에 붙게 됨
 *  2. 이웃한 두 번호만 비교: 뒤 번호가 앞 번호로 시작하는지 (startsWith)
 *  3. 그런 쌍이 하나라도 있으면(some) false, 없으면 true
 *
 * [왜 이 방법?]
 *  - 사전순 정렬에서 A 가 B 의 접두어라면, A 와 B 사이에 오는 번호들도 전부 A 로 시작함
 *    → 그러니 "바로 다음 번호" 하나만 확인해도 충분
 *  - some 은 하나 찾는 순간 멈추므로 불필요한 비교를 안 함
 *
 * [함정]
 *  - 숫자로 바꿔서 정렬하면 안 됨! ((a, b) => a - b 쓰지 말 것)
 *    "119" 와 "1195524421" 이 멀리 떨어져 버림 → 문자열 사전순 정렬이 핵심
 *  - some 의 콜백에서 i + 1 이 끝을 넘지 않도록 slice(0, -1) 로 마지막 원소 제외
 *
 * [시간복잡도] O(n log n · L)  (정렬, L = 번호 길이)
 */

function solution(phone_book) {
    // 1. 사전순 정렬 (원본을 바꾸지 않게 복사 후 정렬)
    const sorted = [...phone_book].sort();

    // 2~3. 이웃한 번호끼리 접두어 관계가 "하나라도" 있나?
    const hasPrefix = sorted
        .slice(0, -1) // 마지막 번호는 다음 번호가 없으니 제외
        .some((phone, i) => sorted[i + 1].startsWith(phone));

    return !hasPrefix;
}

// [다른 풀이] 해시(Set) - 이 문제의 원래 분류. 정렬 없이 O(n · L²)
//  - 모든 번호를 Set 에 넣고, 각 번호의 "자기보다 짧은 앞부분"이 Set 에 있는지 확인
// function solution(phone_book) {
//     const numbers = new Set(phone_book);
//     for (const phone of phone_book) {
//         for (let len = 1; len < phone.length; len++) {
//             if (numbers.has(phone.slice(0, len))) return false;
//         }
//     }
//     return true;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [["119", "97674223", "1195524421"]], expected: false },
    { input: [["123", "456", "789"]], expected: true },
    { input: [["12", "123", "1235", "567", "88"]], expected: false },
    { input: [["2", "19"]], expected: true },
]);
