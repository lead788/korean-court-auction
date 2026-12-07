'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchCourtAuctions: { path: "/rest/court_auction_search", method: "POST" },
	getCourtAuctionCase: { path: "/rest/court_auction", method: "POST" },
	getCourtAuctionPhotos: { path: "/rest/court_auction_photos", method: "POST" },
	getCourtAuctionChanges: { path: "/rest/court_auction_changes", method: "POST" },
};

/** 경매 목록 검색 */
function searchCourtAuctions(input, options) {
	return request(OPS.searchCourtAuctions, input, options);
}

/** 경매 사건 조회 */
function getCourtAuctionCase(input, options) {
	return request(OPS.getCourtAuctionCase, input, options);
}

/** 경매 물건 사진 */
function getCourtAuctionPhotos(input, options) {
	return request(OPS.getCourtAuctionPhotos, input, options);
}

/** 경매 신규·변경 피드 */
function getCourtAuctionChanges(input, options) {
	return request(OPS.getCourtAuctionChanges, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchCourtAuctions: bind(searchCourtAuctions),
		getCourtAuctionCase: bind(getCourtAuctionCase),
		getCourtAuctionPhotos: bind(getCourtAuctionPhotos),
		getCourtAuctionChanges: bind(getCourtAuctionChanges),
	};
}

module.exports = searchCourtAuctions;
module.exports.default = searchCourtAuctions;
Object.assign(module.exports, { searchCourtAuctions, getCourtAuctionCase, getCourtAuctionPhotos, getCourtAuctionChanges, createClient, ApickError });
