var _0x25d4fc = _0x1f6b;
(function(_0x44c61a, _0x226076) { var _0x536669 = _0x1f6b,
        _0x50d232 = _0x44c61a(); while (!![]) { try { var _0x55204f = parseInt(_0x536669(0x1ae)) / 0x1 * (-parseInt(_0x536669(0x1c9)) / 0x2) + -parseInt(_0x536669(0x179)) / 0x3 + -parseInt(_0x536669(0x17f)) / 0x4 * (parseInt(_0x536669(0x137)) / 0x5) + -parseInt(_0x536669(0x1a9)) / 0x6 * (-parseInt(_0x536669(0x191)) / 0x7) + parseInt(_0x536669(0x163)) / 0x8 * (-parseInt(_0x536669(0x130)) / 0x9) + parseInt(_0x536669(0x192)) / 0xa + parseInt(_0x536669(0x140)) / 0xb; if (_0x55204f === _0x226076) break;
            else _0x50d232['push'](_0x50d232['shift']()); } catch (_0x2d4dc2) { _0x50d232['push'](_0x50d232['shift']()); } } }(_0x3cdf, 0x4cdf8), document[_0x25d4fc(0x15d)][_0x25d4fc(0x17a)] += _0x25d4fc(0x123), gameData = { 'gid': 0x2df, 'width': 0x400, 'height': 0x300, 'orientation': _0x25d4fc(0x152), 'config': { 'forcedTextureResolution': 0x1 }, 'modules': [_0x25d4fc(0x186), 'DynamicData', 'Monetization'], 'core': '' }, window['idAsyncInit'] = function() { var _0x8614fa = _0x25d4fc;
    ID[_0x8614fa(0x182)]({ 'appId': _0x8614fa(0x139) }), ID[_0x8614fa(0x18c)][_0x8614fa(0x132)](_0x8614fa(0x159), function() { var _0x40fc25 = _0x8614fa;
        ID[_0x40fc25(0x198)](function(_0x1b45b7) { var _0xeceb26 = _0x40fc25; if (_0x1b45b7[_0xeceb26(0x13f)] == 'not_linked' || _0x1b45b7[_0xeceb26(0x13f)] == _0xeceb26(0x1a6)) ID['login'](loginCallback);
            else {} }); }); });

function pauseGame() { var _0x210390 = _0x25d4fc;
    console[_0x210390(0x199)](_0x210390(0x157)), this[_0x210390(0x148)] && (this[_0x210390(0x148)]['paused'] = !![], muteAd(![])); }

function resumeGame() { var _0x1adb1a = _0x25d4fc;
    console[_0x1adb1a(0x199)](_0x1adb1a(0x150)); if (this[_0x1adb1a(0x148)]) showGame(); }

function rewardAdsCompleted() { var _0x3eca21 = _0x25d4fc;
    console[_0x3eca21(0x199)](_0x3eca21(0x161)), window[_0x3eca21(0x16b)](!![]); }

function NoRewardedAdsTryLater() { var _0x28bddc = _0x25d4fc;
    console[_0x28bddc(0x199)](_0x28bddc(0x1b0)), window[_0x28bddc(0x16b)](![]); }

function rewardAdsCanceled() { var _0x500f2a = _0x25d4fc;
    console['log'](_0x500f2a(0x1a2)), window[_0x500f2a(0x16b)](![]); }

function adDone() { var _0x9dcdfe = _0x25d4fc;!prerollDone && prerollAdDone(); if (typeof game != _0x9dcdfe(0x173) && game != null) game[_0x9dcdfe(0x18b)] = ![];
    resumeGame(); }
