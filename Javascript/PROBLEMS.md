# 메서드별 프로그래머스 추천 문제

프로그래머스 스쿨 → 코딩테스트 연습에서 **제목으로 검색**하면 나와요.
각 파일마다 Lv.0 → Lv.1 → Lv.2 순서로, 다 풀면 체크(`[x]`)하세요.
"포인트"는 그 메서드를 어디에 쓰는지에 대한 힌트예요 (풀이 전체가 아님).

---

## 배열

### [basic_map.js](01_basic/basic_map.js)
- [ ] Lv.0 배열 두 배 만들기 · 포인트: 가장 기본 map · [풀이](solution_code_with_claude/01_map/Lv0_배열_두_배_만들기.js)
- [ ] Lv.0 배열 원소의 길이 · 포인트: 문자열 → 길이로 변환 · [풀이](solution_code_with_claude/01_map/Lv0_배열_원소의_길이.js)
- [ ] Lv.0 가위 바위 보 · 포인트: 문자열을 배열로 → map 으로 글자마다 바꾸기 → join · [풀이](solution_code_with_claude/01_map/Lv0_가위_바위_보.js)
- [ ] Lv.1 자연수 뒤집어 배열로 만들기 · 포인트: `[...String(n)].reverse().map(Number)` · [풀이](solution_code_with_claude/01_map/Lv1_자연수_뒤집어_배열로_만들기.js)
- [ ] Lv.1 행렬의 덧셈 · 포인트: map 안에 map (2차원) · [풀이](solution_code_with_claude/01_map/Lv1_행렬의_덧셈.js)

### [basic_filter.js](01_basic/basic_filter.js)
- [ ] Lv.0 중복된 숫자 개수 · 포인트: `filter(...).length` · [풀이](solution_code_with_claude/02_filter/Lv0_중복된_숫자_개수.js)
- [ ] Lv.0 짝수는 싫어요 · 포인트: 범위 배열 만들고 filter · [풀이](solution_code_with_claude/02_filter/Lv0_짝수는_싫어요.js)
- [ ] Lv.1 나누어 떨어지는 숫자 배열 · 포인트: filter + sort, 결과가 빈 배열일 때 처리 · [풀이](solution_code_with_claude/02_filter/Lv1_나누어_떨어지는_숫자_배열.js)
- [ ] Lv.1 같은 숫자는 싫어 · 포인트: 인덱스로 이전 값과 비교하는 filter · [풀이](solution_code_with_claude/02_filter/Lv1_같은_숫자는_싫어.js)
- [ ] Lv.1 로또의 최고 순위와 최저 순위 · 포인트: filter + includes 로 개수 세기 · [풀이](solution_code_with_claude/02_filter/Lv1_로또의_최고_순위와_최저_순위.js)

### [basic_reduce.js](01_basic/basic_reduce.js)
- [ ] Lv.0 배열의 평균값 · 포인트: 합계 reduce · [풀이](solution_code_with_claude/03_reduce/Lv0_배열의_평균값.js)
- [ ] Lv.0 최빈값 구하기 · 포인트: 빈도수 세기 + 최빈값이 여러 개일 때 처리 · [풀이](solution_code_with_claude/03_reduce/Lv0_최빈값_구하기.js)
- [ ] Lv.1 음양 더하기 · 포인트: reduce 의 index 인자 활용 · [풀이](solution_code_with_claude/03_reduce/Lv1_음양_더하기.js)
- [ ] Lv.1 내적 · 포인트: 두 배열을 같은 index 로 · [풀이](solution_code_with_claude/03_reduce/Lv1_내적.js)
- [ ] Lv.2 N개의 최소공배수 · 포인트: reduce 로 lcm 을 누적 · [풀이](solution_code_with_claude/03_reduce/Lv2_N개의_최소공배수.js)

### [basic_sort.js](01_basic/basic_sort.js)
- [ ] Lv.0 최댓값 만들기 (1) · 포인트: 내림차순 후 앞 두 개 · [풀이](solution_code_with_claude/04_sort/Lv0_최댓값_만들기_1.js)
- [ ] Lv.0 중앙값 구하기 · 포인트: 비교함수 `a - b` 필수 · [풀이](solution_code_with_claude/04_sort/Lv0_중앙값_구하기.js)
- [ ] Lv.0 특이한 정렬 · 포인트: 여러 기준 정렬 (`||` 패턴) · [풀이](solution_code_with_claude/04_sort/Lv0_특이한_정렬.js)
- [ ] Lv.1 K번째수 · 포인트: slice + sort (원본 보존) · [풀이](solution_code_with_claude/04_sort/Lv1_K번째수.js)
- [ ] Lv.1 문자열 내 마음대로 정렬하기 · 포인트: n번째 글자 → 같으면 전체 사전순 · [풀이](solution_code_with_claude/04_sort/Lv1_문자열_내_마음대로_정렬하기.js)
- [ ] Lv.2 H-Index · 포인트: 정렬 후 인덱스와 값 비교 · [풀이](solution_code_with_claude/04_sort/Lv2_H-Index.js)
- [ ] Lv.2 가장 큰 수 · 포인트: 숫자를 문자열로 이어 붙인 결과로 비교 `(b + a) - (a + b)` · [풀이](solution_code_with_claude/04_sort/Lv2_가장_큰_수.js)

### [basic_find.js](01_basic/basic_find.js) · [basic_includes_indexOf.js](01_basic/basic_includes_indexOf.js)
> find 하나로만 푸는 대표 문제는 적어서, 위치 찾기(indexOf) 문제와 묶었어요.
- [ ] Lv.0 진료순서 정하기 · 포인트: 정렬한 배열에서 indexOf 로 순위 찾기 · [풀이](solution_code_with_claude/05_find_indexOf/Lv0_진료순서_정하기.js)
- [ ] Lv.0 배열의 유사도 · 포인트: filter + includes (또는 Set) · [풀이](solution_code_with_claude/05_find_indexOf/Lv0_배열의_유사도.js)
- [ ] Lv.1 서울에서 김서방 찾기 · 포인트: indexOf · [풀이](solution_code_with_claude/05_find_indexOf/Lv1_서울에서_김서방_찾기.js)
- [ ] Lv.1 가장 가까운 같은 글자 · 포인트: 앞쪽 구간에서 lastIndexOf (또는 Map 으로 마지막 위치 기억) · [풀이](solution_code_with_claude/05_find_indexOf/Lv1_가장_가까운_같은_글자.js)
- [ ] Lv.1 대충 만든 자판 · 포인트: 여러 자판에서 indexOf 중 최솟값, 없으면 -1 · [풀이](solution_code_with_claude/05_find_indexOf/Lv1_대충_만든_자판.js)

