# Changelog

## 1.0.8

- 사진 조회는 준비된 사진을 바로 돌려주고, 아직 준비되지 않은 물건은 요금 없이 `COURT_AUCTION_NOT_PREPARED`(422)로 답합니다. 안내된 시간 뒤 같은 요청을 다시 보내면 됩니다. 사진 요금 표기를 현재 요금(30P)으로 바로잡았습니다.
- 목록 검색에 사건번호(`case_no`)와 지난 물건(`status: 'ended'`) 조건을 추가했고, 결과가 0건이면 과금되지 않습니다.
- Photo lookup returns photos right away, or `COURT_AUCTION_NOT_PREPARED` (422) at no charge when they are not ready yet. Corrected the photo price to 30P. Search accepts `case_no` and `status: 'ended'`, and empty results are not charged.

## 1.0.7

- README 의 에이픽 전체 상품 표를 최신 목록으로 갱신했습니다(경매 물건 권리분석 묶음·기업 공시 분석 등 새 상품 반영, 폐지 상품 제외).
- Refreshed the APICK product table in the README (new court auction rights analysis and company disclosure products added, retired products removed).
- 함수 입력 타입(`index.d.ts`)에 새 선택 입력을 반영했습니다.
- Added new optional inputs to the TypeScript definitions.

## 1.0.6

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.5

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.4

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.0

- 최초 공개.