is_api = { 'DEBUGGING': !![], 'googleAnalytics': !![], 'log': function() { var _0x3dfbfe = _0x25d4fc,
            _0x59451d = ''; for (i = 0x0; i < arguments[_0x3dfbfe(0x12d)]; i++) _0x59451d += arguments[i] + '\x20';
        this[_0x3dfbfe(0x1ad)] && console[_0x3dfbfe(0x199)](_0x59451d); }, 'phaserSource': _0x25d4fc(0x12a), 'coreSource': _0x25d4fc(0x184), 'secondCoreSource': _0x25d4fc(0x13a), 'gd_api': null }, is_preloader = { 'assetsPath': _0x25d4fc(0x13b), 'slowDown': 0x0, 'addPreloader': function() { var _0x24e968 = _0x25d4fc;
        console['log'](_0x24e968(0x138)); if (typeof abTesting !== _0x24e968(0x173) && abTesting) generateAB();
        contentDiv = document[_0x24e968(0x12e)](_0x24e968(0x169)), contentDiv[_0x24e968(0x145)][_0x24e968(0x153)] = 0x0; var _0x59f0d8 = document[_0x24e968(0x15d)][_0x24e968(0x1ab)](document[_0x24e968(0x17c)]('link'));
        _0x59f0d8[_0x24e968(0x147)] = _0x24e968(0x177), _0x59f0d8[_0x24e968(0x19d)] = _0x24e968(0x1be), _0x59f0d8[_0x24e968(0x1c3)] = is_preloader[_0x24e968(0x1af)] + '/spin.css', document[_0x24e968(0x15d)][_0x24e968(0x1ab)](_0x59f0d8), preloader = document[_0x24e968(0x17c)](_0x24e968(0x18d)), preloader['id'] = _0x24e968(0x1a1), preloader[_0x24e968(0x145)]['zIndex'] = 0x64, preloader['style'][_0x24e968(0x153)] = 'none', document[_0x24e968(0x136)]['appendChild'](preloader), preloader[_0x24e968(0x167)] = _0x24e968(0x142), preloader[_0x24e968(0x1ab)](this[_0x24e968(0x1c5)]()); var _0x151f09 = document[_0x24e968(0x17c)](_0x24e968(0x18d));
        preloader[_0x24e968(0x1ab)](_0x151f09), preloaderContent = document['createElement'](_0x24e968(0x18d)), _0x151f09['appendChild'](preloaderContent), _0x151f09['id'] = 'preloaderContainer', _0x151f09['style'][_0x24e968(0x11a)] = 'position:absolute;width:100%;height:100%', preloaderContent['id'] = _0x24e968(0x15f), playDiv = document[_0x24e968(0x17c)](_0x24e968(0x18d)), playDiv['id'] = _0x24e968(0x128), preloaderContent['appendChild'](playDiv), logoDiv = document[_0x24e968(0x17c)]('div'), logoDiv['id'] = _0x24e968(0x165), preloaderContent[_0x24e968(0x143)](logoDiv, playDiv), playDiv[_0x24e968(0x1ab)](this[_0x24e968(0x120)]()), genericBG = this['backgroundDiv'](); }, 'preloaderBackground': function() { var _0x38f19e = _0x25d4fc,
            _0x1b0ef0 = window[_0x38f19e(0x1b2)] * window[_0x38f19e(0x1bb)] / 0x2710;
        nr_of_elements = Math[_0x38f19e(0x1c0)](_0x1b0ef0), bg_elements = []; for (var _0x466b7d = 0x1; _0x466b7d <= 0x14; _0x466b7d++) { ii = document[_0x38f19e(0x17c)](_0x38f19e(0x14c)), _0x466b7d == 0x1 && (measureSpeed = Date[_0x38f19e(0x122)](), ii[_0x38f19e(0x15b)] = function() { var _0x2811f0 = _0x38f19e;
                measureSpeed = Date[_0x2811f0(0x122)]() - measureSpeed; if (measureSpeed > 0x1f4) loadingSpeed = 0.02; }), ii[_0x38f19e(0x1b7)] = is_preloader['assetsPath'] + '/bgElements/' + _0x466b7d + _0x38f19e(0x178), ii[_0x38f19e(0x145)][_0x38f19e(0x11a)] = _0x38f19e(0x174), bg_elements[_0x38f19e(0x1a0)](ii); }
        bg = document[_0x38f19e(0x17c)](_0x38f19e(0x18d)), bg[_0x38f19e(0x145)][_0x38f19e(0x11a)] = _0x38f19e(0x134), console[_0x38f19e(0x199)](_0x38f19e(0x181), bg['style'][_0x38f19e(0x11a)]); for (var _0x1b7c9c = 0x0; _0x1b7c9c < nr_of_elements; _0x1b7c9c++) { ind = Math[_0x38f19e(0x1c0)](Math[_0x38f19e(0x1c1)]() * 0x14), el = document[_0x38f19e(0x17c)](_0x38f19e(0x14c)), el['src'] = bg_elements[ind][_0x38f19e(0x1b7)], el[_0x38f19e(0x145)]['cssText'] = bg_elements[ind]['style'][_0x38f19e(0x11a)], el[_0x38f19e(0x145)][_0x38f19e(0x121)] = Math[_0x38f19e(0x1c1)]() * 0x64 + '%', el[_0x38f19e(0x145)]['top'] = Math[_0x38f19e(0x1c1)]() * 0x64 + '%', el['id'] = _0x38f19e(0x16f) + _0x1b7c9c, bg[_0x38f19e(0x1ab)](el); } return bg; }, 'backgroundDiv': function() { var _0x1d16b1 = _0x25d4fc;
        bg = document[_0x1d16b1(0x17c)]('div'), bg['style'][_0x1d16b1(0x11a)] = _0x1d16b1(0x11e); var _0x28af32 = window['innerWidth'] * window['innerHeight'] / 0x2710;
        nr_of_elements = Math[_0x1d16b1(0x1c0)](_0x28af32), bg_elements = []; for (var _0x16d790 = 0x1; _0x16d790 <= 0x14; _0x16d790++) { ii = document[_0x1d16b1(0x17c)](_0x1d16b1(0x14c)), ii['src'] = is_preloader[_0x1d16b1(0x1af)] + _0x1d16b1(0x141) + _0x16d790 + '.png', ii[_0x1d16b1(0x145)]['cssText'] = 'position:absolute', bg_elements[_0x1d16b1(0x1a0)](ii); } for (var _0x3d1e29 = 0x0; _0x3d1e29 < nr_of_elements; _0x3d1e29++) { ind = Math[_0x1d16b1(0x1c0)](Math[_0x1d16b1(0x1c1)]() * 0x14), el = document[_0x1d16b1(0x17c)]('img'), el['src'] = bg_elements[ind][_0x1d16b1(0x1b7)], el[_0x1d16b1(0x145)][_0x1d16b1(0x11a)] = bg_elements[ind][_0x1d16b1(0x145)]['cssText'], el[_0x1d16b1(0x145)][_0x1d16b1(0x121)] = Math[_0x1d16b1(0x1c1)]() * 0x64 + '%', el[_0x1d16b1(0x145)]['top'] = Math[_0x1d16b1(0x1c1)]() * 0x64 + '%', el['id'] = _0x1d16b1(0x16f) + _0x3d1e29, bg[_0x1d16b1(0x1ab)](el); } return bg; }, 'loadingBarDiv': function() { var _0x8bdc88 = _0x25d4fc; return loadingDivContainer = document[_0x8bdc88(0x17c)](_0x8bdc88(0x18d)), loadingDivFull = document['createElement'](_0x8bdc88(0x18d)), loadingProc = document[_0x8bdc88(0x17c)](_0x8bdc88(0x18d)), loadingProcText = document['createElement'](_0x8bdc88(0x18d)), loadingProcText[_0x8bdc88(0x17a)] = '5%', loadingProcText[_0x8bdc88(0x145)][_0x8bdc88(0x11a)] = 'font-family:\x20AllerDisplay;top:33%;font-size:20px;position:relative;color:rgb(147,\x2033,\x20186)', loadingProc[_0x8bdc88(0x145)]['cssText'] = _0x8bdc88(0x11b) + this[_0x8bdc88(0x1af)] + _0x8bdc88(0x118), loadingDivFull[_0x8bdc88(0x145)][_0x8bdc88(0x11a)] = _0x8bdc88(0x126), loadingDivContainer[_0x8bdc88(0x145)][_0x8bdc88(0x11a)] = _0x8bdc88(0x146), loadingDivContainer['appendChild'](loadingDivFull), loadingDivContainer[_0x8bdc88(0x1ab)](loadingProc), loadingProc[_0x8bdc88(0x1ab)](loadingProcText), loadingDivContainer; }, 'showPreloader': function() { var _0x506c24 = _0x25d4fc;
        preloader[_0x506c24(0x145)][_0x506c24(0x153)] = _0x506c24(0x188); }, 'showPlay': function(_0x567e39) { var _0x4399c1 = _0x25d4fc,
            _0x34d47c = _0x567e39[_0x4399c1(0x18e)][_0x4399c1(0x164)]; for (var _0xec5095 = 0x0; _0xec5095 < _0x34d47c['length']; _0xec5095++) { var _0xd84bab = _0x34d47c[_0xec5095]; if (_0xd84bab[_0x4399c1(0x166)] === _0x4399c1(0x1b9)) { if (_0xd84bab[_0x4399c1(0x12b)] === '0') return ![]; } } return !![]; }, 'showLogo': function(_0x16bd3b) { return ![]; }, 'hidePreloader': function(_0x81f095) { var _0x5b846a = _0x25d4fc;
        console[_0x5b846a(0x199)]('hide\x20preloader'), TTSLoaded = !![], hidehideAll = _0x81f095; }, 'hidehidePreloader': function() { var _0x216a58 = _0x25d4fc;
        contentDiv[_0x216a58(0x145)]['opacity'] = 0x1;!disableAll && typeof triggerZone != 'undefined' && (typeof abTesting !== 'undefined' && abTesting && (ga(_0x216a58(0x16e), 'dimension1', ab), ga(_0x216a58(0x1bd), _0x216a58(0x14a), ab)));
        play !== undefined && (hide = !![], this['hideLoading']()); if (loader !== undefined && loader['style'] !== undefined) loader[_0x216a58(0x145)][_0x216a58(0x153)] = _0x216a58(0x13e);
        hidehideAll && (preloader[_0x216a58(0x167)] = 'fadeout', setInterval(function() { var _0x30427e = _0x216a58;
            preloader[_0x30427e(0x145)][_0x30427e(0x153)] = 'none'; }, 0x1f4)); if (!playViz) { if (typeof Main != _0x216a58(0x173) && typeof Main[_0x216a58(0x16d)] != 'undefined' && typeof Main['Main'][_0x216a58(0x16a)] != 'undefined') Main[_0x216a58(0x16d)][_0x216a58(0x16a)](); if (typeof Core != 'undefined' && typeof Core['Main'] != _0x216a58(0x173) && typeof Core[_0x216a58(0x16d)][_0x216a58(0x149)] != 'undefined') Core[_0x216a58(0x16d)][_0x216a58(0x149)]();
            preloader[_0x216a58(0x167)] = _0x216a58(0x19f), setInterval(function() { var _0x71dca2 = _0x216a58;
                preloader[_0x71dca2(0x145)][_0x71dca2(0x153)] = _0x71dca2(0x13e); }, 0x1f4); } }, 'hideLoading': function() { var _0x3ed107 = _0x25d4fc;
        loadingDivContainer[_0x3ed107(0x145)]['display'] = 'none', play['style']['display'] = _0x3ed107(0x188), pd[_0x3ed107(0x145)]['display'] = _0x3ed107(0x188), play[_0x3ed107(0x167)] = _0x3ed107(0x12b), play[_0x3ed107(0x12c)]('webkitAnimationEnd', this[_0x3ed107(0x172)]), play[_0x3ed107(0x12c)](_0x3ed107(0x17e), this[_0x3ed107(0x172)]); }, 'playVisible': function() { var _0x4a5be5 = _0x25d4fc;
        play['removeEventListener'](_0x4a5be5(0x16c), this[_0x4a5be5(0x172)]), play[_0x4a5be5(0x129)](_0x4a5be5(0x17e), this[_0x4a5be5(0x172)]), play[_0x4a5be5(0x167)] = 'scaleOnHover'; }, 'updateLoadingBar': function() { var _0x31e282 = _0x25d4fc;
        currentLoading += loadingSpeed; if (TTSLoaded) loadingSpeed = 0x1;
        else { if (currentLoading > 0x46 && this[_0x31e282(0x19a)] == 0x0) loadingSpeed = loadingSpeed / 0x2, this[_0x31e282(0x19a)]++;
            else { if (currentLoading > 0x50 && this['slowDown'] == 0x1) loadingSpeed = loadingSpeed / 0x2, this[_0x31e282(0x19a)]++;
                else { if (currentLoading > 0x5a && this[_0x31e282(0x19a)] == 0x2) loadingSpeed = loadingSpeed / 0x2, this['slowDown']++;
                    else currentLoading > 0x61 && (loadingSpeed = 0x0); } } }
        loadingDivFull[_0x31e282(0x145)][_0x31e282(0x170)] = currentLoading + '%', loadingProc['style']['left'] = currentLoading + '%', loadingProcText[_0x31e282(0x17a)] = Math[_0x31e282(0x1c0)](currentLoading) + '%', currentLoading >= 0x64 && (is_preloader[_0x31e282(0x189)](), clearInterval(loadingInterval)); } }, hidePreloader = is_preloader[_0x25d4fc(0x14b)];