### [basic_some_every.js](01_basic/basic_some_every.js)
- [ ] Lv.1 문자열 다루기 기본 · 포인트: 길이 조건 + every 로 전부 숫자인지 · [풀이](solution_code_with_claude/06_some_every/Lv1_문자열_다루기_기본.js)
- [ ] Lv.2 전화번호 목록 · 포인트: 정렬 후 some 으로 "다음 번호가 접두사로 시작하나" · [풀이](solution_code_with_claude/06_some_every/Lv2_전화번호_목록.js)

### [basic_slice_splice.js](01_basic/basic_slice_splice.js)
- [ ] Lv.0 배열 자르기 · 포인트: slice 의 end 미포함 주의 · [풀이](solution_code_with_claude/07_slice_splice/Lv0_배열_자르기.js)
- [ ] Lv.0 2차원으로 만들기 · 포인트: n개씩 묶기 (chunk) · [풀이](solution_code_with_claude/07_slice_splice/Lv0_2차원으로_만들기.js)
- [ ] Lv.1 제일 작은 수 제거하기 · 포인트: splice(indexOf(min), 1) 또는 filter, 빈 배열이면 [-1] · [풀이](solution_code_with_claude/07_slice_splice/Lv1_제일_작은_수_제거하기.js)

### [basic_push_pop.js](01_basic/basic_push_pop.js) (스택 · 큐)
- [ ] Lv.0 컨트롤 제트 · 포인트: "Z" 가 나오면 pop · [풀이](solution_code_with_claude/08_stack_queue/Lv0_컨트롤_제트.js)
- [ ] Lv.0 배열 회전시키기 · 포인트: pop + unshift / shift + push · [풀이](solution_code_with_claude/08_stack_queue/Lv0_배열_회전시키기.js)
- [ ] Lv.1 크레인 인형뽑기 게임 · 포인트: 스택 top 과 같으면 pop · [풀이](solution_code_with_claude/08_stack_queue/Lv1_크레인_인형뽑기_게임.js)
- [ ] Lv.1 햄버거 만들기 · 포인트: 스택 끝 4개가 패턴과 같은지 · [풀이](solution_code_with_claude/08_stack_queue/Lv1_햄버거_만들기.js)
- [ ] Lv.1 카드 뭉치 · 포인트: 큐 대신 포인터 두 개 · [풀이](solution_code_with_claude/08_stack_queue/Lv1_카드_뭉치.js)
- [ ] Lv.2 올바른 괄호 · 포인트: 스택 (또는 카운터) · [풀이](solution_code_with_claude/08_stack_queue/Lv2_올바른_괄호.js)
- [ ] Lv.2 짝지어 제거하기 · 포인트: 스택 (basic_push_pop.js 예제 7 과 같은 문제) · [풀이](solution_code_with_claude/08_stack_queue/Lv2_짝지어_제거하기.js)
- [ ] Lv.2 기능개발 · 포인트: 큐 - 앞에서부터 완료된 것 묶어서 빼기 · [풀이](solution_code_with_claude/08_stack_queue/Lv2_기능개발.js)
- [ ] Lv.2 프로세스 · 포인트: 큐 + some (더 높은 우선순위가 있나) · [풀이](solution_code_with_claude/08_stack_queue/Lv2_프로세스.js)
- [ ] Lv.2 주식가격 · 포인트: 스택에 인덱스 저장 · [풀이](solution_code_with_claude/08_stack_queue/Lv2_주식가격.js)
- [ ] Lv.2 게임 맵 최단거리 · 포인트: BFS + head 포인터 큐 · [풀이](solution_code_with_claude/08_stack_queue/Lv2_게임_맵_최단거리.js)

### [basic_array_create.js](01_basic/basic_array_create.js)
- [ ] Lv.1 x만큼 간격이 있는 n개의 숫자 · 포인트: `Array.from({ length: n }, ...)` · [풀이](solution_code_with_claude/09_array_create/Lv1_x만큼_간격이_있는_n개의_숫자.js)
- [ ] Lv.0 안전지대 · 포인트: 2차원 배열 복사/초기화 + 8방향 · [풀이](solution_code_with_claude/09_array_create/Lv0_안전지대.js)
- [ ] Lv.2 행렬의 곱셈 · 포인트: 결과 크기의 2차원 배열 만들기 · [풀이](solution_code_with_claude/09_array_create/Lv2_행렬의_곱셈.js)

### [basic_flat.js](01_basic/basic_flat.js)
> flat 은 보조 도구라 단독 문제는 드물어요. 2차원 결과를 셀 때 써보세요.
- [ ] Lv.0 안전지대 · 포인트: 마지막에 `grid.flat().filter(v => v === 0).length` · [풀이](solution_code_with_claude/09_array_create/Lv0_안전지대.js)

### [basic_forEach_loop.js](01_basic/basic_forEach_loop.js)
- [ ] Lv.1 콜라츠 추측 · 포인트: while 반복 + 횟수 제한 · [풀이](solution_code_with_claude/10_loop/Lv1_콜라츠_추측.js)
- [ ] Lv.1 삼총사 · 포인트: 3중 for (i < j < k) · [풀이](solution_code_with_claude/10_loop/Lv1_삼총사.js)
- [ ] Lv.1 두 개 뽑아서 더하기 · 포인트: 2중 for + Set + sort · [풀이](solution_code_with_claude/10_loop/Lv1_두_개_뽑아서_더하기.js)

---

## 문자열

### [basic_split_join.js](01_basic/basic_split_join.js)
- [ ] Lv.0 문자열 뒤집기 · 포인트: split → reverse → join · [풀이](solution_code_with_claude/11_split_join/Lv0_문자열_뒤집기.js)
- [ ] Lv.0 인덱스 바꾸기 · 포인트: 배열로 바꿔서 swap 후 join · [풀이](solution_code_with_claude/11_split_join/Lv0_인덱스_바꾸기.js)
- [ ] Lv.0 문자열 계산하기 · 포인트: `split(" ")` 후 숫자/연산자 처리 · [풀이](solution_code_with_claude/11_split_join/Lv0_문자열_계산하기.js)
- [ ] Lv.1 이상한 문자 만들기 · 포인트: `split(" ")` 로 공백을 보존해야 함 · [풀이](solution_code_with_claude/11_split_join/Lv1_이상한_문자_만들기.js)
- [ ] Lv.2 최댓값과 최솟값 · 포인트: split + map(Number) + Math.max/min · [풀이](solution_code_with_claude/11_split_join/Lv2_최댓값과_최솟값.js)
- [ ] Lv.2 JadenCase 문자열 만들기 · 포인트: 연속 공백 함정 · [풀이](solution_code_with_claude/11_split_join/Lv2_JadenCase_문자열_만들기.js)

