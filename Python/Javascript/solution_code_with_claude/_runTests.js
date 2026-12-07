// 모든 풀이 파일이 같이 쓰는 테스트 도우미
// 사용법: runTests(solution, [{ input: [인자1, 인자2], expected: 기대값 }, ...])
const { isDeepStrictEqual } = require("node:util");

// 결과를 한 줄로 보여주기 (BigInt / undefined 도 표시되게)
const show = v =>
    JSON.stringify(v, (_, x) => (typeof x === "bigint" ? `${x}n` : x === undefined ? "undefined" : x)) ??
    String(v);

function runTests(solution, cases) {
    let pass = 0;
    cases.forEach(({ input, expected }, i) => {
        // 풀이가 입력 배열을 바꿔도 다음 출력이 헷갈리지 않게 복사해서 넘김
        const result = solution(...structuredClone(input));
        const ok = isDeepStrictEqual(result, expected);
        if (ok) pass++;
        console.log(
            `${ok ? "✅" : "❌"} 예제 ${i + 1}: ${show(input)} → ${show(result)}` +
            (ok ? "" : `  (기대값: ${show(expected)})`)
        );
    });
    console.log(`${pass}/${cases.length} 통과`);
    if (pass !== cases.length) process.exitCode = 1;
}

module.exports = { runTests };
