(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/timer/timer"],{

/***/ 37:
/*!************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/main.js?{"page":"pages%2Ftimer%2Ftimer"} ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 30);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _timer = _interopRequireDefault(__webpack_require__(/*! ./pages/timer/timer.vue */ 38));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_timer.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 38:
/*!*****************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./timer.vue?vue&type=template&id=60121692& */ 39);
/* harmony import */ var _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./timer.vue?vue&type=script&lang=js& */ 41);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./timer.vue?vue&type=style&index=0&lang=css& */ 43);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs





/* normalize component */

var component = Object(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["render"],
  _timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/timer/timer.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 39:
/*!************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=template&id=60121692& ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=template&id=60121692& */ 40);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 40:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=template&id=60121692& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.segments.length
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 41:
/*!******************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=script&lang=js& */ 42);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 42:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

var CYCLES = [30, 60, 90];

/* 大周期对应的可选每段时长 */
var PRESETS_BY_CYCLE = {
  30: [5, 10, 15],
  60: [10, 20, 30],
  90: [10, 15, 30]
};
function presetsFor(cycleMin) {
  var mins = PRESETS_BY_CYCLE[cycleMin] || [10, 20, 30];
  return mins.map(function (m) {
    return {
      min: m,
      label: m + ' 分钟'
    };
  });
}