### [basic_string_slice.js](01_basic/basic_string_slice.js)
- [ ] Lv.0 문자열 밀기 · 포인트: slice(-1) + slice(0, -1) 로 회전 · [풀이](solution_code_with_claude/12_string_slice/Lv0_문자열_밀기.js)
- [ ] Lv.1 가운데 글자 가져오기 · 포인트: 길이 홀/짝 분기 · [풀이](solution_code_with_claude/12_string_slice/Lv1_가운데_글자_가져오기.js)
- [ ] Lv.1 핸드폰 번호 가리기 · 포인트: `"*".repeat(...) + slice(-4)` · [풀이](solution_code_with_claude/12_string_slice/Lv1_핸드폰_번호_가리기.js)
- [ ] Lv.1 크기가 작은 부분 문자열 · 포인트: 같은 길이로 slice 하며 숫자 비교 · [풀이](solution_code_with_claude/12_string_slice/Lv1_크기가_작은_부분_문자열.js)

### [basic_string_search.js](01_basic/basic_string_search.js)
- [ ] Lv.0 문자열안에 문자열 · 포인트: includes · [풀이](solution_code_with_claude/13_string_search/Lv0_문자열안에_문자열.js)
- [ ] Lv.0 접미사인지 확인하기 · 포인트: endsWith · [풀이](solution_code_with_claude/13_string_search/Lv0_접미사인지_확인하기.js)
- [ ] Lv.0 숨어있는 숫자의 덧셈 (2) · 포인트: `match(/\d+/g)`, 결과 null 처리 · [풀이](solution_code_with_claude/13_string_search/Lv0_숨어있는_숫자의_덧셈_2.js)
- [ ] Lv.1 문자열 내 p와 y의 개수 · 포인트: toLowerCase 후 개수 세기 · [풀이](solution_code_with_claude/13_string_search/Lv1_문자열_내_p와_y의_개수.js)
- [ ] Lv.1 [1차] 다트 게임 · 포인트: 정규식 match 로 (점수, 보너스, 옵션) 끊기 · [풀이](solution_code_with_claude/13_string_search/Lv1_1차_다트_게임.js)

### [basic_string_transform.js](01_basic/basic_string_transform.js)
- [ ] Lv.0 모음 제거 · 포인트: `replace(/[aeiou]/g, "")` · [풀이](solution_code_with_claude/14_string_transform/Lv0_모음_제거.js)
- [ ] Lv.0 문자 반복 출력 · 포인트: 글자마다 repeat · [풀이](solution_code_with_claude/14_string_transform/Lv0_문자_반복_출력.js)
- [ ] Lv.0 대문자와 소문자 · 포인트: 대소문자 뒤집기 · [풀이](solution_code_with_claude/14_string_transform/Lv0_대문자와_소문자.js)
- [ ] Lv.1 수박수박수박수박수박수? · 포인트: repeat + slice · [풀이](solution_code_with_claude/14_string_transform/Lv1_수박수박수박수박수박수.js)
- [ ] Lv.1 숫자 문자열과 영단어 · 포인트: replaceAll 반복 · [풀이](solution_code_with_claude/14_string_transform/Lv1_숫자_문자열과_영단어.js)
- [ ] Lv.1 비밀지도 · 포인트: `toString(2).padStart(n, "0")` + replace · [풀이](solution_code_with_claude/14_string_transform/Lv1_비밀지도.js)

### [basic_charCode.js](01_basic/basic_charCode.js)
- [ ] Lv.0 외계행성의 나이 · 포인트: 숫자 → 알파벳 (`97 + digit`) · [풀이](solution_code_with_claude/15_charCode/Lv0_외계행성의_나이.js)
- [ ] Lv.1 시저 암호 · 포인트: basic_charCode.js 예제 5 와 같은 문제 · [풀이](solution_code_with_claude/15_charCode/Lv1_시저_암호.js)
- [ ] Lv.1 둘만의 암호 · 포인트: 알파벳 밀기 + 건너뛸 문자는 Set · [풀이](solution_code_with_claude/15_charCode/Lv1_둘만의_암호.js)

---

## 자료구조 · 숫자

### [basic_set.js](01_basic/basic_set.js)
- [ ] Lv.0 중복된 문자 제거 · 포인트: `[...new Set(str)].join("")` · [풀이](solution_code_with_claude/16_set/Lv0_중복된_문자_제거.js)
- [ ] Lv.1 폰켓몬 · 포인트: 종류 수(Set.size) 와 N/2 중 작은 값 · [풀이](solution_code_with_claude/16_set/Lv1_폰켓몬.js)
- [ ] Lv.2 영어 끝말잇기 · 포인트: 이미 말한 단어 Set · [풀이](solution_code_with_claude/16_set/Lv2_영어_끝말잇기.js)
- [ ] Lv.2 연속 부분 수열 합의 개수 · 포인트: 모든 합을 Set 에 넣고 size · [풀이](solution_code_with_claude/16_set/Lv2_연속_부분_수열_합의_개수.js)

### [basic_hashmap.js](01_basic/basic_hashmap.js)
- [ ] Lv.0 한 번만 등장한 문자 · 포인트: 빈도수 1 인 것만 정렬 · [풀이](solution_code_with_claude/17_hashmap/Lv0_한_번만_등장한_문자.js)
- [ ] Lv.1 완주하지 못한 선수 · 포인트: basic_hashmap.js 예제 11 · [풀이](solution_code_with_claude/17_hashmap/Lv1_완주하지_못한_선수.js)
- [ ] Lv.1 추억 점수 · 포인트: 이름 → 점수 매핑 (Object.fromEntries) · [풀이](solution_code_with_claude/17_hashmap/Lv1_추억_점수.js)
- [ ] Lv.1 신고 결과 받기 · 포인트: Map + Set (중복 신고 제거) · [풀이](solution_code_with_claude/17_hashmap/Lv1_신고_결과_받기.js)
- [ ] Lv.2 의상 · 포인트: 종류별 개수 → (개수 + 1) 을 곱하고 - 1 · [풀이](solution_code_with_claude/17_hashmap/Lv2_의상.js)
- [ ] Lv.2 귤 고르기 · 포인트: 빈도수 Map → 값만 내림차순 정렬 · [풀이](solution_code_with_claude/17_hashmap/Lv2_귤_고르기.js)
- [ ] Lv.2 할인 행사 · 포인트: 10일 구간 빈도수 비교 · [풀이](solution_code_with_claude/17_hashmap/Lv2_할인_행사.js)
- [ ] Lv.2 오픈채팅방 · 포인트: id → 최종 닉네임 Map · [풀이](solution_code_with_claude/17_hashmap/Lv2_오픈채팅방.js)

