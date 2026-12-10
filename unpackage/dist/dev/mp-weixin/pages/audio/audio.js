(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/audio/audio"],{

/***/ 57:
/*!************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/main.js?{"page":"pages%2Faudio%2Faudio"} ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 30);
__webpack_require__(/*! @dcloudio/vue-cli-plugin-uni/packages/uni-cloud/dist/index.js */ 31);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _audio = _interopRequireDefault(__webpack_require__(/*! ./pages/audio/audio.vue */ 58));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_audio.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 58:
/*!*****************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./audio.vue?vue&type=template&id=50b6cdf4& */ 59);
/* harmony import */ var _audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./audio.vue?vue&type=script&lang=js& */ 61);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./audio.vue?vue&type=style&index=0&lang=css& */ 64);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 48);

var renderjs





/* normalize component */

var component = Object(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/audio/audio.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 59:
/*!************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=template&id=50b6cdf4& ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./audio.vue?vue&type=template&id=50b6cdf4& */ 60);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_template_id_50b6cdf4___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 60:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=template&id=50b6cdf4& ***!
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
  var g0 = _vm.list.length
  var l0 = _vm.showList
    ? _vm.__map(_vm.list, function (item, i) {
        var $orig = _vm.__get_orig(item)
        var m0 = _vm.fmt(item.duration)
        return {
          $orig: $orig,
          m0: m0,
        }
      })
    : null
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.showList = false
    }
    _vm.e1 = function ($event) {
      _vm.showList = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        l0: l0,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 61:
/*!******************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./audio.vue?vue&type=script&lang=js& */ 62);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 62:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, wx, uniCloud) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _audioList = __webpack_require__(/*! ../../common/audio-list.js */ 63);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

