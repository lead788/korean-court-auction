# korean-court-auction — 법원경매 물건 조회 (Korean court auction search)

[![npm](https://img.shields.io/npm/v/korean-court-auction.svg)](https://www.npmjs.com/package/korean-court-auction) [![license](https://img.shields.io/npm/l/korean-court-auction.svg)](LICENSE)

**법원 경매 목록 검색, 사건 조회, 물건 사진, 신규·변경 피드를 제공하는 Node.js 라이브러리.** Search Korean court auctions: listings, case lookup, photos and change feed.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction) · [개발가이드](https://apick.app/dev_guide/court_auction_search?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-court-auction
```

```js
const { searchCourtAuctions } = require('korean-court-auction');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await searchCourtAuctions({ court: 'sample-court', kind: 'sample-kind' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await searchCourtAuctions({ court: 'sample-court', kind: 'sample-kind' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**경매 목록 검색** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/court_auction_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","kind":"sample-kind"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/court_auction_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"court":"sample-court","kind":"sample-kind"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [경매 목록 검색 개발가이드](https://apick.app/dev_guide/court_auction_search?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-court-auction` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-court-auction').searchCourtAuctions({'court':'sample-court','kind':'sample-kind'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { searchCourtAuctions } = require('korean-court-auction');

const result = await searchCourtAuctions({ court: 'sample-court', kind: 'sample-kind' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `searchCourtAuctions()` | 경매 목록 검색 | 40P |
| `getCourtAuctionCase()` | 경매 사건 조회 | 60P |
| `getCourtAuctionPhotos()` | 경매 물건 사진 | 20P |
| `getCourtAuctionChanges()` | 경매 신규·변경 피드 | 60P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `searchCourtAuctions(input, options?)` — 경매 목록 검색

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 선택 | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`, `진주`). 생략하면 전국입니다. 예: `서울중앙지방법원` |
| `kind` | string | 선택 | 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다. 용도 이름 예: `아파트`, `오피스텔`, `다세대`, `연립주택`, `단독주택`, `상가`, `근린시설`, `전답`, `임야`, `대지`, `자동차`. |
| `sido` | string | 선택 | 시도입니다. 정식 이름과 줄임 이름을 모두 받습니다(`서울특별시`·`서울`, `충청남도`·`충남`). 예: `경기도` |
| `sigungu` | string | 선택 | 시군구입니다. 예: `강남구`, `평택시` |
| `sale_date_from` | string | 선택 | 매각기일 시작일 `YYYY-MM-DD`(또는 8자리 숫자)입니다. 시작일과 종료일을 모두 생략하면 오늘 이후 물건만 찾습니다. |
| `sale_date_to` | string | 선택 | 매각기일 종료일 `YYYY-MM-DD`입니다. 시작일보다 빠를 수 없습니다. |
| `min_price_from` | integer | 선택 | 최저매각가격 하한(원)입니다. |
| `min_price_to` | integer | 선택 | 최저매각가격 상한(원)입니다. 하한보다 작을 수 없습니다. |
| `status` | string | 선택 | `bidding`(입찰 예정, 기본), `all`(목록에서 사라진 물건 포함), `sold`(가장 최근 기일에 매각된 물건), `failed`(가장 최근 기일에 유찰된 물건)입니다. `sold`·`failed`는 매각기일 다음날부터 최대 7일 동안만 결과가 채워져, 그 기간의 물건만 나옵니다. 매각기일 범위를 생략해도 지난 기일을 포함합니다. |
| `page` | integer | 선택 | 쪽 번호입니다. 기본 1, 최대 500입니다. |
| `page_size` | integer | 선택 | 한 쪽 건수입니다. 기본 50, 최대 100입니다. |

### `getCourtAuctionCase(input, options?)` — 경매 사건 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `case_no` | string | 선택 | 경매 사건번호입니다. 연도 4자리 + 사건부호(한글 1~3자) + 번호(1~7자리) 형식이며, 공백·하이픈은 지우고 읽습니다. `서울중앙지방법원 2025타경12345`처럼 법원 이름을 앞에 붙여 보내면 법원을 따로 보내지 않아도 됩니다. 예: `2025타경12345` |
| `court` | string | 선택 | 법원 이름 또는 법원 코드(`B` + 숫자 6자리)입니다. 이름은 공백을 무시하고 비교하며, 앞부분만 넣어도 법원이 하나로 정해지면 조회됩니다. 지원 이름(예: `인천지방법원 부천지원`)도 받습니다. 예: `서울중앙지방법원` |

### `getCourtAuctionPhotos(input, options?)` — 경매 물건 사진

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 필수 | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 목록 검색 응답의 `courtCode`를 그대로 보내면 가장 정확합니다. 예: `B000210` |
| `case_no` | string | 필수 | 사건번호입니다. 예: `2025타경12345` |
| `item_no` | integer | 필수 | 물건 번호입니다. 1 이상입니다. |
| `idempotency_key` | string | 선택 | 같은 요청을 다시 보내도 한 번만 처리되게 하는 64자 이하 고유값입니다. 같은 값으로 다른 요청을 보내면 409입니다. |

### `getCourtAuctionChanges(input, options?)` — 경매 신규·변경 피드

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `since` | string | 선택 | 이 시각 이후의 변경을 받습니다. `YYYY-MM-DD` 또는 ISO 시각입니다. 시간대를 생략하면 한국 시간으로 봅니다. 예: `2026-12-01T00:00:00+09:00` |
| `next_cursor` | string | 선택 | 이전 응답의 `data.next_cursor`입니다. 보내면 그 다음 변경부터 받으며 `since`는 무시합니다. |
| `limit` | integer | 선택 | 한 번에 받을 건수입니다. 기본 100, 최대 500입니다. |
| `court` | string | 선택 | 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`). 생략하면 전국입니다. |
| `kind` | string | 선택 | 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다(`아파트`, `오피스텔`). |
| `change_type` | string | 선택 | `new`·`changed`·`sold`·`failed`·`removed` 가운데 하나입니다. 생략하면 전체입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 흐름으로 쓰나요?**

`searchCourtAuctions`로 물건을 찾고 `getCourtAuctionCase`로 사건 상세를 본 뒤, 사진 조회와 변경 피드를 필요할 때 이어서 호출합니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-real-estate-trade | [npm](https://www.npmjs.com/package/korean-real-estate-trade) | [GitHub](https://github.com/lead788/korean-real-estate-trade) |
| korean-realestate-registry | [npm](https://www.npmjs.com/package/korean-realestate-registry) | [GitHub](https://github.com/lead788/korean-realestate-registry) |

## 링크

- [개발가이드](https://apick.app/dev_guide/court_auction_search?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-court-auction)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