### [basic_math.js](01_basic/basic_math.js)
- [ ] Lv.0 피자 나눠 먹기 (1) · 포인트: Math.ceil · [풀이](solution_code_with_claude/18_math/Lv0_피자_나눠_먹기_1.js)
- [ ] Lv.0 피자 나눠 먹기 (2) · 포인트: 최소공배수 · [풀이](solution_code_with_claude/18_math/Lv0_피자_나눠_먹기_2.js)
- [ ] Lv.0 제곱수 판별하기 · 포인트: Number.isInteger(Math.sqrt(n)) · [풀이](solution_code_with_claude/18_math/Lv0_제곱수_판별하기.js)
- [ ] Lv.0 순서쌍의 개수 · 포인트: √n 까지 약수 세기 · [풀이](solution_code_with_claude/18_math/Lv0_순서쌍의_개수.js)
- [ ] Lv.1 최대공약수와 최소공배수 · 포인트: 유클리드 호제법 · [풀이](solution_code_with_claude/18_math/Lv1_최대공약수와_최소공배수.js)
- [ ] Lv.1 약수의 합 · 포인트: 약수 구하기 · [풀이](solution_code_with_claude/18_math/Lv1_약수의_합.js)
- [ ] Lv.1 소수 찾기 · 포인트: 에라토스테네스의 체 (그냥 판별하면 시간초과 가능) · [풀이](solution_code_with_claude/18_math/Lv1_소수_찾기.js)
- [ ] Lv.1 기사단원의 무기 · 포인트: 약수 개수를 √n 으로 빠르게 · [풀이](solution_code_with_claude/18_math/Lv1_기사단원의_무기.js)
- [ ] Lv.2 카펫 · 포인트: 약수 쌍으로 가로·세로 후보 만들기 · [풀이](solution_code_with_claude/18_math/Lv2_카펫.js)

### [basic_number.js](01_basic/basic_number.js)
- [ ] Lv.0 이진수 더하기 · 포인트: `parseInt(s, 2)` → 더하기 → `toString(2)` · [풀이](solution_code_with_claude/19_number/Lv0_이진수_더하기.js)
- [ ] Lv.1 자릿수 더하기 · 포인트: 문자열로 바꾸거나 `% 10` 반복 · [풀이](solution_code_with_claude/19_number/Lv1_자릿수_더하기.js)
- [ ] Lv.1 하샤드 수 · 포인트: 자릿수 합으로 나누어떨어지나 · [풀이](solution_code_with_claude/19_number/Lv1_하샤드_수.js)
- [ ] Lv.1 3진법 뒤집기 · 포인트: `toString(3)` → reverse → `parseInt(..., 3)` · [풀이](solution_code_with_claude/19_number/Lv1_3진법_뒤집기.js)
- [ ] Lv.2 이진 변환 반복하기 · 포인트: 0 제거 + `toString(2)` 반복 · [풀이](solution_code_with_claude/19_number/Lv2_이진_변환_반복하기.js)
- [ ] Lv.2 다음 큰 숫자 · 포인트: 2진수에서 1의 개수 비교 · [풀이](solution_code_with_claude/19_number/Lv2_다음_큰_숫자.js)

---

## 자료구조 (02_ds)

### [ds_heap.js](02_ds/ds_heap.js) (힙 · 우선순위 큐)
> 풀이 파일마다 맨 아래에 Heap 클래스가 같이 들어 있어요 (프로그래머스엔 파일 하나만 제출하니까).
- [ ] Lv.1 명예의 전당 (1) · 포인트: 크기 k 최소 힙으로 상위 k 개 유지 · [풀이](solution_code_with_claude/21_heap/Lv1_명예의_전당_1.js)
- [ ] Lv.2 더 맵게 · 포인트: 가장 작은 두 개 pop → 섞어서 push · [풀이](solution_code_with_claude/21_heap/Lv2_더_맵게.js)
- [ ] Lv.2 디펜스 게임 · 포인트: 무적권은 지금까지 가장 큰 적 k 개에 - 크기 k 최소 힙 · [풀이](solution_code_with_claude/21_heap/Lv2_디펜스_게임.js)
- [ ] Lv.3 야근 지수 · 포인트: 최대 힙에서 가장 큰 값을 1 씩 줄이기 · [풀이](solution_code_with_claude/21_heap/Lv3_야근_지수.js)
- [ ] Lv.3 이중우선순위큐 · 포인트: 최소 힙 + 최대 힙 + Map 으로 지연 삭제 · [풀이](solution_code_with_claude/21_heap/Lv3_이중우선순위큐.js)
- [ ] Lv.3 디스크 컨트롤러 · 포인트: 요청 시각 순 정렬 + 소요 시간 기준 힙 (시간 점프 주의) · [풀이](solution_code_with_claude/21_heap/Lv3_디스크_컨트롤러.js)

### [ds_deque.js](02_ds/ds_deque.js) (덱 · 양쪽 끝 큐)
> 풀이 파일마다 맨 아래에 Deque 클래스가 같이 들어 있어요.
- [ ] Lv.0 공 던지기 · 포인트: 앞에서 꺼내 뒤로 보내는 회전 (나머지 연산 풀이와 비교) · [풀이](solution_code_with_claude/22_deque/Lv0_공_던지기.js)
- [ ] Lv.2 괄호 회전하기 · 포인트: 덱으로 한 칸씩 회전 + 스택으로 괄호 검사 · [풀이](solution_code_with_claude/22_deque/Lv2_괄호_회전하기.js)
- [ ] Lv.2 다리를 지나는 트럭 · 포인트: 다리를 길이 고정 큐로 보고 빈칸은 0 · [풀이](solution_code_with_claude/22_deque/Lv2_다리를_지나는_트럭.js)
- [ ] Lv.2 두 큐 합 같게 만들기 · 포인트: 합이 큰 쪽에서 작은 쪽으로 옮기기 + 횟수 제한 (shift 쓰면 시간초과) · [풀이](solution_code_with_claude/22_deque/Lv2_두_큐_합_같게_만들기.js)
- [ ] Lv.4 행렬과 연산 · 포인트: ★도전 문제. 행렬을 왼쪽 열 · 가운데 · 오른쪽 열 덱으로 쪼개면 연산이 O(1) · [풀이](solution_code_with_claude/22_deque/Lv4_행렬과_연산.js)