var site = '',
    game_name = '',
    recievedJson = null,
    publisherFinal = null,
    flag, adblockOn = ![],
    customPublisher = null,
    params_from_url = location[_0x25d4fc(0x1c3)][_0x25d4fc(0x13c)]('?'),
    gameDim = { 'width': 0x320, 'height': 0x258 },
    siteToCompare = '',
    cmsIsDown = ![],
    topDomain = '',
    contentDiv, counterForSomething = getTimeNowInSeconds(),
    xmlRequest1 = new XMLHttpRequest(),
    preloader, spin, image, preloaderLink, play, loader, playViz, disableAll = ![],
    preloaderContent, heart, loadingDivContainer, loadingDivFull, currentLoading = 0x5,
    loadingInterval, loadingSpeed = 0.2,
    loadingProcText, loadingProc, TTSLoaded = ![],
    hidehideAll = ![],
    measureSpeed = 0x0,
    genericBG, ab = 'A';
document[_0x25d4fc(0x15d)]['innerHTML'] += _0x25d4fc(0x123);

function generateAB() { var _0x5d35f1 = _0x25d4fc,
        _0x10ecf4 = Math[_0x5d35f1(0x1c1)]();
    ab = _0x10ecf4 >= 0.5 ? 'A' : 'B'; }

