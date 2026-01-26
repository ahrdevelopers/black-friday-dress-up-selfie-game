var _0x43ff3a = _0x813a;
(function(_0x262a11, _0x4b6d23) {
    var _0x4f4c88 = _0x813a,
        _0x5d2d8a = _0x262a11();
    while (!![]) {
        try {
            var _0x4a86e4 = parseInt(_0x4f4c88(0x111)) / 0x1 * (-parseInt(_0x4f4c88(0x115)) / 0x2) + parseInt(_0x4f4c88(0xfa)) / 0x3 + -parseInt(_0x4f4c88(0x108)) / 0x4 + parseInt(_0x4f4c88(0x10e)) / 0x5 * (-parseInt(_0x4f4c88(0xf2)) / 0x6) + -parseInt(_0x4f4c88(0x113)) / 0x7 + parseInt(_0x4f4c88(0xfd)) / 0x8 * (-parseInt(_0x4f4c88(0xf4)) / 0x9) + parseInt(_0x4f4c88(0xf3)) / 0xa;
            if (_0x4a86e4 === _0x4b6d23) break;
            else _0x5d2d8a['push'](_0x5d2d8a['shift']());
        } catch (_0x4afce5) { _0x5d2d8a['push'](_0x5d2d8a['shift']()); }
    }
}(_0x4867, 0x6ec6b));
var AdsenseId = _0x43ff3a(0xf8),
    activateAFP = !![],
    _appId = _0x43ff3a(0xfb),
    _gameId = _0x43ff3a(0x107),
    _testAds = ![],
    y8MinimalSdk = null,
    adsReadyMinimalSdk = ![];
window['initMinimalSdk'] = function() {
        var _0x419219 = _0x43ff3a;
        if (window['y8'] && typeof y8[_0x419219(0x117)] === _0x419219(0xef)) {
            console['log']('Y8\x20Minimal\x20SDK\x20initialized\x20successfully.'), y8MinimalSdk = y8[_0x419219(0x117)](), window['y8MinimalSdkReference'] = y8MinimalSdk;
            var _0x297e05 = { 'appId': _appId, 'autoLogin': ![] },
                _0x441a84 = {
                    'gameId': _gameId,
                    'test': _testAds,
                    'preloadAdBreaks': 'on',
                    'sound': 'on',
                    'onReady': () => {
                        var _0x312489 = _0x419219;
                        adsReadyMinimalSdk = !![], console['log'](_0x312489(0x103));
                    }
                };
            y8MinimalSdk[_0x419219(0xfe)](_0x297e05, _0x441a84);
        } else console['error'](_0x419219(0x10a));
    },
    function(_0x4779a7, _0x154bd9, _0x4b8b22) {
        var _0x5ab1e0 = _0x43ff3a,
            _0x375154, _0xcd85 = _0x4779a7['getElementsByTagName'](_0x154bd9)[0x0];
        if (_0x4779a7[_0x5ab1e0(0x104)](_0x4b8b22)) return;
        _0x375154 = _0x4779a7[_0x5ab1e0(0x10d)](_0x154bd9), _0x375154['id'] = _0x4b8b22, _0x375154['onload'] = initMinimalSdk, _0x375154[_0x5ab1e0(0x112)] = _0x5ab1e0(0xf7), _0xcd85[_0x5ab1e0(0xfc)][_0x5ab1e0(0x110)](_0x375154, _0xcd85);
    }(document, _0x43ff3a(0x105), _0x43ff3a(0xf1));

function nextAds() {
    var _0x50a43c = _0x43ff3a;
    let _0x3304b6 = () => {
            var _0x128b11 = _0x813a;
            console[_0x128b11(0xf5)](_0x128b11(0x109)), pauseGame();
        },
        _0x34b652 = () => {
            var _0x28fa6a = _0x813a;
            console[_0x28fa6a(0xf5)]('afterAd\x20(minimalSDK)\x20-\x20showNextAd'), resumeGame();
        },
        _0xf932f4 = _0x197ad7 => {
            var _0x4e7614 = _0x813a;
            console[_0x4e7614(0xf5)](_0x4e7614(0x10c));
            if (game && game[_0x4e7614(0x101)]) resumeGame();
            console['log']('adBreakDone\x20(minimalSDK)\x20-\x20showNextAd'), console[_0x4e7614(0xf5)](_0x197ad7);
        };
    window[_0x50a43c(0x11b)][_0x50a43c(0x10f)]({ 'beforeAd': _0x3304b6, 'afterAd': _0x34b652, 'adBreakDone': _0xf932f4 })['catch'](_0xf3c4fa => {
        var _0xe48e87 = _0x50a43c;
        console[_0xe48e87(0xf5)]('showNextAd\x20-\x20MINIMAL_SDK\x20showAd\x20error:\x20' + _0xf3c4fa);
    });
}