function pad(n) {
  return n < 10 ? '0' + n : String(n);
}
function fmt(sec) {
  var s = Math.max(0, Math.floor(sec || 0));
  var m = Math.floor(s / 60);
  return pad(m) + ':' + pad(s % 60);
}
var _default = {
  data: function data() {
    var list = _audioList.AUDIO_LIST;
    return {
      list: list,
      index: 0,
      playing: false,
      current: 0,
      duration: list[0].duration || 0,
      dragging: false,
      dragValue: 0,
      loop: 'list',
      // list | single
      stateText: '轻触播放',
      showList: false,
      discSize: 200
    };
  },
  computed: {
    track: function track() {
      return this.list[this.index] || {};
    },
    currentText: function currentText() {
      return fmt(this.dragging ? this.dragValue : this.current);
    },
    totalText: function totalText() {
      return fmt(this.duration || this.track.duration);
    },
    sliderMax: function sliderMax() {
      var d = Math.floor(this.duration || this.track.duration || 0);
      return d > 0 ? d : 1;
    },
    sliderValue: function sliderValue() {
      return this.dragging ? this.dragValue : Math.floor(this.current);
    },
    loopText: function loopText() {
      return this.loop === 'single' ? '单曲循环' : '顺序循环';
    },
    discStyle: function discStyle() {
      var s = Math.round(this.discSize);
      return {
        width: s + 'px',
        height: s + 'px'
      };
    }
  },
  onLoad: function onLoad() {
    this._alive = true;
    this._srcEmpty = false;
    this._keepOn = false;
    this._wantPlay = false;
    this._started = false;
    this._dlTried = false;
    this._directBroken = false;
    this._downloading = false;
    // 唱片按窗口尺寸收缩，短屏（含导航栏占位）下也不会撑破页面
    var info = uni.getSystemInfoSync();
    var w = info.windowWidth || 375;
    var h = info.windowHeight || 667;
    this.discSize = Math.round(Math.min(w * 0.62, h * 0.44, 236));

    // iOS 静音开关下也要出声；同时避免被其它音频打断后无声
    if (typeof wx !== 'undefined' && wx.setInnerAudioOption) {
      wx.setInnerAudioOption({
        obeyMuteSwitch: false,
        mixWithOther: false
      });
    }
    this.initAudio();
    this.loadTrack(0, false);
    // 云端清单优先：云函数可用时用它的列表，否则用本文件内置清单
    this.fetchCloudList();
  },
  onShow: function onShow() {
    if (this.playing) this.keepScreenOn();
  },
  onUnload: function onUnload() {
    this._alive = false;
    this.stopWatchdog();
    this._dlToken = (this._dlToken || 0) + 1;
    this._downloading = false;
    if (this.audio) {
      try {
        this.audio.stop();
        this.audio.destroy();
      } catch (e) {}
      this.audio = null;
    }
    this.releaseKeepScreenOn();
  },
  methods: {
    fmt: fmt,
    /* ---------- 云端播放列表 ---------- */
    /** 拉取云函数 music-list 的列表；未关联服务空间/未部署时静默回退到内置清单 */
    fetchCloudList: function fetchCloudList() {
      var _this = this;
      if (typeof uniCloud === 'undefined' || !uniCloud.callFunction) return;
      if (this._fetching) return;
      this._fetching = true;
      var done = false;
      var timer = setTimeout(function () {
        done = true;
        _this._fetching = false;
      }, 12000);
      var task = null;
      try {
        task = uniCloud.callFunction({
          name: 'music-list'
        });
      } catch (e) {
        // 未关联服务空间时可能同步抛错，直接沿用内置清单
        console.warn('[audio] callFunction unavailable', e);
        clearTimeout(timer);
        this._fetching = false;
        return;
      }
      Promise.resolve(task).then(function (res) {
        done = true;
        _this._fetching = false;
        clearTimeout(timer);
        var list = res && res.result && res.result.list;
        if (!_this._alive || !Array.isArray(list) || !list.length) return;
        _this.applyRemoteList(list);
      }).catch(function (e) {
        if (!done) {
          done = true;
          clearTimeout(timer);
        }
        _this._fetching = false;
        console.warn('[audio] cloud list failed, fallback to local list', e);
      });
    },
    /** 打开播放列表抽屉：顺手刷新一次云端清单，保证每次看到最新 */openList: function openList() {
      this.showList = true;
      this.fetchCloudList();
    },
    applyRemoteList: function applyRemoteList(list) {
      var old = this.list;
      var base = function base(u) {
        return String(u || '').split('?')[0].split('/').pop();
      };
      var next = list.filter(function (it) {
        return it && it.url;
      }).map(function (it, i) {
        var hit = old.find(function (t) {
          return base(t.remote) === base(it.url);
        });
        return {
          id: it.id || 'cloud-' + i,
          title: it.title || base(it.url).replace(/\.[^.]+$/, ''),
          sub: it.sub || '',
          duration: it.duration || hit && hit.duration || 0,
          remote: it.url,
          local: ''
        };
      });
      if (!next.length) return;
      var same = next.length === old.length && next.every(function (t, i) {
        return t.remote === old[i].remote;
      });
      if (same) return;
      this.list = next;
      // 正在播放时不打断当前曲目，下次进入/切歌自然生效
      if (!this.playing && !this._downloading) this.loadTrack(0, false);
    },
    /* ---------- 播放器 ---------- */initAudio: function initAudio() {
      var _this2 = this;
      var ctx = uni.createInnerAudioContext();
      // 冥想音频在 iOS 静音开关下也需要出声
      ctx.obeyMuteSwitch = false;
      var on = function on(name, fn) {
        if (typeof ctx[name] === 'function') ctx[name](fn);
      };
      on('onCanplay', function () {
        _this2._waiting = false;
        if (ctx.duration && ctx.duration > 0) _this2.duration = ctx.duration;
        if (_this2._wantPlay && !_this2.playing) ctx.play();
      });
      on('onPlay', function () {
        _this2._started = true;
        _this2._waiting = false;
        _this2.stopWatchdog();
        _this2.playing = true;
        _this2.stateText = '播放中';
        _this2.keepScreenOn();
      });
      on('onPause', function () {
        _this2.playing = false;
        _this2.stateText = '已暂停';
        _this2.releaseKeepScreenOn();
      });

      // stop 只由本页调用（切歌 / 退出），不在这里改播放状态，避免切歌时状态错乱
      on('onStop', function () {
        if (_this2.playing) _this2.keepScreenOn();else _this2.releaseKeepScreenOn();
      });
      on('onWaiting', function () {
        // 在缓冲说明播放器已经开始拉流，不能当“没反应”处理
        _this2._waiting = true;
        _this2.stateText = '缓冲中';
      });
      on('onTimeUpdate', function () {
        _this2._started = true;
        _this2._waiting = false;
        _this2.stopWatchdog();
        _this2.current = ctx.currentTime || 0;
        if (ctx.duration && ctx.duration > 0) _this2.duration = ctx.duration;
        if (_this2.stateText === '缓冲中') _this2.stateText = '播放中';
      });
      on('onEnded', function () {
        return _this2.onEnded();
      });
      on('onError', function (e) {
        return _this2.onAudioError(e);
      });
      this.audio = ctx;
    },
    /** 播放器报错：首次失败自动重建播放器重试一次，仍失败则把错误码显示出来 */onAudioError: function onAudioError(e) {
      var code = e && (e.errCode || e.code) || '';
      var msg = e && (e.errMsg || e.message) || '';
      this.playing = false;
      this.releaseKeepScreenOn();
      this.stopWatchdog();
      console.warn('[audio] play error', code, msg, (0, _audioList.resolveSrc)(this.track));

      // 直链播不了时直接转下载，不再做无意义的重建重试
      if (!this._srcEmpty && !this._dlTried) {
        this.tryDownload();
        return;
      }
      this.stateText = code ? '加载失败 ' + code : '加载失败';
      uni.showToast({
        title: (this._srcEmpty ? '尚未配置音频地址' : '音频加载失败') + (code ? ' ' + code : ''),
        icon: 'none'
      });
    },
    /** 兜底：把音频下载成本地文件再播（部分机型和 CDN 头信息不兼容时直链播不了） */
    /**
     * 微信 downloadFile 的临时文件没有扩展名，iOS 播放器会报 10003 拒播，
     * 这里复制一份带正确扩展名的文件到用户目录再播；其它端原样返回。
     */
    prepareLocalPath: function prepareLocalPath(tempPath, url) {
      try {
        var m = String(url).split('?')[0].match(/\.([a-zA-Z0-9]{2,5})$/);
        var ext = m ? m[1].toLowerCase() : 'mp3';
        var dest = wx.env.USER_DATA_PATH + '/zn-audio-' + (this.track.id || 'a') + '.' + ext;
        var fs = wx.getFileSystemManager();
        try {
          fs.unlinkSync(dest);
        } catch (e) {}
        fs.copyFileSync(tempPath, dest);
        return dest;
      } catch (e) {
        console.warn('[audio] copy temp file failed', e);
      }
      return tempPath;
    },
    tryDownload: function tryDownload(autoplay) {
      var _this3 = this;
      var src = (0, _audioList.resolveSrc)(this.track);
      if (!src || this._dlTried) return;
      this._dlTried = true;
      this._downloading = true;
      // 这条链路一旦用过，本次运行内后续曲目直接走下载，不再白等直链超时
      this._directBroken = true;
      this.stateText = '加载音频 0%';
      var token = this._dlToken = (this._dlToken || 0) + 1;
      var task = uni.downloadFile({
        url: src,
        success: function success(res) {
          if (token !== _this3._dlToken) return;
          _this3._downloading = false;
          if (!res || res.statusCode !== 200 || !res.tempFilePath) {
            _this3.stateText = '加载失败';
            return;
          }
          if (_this3.audio) {
            try {
              _this3.audio.destroy();
            } catch (e) {}
          }
          _this3.audio = null;
          _this3.initAudio();
          _this3.audio.src = _this3.prepareLocalPath(res.tempFilePath, src);
          if (autoplay === false) {
            _this3.stateText = '轻触播放';
          } else {
            _this3.play();
          }
        },
        fail: function fail(err) {
          if (token !== _this3._dlToken) return;
          _this3._downloading = false;
          _this3.playing = false;
          _this3.releaseKeepScreenOn();
          var msg = err && (err.errMsg || err.message) || '';
          console.warn('[audio] download failed', msg);
          if (/domain|\u5408\u6cd5\u57df\u540d/i.test(msg)) {
            _this3.stateText = '需配置域名';
            uni.showToast({
              title: '请把云存储域名加入小程序合法域名',
              icon: 'none'
            });
          } else {
            _this3.stateText = '加载失败';
            uni.showToast({
              title: '音频下载失败，请检查网络',
              icon: 'none'
            });
          }
        }
      });
      if (task && task.onProgressUpdate) {
        task.onProgressUpdate(function (p) {
          if (token !== _this3._dlToken) return;
          var v = p && p.progress || 0;
          // 不弹遮罩，进度只静静显示在唱片中央
          if (!_this3._started) _this3.stateText = '加载音频 ' + v + '%';
        });
      }
    },
    /** 载入第 i 首；autoplay 为 true 时立即播放 */loadTrack: function loadTrack(i, autoplay) {
      var t = this.list[i];
      if (!t || !this.audio) return;
      var src = (0, _audioList.resolveSrc)(t);
      this.index = i;
      this.current = 0;
      this.dragValue = 0;
      this.dragging = false;
      this.duration = t.duration || 0;
      this.stateText = src ? '轻触播放' : '未配置地址';
      this._srcEmpty = !src;
      this._wantPlay = !!autoplay;
      this._started = false;
      this._waiting = false;
      this._watchTries = 0;
      this._dlTried = false;
      this._downloading = false;
      this._dlToken = (this._dlToken || 0) + 1;
      this.stopWatchdog();

      // 只在正在播放时才 stop：App 端对未开始播放的实例调 stop 可能中断后续 src 加载
      if (this.playing) {
        try {
          this.audio.stop();
        } catch (e) {}
      }
      this.playing = false;
      if (!src) {
        this.releaseKeepScreenOn();
        return;
      }

      // 本次运行内直链已确认不可播：直接走下载再播，避免每首白等 3.5 秒
      if (this._directBroken) {
        this.stateText = '加载音频 0%';
        this.tryDownload(autoplay);
        return;
      }
      try {
        this.audio.src = src;
      } catch (e) {
        console.warn('[audio] set src failed', e);
      }
      if (autoplay) this.play();
    },
    play: function play() {
      if (this._downloading) return;
      if (this._srcEmpty) {
        uni.showToast({
          title: '请在 common/audio-list.js 填入音频地址',
          icon: 'none'
        });
        return;
      }
      if (!this.audio) return;
      // 新换的曲目重新计一次自动重试机会
      this._wantPlay = true;
      this._waiting = false;
      this._watchTries = 0;
      // 已播到结尾时从头开始
      if (this.duration && this.current >= this.duration - 0.5) {
        this.audio.seek(0);
        this.current = 0;
      }
      this.audio.play();
      this.playing = true;
      this.stateText = '播放中';
      this.keepScreenOn();
      this.startWatchdog();
    },
    /* 播放看门狗：3.5 秒内既没开始播也没报错，直接转下载播放 */startWatchdog: function startWatchdog() {
      var _this4 = this;
      this.stopWatchdog();
      this._watch = setTimeout(function () {
        _this4._watch = null;
        if (_this4._started || !_this4._wantPlay) return;
        // 正在缓冲就再给它一轮时间（大文件首包可能较慢），不要误切下载
        if (_this4._waiting && _this4._watchTries < 1) {
          _this4._watchTries += 1;
          _this4.stateText = '缓冲中';
          _this4.startWatchdog();
          return;
        }
        var src = (0, _audioList.resolveSrc)(_this4.track);
        if (src && !_this4._dlTried) {
          _this4.tryDownload();
        } else {
          _this4.playing = false;
          _this4.stateText = '未能播放';
          _this4.releaseKeepScreenOn();
        }
      }, 8000);
    },
    stopWatchdog: function stopWatchdog() {
      if (this._watch) {
        clearTimeout(this._watch);
        this._watch = null;
      }
    },
    pause: function pause() {
      if (!this.audio) return;
      this._wantPlay = false;
      this.audio.pause();
      this.playing = false;
      this.stateText = '已暂停';
      this.releaseKeepScreenOn();
    },
    toggle: function toggle() {
      if (this._downloading) {
        uni.showToast({
          title: '正在加载音频，请稍候',
          icon: 'none'
        });
        return;
      }
      if (this.playing) this.pause();else this.play();
    },
    pick: function pick(i) {
      this.showList = false;
      if (i === this.index) {
        this.toggle();
        return;
      }
      this.loadTrack(i, true);
    },
    next: function next() {
      var wasPlaying = this.playing;
      var i = (this.index + 1) % this.list.length;
      this.loadTrack(i, wasPlaying);
    },
    prev: function prev() {
      // 播放超过 5 秒先回到本首开头，否则切上一首
      if (this.current > 5 && this.audio) {
        this.audio.seek(0);
        this.current = 0;
        return;
      }
      var wasPlaying = this.playing;
      var i = (this.index - 1 + this.list.length) % this.list.length;
      this.loadTrack(i, wasPlaying);
    },
    onEnded: function onEnded() {
      if (this.loop === 'single' && this.audio) {
        this.audio.seek(0);
        this.current = 0;
        this.audio.play();
        return;
      }
      var wasPlaying = this.playing;
      var i = (this.index + 1) % this.list.length;
      this.loadTrack(i, wasPlaying);
    },
    toggleLoop: function toggleLoop() {
      this.loop = this.loop === 'single' ? 'list' : 'single';
    },
    /* ---------- 进度拖动 ---------- */onSeekChanging: function onSeekChanging(e) {
      this.dragging = true;
      this.dragValue = Math.floor(e.detail.value);
    },
    onSeekChange: function onSeekChange(e) {
      var v = Number(e.detail.value) || 0;
      this.dragging = false;
      this.dragValue = v;
      this.current = v;
      if (this.audio) this.audio.seek(v);
      if (!this.playing) this.stateText = this._srcEmpty ? '未配置地址' : '已暂停';
    },
    /* ---------- 常亮控制 ---------- */keepScreenOn: function keepScreenOn() {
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
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/uni-cloud/dist/index.js */ 31)["uniCloud"]))

/***/ }),

/***/ 64:
/*!**************************************************************************************!*\
  !*** D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=style&index=0&lang=css& ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilder/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./audio.vue?vue&type=style&index=0&lang=css& */ 65);
/* harmony import */ var _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilder_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_audio_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 65:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/WXCode/正念心情时钟/uniapp/pages/audio/audio.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[57,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/audio/audio.js.map