function startScript() { var _0x5038be = _0x25d4fc;
    console[_0x5038be(0x199)](_0x5038be(0x15e)), loadConfig(), is_preloader[_0x5038be(0x1cb)](); return; var _0x2199b1 = document['createElement'](_0x5038be(0x1ca));
    _0x2199b1[_0x5038be(0x147)] = _0x5038be(0x1b3), document[_0x5038be(0x15d)][_0x5038be(0x1ab)](_0x2199b1), _0x2199b1[_0x5038be(0x15b)] = loadConfig, _0x2199b1[_0x5038be(0x1b7)] = is_api[_0x5038be(0x15a)]; }

function loadConfig() { var _0x50953f = _0x25d4fc,
        _0x288779 = new XMLHttpRequest();
    _0x288779[_0x50953f(0x1c6)] = function() { var _0x10fa81 = _0x50953f;
        _0x288779[_0x10fa81(0x119)] == 0x4 && _0x288779[_0x10fa81(0x13f)] == 0xc8 && (recievedJson = JSON['parse'](_0x288779[_0x10fa81(0x125)]), config = publisher = publisherFinal = recievedJson['publishers'][0x0], gameCanRun(), window[_0x10fa81(0x1a5)] = recievedJson, window[_0x10fa81(0x14d)] = publisher, document[_0x10fa81(0x168)] = recievedJson[_0x10fa81(0x168)], loadingInterval = setInterval(is_preloader[_0x10fa81(0x11f)], 0xa), linkAndPlay(recievedJson, publisher)); }, _0x288779[_0x50953f(0x1c8)](_0x50953f(0x1ac), 'config.json', !![]), _0x288779[_0x50953f(0x1a3)](_0x50953f(0x151), _0x50953f(0x15c)), _0x288779[_0x50953f(0x1c7)] = 0x1388, _0x288779[_0x50953f(0x155)](_0x50953f(0x1a7)), _0x288779[_0x50953f(0x133)](null); }

