/**
 * [프로그래머스 Lv.2] 오픈채팅방
 * 관련 개념 : ../../01_basic/basic_hashmap.js (Map 기본 조작 - 같은 키에 set 하면 값이 덮어써짐)
 * 찾는 법   : 프로그래머스 코딩테스트 연습에서 "오픈채팅방" 검색
 *
 * [문제 요약]
 *  - 채팅방 기록 record 가 주어짐. 한 줄은 아래 셋 중 하나
 *      "Enter 유저아이디 닉네임"  : 입장
 *      "Leave 유저아이디"         : 퇴장 (닉네임 없음)
 *      "Change 유저아이디 닉네임" : 방 안에서 닉네임 변경
 *  - 나갔다가 다른 닉네임으로 다시 들어와도 닉네임이 바뀐 것
 *  - 닉네임이 바뀌면 "예전 메시지까지 전부" 최종 닉네임으로 보여야 함
 *  - 최종적으로 보이는 메시지 배열을 반환
 *      입장 → "닉네임님이 들어왔습니다." / 퇴장 → "닉네임님이 나갔습니다." / Change 는 메시지 없음
 *
 * [입출력 예]
 *  record = ["Enter uid1234 Muzi", "Enter uid4567 Prodo", "Leave uid1234",
 *            "Enter uid1234 Prodo", "Change uid4567 Ryan"]
 *  return = ["Prodo님이 들어왔습니다.", "Ryan님이 들어왔습니다.",
 *            "Prodo님이 나갔습니다.", "Prodo님이 들어왔습니다."]
 *
 * [풀이 아이디어]
 *  1. 첫 번째 순회: 유저아이디 → "최종" 닉네임 Map 만들기
 *     - Enter, Change 일 때만 set (같은 아이디면 덮어써져서 마지막 닉네임만 남음)
 *  2. 두 번째 순회: Enter / Leave 만 메시지로 만들기 (닉네임은 Map 에서 꺼냄)
 *
 * [왜 이 방법?]
 *  - 메시지를 만들면서 바로 닉네임을 넣으면, 나중에 바뀐 닉네임을 반영할 수 없음
 *  - 아이디는 안 바뀌니까 "아이디로 기억 → 마지막에 닉네임으로 변환" 하면 됨
 *
 * [시간복잡도] O(n)
 */

function solution(record) {
    // 1. 아이디 → 최종 닉네임
    const nickname = new Map();
    for (const line of record) {
        const [action, uid, name] = line.split(" ");
        if (action === "Enter" || action === "Change") {
            nickname.set(uid, name);
        }
    }

    // 2. 들어옴 / 나감 메시지 만들기
    const messages = [];
    for (const line of record) {
        const [action, uid] = line.split(" ");
        if (action === "Enter") {
            messages.push(`${nickname.get(uid)}님이 들어왔습니다.`);
        } else if (action === "Leave") {
            messages.push(`${nickname.get(uid)}님이 나갔습니다.`);
        }
        // Change 는 메시지 없음
    }

    return messages;
}

// ---------- 테스트 (터미널에서 node 파일명.js) ----------
const { runTests } = require("../_runTests");
runTests(solution, [
    {
        input: [["Enter uid1234 Muzi", "Enter uid4567 Prodo", "Leave uid1234", "Enter uid1234 Prodo", "Change uid4567 Ryan"]],
        expected: ["Prodo님이 들어왔습니다.", "Ryan님이 들어왔습니다.", "Prodo님이 나갔습니다.", "Prodo님이 들어왔습니다."],
    },
]);
