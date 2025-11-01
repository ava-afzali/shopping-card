/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n  padding: 0;\n  margin: 0;\n  box-sizing: content-box;\n  list-style-type: none;\n}\n\n.container {\n  background-color: rgb(220, 220, 220);\n  padding: 13px;\n  display: flex;\n  flex-direction: column;\n  gap: 25px;\n}\n\n.header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n\n  background-color: white;\n  border-radius: 3px;\n  padding: 10px 20px;\n}\n\n.logo {\n  width: 40px;\n}\n\n.title {\n  font-size: 30px;\n  padding-left: 20px;\n\n  padding-bottom: 25px;\n}\n\n.basketIcon {\n  font-size: 20px;\n}\n\n.basketIcon:hover {\n  font-size: 20px;\n  color: rgb(61, 63, 184);\n}\n\n.sectionContent {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 30px;\n}\n\n.product {\n  background-color: white;\n  border-radius: 5px;\n  padding: 10px;\n}\n\n.Productimage {\n  width: 100%;\n}\n\n.productContent {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.productContent h2 {\n  font-size: 22px;\n  font-weight: bold;\n}\n\n.productContent h3 {\n  color: rgb(140, 140, 140);\n  font-weight: lighter;\n}\n\n.cardBtn {\n  background-color: rgb(90, 92, 221);\n  padding: 5px;\n  font-size: 18px;\n  color: white;\n  border: none;\n  outline: none;\n  border-radius: 5px;\n}\n\n.addToCardBtn:hover {\n  background-color: white;\n  border: solid 2px rgb(90, 92, 221);\n  color: rgb(90, 92, 221);\n}\n\n.controlCardBox {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 8px;\n}\n\n.quantityBox {\n  display: flex;\n  gap: 10px;\n}\n\n.quantityBtn {\n  border: none;\n  color: rgb(90, 92, 221);\n  background-color: white;\n  font-size: larger;\n  outline: none;\n}\n\n.footer {\n  display: flex;\n  background-color: white;\n  justify-content: space-between;\n  align-items: center;\n\n  padding: 15px 20px;\n  border-radius: 5px;\n}\n\n.socialMedias {\n  display: flex;\n  gap: 7px;\n}\n\n.cart {\n  display: none;\n  width: 500px;\n  border-radius: 10px;\n  padding: 10px 15px;\n  position: absolute;\n  top: 85px;\n  right: 15px;\n  background-color: white;\n}\n\n.showbar {\n  display: block;\n}\n\n.cartText {\n  font-size: 20px;\n  font-weight: 300;\n}\n\n.cross {\n  color: rgb(140, 140, 140);\n  font-size: 23px;\n  position: absolute;\n  top: 10px;\n  right: 20px;\n}\n\n.cartContent {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 80px;\n}\n\n.itemContent {\n  display: flex;\n  padding: 15px 5px;\n  gap: 10px;\n  border-bottom: 1px solid rgb(180, 180, 180);\n}\n\n.itemContent:last-child {\n  border-bottom: none;\n}\n\n.itemContent img {\n  width: 100px;\n  aspect-ratio: 1;\n  border-radius: 5px;\n}\n\n.cartContent {\n  width: 100%;\n  /* padding: ; */\n}\n.cartInfo {\n  display: flex;\n  justify-content: space-between;\n  align-items: start;\n}\n.cartControl {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.cartInfo h4 {\n  color: rgb(140, 140, 140);\n}\n\np {\n  color: rgb(140, 140, 140);\n  font-size: larger;\n}\n\n.cartSummery {\n  border-top: 1px solid rgb(180, 180, 180);\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  padding: 10px;\n}\n.subtotal {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.checkoutBtn {\n  padding: 15px;\n}\n\n@media (max-width: 640px) {\n  .sectionContent {\n    grid-template-columns: 1fr;\n  }\n}\n\n@media (min-width: 641px) and (max-width: 1300px) {\n  .sectionContent {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://task1/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://task1/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://task1/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://task1/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/assets/AppleWatch.png":
/*!***********************************!*\
  !*** ./src/assets/AppleWatch.png ***!
  \***********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/4dbf15617bcb4afba870.png\";\n\n//# sourceURL=webpack://task1/./src/assets/AppleWatch.png?\n}");

/***/ }),

/***/ "./src/assets/IpadPro.png":
/*!********************************!*\
  !*** ./src/assets/IpadPro.png ***!
  \********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/2fd3456f3dc72e2f6714.png\";\n\n//# sourceURL=webpack://task1/./src/assets/IpadPro.png?\n}");

/***/ }),

/***/ "./src/assets/Iphone17Pro.png":
/*!************************************!*\
  !*** ./src/assets/Iphone17Pro.png ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/8a2fe66819d3d03626d4.png\";\n\n//# sourceURL=webpack://task1/./src/assets/Iphone17Pro.png?\n}");

/***/ }),

