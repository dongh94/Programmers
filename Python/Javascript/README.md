# JS 알고리즘 공부

메서드별로 풀어볼 문제는 [PROBLEMS.md](PROBLEMS.md) 에 정리되어 있고,
풀이는 [solution_code_with_claude/](solution_code_with_claude/README.md) 에 있다.
어떤 순서로 공부할지는 [STUDY_PLAN.md](STUDY_PLAN.md) 에 체크리스트로 정리되어 있다.

## 폴더 구조 (공부 순서)

| 단계 | 폴더 | 공부할 질문 | 상태 |
|---|---|---|---|
| 1 | [01_basic/](01_basic/) | 이 **메서드**는 언제 쓰나? (배열·문자열·숫자·Set·Map) | 완료 |
| 2 | [02_ds/](02_ds/) | JS 에 없는 **자료구조**는 어떻게 만드나? | 완료 (힙 · 덱 · 그래프 · 유니온 파인드) |
| 3 | [03_algo/](03_algo/) | 이 문제는 어떤 **알고리즘 패턴**인가? | 완전탐색 · 그리디 · 투 포인터 · 누적합 · 이분 탐색 · DFS/BFS 응용 · DP 완료 |

## 자료구조 (02_ds)

| 하고 싶은 것 | 쓸 것 | 파일 |
|---|---|---|
| 값을 계속 넣으면서 가장 작은/큰 값을 반복해서 꺼내기 · 상위 k 개 유지 | 힙 (우선순위 큐) | [ds_heap.js](02_ds/ds_heap.js) |
| 앞·뒤 양쪽에서 O(1) 로 넣고 빼기 · 회전 · 큰 입력의 큐 · 슬라이딩 윈도우 최댓값 | 덱 | [ds_deque.js](02_ds/ds_deque.js) |
| 간선 목록 · 인접 행렬 · 격자 지도를 코드로 옮기고 BFS/DFS 로 돌기 | 그래프 (인접 리스트 / 행렬) | [ds_graph.js](02_ds/ds_graph.js) |
| 그룹 합치기 · 같은 그룹인지 확인 · 최소 비용으로 모두 연결 (크루스칼) · 사이클 확인 | 유니온 파인드 | [ds_union_find.js](02_ds/ds_union_find.js) |

## 알고리즘 패턴 (03_algo)

| 문제에서 이런 신호가 보이면 | 패턴 | 파일 |
|---|---|---|
| 입력이 작다 (N ≤ 10 순열, N ≤ 20 부분집합) · "모든 경우 중" · "k 개를 골라서" | 완전탐색 (순열·조합·중복순열·부분집합·백트래킹) | [algo_brute_force.js](03_algo/algo_brute_force.js) |
| 입력이 커서 다 못 봄 · "최소 개수" "최대 몇 개" · 정렬하면 앞에서부터 고르면 될 것 같다 · 구간 겹침 | 그리디 (정렬 후 선택·구간·짝짓기·스택) | [algo_greedy.js](03_algo/algo_greedy.js) |
| "연속된 구간·부분 문자열" + 합/길이 조건 · 정렬된 배열에서 두 수 · 두 정렬 배열 합치기 · 2 중 for 를 줄이고 싶다 | 투 포인터 · 슬라이딩 윈도우 | [algo_two_pointer.js](03_algo/algo_two_pointer.js) |
| "구간 [a, b] 의 합"을 여러 번 · "구간에 x 를 더하라"가 여러 번 · 시간대가 겹치는 수 · 2 차원 직사각형 합/더하기 | 누적합 · 차이 배열 | [algo_prefix_sum.js](03_algo/algo_prefix_sum.js) |
| 정렬된 배열에서 "x 이상인 개수"를 여러 번 · 답의 범위가 10⁹ 이상 · "최솟값의 최댓값" · "답이 x 면 가능한가?"는 쉽게 확인됨 | 이분 탐색 · 매개변수 탐색 | [algo_binary_search.js](03_algo/algo_binary_search.js) |
| "최소 이동 횟수" · 상태가 여러 정보로 이뤄짐 (위치 + 열쇠/방향) · 모든 경로 · 순서 정하기 · 간선 비용이 다른 최단 거리 | DFS / BFS 응용 (상태 BFS·백트래킹·위상 정렬·다익스트라·플로이드) | [algo_dfs_bfs.js](03_algo/algo_dfs_bfs.js) |
| "경우의 수 ~ 로 나눈 나머지" · 그리디 반례가 있는 최대/최소 · 격자에서 오른쪽/아래로만 · 작은 문제의 답으로 큰 문제를 만들 수 있음 | 동적 계획법 (1 차원·격자·동전·배낭·LCS·고르기/안 고르기) | [algo_dp.js](03_algo/algo_dp.js) |

