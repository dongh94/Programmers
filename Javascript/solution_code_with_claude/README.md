# Claude 풀이 모음

[PROBLEMS.md](../PROBLEMS.md) 에 있는 문제들의 풀이. 폴더 이름은 관련 개념 파일(`01_basic/basic_*.js`, `02_ds/ds_*.js`, `03_algo/algo_*.js`)을 따라간다.

## 보는 법

1. 먼저 직접 풀어 본다 (막히면 파일 맨 위 **[풀이 아이디어]** 까지만 읽고 다시 시도)
2. 파일 맨 위 주석: 문제 요약 → 입출력 예 → 풀이 아이디어 → 함정 → 시간복잡도
3. 가운데: `solution` 함수 (단계별 주석), 일부는 주석 처리된 **[다른 풀이]**
4. 맨 아래: 입출력 예 테스트 — 내 풀이로 바꿔 넣고 돌려봐도 된다

```bash
node solution_code_with_claude/17_hashmap/Lv1_완주하지_못한_선수.js   # 파일 하나
node solution_code_with_claude/run_all.js                               # 전체
node solution_code_with_claude/run_all.js 08_stack                      # 폴더 하나
```

> 문제 요약은 원문이 아니라 Claude 가 기억을 바탕으로 요약한 것. 정확한 조건은 프로그래머스 원문을 확인하고, 실제 채점은 사이트에 제출해서 확인할 것.

## 목차

### 01_map  ·  개념: basic_map.js

- Lv.0 [가위 바위 보](01_map/Lv0_가위_바위_보.js)
- Lv.0 [배열 두 배 만들기](01_map/Lv0_배열_두_배_만들기.js)
- Lv.0 [배열 원소의 길이](01_map/Lv0_배열_원소의_길이.js)
- Lv.1 [자연수 뒤집어 배열로 만들기](01_map/Lv1_자연수_뒤집어_배열로_만들기.js)
- Lv.1 [행렬의 덧셈](01_map/Lv1_행렬의_덧셈.js)

### 02_filter  ·  개념: basic_filter.js

- Lv.0 [중복된 숫자 개수](02_filter/Lv0_중복된_숫자_개수.js)
- Lv.0 [짝수는 싫어요](02_filter/Lv0_짝수는_싫어요.js)
- Lv.1 [같은 숫자는 싫어](02_filter/Lv1_같은_숫자는_싫어.js)
- Lv.1 [나누어 떨어지는 숫자 배열](02_filter/Lv1_나누어_떨어지는_숫자_배열.js)
- Lv.1 [로또의 최고 순위와 최저 순위](02_filter/Lv1_로또의_최고_순위와_최저_순위.js)

### 03_reduce  ·  개념: basic_reduce.js

- Lv.0 [배열의 평균값](03_reduce/Lv0_배열의_평균값.js)
- Lv.0 [최빈값 구하기](03_reduce/Lv0_최빈값_구하기.js)
- Lv.1 [내적](03_reduce/Lv1_내적.js)
- Lv.1 [음양 더하기](03_reduce/Lv1_음양_더하기.js)
- Lv.2 [N개의 최소공배수](03_reduce/Lv2_N개의_최소공배수.js)

### 04_sort  ·  개념: basic_sort.js

- Lv.0 [중앙값 구하기](04_sort/Lv0_중앙값_구하기.js)
- Lv.0 [최댓값 만들기 1](04_sort/Lv0_최댓값_만들기_1.js)
- Lv.0 [특이한 정렬](04_sort/Lv0_특이한_정렬.js)
- Lv.1 [K번째수](04_sort/Lv1_K번째수.js)
- Lv.1 [문자열 내 마음대로 정렬하기](04_sort/Lv1_문자열_내_마음대로_정렬하기.js)
- Lv.2 [H-Index](04_sort/Lv2_H-Index.js)
- Lv.2 [가장 큰 수](04_sort/Lv2_가장_큰_수.js)

### 05_find_indexOf  ·  개념: basic_find.js · basic_includes_indexOf.js

- Lv.0 [배열의 유사도](05_find_indexOf/Lv0_배열의_유사도.js)
- Lv.0 [진료순서 정하기](05_find_indexOf/Lv0_진료순서_정하기.js)
- Lv.1 [가장 가까운 같은 글자](05_find_indexOf/Lv1_가장_가까운_같은_글자.js)
- Lv.1 [대충 만든 자판](05_find_indexOf/Lv1_대충_만든_자판.js)
- Lv.1 [서울에서 김서방 찾기](05_find_indexOf/Lv1_서울에서_김서방_찾기.js)