/***/ "./src/assets/MacbookAir.png":
/*!***********************************!*\
  !*** ./src/assets/MacbookAir.png ***!
  \***********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/bcbd3b60983413f0a737.png\";\n\n//# sourceURL=webpack://task1/./src/assets/MacbookAir.png?\n}");

/***/ }),

/***/ "./src/assets/SamsungS10Plus.png":
/*!***************************************!*\
  !*** ./src/assets/SamsungS10Plus.png ***!
  \***************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/e7e8bdfaf08131a7e2ba.png\";\n\n//# sourceURL=webpack://task1/./src/assets/SamsungS10Plus.png?\n}");

/***/ }),

/***/ "./src/assets/SamsungS24.png":
/*!***********************************!*\
  !*** ./src/assets/SamsungS24.png ***!
  \***********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/92450a1349e443cb5805.png\";\n\n//# sourceURL=webpack://task1/./src/assets/SamsungS24.png?\n}");

/***/ }),

/***/ "./src/assets/SamsungS25Ultra.png":
/*!****************************************!*\
  !*** ./src/assets/SamsungS25Ultra.png ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/a8e0771b19df803602bc.png\";\n\n//# sourceURL=webpack://task1/./src/assets/SamsungS25Ultra.png?\n}");

/***/ }),

/***/ "./src/assets/Xiaomi17Pro.png":
/*!************************************!*\
  !*** ./src/assets/Xiaomi17Pro.png ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/93328ac200352c7ab536.png\";\n\n//# sourceURL=webpack://task1/./src/assets/Xiaomi17Pro.png?\n}");

/***/ }),

/***/ "./src/assets/mark.svg":
/*!*****************************!*\
  !*** ./src/assets/mark.svg ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"images/0cff86faaf87a69df8a2.svg\";\n\n//# sourceURL=webpack://task1/./src/assets/mark.svg?\n}");

/***/ }),

/***/ "./src/cart.js":
/*!*********************!*\
  !*** ./src/cart.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   cart: () => (/* binding */ cart),\n/* harmony export */   remove: () => (/* binding */ remove),\n/* harmony export */   renderCart: () => (/* binding */ renderCart)\n/* harmony export */ });\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data */ \"./src/data.js\");\n/* harmony import */ var _shopping_card__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shopping-card */ \"./src/shopping-card.js\");\n\n\n\n\n// remove from shopping basket\nfunction remove(item) {\n  const updateBasket = _data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket.filter((product) => {\n    return item.id != product.id;\n  });\n  _data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket.splice(0, _data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket.length, ...updateBasket);\n}\n\n// create shopping cart\nconst cart = document.createElement(\"div\");\ncart.classList = \"cart\";\ncart.innerHTML = \"<h2 class='cartText'>Shopping cart</h2>\";\ndocument.body.appendChild(cart);\n\n// cart content\nconst cartContent = document.createElement(\"div\");\ncartContent.classList = \"cartContent\";\ncart.appendChild(cartContent);\n\n//ul for cart items\nconst cartItems = document.createElement(\"ul\");\ncartItems.classList = \"cartItems \";\ncartContent.appendChild(cartItems);\n\n// cart summery\nconst cartSummery = document.createElement(\"div\");\ncartSummery.classList = \"cartSummery\";\n\nfunction subtotal(list) {\n  const total = list.reduce(function (total, item) {\n    return total + item.price * item.quantity;\n  }, 0);\n\n  return total;\n}\n\nfunction renderCart() {\n  cartItems.innerHTML = \"\";\n  // saveData(shoppingBasket);\n\n  _data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket.forEach((item) => {\n    const itemContent = document.createElement(\"li\");\n    itemContent.classList = \"itemContent\";\n    itemContent.innerHTML = `\n  <img src=\"${item.image}\" class=\"cartImg\">\n  <div class='cartContent'>\n  <div class=\"cartInfo\">\n  <div>\n  <h2>${item.name}</h2>\n  <p>${item.type}</p>\n  </div>\n  \n  <h3>${item.price * item.quantity}$</h3>\n  \n  \n  </div>\n  <div class='cartControl'>\n  <p>Qty ${item.quantity}</p>\n  <button class=\"quantityBtn removeCart\" >Remove</button>\n  </div>\n  </div>\n  `;\n    cartItems.appendChild(itemContent);\n\n    const removeCart = itemContent.querySelector(\".removeCart\");\n\n    removeCart.addEventListener(\"click\", () => {\n      remove(item);\n      (0,_storage__WEBPACK_IMPORTED_MODULE_0__.saveData)(_data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket);\n      renderCart();\n      const oldProduct = document.querySelector(\".product\");\n      const newProduct = (0,_shopping_card__WEBPACK_IMPORTED_MODULE_2__.createProductCardElement)(item, 0);\n      oldProduct.replaceWith(newProduct);\n    });\n  });\n\n  cartSummery.innerHTML = `\n<div class=subtotal>\n<h2 class=\"cartText\">Subtotal</h2>\n<h2 class=\"cartText\" id=\"subtotal\">${subtotal(_data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket)}$</h2>\n</div>\n<p>Shipping and taxes calculated at checkout.</p>\n<button class=\"cardBtn checkoutBtn\">Checkout</button>\n`;\n\n  cartContent.appendChild(cartSummery);\n}\n\n\n//# sourceURL=webpack://task1/./src/cart.js?\n}");