function prerollAdDone() { var _0xbd0210 = _0x25d4fc;
    console[_0xbd0210(0x199)](_0xbd0210(0x1b8)), preloader[_0xbd0210(0x167)] = _0xbd0210(0x19f), prerollDone = !![], play[_0xbd0210(0x193)] = function() {}, setInterval(function() { var _0x4808c3 = _0xbd0210;
        preloader[_0x4808c3(0x145)][_0x4808c3(0x153)] = 'none'; }, 0x1f4); if (typeof Main != _0xbd0210(0x173) && typeof Main[_0xbd0210(0x16d)] != _0xbd0210(0x173) && typeof Main[_0xbd0210(0x16d)][_0xbd0210(0x16a)] != _0xbd0210(0x173)) Main['Main'][_0xbd0210(0x16a)](); if (typeof Core != _0xbd0210(0x173) && typeof Core[_0xbd0210(0x16d)] != _0xbd0210(0x173) && typeof Core[_0xbd0210(0x16d)][_0xbd0210(0x149)] != _0xbd0210(0x173)) Core['Main']['startGame'](); }

function linkAndPlay(_0x3c22a9, _0x4f2cf3) { var _0x2ad71a = _0x25d4fc;
    preloader[_0x2ad71a(0x145)][_0x2ad71a(0x153)] = _0x2ad71a(0x188); var _0x45776d = document[_0x2ad71a(0x17c)]('img');
    _0x45776d[_0x2ad71a(0x145)][_0x2ad71a(0x11a)] = 'width:100%', _0x45776d[_0x2ad71a(0x1c2)] = function() { return ![]; }, _0x45776d['onload'] = function() { var _0x24789f = _0x2ad71a;
        logoDiv[_0x24789f(0x1ab)](_0x45776d), _0x45776d[_0x24789f(0x167)] = _0x24789f(0x142); }, _0x45776d[_0x2ad71a(0x1b7)] = is_preloader[_0x2ad71a(0x1af)] + _0x2ad71a(0x13d), (playViz = is_preloader['showPlay'](_0x4f2cf3)) && (pd = document[_0x2ad71a(0x17c)](_0x2ad71a(0x18d)), playDiv['appendChild'](pd), play = document[_0x2ad71a(0x17c)]('img'), pd[_0x2ad71a(0x145)]['display'] = _0x2ad71a(0x13e), pd['id'] = _0x2ad71a(0x19e), play[_0x2ad71a(0x1c2)] = function() { return ![]; }, play['onload'] = function() { var _0x5a8666 = _0x2ad71a;
        pd[_0x5a8666(0x1ab)](play); }, play['src'] = is_preloader[_0x2ad71a(0x1af)] + '/play.png', play['id'] = 'playImg', play['style']['display'] = _0x2ad71a(0x13e), console[_0x2ad71a(0x199)](_0x2ad71a(0x18f)), play['onclick'] = function() { console['log']('Play\x20Button\x20Clicked!'), showAd(), prerollAdDone(); }); }
var gameStarted = ![],
    prerollDone = ![];

function gameCanRun() { var _0x5a78f8 = _0x25d4fc;
    resumeGame(), ctotalLoaded = 0x0, gameStarted = !![]; var _0x454919 = document[_0x5a78f8(0x17c)](_0x5a78f8(0x1ca));
    _0x454919[_0x5a78f8(0x147)] = 'text/javascript'; var _0x445484 = is_api[_0x5a78f8(0x180)] + 'core.js'; if (window[_0x5a78f8(0x135)] != undefined) _0x445484 += _0x5a78f8(0x14e) + window[_0x5a78f8(0x135)];
    _0x454919['setAttribute']('src', _0x445484), _0x454919['onload'] = function() { var _0x2ebafa = _0x5a78f8; if (receivedJson[_0x2ebafa(0x14f)] == _0x2ebafa(0x1b1)) { let _0x4cbeff = gameData[_0x2ebafa(0x14f)] != '' ? gameData[_0x2ebafa(0x14f)] : 'v1.1'; for (mod in gameData[_0x2ebafa(0x1aa)]) { data[_0x2ebafa(0x190)]++; var _0x580471 = document[_0x2ebafa(0x17c)](_0x2ebafa(0x1ca));
                _0x580471[_0x2ebafa(0x147)] = 'text/javascript', _0x580471[_0x2ebafa(0x15b)] = moduleLoaded, _0x580471[_0x2ebafa(0x197)](_0x2ebafa(0x1b7), './libs/modules/' + gameData['modules'][mod] + _0x2ebafa(0x19b)), document[_0x2ebafa(0x15d)][_0x2ebafa(0x1ab)](_0x580471); } } else { var _0xa58f3e = document[_0x2ebafa(0x17c)](_0x2ebafa(0x1ca));
            _0xa58f3e['type'] = 'text/javascript'; var _0xa981e9 = 'game';
            window[_0x2ebafa(0x19c)] != undefined && (_0xa981e9 = window[_0x2ebafa(0x19c)], is_api[_0x2ebafa(0x199)](window[_0x2ebafa(0x19c)])), _0xa58f3e[_0x2ebafa(0x197)](_0x2ebafa(0x1b7), _0xa981e9 + _0x2ebafa(0x19b)), _0xa58f3e[_0x2ebafa(0x15b)] = function() { setTimeout(function() { var _0x2f54ce = _0x1f6b; if (gameWidth != undefined) gameDim[_0x2f54ce(0x170)] = gameWidth; if (gameHeight != undefined) gameDim[_0x2f54ce(0x160)] = gameHeight;
                    startGame({ 'gid': game_id, 'name': recievedJson['name'], 'portal': recievedJson[_0x2f54ce(0x187)], 'title': recievedJson[_0x2f54ce(0x168)], 'rebrandName': recievedJson[_0x2f54ce(0x1bc)], 'publisher': publisherFinal, 'ga': recievedJson['ga'], 'gameWidth': gameDim[_0x2f54ce(0x170)], 'gameHeight': gameDim[_0x2f54ce(0x160)] }); }, 0x1); }, document['head'][_0x2ebafa(0x1ab)](_0xa58f3e); } }, document[_0x5a78f8(0x15d)][_0x5a78f8(0x1ab)](_0x454919); }
