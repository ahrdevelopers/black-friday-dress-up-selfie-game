var Modules;
(function (Modules) {
    class MonetizationManager extends Quack.Module {
        constructor(game) {
            super(game);
            this.onAdComplete = () => {
            };
            this.onRewardClosed = (shouldGetReward) => {
             
                this.events.throwEvent(MonetizationManager.AD_COMPLETE, shouldGetReward);
            };
            this.events = game.worldEvents;
            MonetizationManager.instance = this;
            if (typeof (IS_api) != 'undefined')
                IS_api.initAds();
            if (typeof (IS_api) != 'undefined')
                IS_api.initIAP();
            window.rewardClosed = this.onRewardClosed;
        }
        showAd(zone, rewarded = false) {
            IS_api.showAd(zone, rewarded, this.onAdComplete);
        }
    }
    MonetizationManager.AD_COMPLETE = "AD_COMPLETE";
    Modules.MonetizationManager = MonetizationManager;
})(Modules || (Modules = {}));
//# sourceMappingURL=Monetization.js.map