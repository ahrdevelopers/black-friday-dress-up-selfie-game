(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.y8 = {}));
})(this, (function (exports) { 'use strict';

  var version = "1.0.0";

  class AuthApi {
      static _accountBaseUrl = 'https://account.y8.com/';
      _profileEndpoint = 'api/profile';
      _tokenEndpoint = 'oauth/token';
      static _authorizeEndpoint = 'oauth/authorize';
      _jsonHeaders = new Map([
          ['Accept', 'application/json'],
          ['Content-Type', 'application/json'],
      ]);
      static getAuthorizeUrl() {
          const url = new URL(this._accountBaseUrl);
          url.pathname = this._authorizeEndpoint;
          return url;
      }
      async getUser(accessToken) {
          const headers = new Map(this._jsonHeaders);
          headers.set('Authorization', accessToken);
          const settings = {
              method: 'GET',
              headers: headers,
          };
          const response = await fetch(AuthApi._accountBaseUrl + this._profileEndpoint, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response))
              throw Utils.extractErrorMessage(responseData);
          return responseData;
      }
      async getToken(appId, code, grantType, redirectUri, codeVerifier) {
          const bodyData = new URLSearchParams({
              "client_id": appId,
              "code": code,
              "grant_type": grantType,
              "redirect_uri": redirectUri,
              "code_verifier": codeVerifier
          });
          const settings = {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
              },
              body: bodyData
          };
          const response = await fetch(AuthApi._accountBaseUrl + this._tokenEndpoint, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response))
              throw Utils.extractErrorMessage(responseData);
          return responseData;
      }
      async refreshToken(appId, refreshToken) {
          const bodyData = new URLSearchParams({
              "client_id": appId,
              "grant_type": "refresh_token",
              "refresh_token": refreshToken
          });
          const settings = {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
              },
              body: bodyData
          };
          const response = await fetch(AuthApi._accountBaseUrl + this._tokenEndpoint, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response))
              throw Utils.extractErrorMessage(responseData);
          return responseData;
      }
  }

  class Utils {
      static sdkVersion = version;
      static defaultLang = 'en';
      static popupWindowName = 'Y8OAuth';
      static iframeWindowName = 'com_y8_sdk_auth_iframe';
      static supportedLanguages = ['en', 'fr', 'zh', 'ja', 'es'];
      static y8OAuthType = 'y8_miniSDK_oauth';
      constructor() {
      }
      static buildRedirectUri() {
          const url = new URL(window.location.href);
          url.searchParams.delete('code');
          url.searchParams.delete('state');
          return url;
      }
      static async buildAuthorizeUrl(appId, state, codeChallenge, prompt = null) {
          const baseUrl = new URL(AuthApi.getAuthorizeUrl());
          const redirectUri = Utils.buildRedirectUri();
          const sdkVersion = Utils.sdkVersion;
          baseUrl.searchParams.set('client_id', appId);
          baseUrl.searchParams.set('redirect_uri', redirectUri.toString());
          baseUrl.searchParams.set('state', state);
          baseUrl.searchParams.set('code_challenge', codeChallenge);
          baseUrl.searchParams.set('code_challenge_method', 'S256');
          baseUrl.searchParams.set('response_type', 'code');
          baseUrl.searchParams.set('prefill[widgets]', '1');
          baseUrl.searchParams.set('prefill[current_sdk_version]', sdkVersion);
          if (prompt)
              baseUrl.searchParams.set('prompt', prompt);
          return baseUrl;
      }
      static buildLogoutUrl(url, token, redirectUri) {
          return `${url}/logout?token=${token}&redirect_uri=${redirectUri}`;
      }
      static isResponseSuccessful(response, bodyErrorCode = null) {
          return (response.status >= 200 && response.status <= 299 && (bodyErrorCode == null || bodyErrorCode === 0));
      }
      static isStateValid(url1, url2) {
          const state1 = url1.searchParams.get('state');
          const state2 = url2.searchParams.get('state');
          return (state1 !== null && state2 !== null
              && state1.trim() !== '' && state2.trim() !== ''
              && state1 === state2);
      }
      static async getCodeFromIframe(url) {
          return new Promise((resolve, reject) => {
              const iframe = document.createElement('iframe');
              iframe.name = this.iframeWindowName;
              iframe.style.display = 'none';
              iframe.onload = () => {
                  setTimeout(() => {
                      if (iframe.parentNode) {
                          iframe.remove();
                          reject(Error('Code is missing'));
                      }
                  }, 1000);
              };
              const messageListener = (event) => {
                  // Ignore messages from unknown origins
                  if (event.origin !== url.origin)
                      return;
                  const { type, payload } = event.data;
                  // Ignore messages with unknown type
                  if (type !== Utils.y8OAuthType)
                      return;
                  window.removeEventListener('message', messageListener);
                  iframe.remove();
                  const respUrl = new URL(payload.url);
                  if (!this.isStateValid(url, respUrl)) {
                      reject(Error('The states do not match'));
                      return;
                  }
                  const code = new URL(payload.url).searchParams.get('code');
                  (code != null) ? resolve(code) : reject(Error(`Code is missing in ${payload.url}`));
              };
              window.addEventListener('message', messageListener);
              iframe.src = url.toString();
              document.body.appendChild(iframe);
          });
      }
      static async openAuthPopup(authUrl) {
          return new Promise((resolve, reject) => {
              // Open the popup window
              const popup = window.open(authUrl, Utils.popupWindowName, Utils.getPopupWindowParams());
              if (!popup) {
                  reject(Error('Failed to open popup window.'));
                  return;
              }
              const messageListener = (event) => {
                  // Ignore messages from unknown origins
                  if (event.origin !== authUrl.origin)
                      return;
                  const { type, payload } = event.data;
                  if (type === Utils.y8OAuthType) {
                      window.removeEventListener('message', messageListener);
                      const code = new URL(payload.url).searchParams.get('code');
                      resolve(code);
                      popup.close();
                  }
              };
              window.addEventListener('message', messageListener);
              const interval = setInterval(() => {
                  if (popup.closed) {
                      clearInterval(interval);
                      window.removeEventListener('message', messageListener);
                      reject(Error('Popup was closed before completing the flow.'));
                  }
              }, 500);
          });
      }
      static getPopupWindowParams() {
          const width = 450;
          const height = 380;
          const left = (window.screen.width - width) / 2;
          const top = (window.screen.height - height) / 4;
          return `width=${width},height=${height},top=${top},left=${left}`;
      }
      static extractErrorMessage(rawMsg) {
          try {
              if (rawMsg['message'])
                  return rawMsg['message'];
              if (rawMsg['error_description'])
                  return rawMsg['error_description'];
              if (rawMsg['errors'])
                  return rawMsg['errors'].join(',');
              if (rawMsg['errormessage'])
                  return rawMsg['errormessage'];
          }
          catch (e) {
              console.log(e);
              return null;
          }
          return null;
      }
      static generateRandomString(length) {
          const array = new Uint32Array(length);
          window.crypto.getRandomValues(array);
          return Array.from(array, dec => ('0' + dec.toString(16)).slice(-2)).join('');
      }
      static async generateCodeChallenge(codeVerifier) {
          const hashed = await this.sha256(codeVerifier);
          return this.base64URLEncode(hashed);
      }
      static base64URLEncode(str) {
          const uint8Array = new Uint8Array(str);
          let binaryString = '';
          for (let i = 0; i < uint8Array.length; i++) {
              binaryString += String.fromCharCode(uint8Array[i]);
          }
          return btoa(binaryString)
              .replace(/\+/g, '-')
              .replace(/\//g, '_')
              .replace(/=+$/, '');
      }
      static async sha256(text) {
          const encoder = new TextEncoder();
          const data = encoder.encode(text);
          return await window.crypto.subtle.digest('SHA-256', data);
      }
      static async sha256Hex(text) {
          const hashBuffer = await this.sha256(text);
          const hashArray = Array.from(new Uint8Array(hashBuffer));
          return hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');
      }
  }
  function formatString(str, ...val) {
      for (let index = 0; index < val.length; index++) {
          str = str.replace(`{${index}}`, val[index]);
      }
      return str;
  }

  class AuthRepository {
      appId;
      apiService;
      storage;
      constructor(appId, apiService, localStorage) {
          this.appId = appId;
          this.apiService = apiService;
          this.storage = localStorage;
      }
      async loadToken(code, grantType, redirectUri, codeVerifier) {
          const token = await this.apiService.getToken(this.appId, code, grantType, redirectUri, codeVerifier);
          this.setToken(token);
          return token;
      }
      async loadUser() {
          const token = await this.getOrRefreshToken();
          if (!token)
              throw ("The token can't be null.");
          const user = await this.apiService.getUser(`Bearer ${token.access_token}`);
          this.setUser(user);
          return user;
      }
      async reloadUser() {
          const token = await this.getOrRefreshToken();
          if (!token)
              throw 'The token can\'t be null.';
          const user = await this.apiService.getUser(`Bearer ${token.access_token}`);
          this.setUser(user);
          return user;
      }
      setToken(token) {
          this.storage.setToken(token);
      }
      getToken() {
          return this.storage.getToken();
      }
      setUser(user) {
          this.storage.setUser(user);
      }
      getUser() {
          return this.storage.getUser();
      }
      clear() {
          this.storage.clear();
      }
      async refreshToken() {
          const token = this.getToken();
          if (!token)
              throw ("The token can't be null.");
          const refreshedToken = await this.apiService.refreshToken(this.appId, token.refresh_token);
          this.setToken(refreshedToken);
          return refreshedToken;
      }
      async getOrRefreshToken() {
          const token = this.getToken();
          if (token != null && AuthRepository.isTokenExpired(token))
              return await this.refreshToken();
          return token;
      }
      setLocale(lang) {
          const l = (Utils.supportedLanguages.indexOf(lang) > -1) ? lang : Utils.defaultLang;
          this.storage.setLocale(l);
      }
      getLocale() {
          return this.storage.getLocale() ?? Utils.defaultLang;
      }
      setState(state) {
          this.storage.setState(state);
      }
      getState() {
          return this.storage.getState();
      }
      setCodeVerifier(codeVerifier) {
          this.storage.setCodeVerifier(codeVerifier);
      }
      getCodeVerifier() {
          return this.storage.getCodeVerifier();
      }
      setOnLogin(onLogin) {
          this.storage.setOnLogin(onLogin);
      }
      isOnLogin() {
          return this.storage.isOnLogin();
      }
      static isTokenExpired(token) {
          const timestamp = Date.now() / 1000;
          return (timestamp + 10) > (token.created_at + token.expires_in);
      }
  }

  var AddInitState;
  (function (AddInitState) {
      AddInitState[AddInitState["Undefined"] = 0] = "Undefined";
      AddInitState[AddInitState["Initializing"] = 1] = "Initializing";
      AddInitState[AddInitState["Initialized"] = 2] = "Initialized";
  })(AddInitState || (AddInitState = {}));
  class Ad {
      repository;
      adConfig;
      addInitState = AddInitState.Undefined;
      get googleAdsWindow() {
          return window.adsbygoogle || [];
      }
      constructor(repository, adConfig) {
          this.adConfig = adConfig;
          this.repository = repository;
      }
      async initAd() {
          let error = null;
          if (!this.adConfig)
              throw "'adConfig can't be null'";
          if (this.addInitState == AddInitState.Initialized) {
              console.log("Ad is already initialized");
              return;
          }
          if (this.addInitState == AddInitState.Initializing) {
              console.log("Ad is initializing...");
              return;
          }
          this.addInitState = AddInitState.Initializing;
          try {
              await this.initAdInternal();
          }
          catch (e) {
              this.addInitState = AddInitState.Undefined;
              error = e;
          }
          if (error)
              throw error;
      }
      async initAdInternal() {
          const settings = await this.repository.getVideoAdSettings(this.adConfig.gameId);
          console.log(`Add provider: ${settings.ad_provider}`);
          switch (settings.ad_provider) {
              case 'ad_afp':
              case 'ad_sense':
                  await this.initAdSense(settings);
                  break;
              default:
                  throw 'Not implemented';
          }
      }
      async initAdSense(settings) {
          const frequency = settings.ad_timing ?? 180;
          const client = settings.afp_client ?? settings.ad_client;
          const host = settings.afp_host ?? settings.ad_host;
          const channel = settings.afp_channel ?? settings.ad_channel;
          const scriptElement = document.createElement('script');
          scriptElement.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
          scriptElement.async = true;
          scriptElement.setAttribute("type", "text/javascript");
          scriptElement.setAttribute('data-ad-frequency-hint', `${frequency}s`);
          if (client) {
              scriptElement.setAttribute('data-ad-client', client);
          }
          if (host) {
              scriptElement.setAttribute('data-ad-host', host);
          }
          if (channel) {
              scriptElement.setAttribute('data-ad-channel', channel);
          }
          if (this.adConfig.test ?? false) {
              console.log('Testing mode is enabled');
              scriptElement.setAttribute('data-adbreak-test', "on");
          }
          scriptElement.onload = () => {
              const adConfig = (arg) => this.googleAdsWindow.push(arg);
              adConfig({
                  preloadAdBreaks: this.adConfig.preloadAdBreaks ?? 'on',
                  sound: this.adConfig.sound ?? 'on',
                  onReady: () => {
                      this.addInitState = AddInitState.Initialized;
                      this.adConfig.onReady?.();
                  },
              });
          };
          document.head.appendChild(scriptElement);
      }
      async showAd(type, name, beforeAd, afterAd, beforeReward, adDismissed, adViewed, adBreakDone) {
          await this.initAd();
          const baseArgs = { type: type, name: name };
          const adBreakArgs = this.getAdBreakArgs(type, beforeAd, afterAd, beforeReward, adDismissed, adViewed, adBreakDone);
          const adBreak = (arg) => this.googleAdsWindow.push(arg);
          adBreak({ ...baseArgs, ...adBreakArgs });
      }
      getAdBreakArgs(type, beforeAd = null, afterAd = null, beforeReward = null, adDismissed = null, adViewed = null, adBreakDone = null) {
          switch (type) {
              case 'start':
                  return {
                      beforeAd: () => beforeAd?.(),
                      afterAd: () => afterAd?.(),
                      adBreakDone: (info) => adBreakDone?.(info),
                  };
              case 'reward':
                  return {
                      beforeAd: () => beforeAd?.(),
                      afterAd: () => afterAd?.(),
                      beforeReward: (showAdFn) => beforeReward?.(showAdFn),
                      adDismissed: () => adDismissed?.(),
                      adViewed: () => adViewed?.(),
                      adBreakDone: (info) => adBreakDone?.(info),
                  };
              default:
                  throw `Not implemented (type: ${type})`;
          }
      }
  }

  class Storage {
      STORAGE_VERIFIER_KEY = 'y8_sdk_storage_verifier_key';
      STORAGE_STATE_KEY = 'y8_sdk_storage_state_key';
      STORAGE_LANG_KEY = 'y8_sdk_storage_lang_key';
      STORAGE_ON_LOGIN_KEY = 'y8_sdk_storage_on_login_key';
      token = null;
      user = null;
      setCodeVerifier(codeVerifier) {
          window.sessionStorage.setItem(this.STORAGE_VERIFIER_KEY, codeVerifier);
      }
      getCodeVerifier() {
          return window.sessionStorage.getItem(this.STORAGE_VERIFIER_KEY);
      }
      setState(state) {
          window.sessionStorage.setItem(this.STORAGE_STATE_KEY, state);
      }
      getState() {
          return window.sessionStorage.getItem(this.STORAGE_STATE_KEY);
      }
      setLocale(lang) {
          window.sessionStorage.setItem(this.STORAGE_LANG_KEY, lang);
      }
      getLocale() {
          return window.sessionStorage.getItem(this.STORAGE_LANG_KEY);
      }
      setToken(token) {
          this.token = token;
      }
      getToken() {
          return this.token;
      }
      removeToken() {
          this.token = null;
      }
      setUser(user) {
          this.user = user;
      }
      getUser() {
          return this.user;
      }
      removeUser() {
          this.user = null;
      }
      setOnLogin(onLogin) {
          window.sessionStorage.setItem(this.STORAGE_ON_LOGIN_KEY, onLogin ? '1' : '0');
      }
      isOnLogin() {
          const isOnLoginStr = window.sessionStorage.getItem(this.STORAGE_ON_LOGIN_KEY);
          const isOnLoginInt = parseInt(isOnLoginStr ?? '');
          if (isOnLoginInt)
              return isOnLoginInt > 0;
          return false;
      }
      clear() {
          window.sessionStorage.clear();
          this.removeToken();
          this.removeUser();
      }
  }

  class LeaderboardRepository {
      appId;
      api;
      appSession = null;
      constructor(appId, apiService) {
          this.appId = appId;
          this.api = apiService;
      }
      async getAppSession() {
          if (this.appSession == null) {
              this.appSession = await this.api.getAppSession(this.appId);
          }
          return this.appSession;
      }
      async getLeaderboards() {
          return await this.api.getLeaderboards(this.appId);
      }
      async getLeaderboardScores(table, page, perPage, mode, highest, useMilli) {
          return await this.api.getLeaderboardScores(this.appId, table, page, perPage, mode, highest, useMilli);
      }
      async saveLeaderboardScore(authToken, table, points, allowDuplicates, highest, playerId, playerName) {
          const appSession = await this.getAppSession();
          await this.api.saveLeaderboardScore(this.appId, authToken, appSession, table, points, allowDuplicates, highest, playerId, playerName);
      }
  }

  class LeaderboardApi {
      _baseUrl = 'https://playtomic.y8.com/v1';
      async generateHash(data, appSession) {
          return (await Utils.sha256Hex(data + appSession)).substring(0, 20);
      }
      async getAppSession(appid) {
          const body = JSON.stringify({
              'appid': appid,
              'section': 'init',
              'action': 'start'
          });
          const settings = {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain' },
              body: body,
          };
          const response = await fetch(this._baseUrl, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
          return responseData.appsession;
      }
      async getLeaderboards(appid) {
          const body = JSON.stringify({
              'appid': appid,
              'section': 'leaderboards',
              'action': 'tables'
          });
          const settings = {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain' },
              body: body,
          };
          const response = await fetch(this._baseUrl, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
          return responseData.tables;
      }
      async getLeaderboardScores(appid, table, page, perPage, mode, highest, useMilli) {
          const body = JSON.stringify({
              'appid': appid,
              'section': 'leaderboards',
              'action': 'list',
              'table': table,
              'page': page,
              'perpage': perPage,
              'mode': mode,
              'highest': highest,
              'useMilli': useMilli,
          });
          const settings = {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain' },
              body: body,
          };
          const response = await fetch(this._baseUrl, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
          return {
              page: page,
              perPage: perPage,
              totalPages: Math.ceil(responseData.numscores / perPage),
              items: responseData.scores,
          };
      }
      async saveLeaderboardScore(appId, authToken, appSession, table, points, allowDuplicates, highest, playerId, playerName) {
          const headers = {
              'Content-Type': 'text/plain',
              'Authorization': authToken,
          };
          const body = JSON.stringify({
              'appid': appId,
              'section': 'leaderboards',
              'action': 'save',
              'table': table,
              'points': points,
              'allowduplicates': allowDuplicates,
              'highest': highest,
              'playerid': playerId,
              'playername': playerName,
          });
          const settings = {
              method: 'POST',
              headers: headers,
              body: body,
          };
          const hash = await this.generateHash(body, appSession);
          const url = new URL(this._baseUrl);
          url.searchParams.set('hash', hash);
          const response = await fetch(url, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
      }
  }

  class AdRepository {
      apiService;
      constructor(apiService) {
          this.apiService = apiService;
      }
      async getVideoAdSettings(itemId) {
          return await this.apiService.getVideoAdSettings(itemId);
      }
  }

  class AdApi {
      _baseUrl = 'https://www.y8.com/';
      _videoAdSettingsEndpoint = 'api/v2/items/{0}/video_ad_settings';
      async getVideoAdSettings(itemId) {
          const url = formatString(this._baseUrl + this._videoAdSettingsEndpoint, itemId);
          // 'Accept': 'application/json',
          //     'Content-Type': 'application/json',
          const headers = {
              'X-Requested-With': 'XMLHttpRequest',
          };
          const settings = {
              method: 'GET',
              headers: headers,
          };
          const response = await fetch(url, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response))
              throw Utils.extractErrorMessage(responseData);
          return responseData;
      }
  }

  class AchievementsRepository {
      appId;
      api;
      constructor(appId, apiService) {
          this.appId = appId;
          this.api = apiService;
      }
      async getAchievements() {
          return await this.api.getAchievements(this.appId);
      }
      async awardAchievement(authToken, appSession, playerId, playerName, achievement, achievementKey, overwrite, allowDuplicates) {
          await this.api.awardAchievement(authToken, this.appId, appSession, playerId, playerName, achievement, achievementKey, overwrite, allowDuplicates);
      }
  }

  class AchievementsApi {
      _baseUrl = 'https://playtomic.y8.com/v1';
      async getAchievements(appid) {
          const body = JSON.stringify({
              'appid': appid,
              'section': 'achievements',
              'action': 'list'
          });
          const settings = {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain' },
              body: body,
          };
          const response = await fetch(this._baseUrl, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
          return responseData.achievements;
      }
      async awardAchievement(authToken, appId, appSession, playerId, playerName, achievement, achievementKey, overwrite, allowDuplicates) {
          const headers = {
              'Content-Type': 'text/plain',
              'Authorization': authToken,
          };
          const body = JSON.stringify({
              'appid': appId,
              'section': 'achievements',
              'action': 'save',
              'playerid': playerId,
              'playername': playerName,
              'achievement': achievement,
              'achievementkey': achievementKey,
              'overwrite': overwrite,
              'allowduplicates': allowDuplicates,
          });
          const settings = {
              method: 'POST',
              headers: headers,
              body: body,
          };
          const hash = (await Utils.sha256Hex(body + appSession)).substring(0, 20);
          const url = new URL(this._baseUrl);
          url.searchParams.set('hash', hash);
          const response = await fetch(url, settings);
          const responseData = await response.json();
          if (!Utils.isResponseSuccessful(response, responseData?.errorcode))
              throw Utils.extractErrorMessage(responseData);
      }
  }

  class Y8Sdk {
      static instance;
      static authError = "auth_error";
      authCallback;
      onAuthSuccessPending;
      onAuthErrorPending;
      config;
      repository;
      lbRepository;
      achievementsRepository;
      ad;
      static getInstance() {
          if (!Y8Sdk.instance)
              Y8Sdk.instance = new Y8Sdk();
          return Y8Sdk.instance;
      }
      async init(appConfig, adConfig) {
          if (!appConfig.hasOwnProperty('appId'))
              appConfig.appId = "";
          if (!appConfig.hasOwnProperty('autoLogin'))
              appConfig.autoLogin = true;
          this.config = appConfig;
          this.repository = new AuthRepository(this.config.appId, new AuthApi(), new Storage());
          this.lbRepository = new LeaderboardRepository(this.config.appId, new LeaderboardApi());
          this.achievementsRepository = new AchievementsRepository(this.config.appId, new AchievementsApi());
          this.ad = new Ad(new AdRepository(new AdApi()), adConfig);
          this.ad.initAd().catch((e) => console.log('Ad script init error: ' + e));
          if (window.name === Utils.iframeWindowName)
              return;
          const user = this.getUser();
          if (!user) {
              const baseUrl = new URL(window.location.href);
              const codeValue = baseUrl.searchParams.get('code');
              if (codeValue) {
                  baseUrl.searchParams.delete('code');
                  window.history.replaceState(null, "", baseUrl);
                  await this.proceedAuth(codeValue);
              }
              else {
                  if (this.config.autoLogin) {
                      await this.autoLoginInternal();
                  }
                  else {
                      this.onAuthSuccess(user);
                  }
              }
          }
          else {
              this.onAuthSuccess(user);
          }
      }
      onAuth(authCallback) {
          this.authCallback = authCallback;
          if (this.onAuthSuccessPending != null) {
              this.authCallback(this.onAuthSuccessPending, null);
              this.onAuthSuccessPending = null;
              this.onAuthErrorPending = null;
          }
          if (this.onAuthErrorPending != null) {
              this.authCallback(null, this.onAuthErrorPending);
              this.onAuthSuccessPending = null;
              this.onAuthErrorPending = null;
          }
      }
      async loginInternal() {
          this.repository.setOnLogin(true);
          try {
              const iframeAuthUrl = await this.buildAuthorizeUrl('none');
              const code = await Utils.getCodeFromIframe(iframeAuthUrl);
              await this.proceedAuth(code);
              return Promise.resolve();
          }
          catch (e) {
              console.error(e);
          }
          try {
              const popupAuthUrl = await this.buildAuthorizeUrl();
              const code = await Utils.openAuthPopup(popupAuthUrl);
              await this.proceedAuth(code);
          }
          catch (e) {
              this.onAuthError(e);
          }
      }
      async buildAuthorizeUrl(prompt = null) {
          this.repository?.setState(Utils.generateRandomString(32));
          this.repository?.setCodeVerifier(Utils.generateRandomString(64));
          const state = this.repository?.getState();
          const codeChallenge = await Utils.generateCodeChallenge(this.repository?.getCodeVerifier());
          return Utils.buildAuthorizeUrl(this.config.appId, state, codeChallenge, prompt);
      }
      async autoLoginInternal() {
          this.repository.setOnLogin(true);
          const authUrl = await this.buildAuthorizeUrl('none');
          try {
              const code = await Utils.getCodeFromIframe(authUrl);
              await this.proceedAuth(code);
          }
          catch (e) {
              console.error(e);
              this.onAuthSuccess(null);
          }
      }
      async proceedAuth(code) {
          const redirectUri = Utils.buildRedirectUri();
          const codeVerifier = this.repository.getCodeVerifier() ?? '';
          try {
              await this.repository.loadToken(code, 'authorization_code', redirectUri.toString(), codeVerifier);
              const user = await this.repository.loadUser();
              this.onAuthSuccess(user);
          }
          catch (e) {
              this.repository?.clear();
              this.onAuthError({ code: Y8Sdk.authError, message: e });
          }
          finally {
              this.repository?.setState('');
              this.repository?.setCodeVerifier('');
          }
      }
      onAuthSuccess(user) {
          this.repository.setOnLogin(false);
          this.onAuthSuccessPending = user;
          this.onAuthErrorPending = null;
          if (this.authCallback)
              this.authCallback(user, null);
      }
      onAuthError(error) {
          this.repository.setOnLogin(false);
          this.onAuthErrorPending = error;
          this.onAuthSuccessPending = null;
          if (this.authCallback)
              this.authCallback(null, error);
      }
      isLoginGoing() {
          return this.repository.isOnLogin();
      }
      async login(lang = Utils.defaultLang) {
          this.repository.setLocale(lang);
          await this.loginInternal();
      }
      async signup() {
          this.repository.setLocale(Utils.defaultLang);
          await this.loginInternal();
      }
      logout() {
          this.repository.clear();
          if (this.authCallback)
              this.authCallback(null, null);
      }
      getUser() {
          return this.repository.getUser();
      }
      async reloadUser() {
          const user = await this.repository.reloadUser();
          if (this.authCallback)
              this.authCallback(user, null);
          return user;
      }
      getToken() {
          return this.repository.getToken();
      }
      async refreshToken() {
          return this.repository.refreshToken();
      }
      async showAd({ type = "start", name = "start-game", beforeAd = null, afterAd = null, beforeReward = null, adDismissed = null, adViewed = null, adBreakDone = null }) {
          return await this.ad.showAd(type, name, beforeAd, afterAd, beforeReward, adDismissed, adViewed, adBreakDone);
      }
      async getLeaderboards() {
          return await this.lbRepository.getLeaderboards();
      }
      async getLeaderboardScores(table, page, perPage, mode = 'alltime', highest = true, useMilli = false) {
          return await this.lbRepository.getLeaderboardScores(table, page, perPage, mode, highest, useMilli);
      }
      async saveLeaderboardScore(table, points, allowDuplicates = false, highest = true, playerName = null) {
          const token = this.repository.getToken();
          if (!token)
              throw ("The token can't be null.");
          const user = this.repository.getUser();
          const userId = user.pid;
          const nickname = user.nickname;
          const authToken = `Bearer ${token.access_token}`;
          await this.lbRepository.saveLeaderboardScore(authToken, table, points, allowDuplicates, highest, userId, playerName ? playerName : nickname);
      }
      async getAchievements() {
          return await this.achievementsRepository.getAchievements();
      }
      async awardAchievement(achievement, achievementKey, overwrite = false, allowDuplicates = false) {
          const token = this.repository.getToken();
          if (!token)
              throw ("The token can't be null.");
          const user = this.repository.getUser();
          const userId = user.pid;
          const nickname = user.nickname;
          const authToken = `Bearer ${token.access_token}`;
          const appSession = await this.lbRepository.getAppSession();
          await this.achievementsRepository.awardAchievement(authToken, appSession, userId, nickname, achievement, achievementKey, overwrite, allowDuplicates);
      }
  }

  function sdk() {
      return Y8Sdk.getInstance();
  }

  exports.sdk = sdk;

}));
