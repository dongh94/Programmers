/**
 * [프로그래머스 Lv.2] 기능개발
 * 관련 개념 : ../../01_basic/basic_push_pop.js (큐 - 앞 기능이 배포될 때 뒤에 끝난 것들도 같이 나감)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "기능개발" 검색 (스택/큐 분류)
 *
 * [문제 요약]
 *  - progresses : 각 기능의 현재 진도(%), speeds : 각 기능의 하루 진도
 *  - 기능은 배열 순서대로만 배포 가능 → 뒤 기능이 먼저 끝나도 앞 기능이 끝날 때 같이 배포
 *  - 배포는 하루에 한 번(하루가 끝날 때)
 *  - 배포할 때마다 "몇 개가 함께 배포되는지"를 순서대로 배열로 반환
 *
 * [입출력 예]
 *  progresses                    speeds                result
 *  [93, 30, 55]                  [1, 30, 5]            [2, 1]
 *  [95, 90, 99, 99, 80, 99]      [1, 1, 1, 1, 1, 1]    [1, 3, 2]
 *
 * [풀이 아이디어]
 *  1. 각 기능이 끝나는 데 걸리는 날 수 = Math.ceil((100 - 진도) / 속도)
 *     예1 → [7, 3, 9]
 *  2. 맨 앞 기능의 날 수를 "이번 배포일"로 잡는다
 *  3. 뒤 기능이 그 날 안에 끝나면(날 수 <= 배포일) 같은 배포에 포함 → 개수 + 1
 *  4. 더 오래 걸리는 기능을 만나면 지금까지 개수를 결과에 push 하고,
 *     그 기능의 날 수로 새 배포를 시작
 *  5. 마지막 배포 개수도 push
 *
 * [함정]
 *  - 날 수 계산에서 올림(Math.ceil) 필수: 남은 7% 를 하루 5% 씩 → 1.4일 = 2일
 *  - 반복문이 끝난 뒤 마지막 묶음을 push 하는 걸 잊기 쉬움
 *
 * [시간복잡도] O(n)
 */

function solution(progresses, speeds) {
    // 1. 각 기능이 끝나는 날
    const days = progresses.map((progress, i) => Math.ceil((100 - progress) / speeds[i]));

    const answer = [];
    let releaseDay = days[0]; // 2. 이번 배포일 = 맨 앞 기능이 끝나는 날
    let count = 0;

    for (const day of days) {
        if (day <= releaseDay) {
            // 3. 이번 배포에 같이 나감
            count++;
        } else {
            // 4. 이번 배포 마감, 새 배포 시작
            answer.push(count);
            releaseDay = day;
            count = 1;
        }
    }

    // 5. 마지막 배포
    answer.push(count);

    return answer;
}

// [다른 풀이] 큐에서 shift 로 꺼내며 묶기 - 큐 동작이 그대로 보임 (n ≤ 100 이라 shift 도 괜찮음)
// function solution(progresses, speeds) {
//     const queue = progresses.map((p, i) => Math.ceil((100 - p) / speeds[i]));
//     const answer = [];
//     while (queue.length > 0) {
//         const releaseDay = queue.shift();
//         let count = 1;
//         while (queue.length > 0 && queue[0] <= releaseDay) {
//             queue.shift();
//             count++;
//         }
//         answer.push(count);
//     }
//     return answer;
// }

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    { input: [[93, 30, 55], [1, 30, 5]], expected: [2, 1] },
    { input: [[95, 90, 99, 99, 80, 99], [1, 1, 1, 1, 1, 1]], expected: [1, 3, 2] },
]);