## 메서드 (01_basic) 빠른 선택표

### 배열

| 하고 싶은 것 | 쓸 메서드 | 결과 | 파일 |
|---|---|---|---|
| 모든 요소를 같은 규칙으로 변환 | `map` | 같은 길이 배열 | [basic_map.js](01_basic/basic_map.js) |
| 조건에 맞는 것만 남기기 | `filter` | 짧아진 배열 | [basic_filter.js](01_basic/basic_filter.js) |
| 합계·최댓값 등 하나의 값으로 / 빈도수·그룹화 | `reduce` | 아무거나 | [basic_reduce.js](01_basic/basic_reduce.js) |
| 정렬 / 뒤집기 | `sort` / `reverse` | 원본 변경 | [basic_sort.js](01_basic/basic_sort.js) |
| 조건 맞는 첫 번째 하나 | `find` / `findIndex` | 요소 / 인덱스 | [basic_find.js](01_basic/basic_find.js) |
| 하나라도 / 전부 만족? | `some` / `every` | boolean | [basic_some_every.js](01_basic/basic_some_every.js) |
| 특정 값이 있나 / 어디 있나 | `includes` / `indexOf` | boolean / 인덱스 | [basic_includes_indexOf.js](01_basic/basic_includes_indexOf.js) |
| 구간 자르기 / 중간 삭제·삽입 | `slice` / `splice` | 새 배열 / 원본 변경 | [basic_slice_splice.js](01_basic/basic_slice_splice.js) |
| 스택 · 큐 | `push` `pop` `shift` `unshift` | 원본 변경 | [basic_push_pop.js](01_basic/basic_push_pop.js) |
| 배열 만들기 · 초기화 · 합치기 | `Array.from` `fill` `concat` `...` | 새 배열 | [basic_array_create.js](01_basic/basic_array_create.js) |
| 중첩 배열 펼치기 / map+펼치기 | `flat` / `flatMap` | 새 배열 | [basic_flat.js](01_basic/basic_flat.js) |
| 결과 없이 반복만 / 중간에 멈춤 | `for` `for...of` `forEach` | 없음 | [basic_forEach_loop.js](01_basic/basic_forEach_loop.js) |

### 문자열

| 하고 싶은 것 | 쓸 메서드 | 파일 |
|---|---|---|
| 문자열 ↔ 배열 | `split` / `join` | [basic_split_join.js](01_basic/basic_split_join.js) |
| 일부 꺼내기 · 한 글자 접근 | `slice` `at` `str[i]` | [basic_string_slice.js](01_basic/basic_string_slice.js) |
| 포함 여부 · 위치 · 패턴 추출 | `includes` `indexOf` `startsWith` `match` | [basic_string_search.js](01_basic/basic_string_search.js) |
| 대소문자 · 치환 · 반복 · 자릿수 맞추기 | `toUpperCase` `replace` `repeat` `padStart` | [basic_string_transform.js](01_basic/basic_string_transform.js) |
| 알파벳 계산 (밀기, 인덱스) | `charCodeAt` / `String.fromCharCode` | [basic_charCode.js](01_basic/basic_charCode.js) |

### 자료구조 · 숫자

| 하고 싶은 것 | 쓸 것 | 파일 |
|---|---|---|
| 중복 제거 · 방문 체크 · 집합 연산 | `Set` | [basic_set.js](01_basic/basic_set.js) |
| 키-값 매핑 · 빈도수 세기 | `Map` / `Object` | [basic_hashmap.js](01_basic/basic_hashmap.js) |
| 올림·내림, GCD/LCM, 소수, 약수 | `Math.*` | [basic_math.js](01_basic/basic_math.js) |
| 문자열↔숫자, 진법 변환, 큰 수 | `Number` `parseInt` `toString(2)` `BigInt` | [basic_number.js](01_basic/basic_number.js) |

## 파일 작성 규칙

각 파일 맨 위에 다음을 적는다.

- **한 줄 요약 / 시그니처 / 결과 모양 / 시간복잡도**
- **언제 쓰나**: 이 메서드가 딱 맞는 상황
- **이럴 땐 다른 메서드**: 헷갈리기 쉬운 대안
- **함정**: 실제로 틀리기 쉬운 것

예제는 `console.log` 바로 아래에 `// 실제 출력` 을 적고, `node 파일명.js` 로 실행해 맞는지 확인한다.

## 참고: 버전에 따라 없을 수 있는 기능

`toSorted` · `toReversed` · `findLast` (ES2023), `Object.groupBy` (Node 21+), `Set.prototype.intersection` (Node 22+)는 코테 채점 환경의 Node 버전이 낮으면 동작하지 않을 수 있다. 각 파일에 대체 방법을 같이 적어 두었다.