### 06_some_every  ·  개념: basic_some_every.js

- Lv.1 [문자열 다루기 기본](06_some_every/Lv1_문자열_다루기_기본.js)
- Lv.2 [전화번호 목록](06_some_every/Lv2_전화번호_목록.js)

### 07_slice_splice  ·  개념: basic_slice_splice.js

- Lv.0 [2차원으로 만들기](07_slice_splice/Lv0_2차원으로_만들기.js)
- Lv.0 [배열 자르기](07_slice_splice/Lv0_배열_자르기.js)
- Lv.1 [제일 작은 수 제거하기](07_slice_splice/Lv1_제일_작은_수_제거하기.js)

### 08_stack_queue  ·  개념: basic_push_pop.js

- Lv.0 [배열 회전시키기](08_stack_queue/Lv0_배열_회전시키기.js)
- Lv.0 [컨트롤 제트](08_stack_queue/Lv0_컨트롤_제트.js)
- Lv.1 [카드 뭉치](08_stack_queue/Lv1_카드_뭉치.js)
- Lv.1 [크레인 인형뽑기 게임](08_stack_queue/Lv1_크레인_인형뽑기_게임.js)
- Lv.1 [햄버거 만들기](08_stack_queue/Lv1_햄버거_만들기.js)
- Lv.2 [게임 맵 최단거리](08_stack_queue/Lv2_게임_맵_최단거리.js)
- Lv.2 [기능개발](08_stack_queue/Lv2_기능개발.js)
- Lv.2 [올바른 괄호](08_stack_queue/Lv2_올바른_괄호.js)
- Lv.2 [주식가격](08_stack_queue/Lv2_주식가격.js)
- Lv.2 [짝지어 제거하기](08_stack_queue/Lv2_짝지어_제거하기.js)
- Lv.2 [프로세스](08_stack_queue/Lv2_프로세스.js)

### 09_array_create  ·  개념: basic_array_create.js · basic_flat.js

- Lv.0 [안전지대](09_array_create/Lv0_안전지대.js)
- Lv.1 [x만큼 간격이 있는 n개의 숫자](09_array_create/Lv1_x만큼_간격이_있는_n개의_숫자.js)
- Lv.2 [행렬의 곱셈](09_array_create/Lv2_행렬의_곱셈.js)

### 10_loop  ·  개념: basic_forEach_loop.js

- Lv.1 [두 개 뽑아서 더하기](10_loop/Lv1_두_개_뽑아서_더하기.js)
- Lv.1 [삼총사](10_loop/Lv1_삼총사.js)
- Lv.1 [콜라츠 추측](10_loop/Lv1_콜라츠_추측.js)

### 11_split_join  ·  개념: basic_split_join.js

- Lv.0 [문자열 계산하기](11_split_join/Lv0_문자열_계산하기.js)
- Lv.0 [문자열 뒤집기](11_split_join/Lv0_문자열_뒤집기.js)
- Lv.0 [인덱스 바꾸기](11_split_join/Lv0_인덱스_바꾸기.js)
- Lv.1 [이상한 문자 만들기](11_split_join/Lv1_이상한_문자_만들기.js)
- Lv.2 [JadenCase 문자열 만들기](11_split_join/Lv2_JadenCase_문자열_만들기.js)
- Lv.2 [최댓값과 최솟값](11_split_join/Lv2_최댓값과_최솟값.js)

### 12_string_slice  ·  개념: basic_string_slice.js

- Lv.0 [문자열 밀기](12_string_slice/Lv0_문자열_밀기.js)
- Lv.1 [가운데 글자 가져오기](12_string_slice/Lv1_가운데_글자_가져오기.js)
- Lv.1 [크기가 작은 부분 문자열](12_string_slice/Lv1_크기가_작은_부분_문자열.js)
- Lv.1 [핸드폰 번호 가리기](12_string_slice/Lv1_핸드폰_번호_가리기.js)

### 13_string_search  ·  개념: basic_string_search.js

- Lv.0 [문자열안에 문자열](13_string_search/Lv0_문자열안에_문자열.js)
- Lv.0 [숨어있는 숫자의 덧셈 2](13_string_search/Lv0_숨어있는_숫자의_덧셈_2.js)
- Lv.0 [접미사인지 확인하기](13_string_search/Lv0_접미사인지_확인하기.js)
- Lv.1 [1차 다트 게임](13_string_search/Lv1_1차_다트_게임.js)
- Lv.1 [문자열 내 p와 y의 개수](13_string_search/Lv1_문자열_내_p와_y의_개수.js)

