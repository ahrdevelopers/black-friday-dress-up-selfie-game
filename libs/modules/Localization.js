var Modules;
(function (Modules) {
    class Localization extends Quack.Module {
        constructor(game, gameConfigJson) {
            super(game);
            this.failedRequest = 0;
            this.allowedFails = 5;
            this.languageStandard = "";
            this.language = "";
            this.languageFromMap = "";
            this.loadJson = (url, callback) => {
                // return;
                var request = new XMLHttpRequest();
                request.onreadystatechange = () => {
                    this.failedRequest = 0;
                    if (request.readyState == 4 && request.status == 200) {
                        callback(JSON.parse(request.responseText));
                    }
                };
                request.onerror = () => {
                    this.failedRequest++;
                    if (this.failedRequest < this.allowedFails)
                        this.game.timer.add(400, this.loadJson, 0, url, callback);
                };
                request.open("GET", url, true);
                request.send();
            };
            this.onLanguageMapLoaded = (responseJson) => {
                Localization.languageStandards = responseJson;
                if (Localization.gameLanguage != "") {
                    this.loadTranslation();
                    return;
                }
                for (var i = 0; i < this.languages.length; i++) {
                    const languageName = this.languages[i];
                    var languageObj = Object.getOwnPropertyDescriptor(responseJson, languageName);
                    if (languageObj != null) {
                        if (languageObj.value.standards.indexOf(this.languageStandard) != -1) {
                            this.language = languageName;
                            Localization.gameLanguage = this.language;
                            Localization.isRTL = languageObj.value.isRTL == 1;
                            this.log("Found language " + this.language + " for standard " + this.languageStandard + "!");
                            this.loadTranslation();
                            return;
                        }
                    }
                }
                this.language = "English";
                Localization.gameLanguage = this.language;
                this.log("No language found so it was set to default : English!");
                this.loadTranslation();
            };
            this.onTranslationLoaded = (responseJson) => {
                const translatedObject = responseJson;
                var props = Object.getOwnPropertyNames(translatedObject);
                for (var i = 0; i < props.length; i++) {
                    var prop = translatedObject[props[i]];
                    for (var j = 0; j < prop.length; j++) {
                        const element = prop[j];
                        Localization.translationMap.set(element.zone, element.translation);
                    }
                    Localization.languagesMap.set(props[i], Localization.translationMap);
                    Localization.translationMap = new Map();
                }
                Localization.languageLoaded = true;
                console.log("%cLoaded translation for language " + this.language + "!", "color:#00008B");
                Localization.initialLanguage = Localization.gameLanguage;
                this.setLanguage(Localization.gameLanguage);
            };
            this.recievedJson = gameConfigJson;
            this.game = game;
            Localization.instance = this;
            this.events = game.worldEvents;
            this.languages = this.recievedJson.languages;
            this.findLanguage();
            this.onLanguageMapLoaded(window.data.languageMapping)
            // this.loadJson("//gamesglue.com/game_core/v1.0/languageMapping.json", this.onLanguageMapLoaded);
            // this.loadJson("//cms.ideastudios.ro/JSONS/languageMapping.json", this.onLanguageMapLoaded);
        }
        init() {
        }
        loadAssets() {
        }
        loadTranslation() {
            var gid = this.recievedJson.id;
            // this.log("Trying to load translation for " + this.language + "!" + "//cms.ideastudios.ro/JSONS/" + gid + "/languagePacks/all.json");
            // this.loadJson("//cms.ideastudios.ro/JSONS/" + gid + "/languagePacks/all.json", this.onTranslationLoaded);
            this.onTranslationLoaded(receivedJson.translations)
        }
        setLanguage(language) {
            Localization.gameLanguage = language;
            Localization.translationMap = Localization.languagesMap.get(language);
            if (typeof Localization.translationMap == "undefined" || Localization.translationMap == null)
                Localization.translationMap = new Map();
            Localization.isRTL = Localization.languageStandards[language].rtl == 1;
            Localization.addSpaces = Localization.languageStandards[language].addSpaces == 1;
            this.events.throwEvent("LANGUAGE_CHANGED");
        }
        findLanguage() {
            if (typeof (this.recievedJson.publishers[0].force_language) == "undefined" || this.recievedJson.publishers[0].force_language == "") {
                if (typeof (navigator.language) != "undefined") {
                    this.languageStandard = navigator.language.toLowerCase().split("-")[0];
                }
                else
                    this.languageStandard = navigator.userLanguage.toLowerCase();
                var paramLanguage = this.getParamLanguage();
                if (paramLanguage != "") {
                    this.language = paramLanguage;
                    this.languageStandard = "";
                }
                else
                    this.log("Found language standard " + this.languageStandard + "!");
            }
            else {
                this.language = this.recievedJson.publishers[0].force_language;
                var paramLanguage = this.getParamLanguage();
                if (paramLanguage != "") {
                    this.language = paramLanguage;
                    this.languageStandard = "";
                }
                this.log("Forced language " + this.language + " from config!");
            }
            Localization.gameLanguage = this.language;
        }
        log(message) {
        }
        static log(message) {
        }
        static getTranslation(zone) {
            var trans = Localization.translationMap.get(zone);
            if (trans == null) {
                trans = "";
                this.log("No translation found for zone " + zone + "!");
            }
            else
                this.log("Translation for zone " + zone + " is " + trans);
            return trans;
        }
        getParamLanguage() {
            var params_from_url = window.location.href.split("?");
            var allParams;
            if (params_from_url.length > 1) {
                allParams = params_from_url[1].split('&');
                for (var i = 0; i < allParams.length; i++) {
                    if (allParams[i].split('=')[0] == 'language')
                        return allParams[i].split('=')[1];
                }
            }
            return "";
        }
    }
    Localization.LANGUAGE_CHANGED = "LANGUAGE_CHANGED";
    Localization.gameLanguage = "";
    Localization.languagesMap = new Map();
    Localization.cachedFields = new Map();
    Localization.translationMap = new Map();
    Localization.languageLoaded = false;
    Localization.isRTL = false;
    Localization.addSpaces = false;
    Localization.initialLanguage = "";
    Modules.Localization = Localization;
})(Modules || (Modules = {}));
//# sourceMappingURL=Localization.js.map