var hide = ![],
    timeToWait = 0x0,
    data = { 'modulesToLoad': 0x0, 'languageMapping': { 'Klingon': { 'flag': '', 'standards': [_0x25d4fc(0x1a4), _0x25d4fc(0x12f), _0x25d4fc(0x144)], 'rtl': 0x0, 'addSpaces': 0x0 }, 'English': { 'flag': '', 'standards': [_0x25d4fc(0x183), _0x25d4fc(0x154), 'en'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Russian': { 'flag': '', 'standards': ['ru'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'German': { 'flag': '', 'standards': ['de'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Finnish': { 'flag': '', 'standards': ['fi'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Swedish': { 'flag': '', 'standards': ['sv'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Brazilian\x20PT': { 'flag': '', 'standards': ['pt'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Bulgarian': { 'flag': '', 'standards': ['bg'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Greek': { 'flag': '', 'standards': ['el'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Lithuanian': { 'flag': '', 'standards': ['lt'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Croatian': { 'flag': '', 'standards': ['hr'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Latvian': { 'flag': '', 'standards': ['lv'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Italian': { 'flag': '', 'standards': ['it'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'French': { 'flag': '', 'standards': ['fr'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Hungarian': { 'flag': '', 'standards': ['hu'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Spanish': { 'flag': '', 'standards': ['es'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Czech': { 'flag': '', 'standards': ['cs'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Arabic': { 'flag': '', 'standards': ['ar'], 'rtl': 0x1, 'addSpaces': 0x0 }, 'Vietnamese': { 'flag': '', 'standards': ['vi'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Norwegian': { 'flag': '', 'standards': ['no'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Thai': { 'flag': '', 'standards': ['th'], 'rtl': 0x0, 'addSpaces': 0x1 }, 'Ukrainian': { 'flag': '', 'standards': ['uk'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Japanese': { 'flag': '', 'standards': ['ja'], 'rtl': 0x0, 'addSpaces': 0x1 }, 'Slovak': { 'flag': '', 'standards': ['sk'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Indonesian': { 'flag': '', 'standards': ['id'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Polish': { 'flag': '', 'standards': ['pl'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Danish': { 'flag': '', 'standards': ['da'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Hebrew': { 'flag': '', 'standards': ['he'], 'rtl': 0x1, 'addSpaces': 0x0 }, 'Romanian': { 'flag': '', 'standards': ['ro'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Chinese': { 'flag': '', 'standards': ['zh'], 'rtl': 0x0, 'addSpaces': 0x1 }, 'Dutch': { 'flag': '', 'standards': ['nl'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Turkish': { 'flag': '', 'standards': ['tk', 'tr'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Serbian': { 'flag': '', 'standards': ['sr'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Hindu': { 'flag': '', 'standards': ['hi'], 'rtl': 0x0, 'addSpaces': 0x0 }, 'Portuguese': { 'flag': '', 'standards': ['pt'], 'rtl': 0x0, 'addSpaces': 0x0 } } };

function gameFileLoaded() { setTimeout(function() { var _0x386466 = _0x1f6b; if (recievedJson['core'] == _0x386466(0x1b1)) { console[_0x386466(0x199)](_0x386466(0x176)); var _0x2a38ac = new Quack[(_0x386466(0x1a8))](null);
            _0x2a38ac[_0x386466(0x194)] = new Quack['Point'](gameData[_0x386466(0x170)], gameData[_0x386466(0x160)]), _0x2a38ac[_0x386466(0x1b4)] = Quack[_0x386466(0x196)]['PORTRAIT'], game = new Quack[(_0x386466(0x185))](gameData[_0x386466(0x1b6)], _0x2a38ac, domElements[_0x386466(0x17b)]); var _0x2b5e79 = [];
            _0x2b5e79[_0x386466(0x1a0)](new Modules[(_0x386466(0x186))](game, receivedJson)), _0x2b5e79[_0x386466(0x1a0)](new Modules[(_0x386466(0x11c))](game, receivedJson)), _0x2b5e79[_0x386466(0x1a0)](new Modules[(_0x386466(0x175))](game)), game['addModules'](_0x2b5e79); } else { if (gameWidth != undefined) gameDim['width'] = gameWidth; if (gameHeight != undefined) gameDim[_0x386466(0x160)] = gameHeight;
            startGame({ 'gid': game_id, 'name': recievedJson[_0x386466(0x156)], 'portal': recievedJson[_0x386466(0x187)], 'title': recievedJson[_0x386466(0x168)], 'rebrandName': recievedJson[_0x386466(0x1bc)], 'publisher': publisherFinal, 'ga': recievedJson['ga'], 'gameWidth': gameDim[_0x386466(0x170)], 'gameHeight': gameDim['height'] }); } }, 0x1); }

function moduleLoaded() { var _0x230e6c = _0x25d4fc;
    data[_0x230e6c(0x190)]--; if (data[_0x230e6c(0x190)] == 0x0) { console['log']('all\x20modules\x20loaded'); var _0x554a25 = document[_0x230e6c(0x17c)](_0x230e6c(0x1ca));
        _0x554a25[_0x230e6c(0x147)] = 'text/javascript', _0x554a25[_0x230e6c(0x15b)] = gameFileLoaded, _0x554a25[_0x230e6c(0x197)](_0x230e6c(0x1b7), './game.js?cb=' + Math[_0x230e6c(0x1c0)](Math[_0x230e6c(0x1c1)]() * 0x186a0)), document[_0x230e6c(0x15d)]['appendChild'](_0x554a25); } }

function triggerZone(_0x51f7e3) { var _0x204e35 = _0x25d4fc; if (_0x51f7e3 == 'pre2' || _0x51f7e3 == _0x204e35(0x124)) return;
    is_api[_0x204e35(0x199)](_0x204e35(0x17d), _0x51f7e3), trackAnalyticsNewUnit(_0x51f7e3); var _0xc7e605 = getTimeNowInSeconds();
    _0x51f7e3 === _0x204e35(0x1bf) && (recievedJson[_0x204e35(0x14f)] == _0x204e35(0x127) || recievedJson[_0x204e35(0x14f)] == 'v0') && typeof hidePreloader != 'undefined' && hidePreloader(); if (typeof adblockOn != 'undefined' && adblockOn == !![]) return; if (config['whitelist'] == 0x1) return; if (config[_0x204e35(0x11d)]['indexOf'](_0x51f7e3) > -0x1) { if (timeToWait > _0xc7e605 - counterForSomething) { is_api[_0x204e35(0x199)]('timer\x20is\x20at\x20' + timeToWait + _0x204e35(0x195) + (_0xc7e605 - counterForSomething)); return; } }
    ad_is_showing = !![], currentZone = _0x51f7e3, muteAd(![]); if (_0x51f7e3[_0x204e35(0x13c)](_0x204e35(0x131))[_0x204e35(0x12d)] > 0x1) showRewardedAd();
    else showAd();
    counterForSomething = getTimeNowInSeconds(), timeToWait = 0x0, addTimeToWait(config[_0x204e35(0x158)]), is_api[_0x204e35(0x199)](_0x204e35(0x171) + timeToWait); }
IS_api = { 'showAd': (_0x269aca, _0x1fb944, _0x7a2534) => { var _0x10ff55 = _0x25d4fc;
        console[_0x10ff55(0x199)](_0x10ff55(0x1c4), _0x269aca), triggerZone(_0x269aca); }, 'initAds': () => {}, 'initIAP': () => {} };

function showRewardedAd() { var _0x32ad91 = _0x25d4fc;
    console[_0x32ad91(0x199)](_0x32ad91(0x162)), this[_0x32ad91(0x1b5)](); }

function showAd() { console['log']('Show\x20AD'), nextAds(); }

function showGame() { var _0x59d6cb = _0x25d4fc;
    muteAd(!![]); if (typeof game != _0x59d6cb(0x173)) game[_0x59d6cb(0x18b)] = ![];
    currentZone = ''; }

function addTimeToWait(_0x1f02b4) { var _0xa8a907 = _0x25d4fc; if (_0x1f02b4 != '') timeToWait += parseInt(_0x1f02b4);
    is_api[_0xa8a907(0x199)](_0xa8a907(0x1ba) + timeToWait); }
var wasMuted = ![];

function muteAd(_0x4f790d) { var _0x3ea7bb = _0x25d4fc;
    typeof Main != _0x3ea7bb(0x173) && Main[_0x3ea7bb(0x18a)] && Main[_0x3ea7bb(0x18a)](_0x4f790d), typeof Core != _0x3ea7bb(0x173) && Core['toggleSound'] && Core[_0x3ea7bb(0x18a)](_0x4f790d), typeof muteAdjs != _0x3ea7bb(0x173) && muteAdjs(_0x4f790d); }

function _0x1f6b(_0x256bd5, _0x46c5b3) { var _0x3cdfad = _0x3cdf(); return _0x1f6b = function(_0x1f6baf, _0x1284ab) { _0x1f6baf = _0x1f6baf - 0x118; var _0x430243 = _0x3cdfad[_0x1f6baf]; return _0x430243; }, _0x1f6b(_0x256bd5, _0x46c5b3); }

function trackAnalyticsNewUnit(_0x421551) {}

function trackAnalyticsEvent(_0x11ce1b, _0x23a750 = !![]) {}

function getTimeNowInSeconds() { var _0x45a5f2 = _0x25d4fc; return Math[_0x45a5f2(0x1c0)](Date[_0x45a5f2(0x122)]() / 0x3e8); }
window[_0x25d4fc(0x15b)] = function() { startScript(); }, relatedData = { 'buttonTop': null, 'firstTimer': null }, relatedObject = { 'customShow': function() {} }, domElements = { 'logo': { 'hide': function() {} } };

function _0x3cdf() { var _0x9ea452 = ['/loading_bubble.png);left:5%;position:relative;-webkit-transform:translate(-50%,0);animation-duration:0.5s;animation-name:proc_float;animation-iteration-count:infinite;animation-direction:alternate;text-align:center;', 'readyState', 'cssText', 'width:77px;height:50px;background-image:url(', 'DynamicData', 'timer_ads_positions', 'width:100%;height:100%;background:linear-gradient(rgb(248,\x20207,\x20249),rgb(247,\x20183,\x20249));position:absolute', 'updateLoadingBar', 'loadingBarDiv', 'left', 'now', '<meta\x20name=\x22viewport\x22\x20content=\x22initial-scale=1\x22>', 'tts', 'responseText', 'background:linear-gradient(to\x20right,#4BC0F5,#6DE4FF);width:5%;height:100%;border-radius:16px;', 'phaser_haxe', 'playContainer', 'removeEventListener', 'libs/Phaser.js', 'show', 'addEventListener', 'length', 'getElementById', 'gh-123', '63NwUsxr', 'reward', 'subscribe', 'send', 'width:100%;height:100%;position:absolute;background:linear-gradient(rgb(248,\x20207,\x20249),rgb(247,\x20183,\x20249));', 'cacheBuster', 'body', '30XtiijB', 'add\x20preloader', '69247be707015901b5a852a6', 'libs/phaser_haxe/', 'assets/preloader', 'split', '/prinxy_logo.png', 'none', 'status', '7392132kxrtPg', '/bgElements/', 'fadein', 'insertBefore', 'nfi9', 'style', 'background-color:white;width:100%;height:30px;border-radius:16px;', 'type', 'game', 'startGame', 'dimension1', 'hidePreloader', 'img', 'ISpublisher', '?cb=', 'core', 'resume\x20game', 'X-Requested-With', 'landscape', 'display', 'en-uk', 'overrideMimeType', 'name', 'game\x20paused', 'timer_between_ads', 'id.init', 'phaserSource', 'onload', 'XMLHttpRequest', 'head', 'start\x20script', 'preloaderContent', 'height', 'rewards\x20completed', 'Show\x20Rewarded\x20AD', '82568CsGwAq', 'outgoing', 'logoDiv', 'zone', 'className', 'title', 'content', 'startTTS', 'rewardClosed', 'webkitAnimationEnd', 'Main', 'newUnits.set', 'bg_element_', 'width', 'ad\x20was\x20shown,\x20next\x20after\x20', 'playVisible', 'undefined', 'position:absolute', 'MonetizationManager', 'load\x20v1.1', 'text/css', '.png', '302673ZonlSa', 'innerHTML', 'contentDiv', 'createElement', 'Trigger\x20Zone', 'animationend', '182432HcfStX', 'coreSource', 'goood', 'init', 'en-us', 'libs/', 'Game', 'Localization', 'portal', 'block', 'hidehidePreloader', 'toggleSound', 'paused', 'Event', 'div', 'optional', 'Play\x20Button\x20Created!', 'modulesToLoad', '7VisDYC', '4720350xAVRMQ', 'onclick', 'resolution', '\x20seconds\x20passed:\x20', 'DeviceOrientation', 'setAttribute', 'getLoginStatus', 'log', 'slowDown', '.js', 'game_build', 'rel', 'playButtonDiv', 'fadeout', 'push', 'preloader', 'reward\x20canceled', 'setRequestHeader', 'uga-buga', 'receivedJson', 'uncomplete', 'application/json', 'GameConfig', '851082AHPoJB', 'modules', 'appendChild', 'GET', 'DEBUGGING', '131059qZpbta', 'assetsPath', 'no\x20reward\x20-\x20try\x20later', 'v1.1', 'innerWidth', 'text/javascript', 'defaultOrinetation', 'showReward', 'gid', 'src', 'click', 'preloader_button', 'timer\x20added,\x20now\x20at\x20', 'innerHeight', 'rebrandName', 'newEvents.set', 'stylesheet', 'pre1', 'floor', 'random', 'ondragstart', 'href', 'show\x20ad', 'preloaderBackground', 'onreadystatechange', 'timeout', 'open', '8nTaHDS', 'script', 'addPreloader'];
    _0x3cdf = function() { return _0x9ea452; }; return _0x3cdf(); }