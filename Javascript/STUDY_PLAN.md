# 공부 순서 (STUDY_PLAN)

폴더 번호 순서가 아니라 **이어지는 주제끼리 붙인 순서**다. 앞에서 배운 게 바로 다음 단계에서 다시 쓰이게 짰다.
문제 목록은 [PROBLEMS.md](PROBLEMS.md), 풀이 목록은 [solution_code_with_claude/README.md](solution_code_with_claude/README.md).

## 한눈에

| 단계 | 공부할 것 | 문제 수 | 예상 기간 | 이 순서인 이유 |
|---|---|---|---|---|
| 1 | 자주 쓰는 메서드 | 74 | 1 ~ 2 주 | 모든 풀이의 바탕. Lv.0 ~ 1 위주로 빠르게 |
| 2 | 스택·큐, 해시, 정렬 | 26 | 4 ~ 5 일 | Lv.2 에서 가장 많이 나오는 기본기 |
| 3 | 완전탐색 → 그리디 | 19 | 1 주 | "다 해 본다"를 알아야 "하나만 골라도 되나?"가 보임 |
| 4 | 힙 | 6 | 2 ~ 3 일 | "계속 바뀌는 최솟값을 고르는 그리디" = 힙 |
| 5 | 투 포인터 → 누적합 → 이분 탐색 | 19 | 1 ~ 1.5 주 | 셋 다 O(n²) 를 줄이는 기술이라 한 묶음 |
| 6 | 덱 | 5 | 2 일 | BFS 큐의 바탕. 그래프 직전에 |
| 7 | 그래프 기본 → DFS/BFS 응용 | 17 | 1 ~ 1.5 주 | 기본 템플릿을 손에 익힌 다음 "상태 정하기"로 |
| 8 | 유니온 파인드 | 5 | 2 ~ 3 일 | 그래프 문제를 다르게 푸는 법 (네트워크, 전력망) |
| 9 | DP | 10 | 1 주 | 완전탐색·그리디를 알아야 "왜 DP 인지"가 보임 |
| 10 | 종합 + ★도전 | 6 + α | 1 주 | 패턴 이름 없이 섞인 문제에서 직접 알아내기 |

하루 2 ~ 3 문제 기준 한 바퀴 약 6 ~ 8 주.
**시험이 가까우면** 단계 1 은 훑기만 하고, 3 → 5 → 7 → 9 의 Lv.2 문제부터 먼저 돌린다.

---

## 한 단원 공부하는 법 (매번 같은 순서로)

1. **개념 파일 읽기**: 맨 위의 표 · [문제 신호] · [함정] 먼저. `node 파일명.js` 로 실행해서 주석과 출력 비교
2. **PROBLEMS.md 순서대로 풀기**: 체크박스가 쉬운 레벨부터 정리되어 있음
3. **풀이 보지 않고 20 ~ 30 분**: 막히면 풀이 파일 전체가 아니라 **[풀이 아이디어]만** 보고 다시 시도
4. **풀고 나서 풀이와 비교**: 특히 [함정] 과 [시간복잡도]. "통과는 했는데 다른 방법이 있었네"가 실력이 느는 지점
5. **복습 링크**: 각 섹션 끝 "> 복습:" 문제를 이번 단원 방식으로 다시 풀어 보기

## 복습 주기

