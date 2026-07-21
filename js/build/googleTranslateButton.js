(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["CKEditor5"] = factory();
	else
		root["CKEditor5"] = root["CKEditor5"] || {}, root["CKEditor5"]["googleTranslateButton"] = factory();
})(self, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebutton.js"
/*!*********************************************************************************!*\
  !*** ./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebutton.js ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GoogleTranslateButton)
/* harmony export */ });
/* harmony import */ var ckeditor5_src_core_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ckeditor5/src/core.js */ "ckeditor5/src/core.js");
/* harmony import */ var _googletranslatebuttonui_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./googletranslatebuttonui.js */ "./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebuttonui.js");



class GoogleTranslateButton extends ckeditor5_src_core_js__WEBPACK_IMPORTED_MODULE_0__.Plugin {
  static get requires() {
    return [_googletranslatebuttonui_js__WEBPACK_IMPORTED_MODULE_1__["default"]];
  }

  static get pluginName() {
    return 'GoogleTranslateButton';
  }
}


/***/ },

/***/ "./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebuttonui.js"
/*!***********************************************************************************!*\
  !*** ./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebuttonui.js ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GoogleTranslateButtonUI)
/* harmony export */ });
/* harmony import */ var ckeditor5_src_core_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ckeditor5/src/core.js */ "ckeditor5/src/core.js");
/* harmony import */ var ckeditor5_src_ui_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ckeditor5/src/ui.js */ "ckeditor5/src/ui.js");
/* harmony import */ var _icons_google_translate_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../icons/google-translate.svg */ "./js/ckeditor5_plugins/googleTranslateButton/icons/google-translate.svg");




class GoogleTranslateButtonUI extends ckeditor5_src_core_js__WEBPACK_IMPORTED_MODULE_0__.Plugin {
  init() {
    const editor = this.editor;

    editor.ui.componentFactory.add('googleTranslateButton', (locale) => {
      const buttonView = new ckeditor5_src_ui_js__WEBPACK_IMPORTED_MODULE_1__.ButtonView(locale);

      buttonView.set({
        label: editor.t('Google Translate'),
        icon: _icons_google_translate_svg__WEBPACK_IMPORTED_MODULE_2__["default"],
        tooltip: true,
      });

      this.listenTo(buttonView, 'execute', () => {
        this._translateSelection(editor);
      });

      return buttonView;
    });
  }

  _translateSelection(editor) {
    const selectedText = window.getSelection().toString().trim();
    const textToTranslate = selectedText || editor.getData();

    if (textToTranslate) {
      const encodedText = encodeURIComponent(textToTranslate);
      const url = `https://translate.google.com/?sl=auto&tl=en&text=${encodedText}`;
      window.open(url, '_blank');
    } else {
      window.open('https://translate.google.com', '_blank');
    }
  }
}


/***/ },

/***/ "./js/ckeditor5_plugins/googleTranslateButton/icons/google-translate.svg"
/*!*******************************************************************************!*\
  !*** ./js/ckeditor5_plugins/googleTranslateButton/icons/google-translate.svg ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 20 20\">\n  <path d=\"M9 3L7 17h2l.5-4H14l.5 4h2L14.5 3h-2l-1.5 8H9.5L11 3H9zM1 5v2h4.5c-.3 1.5-1.2 2.8-2.5 3.7l1 1.6c1.8-1.3 3-3.2 3.5-5.3H1zM15 10v2h-2v2h2v2h2v-2h2v-2h-2v-2h-2z\"/>\n</svg>\n");

/***/ },

/***/ "ckeditor5/src/core.js"
/*!************************************************************!*\
  !*** delegated ./core.js from dll-reference CKEditor5.dll ***!
  \************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = (__webpack_require__(/*! dll-reference CKEditor5.dll */ "dll-reference CKEditor5.dll"))("./src/core.js");

/***/ },

/***/ "ckeditor5/src/ui.js"
/*!**********************************************************!*\
  !*** delegated ./ui.js from dll-reference CKEditor5.dll ***!
  \**********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = (__webpack_require__(/*! dll-reference CKEditor5.dll */ "dll-reference CKEditor5.dll"))("./src/ui.js");

/***/ },

/***/ "dll-reference CKEditor5.dll"
/*!********************************!*\
  !*** external "CKEditor5.dll" ***!
  \********************************/
(module) {

"use strict";
module.exports = CKEditor5.dll;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*****************************************************************!*\
  !*** ./js/ckeditor5_plugins/googleTranslateButton/src/index.js ***!
  \*****************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _googletranslatebutton_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./googletranslatebutton.js */ "./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebutton.js");
/* harmony import */ var _googletranslatebuttonui_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./googletranslatebuttonui.js */ "./js/ckeditor5_plugins/googleTranslateButton/src/googletranslatebuttonui.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  GoogleTranslateButton: _googletranslatebutton_js__WEBPACK_IMPORTED_MODULE_0__["default"],
  GoogleTranslateButtonUI: _googletranslatebuttonui_js__WEBPACK_IMPORTED_MODULE_1__["default"],
});

})();

__webpack_exports__ = __webpack_exports__["default"];
/******/ 	return __webpack_exports__;
/******/ })()
;
});