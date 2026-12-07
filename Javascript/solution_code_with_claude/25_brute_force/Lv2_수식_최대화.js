/**
 * [프로그래머스 Lv.2] 수식 최대화  (2020 카카오 인턴십)
 * 관련 개념 : ../../03_algo/algo_brute_force.js (예제 2 - 순열: 연산자 우선순위 정하기)
 *             ../../01_basic/basic_string_search.js (match 정규식으로 연산자 뽑기)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "수식 최대화" 검색
 *
 * [문제 요약]
 *  - 숫자와 연산자(+, -, *)로 된 수식 문자열 expression
 *  - 연산자 우선순위를 마음대로 정할 수 있음 (같은 연산자끼리는 왼쪽부터)
 *  - 계산 결과의 "절댓값"이 가장 크게 나오도록 우선순위를 정했을 때 그 절댓값 반환
 *
 * [입출력 예]
 *  expression               result
 *  "100-200*300-500+20"     60420    ← * > + > - 일 때
 *  "50*6-3*2"               300      ← - > * 일 때 50 * (6 - 3) * 2
 *
 * [풀이 아이디어]
 *  - 연산자는 최대 3 종류 → 우선순위 순서는 3! = 6 가지뿐 → 전부 해 본다
 *  1. 수식을 숫자 배열과 연산자 배열로 쪼갠다
 *  2. 등장한 연산자들의 모든 순열(우선순위)에 대해:
 *     - 우선순위가 높은 연산자부터, 그 연산자가 있는 자리를 왼쪽부터 계산해서 합친다
 *  3. 절댓값의 최댓값
 *
 * [함정]
 *  - 계산할 때 원본 배열을 바꾸면 다음 우선순위 계산이 망가짐 → 매번 복사본으로
 *  - splice 후 같은 위치(i)를 다시 봐야 함 (뒤의 원소가 앞으로 당겨졌으니 i++ 하면 안 됨)
 *
 * [시간복잡도] O(6 × 연산자 수²) - 아주 작음
 */

function solution(expression) {
    // 1. 숫자 / 연산자 분리
    const numbers = expression.split(/[-+*]/).map(Number);
    const operators = expression.match(/[-+*]/g);
    const kinds = [...new Set(operators)];

    const calc = (a, b, op) => (op === "+" ? a + b : op === "-" ? a - b : a * b);

    // 우선순위 후보 = 연산자 종류의 모든 순열
    const orders = [];
    const build = (path, used) => {
        if (path.length === kinds.length) return orders.push([...path]);
        kinds.forEach((k, i) => {
            if (used[i]) return;
            used[i] = true;
            path.push(k);
            build(path, used);
            path.pop();
            used[i] = false;
        });
    };
    build([], []);

    let best = 0;
    for (const order of orders) {
        const nums = [...numbers];     // 복사본
        const ops = [...operators];
        for (const target of order) {  // 2. 우선순위 높은 연산자부터
            for (let i = 0; i < ops.length; ) {
                if (ops[i] === target) {
                    nums.splice(i, 2, calc(nums[i], nums[i + 1], target)); // 두 수를 결과 하나로
                    ops.splice(i, 1);
                } else {
                    i++;
                }
            }
        }
        best = Math.max(best, Math.abs(nums[0])); // 3.
    }
    return best;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: ["100-200*300-500+20"], expected: 60420 },
    { input: ["50*6-3*2"], expected: 300 },
]);
