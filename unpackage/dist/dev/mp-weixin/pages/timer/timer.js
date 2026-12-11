(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/timer/timer"],{

/***/ 49:
/*!************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/main.js?{"page":"pages%2Ftimer%2Ftimer"} ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 30);
__webpack_require__(/*! @dcloudio/vue-cli-plugin-uni/packages/uni-cloud/dist/index.js */ 31);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _timer = _interopRequireDefault(__webpack_require__(/*! ./pages/timer/timer.vue */ 50));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_timer.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 50:
/*!*****************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./timer.vue?vue&type=template&id=60121692& */ 51);
/* harmony import */ var _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./timer.vue?vue&type=script&lang=js& */ 53);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./timer.vue?vue&type=style&index=0&lang=css& */ 55);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 48);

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

/***/ 51:
/*!************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=template&id=60121692& ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=template&id=60121692& */ 52);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_template_id_60121692___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 52:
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

/***/ 53:
/*!******************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=script&lang=js& */ 54);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 54:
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

var CYCLES = [30, 60, 90];

/* 大周期 → 可选的每段时长 / 默认每段时长 */
var PRESETS_BY_CYCLE = {
  30: [5, 10, 15],
  60: [10, 20, 30],
  90: [10, 15, 30]
};
var DEFAULT_MIN_BY_CYCLE = {
  30: 5,
  60: 10,
  90: 15
};
var DEFAULT_CYCLE = 60;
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

