/**
 * [프로그래머스 Lv.1] 개인정보 수집 유효기간  (2023 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../01_basic/basic_split_join.js (날짜 "YYYY.MM.DD", "A 6" 같은 문자열 쪼개기)
 *             ../../01_basic/basic_hashmap.js    (약관 종류 → 유효기간 Map)
 *             ../../01_basic/basic_number.js     (문자열 → Number 변환)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "개인정보 수집 유효기간" 검색
 *
 * [문제 요약]
 *  - 약관마다 보관 가능 기간(달 수)이 있음: terms = ["A 6", "B 12", ...]
 *  - privacies[i] = "수집일자 약관종류" (예: "2021.05.02 A")
 *  - 수집일 + 유효기간(달) 이 되는 날부터는 파기해야 함 (그 전날까지만 보관 가능)
 *  - 오늘 날짜 today 기준 파기해야 할 개인정보의 번호(1부터)를 오름차순으로 반환
 *  - 모든 달은 28일이라고 가정
 *  - 날짜 범위 2000 ~ 2022년, 유효기간 1 ~ 100달, 파기할 정보가 최소 1개는 있음
 *
 * [입출력 예]
 *  today          terms                 privacies                                                   result
 *  "2022.05.19"   ["A 6","B 12","C 3"]  ["2021.05.02 A","2021.07.01 B","2022.02.19 C","2022.02.20 C"]  [1, 3]
 *  "2020.01.01"   ["Z 3","D 5"]         ["2019.01.01 D","2019.11.15 Z","2019.08.02 D","2019.07.01 D","2018.12.28 Z"]
 *                                                                                                       [1, 4, 5]
 *
 * [풀이 아이디어]
 *  1. 날짜를 "총 일수" 하나의 숫자로 바꾸는 함수를 만든다
 *     → 연 × 12 × 28 + 월 × 28 + 일   (한 달 28일, 1년 = 12달)
 *  2. 약관 종류 → 달 수 를 Map 에 저장
 *  3. 각 개인정보마다: 만료일 = 수집일(일수) + 달 수 × 28
 *     오늘(일수) ≥ 만료일 이면 파기 대상 → 번호(i + 1) 추가
 *
 * [왜 이 방법?]
 *  - 연/월/일을 따로 더하면 "13월" 같은 자리올림 처리가 번거로움
 *  - 전부 일수로 바꾸면 덧셈과 크기 비교 한 번으로 끝
 *
 * [함정]
 *  - "만료일 당일"에도 파기 대상 → > 가 아니라 >= 로 비교
 *    (예: 2021.05.02 + 6달 = 2021.11.02 부터 파기, 11.01 까지만 보관)
 *
 * [시간복잡도] O(T + P) (T = 약관 수, P = 개인정보 수)
 */

// "YYYY.MM.DD" → 총 일수 (한 달 28일 기준)
function toDays(dateString) {
    const [year, month, day] = dateString.split(".").map(Number);
    return year * 12 * 28 + month * 28 + day;
}

function solution(today, terms, privacies) {
    // 1. 오늘을 일수로
    const todayDays = toDays(today);

    // 2. 약관 종류 → 유효기간(달)
    const termMonths = new Map();
    for (const term of terms) {
        const [type, months] = term.split(" ");
        termMonths.set(type, Number(months));
    }

    // 3. 만료 여부 확인
    const answer = [];
    privacies.forEach((privacy, i) => {
        const [collectedDate, type] = privacy.split(" ");
        const expireDays = toDays(collectedDate) + termMonths.get(type) * 28;

        if (todayDays >= expireDays) answer.push(i + 1); // 만료일 당일도 파기
    });

    return answer;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: ["2022.05.19", ["A 6", "B 12", "C 3"], ["2021.05.02 A", "2021.07.01 B", "2022.02.19 C", "2022.02.20 C"]],
        expected: [1, 3],
    },
    {
        input: [
            "2020.01.01",
            ["Z 3", "D 5"],
            ["2019.01.01 D", "2019.11.15 Z", "2019.08.02 D", "2019.07.01 D", "2018.12.28 Z"],
        ],
        expected: [1, 4, 5],
    },
]);
