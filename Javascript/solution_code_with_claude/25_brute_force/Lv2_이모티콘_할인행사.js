/**
 * [프로그래머스 Lv.2] 이모티콘 할인행사  (2023 KAKAO BLIND RECRUITMENT)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 4 - 중복순열: 이모티콘마다 할인율 4 가지 중 하나)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "이모티콘 할인행사" 검색
 *
 * [문제 요약]
 *  - 이모티콘마다 할인율을 10, 20, 30, 40 % 중 하나로 정함
 *  - 사용자 [비율, 가격]: 할인율이 "비율 % 이상"인 이모티콘을 전부 삼.
 *    그 구매액 합이 "가격 이상"이면 구매를 취소하고 이모티콘 플러스에 가입
 *  - 목표 1 순위: 가입자 수 최대 / 2 순위: 판매액 최대
 *  - [가입자 수, 판매액] 반환
 *  - 사용자 최대 100 명, 이모티콘 최대 7 개
 *
 * [입출력 예]
 *  users                                       emoticons                     result
 *  [[40, 10000], [25, 10000]]                  [7000, 9000]                  [1, 5400]
 *  [[40, 2900], [23, 10000], [11, 5200], [5, 5900], [40, 3100], [27, 9200], [32, 6900]]
 *                                              [1300, 1500, 1600, 4900]      [4, 13860]
 *
 * [풀이 아이디어]
 *  - 할인율 조합: 4⁷ = 16,384 가지 × 사용자 100 명 × 이모티콘 7 개 ≈ 1,100 만 → 충분
 *  1. 이모티콘마다 할인율을 정하는 모든 경우를 중복순열로 만든다
 *  2. 경우마다 사용자별 구매액 계산 → 가입자 수 / 판매액 집계
 *  3. (가입자 수, 판매액) 순으로 비교해서 최고 기록 갱신
 *
 * [시간복잡도] O(4^m × n × m) (m = 이모티콘 수, n = 사용자 수)
 */

function solution(users, emoticons) {
    const rates = [10, 20, 30, 40];
    const discount = []; // discount[i] = i 번째 이모티콘의 할인율
    let best = [0, 0];

    // 2. 할인율이 다 정해졌을 때 결과 계산
    const evaluate = () => {
        let subscribers = 0;
        let sales = 0;
        for (const [minRate, limit] of users) {
            let spend = 0;
            emoticons.forEach((price, i) => {
                if (discount[i] >= minRate) spend += (price * (100 - discount[i])) / 100;
            });
            if (spend >= limit) subscribers++;
            else sales += spend;
        }
        // 3. 가입자 우선, 같으면 판매액
        if (subscribers > best[0] || (subscribers === best[0] && sales > best[1])) {
            best = [subscribers, sales];
        }
    };

    // 1. 중복순열: 이모티콘 i 번째의 할인율 고르기
    const dfs = i => {
        if (i === emoticons.length) return evaluate();
        for (const r of rates) {
            discount[i] = r;
            dfs(i + 1);
        }
    };
    dfs(0);
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[[40, 10000], [25, 10000]], [7000, 9000]], expected: [1, 5400] },
    {
        input: [[[40, 2900], [23, 10000], [11, 5200], [5, 5900], [40, 3100], [27, 9200], [32, 6900]], [1300, 1500, 1600, 4900]],
        expected: [4, 13860],
    },
]);