> 복습: 01_basic 단계에서 배열로 푼 큐 문제들도 Deque 로 다시 풀어보기 좋아요 →
> [기능개발](solution_code_with_claude/08_stack_queue/Lv2_기능개발.js) ·
> [프로세스](solution_code_with_claude/08_stack_queue/Lv2_프로세스.js) ·
> [카드 뭉치](solution_code_with_claude/08_stack_queue/Lv1_카드_뭉치.js) ·
> [게임 맵 최단거리](solution_code_with_claude/08_stack_queue/Lv2_게임_맵_최단거리.js)

### [ds_graph.js](02_ds/ds_graph.js) (그래프 표현 + 기본 탐색)
> 그래프 문제의 1단계는 "입력을 인접 리스트 / 행렬 / 격자로 만들기". 입력 형태별로 골랐어요.
- [ ] Lv.2 무인도 여행 · 포인트: 격자 = 그래프. 땅 덩어리마다 BFS 로 합 구하기 · [풀이](solution_code_with_claude/23_graph/Lv2_무인도_여행.js)
- [ ] Lv.2 미로 탈출 · 포인트: S → L, L → E 두 구간을 격자 BFS 로 따로 · [풀이](solution_code_with_claude/23_graph/Lv2_미로_탈출.js)
- [ ] Lv.2 전력망을 둘로 나누기 · 포인트: 간선 목록 → 인접 리스트, 전선 하나씩 끊어 보기 · [풀이](solution_code_with_claude/23_graph/Lv2_전력망을_둘로_나누기.js)
- [ ] Lv.2 배달 · 포인트: 가중치 그래프 [이웃, 시간] + 힙 (다익스트라 맛보기) · [풀이](solution_code_with_claude/23_graph/Lv2_배달.js)
- [ ] Lv.3 가장 먼 노드 · 포인트: 간선 목록 → 인접 리스트 → BFS 거리 · [풀이](solution_code_with_claude/23_graph/Lv3_가장_먼_노드.js)
- [ ] Lv.3 네트워크 · 포인트: 인접 행렬 그대로 연결 요소 개수 세기 · [풀이](solution_code_with_claude/23_graph/Lv3_네트워크.js)
- [ ] Lv.3 순위 · 포인트: 인접 행렬로 "이김" 관계 전달 (플로이드 워셜) · [풀이](solution_code_with_claude/23_graph/Lv3_순위.js)
- [ ] Lv.3 단어 변환 · 포인트: 간선이 없는 숨겨진 그래프 - 한 글자 차이 = 이웃 · [풀이](solution_code_with_claude/23_graph/Lv3_단어_변환.js)

### [ds_union_find.js](02_ds/ds_union_find.js) (유니온 파인드 · 서로소 집합)
> 앞의 두 문제는 그래프 섹션에서 BFS/DFS 로 푼 것과 **같은 문제**예요. 두 풀이를 나란히 비교해 보세요.
- [ ] Lv.2 전력망을 둘로 나누기 (다시) · 포인트: 삭제가 안 되니 "끊을 전선만 빼고 다시 합치기" · [풀이](solution_code_with_claude/24_union_find/Lv2_전력망을_둘로_나누기_유니온파인드.js)
- [ ] Lv.3 네트워크 (다시) · 포인트: 연결된 쌍마다 union → 남은 그룹 수가 답 · [풀이](solution_code_with_claude/24_union_find/Lv3_네트워크_유니온파인드.js)
- [ ] Lv.3 섬 연결하기 · 포인트: 크루스칼 - 싼 다리부터, 이미 연결된 섬이면 건너뜀 · [풀이](solution_code_with_claude/24_union_find/Lv3_섬_연결하기.js)
- [ ] Lv.4 호텔 방 배정 · 포인트: ★도전 문제. "다음 빈 방"을 가리키는 Map + 경로 압축 (k 가 10^12) · [풀이](solution_code_with_claude/24_union_find/Lv4_호텔_방_배정.js)
- [ ] Lv.4 지형 이동 · 포인트: ★도전 문제. 격자 칸 = 노드, 높이 차 ≤ height 면 비용 0 인 간선 → 크루스칼 · [풀이](solution_code_with_claude/24_union_find/Lv4_지형_이동.js)

---

## 알고리즘 패턴 (03_algo)

### [algo_brute_force.js](03_algo/algo_brute_force.js) (완전탐색)
> 풀기 전에 **경우의 수부터 계산**하는 습관. 각 풀이 맨 위 [풀이 아이디어]의 첫 줄이 항상 그 계산이에요.
- [ ] Lv.1 최소직사각형 · 포인트: 다 돌려 보면 2^10000 → "긴 변을 가로로" 규칙을 찾아 한 번씩만 보기 · [풀이](solution_code_with_claude/25_brute_force/Lv1_최소직사각형.js)
- [ ] Lv.1 소수 만들기 · 포인트: 3 개 고르기 = 조합 (3 중 for, i < j < k) · [풀이](solution_code_with_claude/25_brute_force/Lv1_소수_만들기.js)
- [ ] Lv.2 소수 찾기 · 포인트: 길이 1 ~ n 순열 전부 + Set 으로 중복 제거 · [풀이](solution_code_with_claude/25_brute_force/Lv2_소수_찾기.js)
- [ ] Lv.2 피로도 · 포인트: 순서가 중요 → 순열 백트래킹 (8! = 40,320) · [풀이](solution_code_with_claude/25_brute_force/Lv2_피로도.js)
- [ ] Lv.2 모음사전 · 포인트: 사전 순서대로 DFS 로 전부 만들기 (3,905 개) · [풀이](solution_code_with_claude/25_brute_force/Lv2_모음사전.js)
- [ ] Lv.2 수식 최대화 · 포인트: 연산자 우선순위 = 연산자 순열 (최대 6 가지) · [풀이](solution_code_with_claude/25_brute_force/Lv2_수식_최대화.js)
- [ ] Lv.2 메뉴 리뉴얼 · 포인트: 주문마다 조합 + Map 으로 횟수 세기 (글자 정렬 먼저!) · [풀이](solution_code_with_claude/25_brute_force/Lv2_메뉴_리뉴얼.js)
- [ ] Lv.2 이모티콘 할인행사 · 포인트: 할인율 중복순열 4^7 · [풀이](solution_code_with_claude/25_brute_force/Lv2_이모티콘_할인행사.js)
- [ ] Lv.2 양궁대회 · 포인트: ★도전 문제. 점수 칸을 가져갈지 말지 = 비트마스크 2^10 · [풀이](solution_code_with_claude/25_brute_force/Lv2_양궁대회.js)

