/**
 * [프로그래머스 Lv.2] [3차] 파일명 정렬  (2018 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../01_basic/basic_sort.js             (여러 기준 정렬, 안정 정렬)
 *             ../../01_basic/basic_string_transform.js (toLowerCase 로 대소문자 무시)
 *             ../../01_basic/basic_string_search.js    (정규식 match 로 HEAD / NUMBER 분리)
 *             ../../01_basic/basic_number.js           (NUMBER 문자열 → 숫자, "010" → 10)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "파일명 정렬" 검색 (제목: [3차] 파일명 정렬)
 *
 * [문제 요약]
 *  - 파일명은 HEAD + NUMBER + TAIL 로 나뉨
 *    · HEAD  : 숫자가 아닌 문자로 된 앞부분 (최소 1글자)
 *    · NUMBER: 그 뒤에 이어지는 숫자 1 ~ 5자리 (앞에 0 이 붙을 수 있음)
 *    · TAIL  : 나머지 전부 (숫자가 다시 나올 수도 있고, 없을 수도 있음)
 *  - 정렬 규칙
 *    1) HEAD 를 대소문자 구분 없이 사전순
 *    2) HEAD 가 같으면 NUMBER 를 숫자 크기순 ("9" < "10", "012" = "12")
 *    3) 둘 다 같으면 원래 입력 순서 유지
 *  - 파일 수 최대 1,000 / 파일명 길이 최대 100
 *
 * [입출력 예]
 *  files: ["img12.png", "img10.png", "img02.png", "img1.png", "IMG01.GIF", "img2.JPG"]
 *  result: ["img1.png", "IMG01.GIF", "img02.png", "img2.JPG", "img10.png", "img12.png"]
 *
 *  files: ["F-5 Freedom Fighter", "B-50 Superfortress", "A-10 Thunderbolt II", "F-14 Tomcat"]
 *  result: ["A-10 Thunderbolt II", "B-50 Superfortress", "F-5 Freedom Fighter", "F-14 Tomcat"]
 *
 * [풀이 아이디어]
 *  1. 각 파일명을 정규식 /^(\D+)(\d{1,5})/ 로 HEAD 와 NUMBER 로 분리
 *     - \D+     : 숫자가 아닌 글자 1개 이상 → HEAD
 *     - \d{1,5} : 숫자 1 ~ 5개 → NUMBER (5자리 넘는 숫자는 TAIL 로 넘어감)
 *  2. { name, head(소문자), number(숫자) } 객체로 만든다
 *  3. head 비교 → 같으면 number 비교 → 같으면 0 반환 (순서 유지)
 *  4. name 만 꺼내서 반환
 *
 * [왜 이 방법?]
 *  - 정렬 비교 함수 안에서 매번 파싱하면 같은 파일을 여러 번 쪼개게 됨 → 미리 한 번만 파싱
 *  - 비교 함수에서 0 을 반환하면 원래 순서가 유지됨:
 *    Array.prototype.sort 는 ES2019 부터 "안정 정렬"이 보장됨 (Node 11 이상)
 *
 * [함정]
 *  - NUMBER 를 문자열로 비교하면 "10" < "9" → 반드시 Number 로 변환
 *  - "img" 와 "IMG" 는 같은 HEAD → 비교 전에 toLowerCase
 *  - "-" , "." , 공백도 HEAD 에 포함될 수 있음 ("F-" 가 HEAD)
 *
 * [시간복잡도] O(n log n)
 */

function solution(files) {
    // 1~2. HEAD / NUMBER 미리 파싱
    const parsed = files.map(name => {
        const [, head, number] = name.match(/^(\D+)(\d{1,5})/);
        return {
            name,
            head: head.toLowerCase(), // 대소문자 무시
            number: Number(number),   // "012" → 12
        };
    });

    // 3. HEAD → NUMBER 순으로 비교, 둘 다 같으면 0 (원래 순서 유지)
    parsed.sort((a, b) => {
        if (a.head < b.head) return -1;
        if (a.head > b.head) return 1;
        return a.number - b.number;
    });

    // 4. 원래 파일명만 꺼내기
    return parsed.map(file => file.name);
}

// [다른 풀이] HEAD 비교에 localeCompare 사용
// parsed.sort((a, b) => a.head.localeCompare(b.head) || a.number - b.number);
// ※ localeCompare 는 언어 규칙(로캘)에 따라 특수문자 순서가 문자 코드 순서와 다를 수 있어,
//   이 문제처럼 "-", "." 등이 섞이면 < / > 비교가 더 안전함

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [["img12.png", "img10.png", "img02.png", "img1.png", "IMG01.GIF", "img2.JPG"]],
        expected: ["img1.png", "IMG01.GIF", "img02.png", "img2.JPG", "img10.png", "img12.png"],
    },
    {
        input: [["F-5 Freedom Fighter", "B-50 Superfortress", "A-10 Thunderbolt II", "F-14 Tomcat"]],
        expected: ["A-10 Thunderbolt II", "B-50 Superfortress", "F-5 Freedom Fighter", "F-14 Tomcat"],
    },
]);
