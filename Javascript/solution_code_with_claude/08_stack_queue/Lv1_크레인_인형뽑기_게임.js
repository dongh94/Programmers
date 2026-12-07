/**
 * [프로그래머스 Lv.1] 크레인 인형뽑기 게임
 * 관련 개념 : ../../01_basic/basic_push_pop.js (바구니 = 스택, 맨 위 비교는 stack[stack.length - 1])
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "크레인 인형뽑기 게임" 검색 (2019 카카오 겨울 인턴십)
 *
 * [문제 요약]
 *  - board : N x N 격자. 0 은 빈칸, 1 이상은 인형 종류. board[0] 이 맨 위 줄
 *  - moves : 크레인을 내릴 열 번호 목록 (1부터 시작하는 번호!)
 *  - 크레인은 그 열에서 가장 위에 있는 인형 하나를 집어 바구니에 쌓음 (빈 열이면 아무 일 없음)
 *  - 바구니 맨 위에 같은 인형 2개가 연속으로 쌓이면 둘 다 터져서 사라짐
 *  - 사라진 인형의 "총 개수"를 반환 (한 번 터질 때 2개씩)
 *
 * [입출력 예]
 *  board                                                                  moves                     result
 *  [[0,0,0,0,0],[0,0,1,0,3],[0,2,5,0,1],[4,2,4,4,2],[3,5,1,3,1]]          [1,5,3,5,1,2,1,4]         4
 *
 * [풀이 아이디어]
 *  1. moves 를 하나씩 보며, 열 번호 - 1 로 인덱스를 맞춘다
 *  2. 그 열을 위(행 0)부터 내려가며 0 이 아닌 첫 인형을 찾고, 그 칸은 0 으로 비운다
 *  3. 바구니(스택) 맨 위가 같은 인형이면 pop 하고 2개 추가, 아니면 push
 *
 * [함정]
 *  - moves 는 1부터 시작 → board 인덱스는 move - 1
 *  - 인형을 집은 칸을 0 으로 안 바꾸면 같은 인형을 또 집음
 *  - 답은 "터진 횟수"가 아니라 "사라진 인형 수" → 한 번에 +2
 *
 * [시간복잡도] O(M · N)  (moves 수 · 열 높이)
 */

function solution(board, moves) {
    const basket = []; // 스택
    let removed = 0;

    for (const move of moves) {
        const col = move - 1; // 1. 1부터 시작하는 번호 → 인덱스

        // 2. 위에서부터 첫 인형 찾기
        for (let row = 0; row < board.length; row++) {
            const doll = board[row][col];
            if (doll === 0) continue;

            board[row][col] = 0; // 집었으니 비우기

            // 3. 바구니 맨 위와 같으면 터뜨리기
            const top = basket[basket.length - 1];
            if (top === doll) {
                basket.pop();
                removed += 2;
            } else {
                basket.push(doll);
            }

            break; // 한 번에 하나만 집음
        }
    }

    return removed;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [
            [[0, 0, 0, 0, 0], [0, 0, 1, 0, 3], [0, 2, 5, 0, 1], [4, 2, 4, 4, 2], [3, 5, 1, 3, 1]],
            [1, 5, 3, 5, 1, 2, 1, 4],
        ],
        expected: 4,
    },
]);