/***/ }),

/***/ "./src/data.js":
/*!*********************!*\
  !*** ./src/data.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   discountlist: () => (/* binding */ discountlist),\n/* harmony export */   shoppingBasket: () => (/* binding */ shoppingBasket),\n/* harmony export */   shoppingList: () => (/* binding */ shoppingList)\n/* harmony export */ });\n/* harmony import */ var _assets_AppleWatch_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/AppleWatch.png */ \"./src/assets/AppleWatch.png\");\n/* harmony import */ var _assets_IpadPro_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/IpadPro.png */ \"./src/assets/IpadPro.png\");\n/* harmony import */ var _assets_Iphone17Pro_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/Iphone17Pro.png */ \"./src/assets/Iphone17Pro.png\");\n/* harmony import */ var _assets_MacbookAir_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/MacbookAir.png */ \"./src/assets/MacbookAir.png\");\n/* harmony import */ var _assets_SamsungS10Plus_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./assets/SamsungS10Plus.png */ \"./src/assets/SamsungS10Plus.png\");\n/* harmony import */ var _assets_SamsungS24_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./assets/SamsungS24.png */ \"./src/assets/SamsungS24.png\");\n/* harmony import */ var _assets_SamsungS25Ultra_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./assets/SamsungS25Ultra.png */ \"./src/assets/SamsungS25Ultra.png\");\n/* harmony import */ var _assets_Xiaomi17Pro_png__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./assets/Xiaomi17Pro.png */ \"./src/assets/Xiaomi17Pro.png\");\n\n\n\n\n\n\n\n\n\nconst shoppingList = [\n  {\n    id: 1,\n    name: \"Iphone 17 Pro\",\n    price: 1800,\n    image: _assets_Iphone17Pro_png__WEBPACK_IMPORTED_MODULE_2__,\n    type: \"Mobile\",\n  },\n  { id: 2, name: \"Ipad Pro\", price: 1600, image: _assets_IpadPro_png__WEBPACK_IMPORTED_MODULE_1__, type: \"Tablet\" },\n  { id: 3, name: \"Samsung S24\", price: 800, image: _assets_SamsungS24_png__WEBPACK_IMPORTED_MODULE_5__, type: \"Mobile\" },\n  {\n    id: 4,\n    name: \"Samsung S25 Ultra\",\n    price: 1200,\n    image: _assets_SamsungS25Ultra_png__WEBPACK_IMPORTED_MODULE_6__,\n    type: \"Mobile\",\n  },\n  {\n    id: 5,\n    name: \"Xiaomi 17 Pro\",\n    price: 600,\n    image: _assets_Xiaomi17Pro_png__WEBPACK_IMPORTED_MODULE_7__,\n    type: \"Mobile\",\n  },\n  {\n    id: 6,\n    name: \"Macbook Air\",\n    price: 1300,\n    image: _assets_MacbookAir_png__WEBPACK_IMPORTED_MODULE_3__,\n    type: \"Laptop\",\n  },\n  { id: 7, name: \"Apple Watch\", price: 800, image: _assets_AppleWatch_png__WEBPACK_IMPORTED_MODULE_0__, type: \"Watch\" },\n  {\n    id: 8,\n    name: \"Samsung S10 +\",\n    price: 1200,\n    image: _assets_SamsungS10Plus_png__WEBPACK_IMPORTED_MODULE_4__,\n    type: \"Mobile\",\n  },\n];\n\nconst discountlist = [\n  { discount: \" 1\", percent: 10 },\n  { discount: \"2\", percent: 20 },\n  { discount: \"3\", percent: 30 },\n];\n\nconst shoppingBasket = [];\n\n\n//# sourceURL=webpack://task1/./src/data.js?\n}");

