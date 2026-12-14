'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getYoutubeAccount: { path: "/rest/crawl_youtube", method: "POST" },
};

/** 유튜브 계정 정보 조회 */
function getYoutubeAccount(input, options) {
	return request(OPS.getYoutubeAccount, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getYoutubeAccount: bind(getYoutubeAccount),
	};
}

module.exports = getYoutubeAccount;
module.exports.default = getYoutubeAccount;
Object.assign(module.exports, { getYoutubeAccount, createClient, ApickError });