### 14_string_transform  ·  개념: basic_string_transform.js

- Lv.0 [대문자와 소문자](14_string_transform/Lv0_대문자와_소문자.js)
- Lv.0 [모음 제거](14_string_transform/Lv0_모음_제거.js)
- Lv.0 [문자 반복 출력](14_string_transform/Lv0_문자_반복_출력.js)
- Lv.1 [비밀지도](14_string_transform/Lv1_비밀지도.js)
- Lv.1 [수박수박수박수박수박수](14_string_transform/Lv1_수박수박수박수박수박수.js)
- Lv.1 [숫자 문자열과 영단어](14_string_transform/Lv1_숫자_문자열과_영단어.js)

### 15_charCode  ·  개념: basic_charCode.js

- Lv.0 [외계행성의 나이](15_charCode/Lv0_외계행성의_나이.js)
- Lv.1 [둘만의 암호](15_charCode/Lv1_둘만의_암호.js)
- Lv.1 [시저 암호](15_charCode/Lv1_시저_암호.js)

### 16_set  ·  개념: basic_set.js

- Lv.0 [중복된 문자 제거](16_set/Lv0_중복된_문자_제거.js)
- Lv.1 [폰켓몬](16_set/Lv1_폰켓몬.js)
- Lv.2 [연속 부분 수열 합의 개수](16_set/Lv2_연속_부분_수열_합의_개수.js)
- Lv.2 [영어 끝말잇기](16_set/Lv2_영어_끝말잇기.js)

### 17_hashmap  ·  개념: basic_hashmap.js

- Lv.0 [한 번만 등장한 문자](17_hashmap/Lv0_한_번만_등장한_문자.js)
- Lv.1 [신고 결과 받기](17_hashmap/Lv1_신고_결과_받기.js)
- Lv.1 [완주하지 못한 선수](17_hashmap/Lv1_완주하지_못한_선수.js)
- Lv.1 [추억 점수](17_hashmap/Lv1_추억_점수.js)
- Lv.2 [귤 고르기](17_hashmap/Lv2_귤_고르기.js)
- Lv.2 [오픈채팅방](17_hashmap/Lv2_오픈채팅방.js)
- Lv.2 [의상](17_hashmap/Lv2_의상.js)
- Lv.2 [할인 행사](17_hashmap/Lv2_할인_행사.js)

### 18_math  ·  개념: basic_math.js

- Lv.0 [순서쌍의 개수](18_math/Lv0_순서쌍의_개수.js)
- Lv.0 [제곱수 판별하기](18_math/Lv0_제곱수_판별하기.js)
- Lv.0 [피자 나눠 먹기 1](18_math/Lv0_피자_나눠_먹기_1.js)
- Lv.0 [피자 나눠 먹기 2](18_math/Lv0_피자_나눠_먹기_2.js)
- Lv.1 [기사단원의 무기](18_math/Lv1_기사단원의_무기.js)
- Lv.1 [소수 찾기](18_math/Lv1_소수_찾기.js)
- Lv.1 [약수의 합](18_math/Lv1_약수의_합.js)
- Lv.1 [최대공약수와 최소공배수](18_math/Lv1_최대공약수와_최소공배수.js)
- Lv.2 [카펫](18_math/Lv2_카펫.js)

### 19_number  ·  개념: basic_number.js

- Lv.0 [이진수 더하기](19_number/Lv0_이진수_더하기.js)
- Lv.1 [3진법 뒤집기](19_number/Lv1_3진법_뒤집기.js)
- Lv.1 [자릿수 더하기](19_number/Lv1_자릿수_더하기.js)
- Lv.1 [하샤드 수](19_number/Lv1_하샤드_수.js)
- Lv.2 [다음 큰 숫자](19_number/Lv2_다음_큰_숫자.js)
- Lv.2 [이진 변환 반복하기](19_number/Lv2_이진_변환_반복하기.js)

### 20_종합  ·  개념: 여러 파일

- Lv.1 [개인정보 수집 유효기간](20_종합/Lv1_개인정보_수집_유효기간.js)
- Lv.1 [모의고사](20_종합/Lv1_모의고사.js)
- Lv.1 [실패율](20_종합/Lv1_실패율.js)
- Lv.2 [3차 파일명 정렬](20_종합/Lv2_3차_파일명_정렬.js)
- Lv.2 [k진수에서 소수 개수 구하기](20_종합/Lv2_k진수에서_소수_개수_구하기.js)
- Lv.2 [튜플](20_종합/Lv2_튜플.js)