- 푼 문제는 **1 일 → 3 일 → 7 일 뒤**에 빈 파일에서 다시 풀기
- 다시 풀 때 막힌 문제는 PROBLEMS.md 체크박스를 다시 비워 두기 → 다음 바퀴에 걸러짐
- 아래 [복습 기록](#복습-기록) 표에 날짜를 적어 두면 편함

---

## 단계별 체크리스트

### 1단계. 자주 쓰는 메서드 (1 ~ 2 주)
> 목표: 문제를 읽고 "이건 filter 네", "이건 Map 으로 세면 되네"가 바로 떠오르기. **Lv.0 ~ 1 만** 먼저 돌고 Lv.2 는 2 바퀴째에.

- [ ] 배열 변환: [basic_map](01_basic/basic_map.js) · [basic_filter](01_basic/basic_filter.js) · [basic_reduce](01_basic/basic_reduce.js) → 풀이 [01_map](solution_code_with_claude/01_map/) · [02_filter](solution_code_with_claude/02_filter/) · [03_reduce](solution_code_with_claude/03_reduce/)
- [ ] 찾기: [basic_find](01_basic/basic_find.js) · [basic_includes_indexOf](01_basic/basic_includes_indexOf.js) · [basic_some_every](01_basic/basic_some_every.js) → [05_find_indexOf](solution_code_with_claude/05_find_indexOf/) · [06_some_every](solution_code_with_claude/06_some_every/)
- [ ] 자르기·만들기·반복: [basic_slice_splice](01_basic/basic_slice_splice.js) · [basic_array_create](01_basic/basic_array_create.js) · [basic_flat](01_basic/basic_flat.js) · [basic_forEach_loop](01_basic/basic_forEach_loop.js) → [07_slice_splice](solution_code_with_claude/07_slice_splice/) · [09_array_create](solution_code_with_claude/09_array_create/) · [10_loop](solution_code_with_claude/10_loop/)
- [ ] 문자열: [basic_split_join](01_basic/basic_split_join.js) · [basic_string_slice](01_basic/basic_string_slice.js) · [basic_string_search](01_basic/basic_string_search.js) · [basic_string_transform](01_basic/basic_string_transform.js) · [basic_charCode](01_basic/basic_charCode.js) → [11](solution_code_with_claude/11_split_join/) · [12](solution_code_with_claude/12_string_slice/) · [13](solution_code_with_claude/13_string_search/) · [14](solution_code_with_claude/14_string_transform/) · [15](solution_code_with_claude/15_charCode/)
- [ ] Set · 숫자: [basic_set](01_basic/basic_set.js) · [basic_math](01_basic/basic_math.js) · [basic_number](01_basic/basic_number.js) → [16_set](solution_code_with_claude/16_set/) · [18_math](solution_code_with_claude/18_math/) · [19_number](solution_code_with_claude/19_number/)

### 2단계. 스택·큐, 해시, 정렬 (4 ~ 5 일)
> 목표: Lv.2 기본 문제를 막힘없이. 여기서부터 **Lv.2 까지 전부** 풀기.

- [ ] 정렬: [basic_sort](01_basic/basic_sort.js) → [04_sort](solution_code_with_claude/04_sort/) (7) - 가장 큰 수, H-Index 꼭
- [ ] 스택·큐: [basic_push_pop](01_basic/basic_push_pop.js) → [08_stack_queue](solution_code_with_claude/08_stack_queue/) (11) - 기능개발, 프로세스, 주식가격
- [ ] 해시: [basic_hashmap](01_basic/basic_hashmap.js) → [17_hashmap](solution_code_with_claude/17_hashmap/) (8) - 완주하지 못한 선수, 의상

### 3단계. 완전탐색 → 그리디 (1 주)
> 목표: 제한사항을 보고 **경우의 수부터 계산**하는 습관 + 그리디를 쓰기 전에 **반례 찾기** 습관.

- [ ] [algo_brute_force.js](03_algo/algo_brute_force.js) 읽고 실행 (순열 · 조합 · 부분집합 템플릿은 빈 파일에 직접 쳐 보기)
- [ ] [25_brute_force](solution_code_with_claude/25_brute_force/) (9)
- [ ] [algo_greedy.js](03_algo/algo_greedy.js) 읽고 실행 (예제 2 반례, 예제 4 정렬 기준)
- [ ] [26_greedy](solution_code_with_claude/26_greedy/) (10) - 요격 시스템 vs 단속카메라는 같이 비교

### 4단계. 힙 (2 ~ 3 일)
- [ ] [ds_heap.js](02_ds/ds_heap.js) 읽고 **힙 클래스를 안 보고 직접 써 보기** (시험장에서 써야 함)
- [ ] [21_heap](solution_code_with_claude/21_heap/) (6) - 더 맵게, 디스크 컨트롤러

### 5단계. 투 포인터 → 누적합 → 이분 탐색 (1 ~ 1.5 주)
> 목표: 2 중 for 가 떠오르는데 입력이 크면 "어느 걸로 줄이지?"를 고르기.

- [ ] [algo_two_pointer.js](03_algo/algo_two_pointer.js) → [27_two_pointer](solution_code_with_claude/27_two_pointer/) (7)
- [ ] [algo_prefix_sum.js](03_algo/algo_prefix_sum.js) → [28_prefix_sum](solution_code_with_claude/28_prefix_sum/) (6) - 투 포인터 예제 8 의 음수 함정이 누적합 예제 7 로 해결되는 흐름 확인
- [ ] [algo_binary_search.js](03_algo/algo_binary_search.js) → [29_binary_search](solution_code_with_claude/29_binary_search/) (6) - 템플릿 3 가지를 외워서 항상 같은 모양으로

### 6단계. 덱 (2 일)
- [ ] [ds_deque.js](02_ds/ds_deque.js) → [22_deque](solution_code_with_claude/22_deque/) (5) - 두 큐 합 같게 만들기는 투 포인터 버전과 비교

### 7단계. 그래프 기본 → DFS/BFS 응용 (1 ~ 1.5 주)
- [ ] [ds_graph.js](02_ds/ds_graph.js) 읽고 **BFS · DFS · 격자 BFS 템플릿을 빈 파일에 직접 쳐 보기**
- [ ] [23_graph](solution_code_with_claude/23_graph/) (8) - 네트워크, 단어 변환, 가장 먼 노드
- [ ] [algo_dfs_bfs.js](03_algo/algo_dfs_bfs.js) 읽고 실행 ("상태 정하기" 부분 집중)
- [ ] [30_dfs_bfs](solution_code_with_claude/30_dfs_bfs/) (9) - 여행경로, 경주로 건설

### 8단계. 유니온 파인드 (2 ~ 3 일)
- [ ] [ds_union_find.js](02_ds/ds_union_find.js) → [24_union_find](solution_code_with_claude/24_union_find/) (5) - 네트워크 · 전력망은 BFS 버전과 나란히 비교

### 9단계. DP (1 주)
> 목표: 코드 전에 **"dp[i] = ___" 를 한 문장으로** 적는 습관.

- [ ] [algo_dp.js](03_algo/algo_dp.js) 읽고 실행 (예제 4 for 순서, 예제 9 배낭 함정)
- [ ] [31_dp](solution_code_with_claude/31_dp/) (10) - 정수 삼각형, 등굣길, N으로 표현

### 10단계. 종합 + ★도전 (1 주)
> 목표: 패턴 이름이 안 붙은 문제를 보고 **어떤 패턴인지 직접 알아내기**. 풀기 전에 "패턴 / 이유 / 시간복잡도"를 한 줄로 적고 시작.

- [ ] [20_종합](solution_code_with_claude/20_종합/) (6)
- [ ] ★도전 문제: [양궁대회](solution_code_with_claude/25_brute_force/Lv2_양궁대회.js) · [징검다리](solution_code_with_claude/29_binary_search/Lv4_징검다리.js) · [행렬과 연산](solution_code_with_claude/22_deque/Lv4_행렬과_연산.js) · [지형 이동](solution_code_with_claude/24_union_find/Lv4_지형_이동.js) · [호텔 방 배정](solution_code_with_claude/24_union_find/Lv4_호텔_방_배정.js)
- [ ] 2 바퀴째: 1단계의 Lv.2 문제 + 각 단원에서 막혔던 문제

---

## 복습 기록

| 문제 | 처음 푼 날 | 1 일 뒤 | 3 일 뒤 | 7 일 뒤 | 메모 (막힌 이유) |
|---|---|---|---|---|---|
| 예) 구명보트 | 12/8 | ✅ | ✅ | ❌ | 정렬 안 하고 시작함 |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