/* 各大周期的默认每段时长 */
var DEFAULT_MIN_BY_CYCLE = {
  30: 5,
  60: 10,
  90: 15
};
var MOODS = [{
  key: 'happy',
  label: '高兴'
}, {
  key: 'calm',
  label: '平静'
}, {
  key: 'anxious',
  label: '焦躁'
}];
var DEFAULT_CYCLE = 60;
function pad(n) {
  return n < 10 ? '0' + n : String(n);
}
function formatTime(totalSeconds) {
  var m = Math.floor(totalSeconds / 60);
  var s = totalSeconds % 60;
  return pad(m) + ':' + pad(s);
}
var _default = {
  data: function data() {
    var initPresets = presetsFor(DEFAULT_CYCLE);
    var initMin = DEFAULT_MIN_BY_CYCLE[DEFAULT_CYCLE];
    return {
      presets: initPresets,
      cycles: CYCLES,
      moods: MOODS,
      cycleMin: DEFAULT_CYCLE,
      durationMin: initMin,
      blockCount: DEFAULT_CYCLE / initMin,
      plan: [],
      lastBlockMin: initMin,
      footText: '',
      remaining: initMin * 60,
      timeText: formatTime(initMin * 60),
      running: false,
      stateText: '轻触开始',
      btnText: '开始',
      segs: [],
      segments: [],
      doneMinutes: 0,
      stat: {
        happy: 0,
        calm: 0,
        anxious: 0
      },
      currentProgress: 0,
      showMood: false,
      moodStage: 1,
      moodStageMin: initMin
    };
  },
  onLoad: function onLoad() {
    this.duration = this.durationMin * 60; // 当前段的时长（秒）
    this.endAt = 0;
    this.timer = null;
    this.ctx = null;
    this.size = {
      w: 0,
      h: 0
    };
    this.bellStart = null;
    this.bellEnd = null;
    this.initBells();
    this.buildPlan();
    this.buildSegs();
    this.enterBlock(false);
    this.stateText = '轻触开始';
  },
  onReady: function onReady() {
    this.initCanvas();
  },
  onShow: function onShow() {
    if (!this.running) {
      this.draw(this.currentRatio());
      return;
    }
    if (this.endAt - Date.now() <= 0) {
      this.onBlockDone();
      return;
    }
    this.startTimer();
    this.update();
  },
  onHide: function onHide() {
    this.stopTimer();
    // 后台时不保持常亮，交还系统省电策略
    this.releaseKeepScreenOn();
  },
  onUnload: function onUnload() {
    this.stopTimer();
    this.releaseKeepScreenOn();
    this.destroyBells();
  },
  methods: {
    /* ---------- 钟声 ---------- */
    // 开始=单声清亮，结束=两声沉厚；音频由脚本合成的磬声
    initBells: function initBells() {
      if (this.bellStart) return;
      try {
        this.bellStart = uni.createInnerAudioContext();
        this.bellStart.src = '/static/bell-start.wav';
        this.bellStart.obeyMuteSwitch = false;
        this.bellEnd = uni.createInnerAudioContext();
        this.bellEnd.src = '/static/bell-end.wav';
        this.bellEnd.obeyMuteSwitch = false;
      } catch (e) {}
    },
    playBell: function playBell(which) {
      var bell = which === 'end' ? this.bellEnd : this.bellStart;
      if (!bell) return;
      try {
        bell.stop();
        bell.play();
      } catch (e) {}
    },
    destroyBells: function destroyBells() {
      try {
        if (this.bellStart) this.bellStart.destroy();
        if (this.bellEnd) this.bellEnd.destroy();
      } catch (e) {}
      this.bellStart = null;
      this.bellEnd = null;
    },
    /* ---------- 常亮控制 ---------- */
    // 计时运行期间保持屏幕常亮：小程序用 uni.setKeepScreenOn，App 端用 plus.screen
    keepScreenOn: function keepScreenOn() {
      if (this._keepOn) return;
      this._keepOn = true;
      uni.setKeepScreenOn && uni.setKeepScreenOn({
        keepScreenOn: true
      });
    },
    releaseKeepScreenOn: function releaseKeepScreenOn() {
      if (!this._keepOn) return;
      this._keepOn = false;
      uni.setKeepScreenOn && uni.setKeepScreenOn({
        keepScreenOn: false
      });
    },
    /* ---------- 周期与段计划 ---------- */buildPlan: function buildPlan() {
      var list = [];
      var left = this.cycleMin;
      while (left > 0 && list.length < 60) {
        var m = Math.min(this.durationMin, left);
        list.push(m);
        left -= m;
      }
      this.plan = list;
      this.blockCount = list.length;
      this.lastBlockMin = list[list.length - 1];
      this.footText = this.lastBlockMin === this.durationMin ? '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin + ' 分钟' : '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin + ' 分钟（末段 ' + this.lastBlockMin + ' 分钟）';
    },
    buildSegs: function buildSegs() {
      var count = this.blockCount;
      var done = this.segments.length;
      var list = [];
      for (var i = 0; i < count; i++) {
        if (i < done) {
          list.push({
            status: 'done',
            mood: this.segments[i].mood,
            min: this.plan[i]
          });
        } else if (i === done) {
          list.push({
            status: 'current',
            mood: '',
            min: this.plan[i]
          });
        } else {
          list.push({
            status: 'idle',
            mood: '',
            min: this.plan[i]
          });
        }
      }
      var stat = {
        happy: 0,
        calm: 0,
        anxious: 0
      };
      var doneMinutes = 0;
      this.segments.forEach(function (item) {
        doneMinutes += item.min;
        stat[item.mood] = (stat[item.mood] || 0) + 1;
      });
      this.segs = list;
      this.doneMinutes = doneMinutes;
      this.stat = stat;
    },
    stageLabel: function stageLabel(suffix) {
      var idx = Math.min(this.segments.length + 1, this.blockCount);
      return '第 ' + idx + ' / ' + this.blockCount + ' 段 · ' + suffix;
    },
    /** 进入第 segments.length 段；autoStart 为 true 时立即开始 */enterBlock: function enterBlock(autoStart) {
      var idx = this.segments.length;
      if (idx >= this.blockCount) return;
      var secs = this.plan[idx] * 60;
      this.duration = secs;
      this.remaining = secs;
      this.timeText = formatTime(secs);
      this.currentProgress = 0;
      this.stateText = '轻触开始';
      this.btnText = '开始';
      this.buildSegs();
      this.draw(1);
      if (autoStart) this.start();
    },
    /* ---------- 绘制 ---------- */initCanvas: function initCanvas() {
      var _this = this;
      var query = uni.createSelectorQuery().in(this);
      query.select('#dial').fields({
        node: true,
        size: true
      }).exec(function (res) {
        var item = res && res[0];
        if (!item || !item.node) return;
        var info = uni.getSystemInfoSync();
        var dpr = info.pixelRatio || 2;
        var node = item.node;
        node.width = item.width * dpr;
        node.height = item.height * dpr;
        var ctx = node.getContext('2d');
        ctx.scale(dpr, dpr);
        _this.ctx = ctx;
        _this.size = {
          w: item.width,
          h: item.height
        };
        _this.draw(_this.currentRatio());
      });
    },
    currentRatio: function currentRatio() {
      if (!this.duration) return 0;
      if (this.running && this.endAt) {
        return Math.max(0, Math.min(1, (this.endAt - Date.now()) / (this.duration * 1000)));
      }
      return Math.max(0, Math.min(1, this.remaining / this.duration));
    },
    draw: function draw(ratio) {
      var ctx = this.ctx;
      if (!ctx) return;
      var w = this.size.w;
      var h = this.size.h;
      if (!w || !h) return;
      var cx = w / 2;
      var cy = h / 2;
      var lineWidth = Math.max(8, Math.min(w, h) * 0.048);
      var radius = Math.min(w, h) / 2 - lineWidth / 2 - 4;
      ctx.clearRect(0, 0, w, h);

      // 轨道
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#EFE7DA';
      ctx.stroke();
      var r = Math.max(0, Math.min(1, ratio));
      if (r <= 0.001) return;

      // 剩余时间弧（顶部起点顺时针）
      var start = -Math.PI / 2;
      var end = start + Math.PI * 2 * r;
      var grad = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, h);
      if (r > 0.2) {
        grad.addColorStop(0, '#D3A37E');
        grad.addColorStop(1, '#B67853');
      } else {
        grad.addColorStop(0, '#E8C9A8');
        grad.addColorStop(1, '#C77F4E');
      }
      ctx.beginPath();
      ctx.arc(cx, cy, radius, start, end);
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = grad;
      ctx.stroke();
    },
    /* ---------- 计时 ---------- */startTimer: function startTimer() {
      var _this2 = this;
      this.stopTimer();
      this.timer = setInterval(function () {
        return _this2.update();
      }, 100);
    },
    stopTimer: function stopTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    update: function update() {
      if (!this.running) return;
      var leftMs = this.endAt - Date.now();
      if (leftMs <= 0) {
        this.onBlockDone();
        return;
      }
      var ratio = leftMs / (this.duration * 1000);
      var left = Math.ceil(leftMs / 1000);
      this.draw(ratio);
      var progress = Math.round((1 - ratio) * 100);
      if (progress !== this.currentProgress) this.currentProgress = progress;
      if (left !== this.remaining) {
        this.remaining = left;
        this.timeText = formatTime(left);
      }
    },
    onToggle: function onToggle() {
      if (this.showMood) return;
      if (this.running) {
        this.pause();
      } else {
        this.start();
      }
    },
    start: function start() {
      if (this.showMood) return;
      var remaining = this.remaining;
      if (remaining <= 0) remaining = this.duration;
      // 新段起跑才敲钟；暂停后续跑不重复响
      if (remaining >= this.duration) this.playBell('start');
      this.endAt = Date.now() + remaining * 1000;
      this.running = true;
      this.remaining = remaining;
      this.timeText = formatTime(remaining);
      this.stateText = this.stageLabel('专注中');
      this.btnText = '暂停';
      this.keepScreenOn();
      this.startTimer();
      this.draw(remaining / this.duration);
    },
    pause: function pause() {
      if (!this.running) return;
      var left = Math.max(0, Math.ceil((this.endAt - Date.now()) / 1000));
      this.stopTimer();
      this.running = false;
      this.remaining = left;
      this.timeText = formatTime(left);
      this.stateText = this.stageLabel('已暂停');
      this.btnText = '继续';
      this.releaseKeepScreenOn();
      this.draw(left / this.duration);
      this.currentProgress = Math.round((1 - left / this.duration) * 100);
    },
    /* ---------- 单段完成 ---------- */onBlockDone: function onBlockDone() {
      this.stopTimer();
      this.endAt = 0;
      this.running = false;
      this.remaining = 0;
      this.timeText = '00:00';
      this.currentProgress = 100;
      this.stateText = '本段完成';
      this.btnText = '开始';
      this.draw(0);
      uni.vibrateLong({});
      this.playBell('end');
      this.releaseKeepScreenOn();
      this.moodStage = this.segments.length + 1;
      this.moodStageMin = this.plan[this.segments.length] || this.durationMin;
      this.showMood = true;
    },
    chooseMood: function chooseMood(key) {
      var idx = this.segments.length;
      var blockMin = this.plan[idx] || this.durationMin;
      this.segments = this.segments.concat([{
        min: blockMin,
        mood: key,
        at: Date.now()
      }]);
      this.showMood = false;
      this.currentProgress = 0;
      this.buildSegs();
      if (this.segments.length >= this.blockCount) {
        this.cycleComplete();
        return;
      }
      this.enterBlock(true);
    },
    cycleComplete: function cycleComplete() {
      var _this3 = this;
      var stat = {
        happy: 0,
        calm: 0,
        anxious: 0
      };
      this.segments.forEach(function (item) {
        stat[item.mood] = (stat[item.mood] || 0) + 1;
      });
      uni.vibrateLong({});
      uni.showModal({
        title: '完整周期完成',
        content: '共 ' + this.blockCount + ' 段、' + this.cycleMin + ' 分钟\n高兴 ' + stat.happy + ' · 平静 ' + stat.calm + ' · 焦躁 ' + stat.anxious,
        showCancel: false,
        confirmText: '再练一轮',
        confirmColor: '#B67853',
        success: function success() {
          _this3.doReset();
        }
      });
    },
    /* ---------- 操作 ---------- */onReset: function onReset() {
      var _this4 = this;
      if (this.segments.length === 0) {
        this.doReset();
        return;
      }
      uni.showModal({
        title: '重开本轮？',
        content: '已完成的 ' + this.segments.length + ' 段心情记录会被清空',
        confirmText: '重开',
        confirmColor: '#B67853',
        success: function success(res) {
          if (res.confirm) _this4.doReset();
        }
      });
    },
    doReset: function doReset() {
      this.stopTimer();
      this.endAt = 0;
      this.segments = [];
      this.showMood = false;
      this.moodStage = 1;
      this.currentProgress = 0;
      this.running = false;
      this.buildPlan();
      this.buildSegs();
      this.enterBlock(false);
    },
    onPickPreset: function onPickPreset(min) {
      if (this.running || this.showMood) {
        uni.showToast({
          title: '请先暂停计时',
          icon: 'none'
        });
        return;
      }
      if (this.segments.length > 0) {
        uni.showToast({
          title: '本轮进行中，请先重开',
          icon: 'none'
        });
        return;
      }
      min = Number(min);
      if (!min) return;
      var ok = this.presets.some(function (p) {
        return p.min === min;
      });
      if (!ok) return;
      this.durationMin = min;
      this.buildPlan();
      this.buildSegs();
      this.enterBlock(false);
    },
    onPickCycle: function onPickCycle(min) {
      var _this5 = this;
      if (this.running || this.showMood) {
        uni.showToast({
          title: '请先暂停计时',
          icon: 'none'
        });
        return;
      }
      if (this.segments.length > 0) {
        uni.showToast({
          title: '本轮进行中，请先重开',
          icon: 'none'
        });
        return;
      }
      min = Number(min);
      if (!min || min === this.cycleMin) return;
      this.cycleMin = min;
      // 每段选项随大周期切换；原时长若不在新选项中则换成该周期默认值
      var list = presetsFor(min);
      var kept = list.find(function (p) {
        return p.min === _this5.durationMin;
      });
      this.presets = list;
      this.durationMin = kept ? this.durationMin : DEFAULT_MIN_BY_CYCLE[min];
      this.buildPlan();
      this.buildSegs();
      this.enterBlock(false);
    },
    onTapDial: function onTapDial() {
      this.onToggle();
    },
    goAudio: function goAudio() {
      uni.navigateTo({
        url: '/pages/audio/audio'
      });
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 43:
/*!**************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=style&index=0&lang=css& ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=style&index=0&lang=css& */ 44);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 44:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[37,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/timer/timer.js.map