### 21_heap  ·  개념: 02_ds/ds_heap.js

- Lv.1 [명예의 전당 1](21_heap/Lv1_명예의_전당_1.js)
- Lv.2 [더 맵게](21_heap/Lv2_더_맵게.js)
- Lv.2 [디펜스 게임](21_heap/Lv2_디펜스_게임.js)
- Lv.3 [디스크 컨트롤러](21_heap/Lv3_디스크_컨트롤러.js)
- Lv.3 [야근 지수](21_heap/Lv3_야근_지수.js)
- Lv.3 [이중우선순위큐](21_heap/Lv3_이중우선순위큐.js)

### 22_deque  ·  개념: 02_ds/ds_deque.js

- Lv.0 [공 던지기](22_deque/Lv0_공_던지기.js)
- Lv.2 [괄호 회전하기](22_deque/Lv2_괄호_회전하기.js)
- Lv.2 [다리를 지나는 트럭](22_deque/Lv2_다리를_지나는_트럭.js)
- Lv.2 [두 큐 합 같게 만들기](22_deque/Lv2_두_큐_합_같게_만들기.js)
- Lv.4 [행렬과 연산](22_deque/Lv4_행렬과_연산.js)

### 23_graph  ·  개념: 02_ds/ds_graph.js

- Lv.2 [무인도 여행](23_graph/Lv2_무인도_여행.js)
- Lv.2 [미로 탈출](23_graph/Lv2_미로_탈출.js)
- Lv.2 [배달](23_graph/Lv2_배달.js)
- Lv.2 [전력망을 둘로 나누기](23_graph/Lv2_전력망을_둘로_나누기.js)
- Lv.3 [가장 먼 노드](23_graph/Lv3_가장_먼_노드.js)
- Lv.3 [네트워크](23_graph/Lv3_네트워크.js)
- Lv.3 [단어 변환](23_graph/Lv3_단어_변환.js)
- Lv.3 [순위](23_graph/Lv3_순위.js)

### 24_union_find  ·  개념: 02_ds/ds_union_find.js

- Lv.2 [전력망을 둘로 나누기 유니온파인드](24_union_find/Lv2_전력망을_둘로_나누기_유니온파인드.js)
- Lv.3 [네트워크 유니온파인드](24_union_find/Lv3_네트워크_유니온파인드.js)
- Lv.3 [섬 연결하기](24_union_find/Lv3_섬_연결하기.js)
- Lv.4 [지형 이동](24_union_find/Lv4_지형_이동.js)
- Lv.4 [호텔 방 배정](24_union_find/Lv4_호텔_방_배정.js)

### 25_brute_force  ·  개념: 03_algo/algo_brute_force.js

- Lv.1 [소수 만들기](25_brute_force/Lv1_소수_만들기.js)
- Lv.1 [최소직사각형](25_brute_force/Lv1_최소직사각형.js)
- Lv.2 [메뉴 리뉴얼](25_brute_force/Lv2_메뉴_리뉴얼.js)
- Lv.2 [모음사전](25_brute_force/Lv2_모음사전.js)
- Lv.2 [소수 찾기](25_brute_force/Lv2_소수_찾기.js)
- Lv.2 [수식 최대화](25_brute_force/Lv2_수식_최대화.js)
- Lv.2 [양궁대회](25_brute_force/Lv2_양궁대회.js)
- Lv.2 [이모티콘 할인행사](25_brute_force/Lv2_이모티콘_할인행사.js)
- Lv.2 [피로도](25_brute_force/Lv2_피로도.js)

### 26_greedy  ·  개념: 03_algo/algo_greedy.js

- Lv.1 [예산](26_greedy/Lv1_예산.js)
- Lv.1 [체육복](26_greedy/Lv1_체육복.js)
- Lv.2 [구명보트](26_greedy/Lv2_구명보트.js)
- Lv.2 [마법의 엘리베이터](26_greedy/Lv2_마법의_엘리베이터.js)
- Lv.2 [요격 시스템](26_greedy/Lv2_요격_시스템.js)
- Lv.2 [조이스틱](26_greedy/Lv2_조이스틱.js)
- Lv.2 [큰 수 만들기](26_greedy/Lv2_큰_수_만들기.js)
- Lv.2 [택배 배달과 수거하기](26_greedy/Lv2_택배_배달과_수거하기.js)
- Lv.3 [단속카메라](26_greedy/Lv3_단속카메라.js)
- Lv.3 [숫자 게임](26_greedy/Lv3_숫자_게임.js)