> 복습: 앞 단계에서 이미 완전탐색으로 푼 문제들 →
> [모의고사](solution_code_with_claude/20_종합/Lv1_모의고사.js) ·
> [카펫](solution_code_with_claude/18_math/Lv2_카펫.js) ·
> [전력망을 둘로 나누기](solution_code_with_claude/23_graph/Lv2_전력망을_둘로_나누기.js) ·
> [삼총사](solution_code_with_claude/10_loop/Lv1_삼총사.js) ·
> [두 개 뽑아서 더하기](solution_code_with_claude/10_loop/Lv1_두_개_뽑아서_더하기.js)

### [algo_greedy.js](03_algo/algo_greedy.js) (그리디 · 탐욕법)
> 풀기 전에 **"이 선택이 왜 손해가 없지?"** 한 줄로 설명해 보기. 설명이 안 되면 작은 반례부터 찾아보기 (algo_greedy.js 예제 2, 8).
- [ ] Lv.1 예산 · 포인트: 싼 것부터 정렬해서 담기 · [풀이](solution_code_with_claude/26_greedy/Lv1_예산.js)
- [ ] Lv.1 체육복 · 포인트: 겹치는 학생 먼저 제외 → 앞 번호에게 먼저 빌리기 · [풀이](solution_code_with_claude/26_greedy/Lv1_체육복.js)
- [ ] Lv.2 구명보트 · 포인트: 정렬 + 투 포인터 (가장 무거운 + 가장 가벼운) · [풀이](solution_code_with_claude/26_greedy/Lv2_구명보트.js)
- [ ] Lv.2 큰 수 만들기 · 포인트: 스택 - 앞자리가 작으면 지우기 · [풀이](solution_code_with_claude/26_greedy/Lv2_큰_수_만들기.js)
- [ ] Lv.2 요격 시스템 · 포인트: 끝 기준 정렬, 열린 구간이라 `s >= 끝` 비교 · [풀이](solution_code_with_claude/26_greedy/Lv2_요격_시스템.js)
- [ ] Lv.2 조이스틱 · 포인트: 위/아래는 그리디, 좌/우는 꺾는 지점을 다 시도 · [풀이](solution_code_with_claude/26_greedy/Lv2_조이스틱.js)
- [ ] Lv.2 마법의 엘리베이터 · 포인트: 일의 자리부터, 5 일 때는 윗자리를 보고 결정 · [풀이](solution_code_with_claude/26_greedy/Lv2_마법의_엘리베이터.js)
- [ ] Lv.2 택배 배달과 수거하기 · 포인트: 가장 먼 집부터, 남은 양을 cap 씩 빼며 왕복 · [풀이](solution_code_with_claude/26_greedy/Lv2_택배_배달과_수거하기.js)
- [ ] Lv.3 단속카메라 · 포인트: 끝 기준 정렬, 카메라는 구간의 끝에 (닫힌 구간이라 `s > 카메라`) · [풀이](solution_code_with_claude/26_greedy/Lv3_단속카메라.js)
- [ ] Lv.3 숫자 게임 · 포인트: 둘 다 정렬, A 를 이기는 가장 작은 B 를 붙이기 · [풀이](solution_code_with_claude/26_greedy/Lv3_숫자_게임.js)

> 복습: 앞 단계에서 이미 그리디로 푼 문제들 →
> [가장 큰 수](solution_code_with_claude/04_sort/Lv2_가장_큰_수.js) ·
> [귤 고르기](solution_code_with_claude/17_hashmap/Lv2_귤_고르기.js) ·
> [최소직사각형](solution_code_with_claude/25_brute_force/Lv1_최소직사각형.js) ·
> [디펜스 게임](solution_code_with_claude/21_heap/Lv2_디펜스_게임.js) ·
> [야근 지수](solution_code_with_claude/21_heap/Lv3_야근_지수.js) ·
> [섬 연결하기 (크루스칼)](solution_code_with_claude/24_union_find/Lv3_섬_연결하기.js)

### [algo_two_pointer.js](03_algo/algo_two_pointer.js) (투 포인터 · 슬라이딩 윈도우)
> 2 중 for 가 떠오르는데 입력이 크면 → **"left 와 right 가 뒤로 안 돌아가도 되나?"** 확인. 늘였다 줄였다 창은 모두 양수일 때만 (algo_two_pointer.js 예제 8).
- [ ] Lv.1 문자열 나누기 · 포인트: 조각 시작 위치(start)를 옮겨 가며 자르기 · [풀이](solution_code_with_claude/27_two_pointer/Lv1_문자열_나누기.js)
- [ ] Lv.2 숫자의 표현 · 포인트: 1 ~ n 위에서 늘였다 줄였다 창 · [풀이](solution_code_with_claude/27_two_pointer/Lv2_숫자의_표현.js)
- [ ] Lv.2 연속된 부분 수열의 합 · 포인트: 창 + 더 짧을 때만 갱신 (`<` 로 비교해야 앞의 구간이 남음) · [풀이](solution_code_with_claude/27_two_pointer/Lv2_연속된_부분_수열의_합.js)
- [ ] Lv.2 두 큐 합 같게 만들기 · 포인트: 두 큐를 이어 붙이면 queue1 은 창 - shift 대신 인덱스만 이동 (덱 단원에서 푼 문제를 다른 방법으로) · [풀이](solution_code_with_claude/27_two_pointer/Lv2_두_큐_합_같게_만들기_투포인터.js)
- [ ] Lv.2 [1차] 뉴스 클러스터링 · 포인트: 정렬된 두 배열의 공통 원소 (같으면 둘 다, 다르면 작은 쪽만 전진) · [풀이](solution_code_with_claude/27_two_pointer/Lv2_1차_뉴스_클러스터링.js)
- [ ] Lv.3 보석 쇼핑 · 포인트: 창 + Map 으로 종류 수 관리 (0 개면 delete) · [풀이](solution_code_with_claude/27_two_pointer/Lv3_보석_쇼핑.js)
- [ ] Lv.3 가장 긴 팰린드롬 · 포인트: 모든 중심에서 양쪽으로 넓히기 (홀수 / 짝수 중심 둘 다) · [풀이](solution_code_with_claude/27_two_pointer/Lv3_가장_긴_팰린드롬.js)