/* 圆环配色：轨道 / 正常弧 / 收尾（末 20%）弧 */
var RING = {
  track: '#EFE7DA',
  arc: ['#D3A37E', '#B67853'],
  warn: ['#E8C9A8', '#C77F4E']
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
function planOf(cycleMin, durationMin) {
  // 把大周期切成段，最后一段不足则自动缩短
  var list = [];
  var left = cycleMin;
  while (left > 0 && list.length < 60) {
    var m = Math.min(durationMin, left);
    list.push(m);
    left -= m;
  }
  return list;
}
function pad(n) {
  return n < 10 ? '0' + n : String(n);
}
function formatTime(totalSeconds) {
  return pad(Math.floor(totalSeconds / 60)) + ':' + pad(totalSeconds % 60);
}
var _default = {
  data: function data() {
    var initMin = DEFAULT_MIN_BY_CYCLE[DEFAULT_CYCLE];
    return {
      cycles: CYCLES,
      moods: MOODS,
      cycleMin: DEFAULT_CYCLE,
      durationMin: initMin,
      remaining: initMin * 60,
      timeText: formatTime(initMin * 60),
      running: false,
      stateText: '轻触开始',
      btnText: '开始',
      segments: [],
      currentProgress: 0,
      showMood: false,
      moodStage: 1,
      moodStageMin: initMin
    };
  },
  /* 派生数据：由 cycleMin / durationMin / segments 推导，不再手工同步 */
  computed: {
    presets: function presets() {
      return presetsFor(this.cycleMin);
    },
    plan: function plan() {
      return planOf(this.cycleMin, this.durationMin);
    },
    blockCount: function blockCount() {
      return this.plan.length;
    },
    segs: function segs() {
      var _this = this;
      var done = this.segments.length;
      return this.plan.map(function (min, i) {
        if (i < done) return {
          status: 'done',
          mood: _this.segments[i].mood,
          min: min
        };
        if (i === done) return {
          status: 'current',
          mood: '',
          min: min
        };
        return {
          status: 'idle',
          mood: '',
          min: min
        };
      });
    },
    doneMinutes: function doneMinutes() {
      return this.segments.reduce(function (sum, item) {
        return sum + item.min;
      }, 0);
    },
    stat: function stat() {
      var stat = {
        happy: 0,
        calm: 0,
        anxious: 0
      };
      this.segments.forEach(function (item) {
        stat[item.mood] = (stat[item.mood] || 0) + 1;
      });
      return stat;
    },
    footText: function footText() {
      var last = this.plan[this.plan.length - 1];
      var base = '本轮 ' + this.blockCount + ' 段 · 每段 ' + this.durationMin + ' 分钟';
      return last === this.durationMin ? base : base + '（末段 ' + last + ' 分钟）';
    }
  },
  onLoad: function onLoad() {
    this.endAt = 0;
    this.timer = null;
    this.ctx = null;
    this.size = {
      w: 0,
      h: 0
    };
    this.bellStart = null;
    this.bellEnd = null;
    this._keepOn = false;
    this.initBells();
    this.enterBlock();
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
    this.setKeepScreen(false);
  },
  onUnload: function onUnload() {
    this.stopTimer();
    this.setKeepScreen(false);
    this.destroyBells();
  },
  methods: {
    /* ---------- 进入音频页 ---------- */goAudio: function goAudio() {
      uni.navigateTo({
        url: '/pages/audio/audio',
        fail: function fail() {
          uni.showToast({
            title: '音频页打开失败',
            icon: 'none'
          });
        }
      });
    },
    /* ---------- 磬声（开始=一声清越，结束=一声沉远，余音渐隐） ---------- */initBells: function initBells() {
      if (this.bellStart) return;
      try {
        this.bellStart = uni.createInnerAudioContext();
        this.bellStart.src = '/static/bell-start.mp3';
        this.bellStart.obeyMuteSwitch = false;
        this.bellEnd = uni.createInnerAudioContext();
        this.bellEnd.src = '/static/bell-end.mp3';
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
    /* ---------- 计时期间保持亮屏 ---------- */setKeepScreen: function setKeepScreen(on) {
      if (this._keepOn === on) return;
      this._keepOn = on;
      uni.setKeepScreenOn && uni.setKeepScreenOn({
        keepScreenOn: on
      });
    },
    /* ---------- 圆环绘制 ---------- */initCanvas: function initCanvas() {
      var _this2 = this;
      uni.createSelectorQuery().in(this).select('#dial').fields({
        node: true,
        size: true
      }).exec(function (res) {
        var item = res && res[0];
        if (!item || !item.node) return;
        var dpr = uni.getSystemInfoSync().pixelRatio || 2;
        item.node.width = item.width * dpr;
        item.node.height = item.height * dpr;
        _this2.ctx = item.node.getContext('2d');
        _this2.ctx.scale(dpr, dpr);
        _this2.size = {
          w: item.width,
          h: item.height
        };
        _this2.draw(_this2.currentRatio());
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
      var _this$size = this.size,
        w = _this$size.w,
        h = _this$size.h;
      if (!w || !h) return;
      var lineWidth = Math.max(8, Math.min(w, h) * 0.048);
      var radius = Math.min(w, h) / 2 - lineWidth / 2 - 4;
      ctx.clearRect(0, 0, w, h);

      // 轨道
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.strokeStyle = RING.track;
      ctx.stroke();
      var r = Math.max(0, Math.min(1, ratio));
      if (r <= 0.001) return;

      // 剩余时间弧（顶部起点顺时针），末 20% 转暖杏提示收尾
      var grad = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, h);
      var colors = r > 0.2 ? RING.arc : RING.warn;
      grad.addColorStop(0, colors[0]);
      grad.addColorStop(1, colors[1]);
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r);
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = grad;
      ctx.stroke();
    },
    /* ---------- 计时 ---------- */startTimer: function startTimer() {
      var _this3 = this;
      this.stopTimer();
      this.timer = setInterval(function () {
        return _this3.update();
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
      this.draw(ratio);
      var left = Math.ceil(leftMs / 1000);
      if (left !== this.remaining) {
        this.remaining = left;
        this.timeText = formatTime(left);
      }
      var progress = Math.round((1 - ratio) * 100);
      if (progress !== this.currentProgress) this.currentProgress = progress;
    },
    stageLabel: function stageLabel(suffix) {
      var idx = Math.min(this.segments.length + 1, this.blockCount);
      return '第 ' + idx + ' / ' + this.blockCount + ' 段 · ' + suffix;
    },
    onToggle: function onToggle() {
      if (this.showMood) return;
      this.running ? this.pause() : this.start();
    },
    start: function start() {
      if (this.showMood) return;
      var remaining = this.remaining > 0 ? this.remaining : this.duration;
      // 新段起跑才敲磬；暂停续跑不重复响
      if (remaining >= this.duration) this.playBell('start');
      this.endAt = Date.now() + remaining * 1000;
      this.running = true;
      this.remaining = remaining;
      this.timeText = formatTime(remaining);
      this.stateText = this.stageLabel('专注中');
      this.btnText = '暂停';
      this.setKeepScreen(true);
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
      this.setKeepScreen(false);
      this.draw(left / this.duration);
      this.currentProgress = Math.round((1 - left / this.duration) * 100);
    },
    /* ---------- 段与周期 ---------- */
    /** 进入第 segments.length 段，等待用户轻触开始 */
    enterBlock: function enterBlock() {
      var idx = this.segments.length;
      if (idx >= this.blockCount) return;
      this.duration = this.plan[idx] * 60;
      this.remaining = this.duration;
      this.timeText = formatTime(this.duration);
      this.currentProgress = 0;
      this.stateText = '轻触开始';
      this.btnText = '开始';
      this.draw(1);
    },
    onBlockDone: function onBlockDone() {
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
      this.setKeepScreen(false);
      this.moodStage = this.segments.length + 1;
      this.moodStageMin = this.plan[this.segments.length] || this.durationMin;
      this.showMood = true;
    },
    chooseMood: function chooseMood(key) {
      var idx = this.segments.length;
      this.segments.push({
        min: this.plan[idx] || this.durationMin,
        mood: key,
        at: Date.now()
      });
      this.showMood = false;
      this.currentProgress = 0;
      if (this.segments.length >= this.blockCount) {
        this.cycleComplete();
        return;
      }
      this.enterBlock();
    },
    cycleComplete: function cycleComplete() {
      var _this4 = this;
      uni.vibrateLong({});
      uni.showModal({
        title: '完整周期完成',
        content: '共 ' + this.blockCount + ' 段、' + this.cycleMin + ' 分钟\n高兴 ' + this.stat.happy + ' · 平静 ' + this.stat.calm + ' · 焦躁 ' + this.stat.anxious,
        showCancel: false,
        confirmText: '再练一轮',
        confirmColor: '#B67853',
        success: function success() {
          return _this4.doReset();
        }
      });
    },
    /* ---------- 操作 ---------- */
    /** 切换周期/段长前的一致性校验：未在计时且本轮未动过 */
    canReplan: function canReplan() {
      if (this.running || this.showMood) {
        uni.showToast({
          title: '请先暂停计时',
          icon: 'none'
        });
        return false;
      }
      if (this.segments.length > 0) {
        uni.showToast({
          title: '本轮进行中，请先重开',
          icon: 'none'
        });
        return false;
      }
      return true;
    },
    onReset: function onReset() {
      var _this5 = this;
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
          if (res.confirm) _this5.doReset();
        }
      });
    },
    doReset: function doReset() {
      this.stopTimer();
      this.endAt = 0;
      this.segments = [];
      this.showMood = false;
      this.moodStage = 1;
      this.running = false;
      this.enterBlock();
    },
    onPickCycle: function onPickCycle(min) {
      min = Number(min);
      if (!this.canReplan() || !min || min === this.cycleMin) return;
      this.cycleMin = min;
      // 每段选项随大周期联动：原时长不在新选项中则换成该周期默认值
      if (PRESETS_BY_CYCLE[min].indexOf(this.durationMin) < 0) {
        this.durationMin = DEFAULT_MIN_BY_CYCLE[min];
      }
      this.enterBlock();
    },
    onPickPreset: function onPickPreset(min) {
      min = Number(min);
      if (!this.canReplan() || !min) return;
      if (!this.presets.some(function (p) {
        return p.min === min;
      })) return;
      this.durationMin = min;
      this.enterBlock();
    },
    onTapDial: function onTapDial() {
      this.onToggle();
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 55:
/*!**************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=style&index=0&lang=css& ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./timer.vue?vue&type=style&index=0&lang=css& */ 56);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_timer_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 56:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/timer/timer.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[49,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/timer/timer.js.map