/***/ }),

/***/ "./src/footer.js":
/*!***********************!*\
  !*** ./src/footer.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   copyrigtText: () => (/* binding */ copyrigtText),\n/* harmony export */   facebook: () => (/* binding */ facebook),\n/* harmony export */   footer: () => (/* binding */ footer),\n/* harmony export */   socialMedias: () => (/* binding */ socialMedias),\n/* harmony export */   telegram: () => (/* binding */ telegram),\n/* harmony export */   twitter: () => (/* binding */ twitter),\n/* harmony export */   youtube: () => (/* binding */ youtube)\n/* harmony export */ });\n// footer\nconst footer = document.createElement(\"footer\");\nfooter.classList = \"footer\";\n\nconst copyrigtText = document.createElement(\"span\");\ncopyrigtText.classList = \"copyrightText\";\ncopyrigtText.innerHTML = \"@ 2025 Shopify \";\nfooter.appendChild(copyrigtText);\n\n// social media\nconst socialMedias = document.createElement(\"div\");\nsocialMedias.classList = \"socialMedias\";\nfooter.appendChild(socialMedias);\n\nconst twitter = document.createElement(\"i\");\ntwitter.classList = \"fa-brands fa-twitter \";\nsocialMedias.appendChild(twitter);\n\nconst facebook = document.createElement(\"i\");\nfacebook.classList = \"fa-brands fa-facebook\";\nsocialMedias.appendChild(facebook);\n\nconst youtube = document.createElement(\"i\");\nyoutube.classList = \"fa-brands fa-youtube\";\nsocialMedias.appendChild(youtube);\n\nconst telegram = document.createElement(\"i\");\ntelegram.classList = \"fa-brands fa-telegram\";\nsocialMedias.appendChild(telegram);\n\n\n//# sourceURL=webpack://task1/./src/footer.js?\n}");

/***/ }),

/***/ "./src/header.js":
/*!***********************!*\
  !*** ./src/header.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   basketIcon: () => (/* binding */ basketIcon),\n/* harmony export */   header: () => (/* binding */ header)\n/* harmony export */ });\n/* harmony import */ var _assets_mark_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/mark.svg */ \"./src/assets/mark.svg\");\n/* harmony import */ var _cart__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cart */ \"./src/cart.js\");\n\n\n\n// create header\nconst header = document.createElement(\"header\");\nheader.classList = \"header\";\n\n// create logo\nconst logo = document.createElement(\"img\");\nlogo.className = \"logo\";\nlogo.src = _assets_mark_svg__WEBPACK_IMPORTED_MODULE_0__;\nheader.appendChild(logo);\n\n// create basket shopping icon\nconst basketIcon = document.createElement(\"i\");\nbasketIcon.className = \"fa-solid fa-basket-shopping basketIcon\";\nheader.appendChild(basketIcon);\nbasketIcon.addEventListener(\"click\", () => {\n  // TODO:\n  _cart__WEBPACK_IMPORTED_MODULE_1__.cart.classList.toggle(\"showbar\");\n});\n\n\n//# sourceURL=webpack://task1/./src/header.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _header__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header */ \"./src/header.js\");\n/* harmony import */ var _main__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./main */ \"./src/main.js\");\n/* harmony import */ var _footer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./footer */ \"./src/footer.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n/* harmony import */ var _cart__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./cart */ \"./src/cart.js\");\n// import { shoppingList, discountlist } from \"./shoppingList\";\n\n\n\n\n\n\n\n(0,_storage__WEBPACK_IMPORTED_MODULE_4__.fetchLocalData)();\n(0,_cart__WEBPACK_IMPORTED_MODULE_5__.renderCart)();\n\n// create container\nconst container = document.createElement(\"div\");\ncontainer.classList = \"container\";\ndocument.body.appendChild(container);\n\ncontainer.appendChild(_header__WEBPACK_IMPORTED_MODULE_0__.header);\ncontainer.appendChild((0,_main__WEBPACK_IMPORTED_MODULE_1__.createMainElement)());\ncontainer.appendChild(_footer__WEBPACK_IMPORTED_MODULE_2__.footer);\n\n\n//# sourceURL=webpack://task1/./src/index.js?\n}");