> 복습: 앞 단계에서 이미 투 포인터로 푼 문제들 →
> [카드 뭉치](solution_code_with_claude/08_stack_queue/Lv1_카드_뭉치.js) ·
> [할인 행사 (고정 길이 창)](solution_code_with_claude/17_hashmap/Lv2_할인_행사.js) ·
> [연속 부분 수열 합의 개수](solution_code_with_claude/16_set/Lv2_연속_부분_수열_합의_개수.js) ·
> [구명보트 (양 끝 좁히기)](solution_code_with_claude/26_greedy/Lv2_구명보트.js) ·
> [숫자 게임 (두 배열에 하나씩)](solution_code_with_claude/26_greedy/Lv3_숫자_게임.js)

### [algo_prefix_sum.js](03_algo/algo_prefix_sum.js) (누적합 · 차이 배열)
> "구간의 합을 여러 번" → **누적합**, "구간에 더하기를 여러 번" → **차이 배열**. 시간대가 겹치는 문제는 시작 +1, 끝 -1.
- [ ] Lv.0 수열과 구간 쿼리 1 · 포인트: 차이 배열 입문 - 양 끝에만 표시하고 누적 · [풀이](solution_code_with_claude/28_prefix_sum/Lv0_수열과_구간_쿼리_1.js)
- [ ] Lv.2 롤케이크 자르기 · 포인트: 자를 때마다 새로 세지 말고 한 칸씩 갱신 (Set + Map) · [풀이](solution_code_with_claude/28_prefix_sum/Lv2_롤케이크_자르기.js)
- [ ] Lv.2 연속 펄스 부분 수열의 합 · 포인트: 펄스를 곱한 누적합에서 max(P) - min(P) · [풀이](solution_code_with_claude/28_prefix_sum/Lv2_연속_펄스_부분_수열의_합.js)
- [ ] Lv.2 호텔 대실 · 포인트: 분 단위 차이 배열 (끝 + 청소 10 분에 -1) · [풀이](solution_code_with_claude/28_prefix_sum/Lv2_호텔_대실.js)
- [ ] Lv.3 광고 삽입 · 포인트: 누적합 두 번 (시청자 수 → 누적 재생 시간) + 구간 합 · [풀이](solution_code_with_claude/28_prefix_sum/Lv3_광고_삽입.js)
- [ ] Lv.3 파괴되지 않은 건물 · 포인트: 2 차원 차이 배열 - 네 모서리 표시 후 가로·세로 누적 · [풀이](solution_code_with_claude/28_prefix_sum/Lv3_파괴되지_않은_건물.js)

> 복습: 누적합으로도 풀 수 있는 앞 단계 문제들 →
> [연속 부분 수열 합의 개수](solution_code_with_claude/16_set/Lv2_연속_부분_수열_합의_개수.js) ·
> [숫자의 표현](solution_code_with_claude/27_two_pointer/Lv2_숫자의_표현.js) ·
> [연속된 부분 수열의 합](solution_code_with_claude/27_two_pointer/Lv2_연속된_부분_수열의_합.js)

### [algo_binary_search.js](03_algo/algo_binary_search.js) (이분 탐색 · 매개변수 탐색)
> 답의 범위가 10⁹ 이상이면 → **"답이 x 라면 가능한가?"** 함수를 먼저 만들기. 템플릿 3 가지(algo_binary_search.js 맨 위 표)를 항상 같은 모양으로.
- [ ] Lv.2 순위 검색 · 포인트: 지원자를 16 가지 키에 넣고, 점수 배열을 정렬해서 lowerBound · [풀이](solution_code_with_claude/29_binary_search/Lv2_순위_검색.js)
- [ ] Lv.2 퍼즐 게임 챌린지 · 포인트: 숙련도가 높을수록 빨라짐 → 가능한 가장 작은 숙련도 · [풀이](solution_code_with_claude/29_binary_search/Lv2_퍼즐_게임_챌린지.js)
- [ ] Lv.3 입국심사 · 포인트: T 분 동안 처리 인원 = Σ floor(T / t) → 가장 작은 T · [풀이](solution_code_with_claude/29_binary_search/Lv3_입국심사.js)
- [ ] Lv.3 징검다리 건너기 · 포인트: m 명이면 "숫자 < m 인 돌"이 연속 k 개면 실패 → 가장 큰 m · [풀이](solution_code_with_claude/29_binary_search/Lv3_징검다리_건너기.js)
- [ ] Lv.3 선입 선출 스케줄링 · 포인트: 시각 T 까지 시작한 작업 수로 이분 탐색 + 그 시각의 코어 순서 · [풀이](solution_code_with_claude/29_binary_search/Lv3_선입_선출_스케줄링.js)
- [ ] Lv.4 징검다리 · 포인트: ★도전 문제. 최솟값의 최댓값 - 간격 d 를 지키려면 몇 개 제거? (그리디) · [풀이](solution_code_with_claude/29_binary_search/Lv4_징검다리.js)

> 복습: 이분 탐색으로도 풀 수 있는 앞 단계 문제 →
> [H-Index](solution_code_with_claude/04_sort/Lv2_H-Index.js) (h 를 이분 탐색: "h 번 이상 인용된 논문이 h 편 이상인가?")

### [algo_dfs_bfs.js](03_algo/algo_dfs_bfs.js) (DFS / BFS 응용)
> 기본 탐색은 [ds_graph.js](02_ds/ds_graph.js). 여기선 **"무엇을 노드(상태)로 볼까?"** 를 먼저 정하기. 최소 횟수 → BFS, 모든 경우/경로 → DFS, 비용이 다르면 → 다익스트라/플로이드.
- [ ] Lv.2 타겟 넘버 · 포인트: 숫자마다 + / - 두 갈래 → 선택 트리 DFS · [풀이](solution_code_with_claude/30_dfs_bfs/Lv2_타겟_넘버.js)
- [ ] Lv.2 숫자 변환하기 · 포인트: 숫자 자체가 노드인 BFS (y 보다 크면 버림) · [풀이](solution_code_with_claude/30_dfs_bfs/Lv2_숫자_변환하기.js)
- [ ] Lv.2 리코쳇 로봇 · 포인트: 이웃 = 한 칸 옆이 아니라 "미끄러져 멈춘 칸" · [풀이](solution_code_with_claude/30_dfs_bfs/Lv2_리코쳇_로봇.js)
- [ ] Lv.2 석유 시추 · 포인트: 덩어리마다 BFS 는 한 번만, 번호와 크기를 저장해서 열마다 재사용 · [풀이](solution_code_with_claude/30_dfs_bfs/Lv2_석유_시추.js)
- [ ] Lv.3 여행경로 · 포인트: 항공권(간선)을 한 번씩 쓰는 DFS 백트래킹 + 정렬로 사전 순 · [풀이](solution_code_with_claude/30_dfs_bfs/Lv3_여행경로.js)
- [ ] Lv.3 아이템 줍기 · 포인트: 좌표 2 배로 늘려서 테두리만 따라 BFS · [풀이](solution_code_with_claude/30_dfs_bfs/Lv3_아이템_줍기.js)
- [ ] Lv.3 부대복귀 · 포인트: 출발지가 여럿, 도착지가 하나 → 도착지에서 BFS 한 번 · [풀이](solution_code_with_claude/30_dfs_bfs/Lv3_부대복귀.js)
- [ ] Lv.3 경주로 건설 · 포인트: 상태 = (행, 열, 방향). 더 싸면 다시 넣기 · [풀이](solution_code_with_claude/30_dfs_bfs/Lv3_경주로_건설.js)
- [ ] Lv.3 합승 택시 요금 · 포인트: 플로이드-워셜로 모든 쌍 최단 거리 → 갈라지는 지점 k 전부 시도 · [풀이](solution_code_with_claude/30_dfs_bfs/Lv3_합승_택시_요금.js)