function showReward() {
    var _0x3a4873 = _0x43ff3a;
    let _0xd58243 = () => {
            var _0x4ed9ab = _0x813a;
            console['log'](_0x4ed9ab(0x114)), pauseGame();
        },
        _0x242556 = () => {
            var _0x20aa7f = _0x813a;
            console['log'](_0x20aa7f(0x11d)), resumeGame();
        },
        _0x2ab0de = _0x572f96 => {
            var _0x2aae2f = _0x813a;
            if (game && game[_0x2aae2f(0x101)]) resumeGame();
            console[_0x2aae2f(0xf5)](_0x2aae2f(0x102)), console['log'](_0x572f96), (_0x572f96[_0x2aae2f(0x119)] === _0x2aae2f(0xf6) || _0x572f96[_0x2aae2f(0x119)] === 'other') && noRewardedAdsTryLater();
        },
        _0x4e2ba9 = _0x19ddf7 => {
            var _0x196da0 = _0x813a;
            console[_0x196da0(0xf5)](_0x196da0(0xf0)), _0x19ddf7();
        },
        _0x3155d4 = () => {
            var _0x3c3efd = _0x813a;
            console[_0x3c3efd(0xf5)](_0x3c3efd(0xff)), rewardAdsCanceled();
        },
        _0x11e27a = () => {
            var _0x390a10 = _0x813a;
            console[_0x390a10(0xf5)](_0x390a10(0x10b)), rewardAdsCompleted();
        };
    window[_0x3a4873(0x11b)][_0x3a4873(0x10f)]({ 'type': 'reward', 'name': _0x3a4873(0x11c), 'beforeAd': _0xd58243, 'afterAd': _0x242556, 'beforeReward': _0x4e2ba9, 'adDismissed': _0x3155d4, 'adViewed': _0x11e27a, 'adBreakDone': _0x2ab0de })[_0x3a4873(0x11a)](_0x3a70a0 => {
        var _0x121d75 = _0x3a4873;
        console['log'](_0x121d75(0x100) + _0x3a70a0);
    });
}

function _0x4867() {
    var _0x36422d = ['src', '5848297ryBzDE', 'beforeAd\x20(minimalSDK)\x20-\x20showReward', '2HPCzLk', 'Function\x20triggered\x20if\x20no\x20ad\x20is\x20available\x20right\x20now.', 'sdk', 'Function\x20triggered\x20when\x20the\x20ad\x20is\x20watched\x20completely.\x20Rewards\x20should\x20be\x20given\x20here.', 'breakStatus', 'catch', 'y8MinimalSdkReference', 'rewarded\x20Ad', 'afterAd\x20(minimalSDK)\x20-\x20showReward', 'rewardAdsCanceled', 'function', 'adBreakDone\x20(minimalSDK)\x20-\x20beforeReward', 'minimal-y8-jssdk', '958476jnoHAx', '23448300ewYzUo', '99XBRXFN', 'log', 'frequencyCapped', 'https://account.y8.com/minimal-sdk/1-0/y8.js', 'pub-6343620367687201', 'Function\x20triggered\x20if\x20the\x20user\x20cancels\x20the\x20ad\x20before\x20it\x20completes.', '2132076tddLXG', '69247be707015901b5a852a6', 'parentNode', '265096cWiZfH', 'init', 'adBreakDone\x20(minimalSDK)\x20-\x20adDismissed', 'showRewardAd\x20-\x20MINIMAL_SDK\x20showAd\x20error:\x20', 'paused', 'adBreakDone\x20(minimalSDK)\x20-\x20showReward', 'onReady\x20for\x20ADS\x20(minimal\x20SDK)', 'getElementById', 'script', 'Resume\x20Game', '266733', '982792IEvpxi', 'beforeAd\x20(minimalSDK)\x20-\x20showNextAd', 'Y8\x20Minimal\x20SDK\x20did\x20not\x20load\x20as\x20expected.', 'adBreakDone\x20(minimalSDK)\x20-\x20adViewed', 'new', 'createElement', '10GDXSLA', 'showAd', 'insertBefore', '836615gWRdHF'];
    _0x4867 = function() { return _0x36422d; };
    return _0x4867();
}

function pauseGame() {
    var _0x44ec3f = _0x43ff3a;
    console[_0x44ec3f(0xf5)]('Pause\x20Game');
}

function _0x813a(_0x5a6a7c, _0x3dce81) { var _0x4867f0 = _0x4867(); return _0x813a = function(_0x813ae8, _0x182765) { _0x813ae8 = _0x813ae8 - 0xef; var _0x11e350 = _0x4867f0[_0x813ae8]; return _0x11e350; }, _0x813a(_0x5a6a7c, _0x3dce81); }

function resumeGame() {
    var _0x1344ac = _0x43ff3a;
    console['log'](_0x1344ac(0x106));
}

function rewardAdsCompleted() {
    var _0x227a10 = _0x43ff3a;
    console[_0x227a10(0xf5)]('rewardAdsCompleted'), console['log'](_0x227a10(0x118));
}

function noRewardedAdsTryLater() {
    var _0x2d6d7e = _0x43ff3a;
    console[_0x2d6d7e(0xf5)]('noRewardedAdsTryLater'), console[_0x2d6d7e(0xf5)](_0x2d6d7e(0xf9));
}

function rewardAdsCanceled() {
    var _0x402677 = _0x43ff3a;
    console[_0x402677(0xf5)](_0x402677(0x11e)), console['log'](_0x402677(0x116));
}