/***/ }),

/***/ "./src/main.js":
/*!*********************!*\
  !*** ./src/main.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createMainElement: () => (/* binding */ createMainElement)\n/* harmony export */ });\n/* harmony import */ var _shopping_card__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./shopping-card */ \"./src/shopping-card.js\");\n/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data */ \"./src/data.js\");\n/* harmony import */ var _cart__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cart */ \"./src/cart.js\");\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n\n\n\n\n\n\n\n\nfunction createMainElement() {\n  const main = document.createElement(\"main\");\n  main.classList = \"main\";\n\n  // section one\n  const sectionOne = document.createElement(\"section\");\n  sectionOne.classList = \"section\";\n  main.appendChild(sectionOne);\n\n  // title\n  const title = document.createElement(\"h1\");\n  title.classList = \"title\";\n  title.innerHTML = \"Products\";\n  sectionOne.appendChild(title);\n\n  // section content\n  const sectionContent = document.createElement(\"div\");\n  sectionContent.classList = \"sectionContent\";\n  sectionOne.appendChild(sectionContent);\n\n  // create main page\n  _data__WEBPACK_IMPORTED_MODULE_1__.shoppingList.forEach((product, index) => {\n    const productInBasket = _data__WEBPACK_IMPORTED_MODULE_1__.shoppingBasket.find(\n      (item) => item.id === product.id\n    );\n    const quantity = productInBasket ? productInBasket.quantity : 0;\n    const productCardElement = (0,_shopping_card__WEBPACK_IMPORTED_MODULE_0__.createProductCardElement)(product, quantity);\n    sectionContent.appendChild(productCardElement);\n  });\n\n  return main;\n}\n\n// update quantity box\nfunction updateQuantityBox(addToCardBtn, productContent, product) {}\n\n\n//# sourceURL=webpack://task1/./src/main.js?\n}");

/***/ }),