> 복습: 앞 단계에서 이미 DFS / BFS 로 푼 문제들 →
> [게임 맵 최단거리](solution_code_with_claude/08_stack_queue/Lv2_게임_맵_최단거리.js) ·
> [미로 탈출 (BFS 두 번)](solution_code_with_claude/23_graph/Lv2_미로_탈출.js) ·
> [단어 변환 (숨겨진 그래프)](solution_code_with_claude/23_graph/Lv3_단어_변환.js) ·
> [배달 (다익스트라)](solution_code_with_claude/23_graph/Lv2_배달.js) ·
> [순위 (플로이드)](solution_code_with_claude/23_graph/Lv3_순위.js) ·
> [피로도 (DFS 백트래킹)](solution_code_with_claude/25_brute_force/Lv2_피로도.js)

### [algo_dp.js](03_algo/algo_dp.js) (동적 계획법 · DP)
> 코드 전에 **"dp[i] = ___" 를 한 문장으로** 적기 → 점화식 → 초기값. 작은 n 을 손으로 세어 보면 점화식이 보임. "~로 나눈 나머지"가 나오면 거의 DP.
- [ ] Lv.2 피보나치 수 · 포인트: 표(반복문)로, 더할 때마다 % · [풀이](solution_code_with_claude/31_dp/Lv2_피보나치_수.js)
- [ ] Lv.2 멀리 뛰기 · 포인트: 마지막 한 번이 1 칸 / 2 칸 → dp[i - 1] + dp[i - 2] · [풀이](solution_code_with_claude/31_dp/Lv2_멀리_뛰기.js)
- [ ] Lv.2 2 x n 타일링 · 포인트: 맨 오른쪽을 세운 타일 1 개 / 눕힌 타일 2 개로 · [풀이](solution_code_with_claude/31_dp/Lv2_2_x_n_타일링.js)
- [ ] Lv.2 땅따먹기 · 포인트: 윗 행에서 같은 열을 뺀 최댓값 + 지금 칸 (그리디 반례 있음) · [풀이](solution_code_with_claude/31_dp/Lv2_땅따먹기.js)
- [ ] Lv.2 가장 큰 정사각형 찾기 · 포인트: min(위, 왼쪽, 왼쪽 위) + 1, 답은 변²  · [풀이](solution_code_with_claude/31_dp/Lv2_가장_큰_정사각형_찾기.js)
- [ ] Lv.3 정수 삼각형 · 포인트: 위 두 칸 중 큰 쪽 + 지금 칸 · [풀이](solution_code_with_claude/31_dp/Lv3_정수_삼각형.js)
- [ ] Lv.3 등굣길 · 포인트: 위 + 왼쪽, 물웅덩이는 0. puddles 는 [x, y] 라 dp[y][x] · [풀이](solution_code_with_claude/31_dp/Lv3_등굣길.js)
- [ ] Lv.3 N으로 표현 · 포인트: dp[k] = N 을 k 번 써서 만들 수 있는 값들의 Set · [풀이](solution_code_with_claude/31_dp/Lv3_N으로_표현.js)
- [ ] Lv.3 거스름돈 · 포인트: 화폐를 바깥 for 로 (순서 다른 건 같은 방법) · [풀이](solution_code_with_claude/31_dp/Lv3_거스름돈.js)
- [ ] Lv.3 스티커 모으기(2) · 포인트: 원형 → 첫 장 포함 / 미포함 두 번의 일자 DP (Kit 의 "도둑질"과 같은 문제) · [풀이](solution_code_with_claude/31_dp/Lv3_스티커_모으기_2.js)

> 복습: DP 로도 볼 수 있는 앞 단계 문제들 →
> [연속 펄스 부분 수열의 합 (dp[i] = i 에서 끝나는 최대 합)](solution_code_with_claude/28_prefix_sum/Lv2_연속_펄스_부분_수열의_합.js) ·
> [숫자 변환하기 (dp[x] = x 까지 최소 연산)](solution_code_with_claude/30_dfs_bfs/Lv2_숫자_변환하기.js) ·
> [가장 긴 팰린드롬 (dp[i][j] = i ~ j 가 팰린드롬인가)](solution_code_with_claude/27_two_pointer/Lv3_가장_긴_팰린드롬.js)

---

## 종합 문제 (여러 파일 내용을 섞어서 쓰는 문제)

- [ ] Lv.1 모의고사 · map + filter + Math.max · [풀이](solution_code_with_claude/20_종합/Lv1_모의고사.js)
- [ ] Lv.1 실패율 · 빈도수 + 여러 기준 정렬 · [풀이](solution_code_with_claude/20_종합/Lv1_실패율.js)
- [ ] Lv.1 개인정보 수집 유효기간 · split + Map + 날짜를 숫자로 계산 · [풀이](solution_code_with_claude/20_종합/Lv1_개인정보_수집_유효기간.js)
- [ ] Lv.2 튜플 · match + sort + Set · [풀이](solution_code_with_claude/20_종합/Lv2_튜플.js)
- [ ] Lv.2 k진수에서 소수 개수 구하기 · toString(k) + split + 소수 판별 (큰 수 주의) · [풀이](solution_code_with_claude/20_종합/Lv2_k진수에서_소수_개수_구하기.js)
- [ ] Lv.2 [3차] 파일명 정렬 · 정규식 match + 여러 기준 정렬 · [풀이](solution_code_with_claude/20_종합/Lv2_3차_파일명_정렬.js)