### 27_two_pointer  ·  개념: 03_algo/algo_two_pointer.js

- Lv.1 [문자열 나누기](27_two_pointer/Lv1_문자열_나누기.js)
- Lv.2 [1차 뉴스 클러스터링](27_two_pointer/Lv2_1차_뉴스_클러스터링.js)
- Lv.2 [두 큐 합 같게 만들기 투포인터](27_two_pointer/Lv2_두_큐_합_같게_만들기_투포인터.js)
- Lv.2 [숫자의 표현](27_two_pointer/Lv2_숫자의_표현.js)
- Lv.2 [연속된 부분 수열의 합](27_two_pointer/Lv2_연속된_부분_수열의_합.js)
- Lv.3 [가장 긴 팰린드롬](27_two_pointer/Lv3_가장_긴_팰린드롬.js)
- Lv.3 [보석 쇼핑](27_two_pointer/Lv3_보석_쇼핑.js)

### 28_prefix_sum  ·  개념: 03_algo/algo_prefix_sum.js

- Lv.0 [수열과 구간 쿼리 1](28_prefix_sum/Lv0_수열과_구간_쿼리_1.js)
- Lv.2 [롤케이크 자르기](28_prefix_sum/Lv2_롤케이크_자르기.js)
- Lv.2 [연속 펄스 부분 수열의 합](28_prefix_sum/Lv2_연속_펄스_부분_수열의_합.js)
- Lv.2 [호텔 대실](28_prefix_sum/Lv2_호텔_대실.js)
- Lv.3 [광고 삽입](28_prefix_sum/Lv3_광고_삽입.js)
- Lv.3 [파괴되지 않은 건물](28_prefix_sum/Lv3_파괴되지_않은_건물.js)

### 29_binary_search  ·  개념: 03_algo/algo_binary_search.js

- Lv.2 [순위 검색](29_binary_search/Lv2_순위_검색.js)
- Lv.2 [퍼즐 게임 챌린지](29_binary_search/Lv2_퍼즐_게임_챌린지.js)
- Lv.3 [선입 선출 스케줄링](29_binary_search/Lv3_선입_선출_스케줄링.js)
- Lv.3 [입국심사](29_binary_search/Lv3_입국심사.js)
- Lv.3 [징검다리 건너기](29_binary_search/Lv3_징검다리_건너기.js)
- Lv.4 [징검다리](29_binary_search/Lv4_징검다리.js)

### 30_dfs_bfs  ·  개념: 03_algo/algo_dfs_bfs.js

- Lv.2 [리코쳇 로봇](30_dfs_bfs/Lv2_리코쳇_로봇.js)
- Lv.2 [석유 시추](30_dfs_bfs/Lv2_석유_시추.js)
- Lv.2 [숫자 변환하기](30_dfs_bfs/Lv2_숫자_변환하기.js)
- Lv.2 [타겟 넘버](30_dfs_bfs/Lv2_타겟_넘버.js)
- Lv.3 [경주로 건설](30_dfs_bfs/Lv3_경주로_건설.js)
- Lv.3 [부대복귀](30_dfs_bfs/Lv3_부대복귀.js)
- Lv.3 [아이템 줍기](30_dfs_bfs/Lv3_아이템_줍기.js)
- Lv.3 [여행경로](30_dfs_bfs/Lv3_여행경로.js)
- Lv.3 [합승 택시 요금](30_dfs_bfs/Lv3_합승_택시_요금.js)

### 31_dp  ·  개념: 03_algo/algo_dp.js

- Lv.2 [2 x n 타일링](31_dp/Lv2_2_x_n_타일링.js)
- Lv.2 [가장 큰 정사각형 찾기](31_dp/Lv2_가장_큰_정사각형_찾기.js)
- Lv.2 [땅따먹기](31_dp/Lv2_땅따먹기.js)
- Lv.2 [멀리 뛰기](31_dp/Lv2_멀리_뛰기.js)
- Lv.2 [피보나치 수](31_dp/Lv2_피보나치_수.js)
- Lv.3 [N으로 표현](31_dp/Lv3_N으로_표현.js)
- Lv.3 [거스름돈](31_dp/Lv3_거스름돈.js)
- Lv.3 [등굣길](31_dp/Lv3_등굣길.js)
- Lv.3 [스티커 모으기 2](31_dp/Lv3_스티커_모으기_2.js)
- Lv.3 [정수 삼각형](31_dp/Lv3_정수_삼각형.js)