/***/ "./src/shopping-card.js":
/*!******************************!*\
  !*** ./src/shopping-card.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addToCard: () => (/* binding */ addToCard),\n/* harmony export */   createProductCardElement: () => (/* binding */ createProductCardElement)\n/* harmony export */ });\n/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data */ \"./src/data.js\");\n/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storage */ \"./src/storage.js\");\n/* harmony import */ var _cart__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cart */ \"./src/cart.js\");\n\n\n\n\n\nfunction createProductCardElement(product, quantity) {\n  // product container\n  const productContainer = document.createElement(\"div\");\n  productContainer.className = \"product\";\n\n  // image container of product\n  const imgContainer = document.createElement(\"div\");\n  imgContainer.className = \"imgcontainer\";\n  productContainer.appendChild(imgContainer);\n\n  // image of product\n  const Productimage = document.createElement(\"img\");\n  Productimage.className = \"Productimage\";\n  Productimage.src = product.image;\n  imgContainer.appendChild(Productimage);\n\n  // content of product\n  const productContent = document.createElement(\"div\");\n  productContent.className = \"productContent\";\n  productContainer.appendChild(productContent);\n\n  // product name\n  const productName = document.createElement(\"h2\");\n  productName.innerHTML = `${product.name}`;\n  productContent.appendChild(productName);\n  // product price\n\n  const productPrice = document.createElement(\"h3\");\n  productPrice.innerHTML = `${product.price}$`;\n  productContent.appendChild(productPrice);\n\n  if (quantity === 0) {\n    // product button\n    const addToCardBtn = document.createElement(\"button\");\n    addToCardBtn.className = \"cardBtn\";\n    addToCardBtn.innerHTML = \"Add to cart\";\n    productContent.appendChild(addToCardBtn);\n    addToCardBtn.addEventListener(\"click\", (event) => {\n      // TODO:\n      addToCard(productContainer, product);\n    });\n  } else {\n    const controlCardBox = document.createElement(\"div\");\n    controlCardBox.classList = \"controlCardBox\";\n\n    // container of plus button and qantity and minus button\n    const quantityBox = document.createElement(\"div\");\n    quantityBox.classList = \"quantityBox\";\n\n    // create minus button\n    const minusBtn = document.createElement(\"button\");\n    minusBtn.innerHTML = \"-\";\n    minusBtn.classList.add(\"quantityBtn\");\n    quantityBox.appendChild(minusBtn);\n    minusBtn.addEventListener(\"click\", () => {\n      const findproductincart = _data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket.find((p) => p.id === product.id);\n      if (findproductincart.quantity > 1) {\n        quantity = findproductincart.quantity -= 1;\n\n        productQuantity.innerHTML = `${quantity}`;\n      } else {\n        (0,_cart__WEBPACK_IMPORTED_MODULE_2__.remove)(product);\n        const newProductElement = createProductCardElement(product, 0);\n        productContainer.replaceWith(newProductElement);\n\n        // controlCardBox.replaceWith(addToCardBtn);\n      }\n      (0,_storage__WEBPACK_IMPORTED_MODULE_1__.saveData)(_data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket);\n      (0,_cart__WEBPACK_IMPORTED_MODULE_2__.renderCart)();\n    });\n\n    // quantity\n    const productQuantity = document.createElement(\"span\");\n    productQuantity.innerHTML = `${quantity}`;\n    quantityBox.appendChild(productQuantity);\n\n    // create plusButton\n    const plusBtn = document.createElement(\"button\");\n    plusBtn.classList.add(\"quantityBtn\");\n    plusBtn.innerHTML = \"+\";\n    quantityBox.appendChild(plusBtn);\n    plusBtn.addEventListener(\"click\", () => {\n      quantity += 1;\n      productQuantity.innerHTML = `${quantity}`;\n      const findproductincart = _data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket.find((p) => p.id === product.id);\n\n      findproductincart.quantity = quantity;\n      (0,_storage__WEBPACK_IMPORTED_MODULE_1__.saveData)(_data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket);\n      (0,_cart__WEBPACK_IMPORTED_MODULE_2__.renderCart)();\n    });\n\n    // create remove button\n    const removeBtn = document.createElement(\"button\");\n    removeBtn.classList.add(\"quantityBtn\");\n    removeBtn.innerHTML = \"Remove\";\n    controlCardBox.appendChild(removeBtn);\n    removeBtn.addEventListener(\"click\", () => {\n      (0,_cart__WEBPACK_IMPORTED_MODULE_2__.remove)(product);\n      const newProductElement = createProductCardElement(product, 0);\n      productContainer.replaceWith(newProductElement);\n    });\n\n    controlCardBox.appendChild(quantityBox);\n    productContent.appendChild(controlCardBox);\n  }\n\n  return productContainer;\n}\n\n// add to shopping basket\nfunction addToCard(productContainer, product) {\n  _data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket.push({ ...product, quantity: 1 });\n\n  const newProductElement = createProductCardElement(product, 1);\n  productContainer.replaceWith(newProductElement);\n  (0,_storage__WEBPACK_IMPORTED_MODULE_1__.saveData)(_data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket);\n  (0,_cart__WEBPACK_IMPORTED_MODULE_2__.renderCart)();\n}\n\n\n//# sourceURL=webpack://task1/./src/shopping-card.js?\n}");

/***/ }),

/***/ "./src/storage.js":
/*!************************!*\
  !*** ./src/storage.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   fetchLocalData: () => (/* binding */ fetchLocalData),\n/* harmony export */   saveData: () => (/* binding */ saveData)\n/* harmony export */ });\n/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./data */ \"./src/data.js\");\n\n\nfunction saveData(list) {\n  if (list) localStorage.setItem(\"data\", JSON.stringify(list));\n}\n\nfunction fetchLocalData() {\n  const items = localStorage.getItem(\"data\");\n  const list = items ? JSON.parse(items) : [];\n  _data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket.length = 0;\n\n  _data__WEBPACK_IMPORTED_MODULE_0__.shoppingBasket.push(...list);\n}\n\n\n//# sourceURL=webpack://task1/./src/storage.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://task1/./src/styles.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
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
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;