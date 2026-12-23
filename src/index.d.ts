export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchCourtAuctionsInput {
	/** 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`, `진주`). 생략하면 전국입니다. 예: `서울중앙지방법원` */
	court?: string;
	/** 사건번호입니다. 그 사건의 물건만 찾습니다. `status`를 생략하면 지난 사건까지 찾습니다. 예: `2025타경104697` */
	case_no?: string;
	/** 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다. 용도 이름 예: `아파트`, `오피스텔`, `다세대`, `연립주택`, `단독주택`, `상가`, `근린시설`, `전답`, `임야`, `대지`, `자동차`. */
	kind?: string;
	/** 시도입니다. 정식 이름과 줄임 이름을 모두 받습니다(`서울특별시`·`서울`, `충청남도`·`충남`). 예: `경기도` */
	sido?: string;
	/** 시군구입니다. 예: `강남구`, `평택시` */
	sigungu?: string;
	/** 매각기일 시작일 `YYYY-MM-DD`(또는 8자리 숫자)입니다. `status`가 `bidding`일 때 시작일과 종료일을 모두 생략하면 오늘 이후 물건만 찾습니다. */
	sale_date_from?: string;
	/** 매각기일 종료일 `YYYY-MM-DD`입니다. 시작일보다 빠를 수 없습니다. */
	sale_date_to?: string;
	/** 최저매각가격 하한(원)입니다. */
	min_price_from?: number;
	/** 최저매각가격 상한(원)입니다. 하한보다 작을 수 없습니다. */
	min_price_to?: number;
	/** `bidding`(입찰 예정, 기본), `all`(지난 물건까지 전부), `ended`(지난 물건만: 매각·유찰 결과가 나왔거나 기일이 지났거나 목록에서 사라진 물건), `sold`(가장 최근 기일에 매각된 물건), `failed`(가장 최근 기일에 유찰된 물건)입니다. `sold`·`failed`는 매각기일 다음날부터 최대 7일 동안만 결과가 채워져, 그 기간의 물건만 나옵니다. `bidding`이 아니면 매각기일 범위를 생략해도 지난 기일을 포함하며, 지난 물건은 2026년 12월에 목록에 있던 물건부터 제공합니다. */
	status?: string;
	/** 쪽 번호입니다. 기본 1, 최대 500입니다. */
	page?: number;
	/** 한 쪽 건수입니다. 기본 50, 최대 100입니다. */
	page_size?: number;
}
/** 경매 목록 검색 */
export function searchCourtAuctions(input: SearchCourtAuctionsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCourtAuctionCaseInput {
	/** 경매 사건번호입니다. 연도 4자리 + 사건부호(한글 1~3자) + 번호(1~7자리) 형식이며, 공백·하이픈은 지우고 읽습니다. `서울중앙지방법원 2025타경12345`처럼 법원 이름을 앞에 붙여 보내면 법원을 따로 보내지 않아도 됩니다. 예: `2025타경12345` */
	case_no?: string;
	/** 법원 이름 또는 법원 코드(`B` + 숫자 6자리)입니다. 이름은 공백을 무시하고 비교하며, 앞부분만 넣어도 법원이 하나로 정해지면 조회됩니다. 지원 이름(예: `인천지방법원 부천지원`)도 받습니다. 예: `서울중앙지방법원` */
	court?: string;
	/** `true`이면 물건 하나의 상세를 `items[].detail`로 함께 줍니다(회차별 최저가 이력, 매각결정기일, 목적물별 감정가·면적·PNU, 건물 층별 구조, 제시외 건물, 감정평가 요점, 최선순위 설정, 소멸되지 않는 권리 등). 요금은 같습니다. */
	detail?: string;
	/** `detail`로 상세를 받을 물건 번호입니다(1 이상). 생략하면 첫 물건의 상세를 줍니다. */
	item_no?: number;
}
/** 경매 사건 조회 */
export function getCourtAuctionCase(input: GetCourtAuctionCaseInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCourtAuctionPhotosInput {
	/** 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 목록 검색 응답의 `courtCode`를 그대로 보내면 가장 정확합니다. 예: `B000210` */
	court: string;
	/** 사건번호입니다. 예: `2025타경12345` */
	case_no: string;
	/** 물건 번호입니다. 1 이상입니다. */
	item_no: number;
	/** 같은 요청을 다시 보내도 한 번만 처리되게 하는 64자 이하 고유값입니다. 같은 값으로 다른 요청을 보내면 409입니다. */
	idempotency_key?: string;
}
/** 경매 물건 사진 */
export function getCourtAuctionPhotos(input: GetCourtAuctionPhotosInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCourtAuctionChangesInput {
	/** 이 시각 이후의 변경을 받습니다. `YYYY-MM-DD` 또는 ISO 시각입니다. 시간대를 생략하면 한국 시간으로 봅니다. 예: `2026-12-01T00:00:00+09:00` */
	since?: string;
	/** 이전 응답의 `data.next_cursor`입니다. 보내면 그 다음 변경부터 받으며 `since`는 무시합니다. */
	next_cursor?: string;
	/** 한 번에 받을 건수입니다. 기본 100, 최대 500입니다. */
	limit?: number;
	/** 법원 이름 또는 법원 코드(`B` + 숫자)입니다. 이름은 앞부분만 넣어도 됩니다(`서울중앙`). 생략하면 전국입니다. */
	court?: string;
	/** 용도입니다. `토지`·`건물`·`차량` 가운데 하나를 보내면 그 대분류 전체를, 그 밖의 글자는 용도 이름에 그 글자가 들어 있는 물건을 찾습니다(`아파트`, `오피스텔`). */
	kind?: string;
	/** `new`·`changed`·`sold`·`failed`·`removed` 가운데 하나입니다. 생략하면 전체입니다. */
	change_type?: string;
}
/** 경매 신규·변경 피드 */
export function getCourtAuctionChanges(input: GetCourtAuctionChangesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchCourtAuctions(input: SearchCourtAuctionsInput, options?: ApickOptions): Promise<ApickResponse>;
	getCourtAuctionCase(input: GetCourtAuctionCaseInput, options?: ApickOptions): Promise<ApickResponse>;
	getCourtAuctionPhotos(input: GetCourtAuctionPhotosInput, options?: ApickOptions): Promise<ApickResponse>;
	getCourtAuctionChanges(input: GetCourtAuctionChangesInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchCourtAuctions;
export default main;
