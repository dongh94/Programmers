/**
 * [프로그래머스 Lv.2] [1차] 뉴스 클러스터링  (2018 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_two_pointer.js (예제 4 - 정렬된 두 배열의 공통 원소)
 *             ../../01_basic/basic_string_search.js (영문자 판별)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "뉴스 클러스터링" 검색
 *
 * [문제 요약]
 *  - 두 문자열을 "두 글자씩 끊은 조각"의 다중집합(중복 허용 집합)으로 만든다
 *    · 영문자로만 된 조각만 사용 ("a1", "a+" 같은 건 버림), 대소문자 구분 없음
 *  - 자카드 유사도 = 교집합 크기 / 합집합 크기 (둘 다 공집합이면 1)
 *    · 중복이 있으면: 교집합은 min(개수), 합집합은 max(개수)
 *  - 유사도 × 65536 의 정수 부분 반환
 *
 * [입출력 예]
 *  str1        str2            answer
 *  "FRANCE"    "french"        16384   ← {fr,ra,an,nc,ce} ∩ {fr,re,en,nc,ch} = 2, ∪ = 8
 *  "handshake" "shake hands"   65536
 *  "aa1+aa2"   "AAAA12"        43690
 *  "E=M*C^2"   "e=m*c^2"       65536   ← 둘 다 공집합
 *
 * [풀이 아이디어]
 *  1. 두 글자 조각 만들기 (소문자로 바꾸고, 영문자 두 개인 것만)
 *  2. 두 조각 목록을 정렬 → 투 포인터로 공통 원소 개수(교집합) 세기
 *     같으면 둘 다 전진 / 다르면 작은 쪽만 전진 → 자동으로 min(개수) 만큼 셈
 *  3. 합집합 = A 개수 + B 개수 - 교집합
 *
 * [다른 방법]
 *  - Map 으로 조각별 개수를 세고 min / max 를 더해도 됨 (01_basic/basic_hashmap.js 방식)
 *
 * [시간복잡도] O(n log n)
 */

function solution(str1, str2) {
    // 1. 두 글자 조각
    const pieces = str => {
        const s = str.toLowerCase();
        const result = [];
        for (let i = 0; i < s.length - 1; i++) {
            const two = s.slice(i, i + 2);
            if (/^[a-z]{2}$/.test(two)) result.push(two);
        }
        return result.sort(); // 문자열 정렬은 기본 sort 로 충분
    };
    const a = pieces(str1);
    const b = pieces(str2);
    if (a.length === 0 && b.length === 0) return 65536;

    // 2. 정렬된 두 배열의 공통 원소 개수
    let inter = 0;
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) {
            inter++;
            i++;
            j++;
        } else if (a[i] < b[j]) i++;
        else j++;
    }
    const union = a.length + b.length - inter; // 3.
    return Math.floor((inter / union) * 65536);
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["FRANCE", "french"], expected: 16384 },
    { input: ["handshake", "shake hands"], expected: 65536 },
    { input: ["aa1+aa2", "AAAA12"], expected: 43690 },
    { input: ["E=M*C^2", "e=m*c^2"], expected: 65536 },
]);
