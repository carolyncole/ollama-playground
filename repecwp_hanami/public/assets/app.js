(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/jquery/dist/jquery.js
  var require_jquery = __commonJS({
    "node_modules/jquery/dist/jquery.js"(exports, module2) {
      (function(global, factory) {
        "use strict";
        if (typeof module2 === "object" && typeof module2.exports === "object") {
          module2.exports = global.document ? factory(global, true) : function(w) {
            if (!w.document) {
              throw new Error("jQuery requires a window with a document");
            }
            return factory(w);
          };
        } else {
          factory(global);
        }
      })(typeof window !== "undefined" ? window : exports, function(window2, noGlobal) {
        "use strict";
        var arr = [];
        var getProto = Object.getPrototypeOf;
        var slice = arr.slice;
        var flat = arr.flat ? function(array) {
          return arr.flat.call(array);
        } : function(array) {
          return arr.concat.apply([], array);
        };
        var push = arr.push;
        var indexOf = arr.indexOf;
        var class2type = {};
        var toString = class2type.toString;
        var hasOwn = class2type.hasOwnProperty;
        var fnToString = hasOwn.toString;
        var ObjectFunctionString = fnToString.call(Object);
        var support = {};
        var isFunction = function isFunction2(obj) {
          return typeof obj === "function" && typeof obj.nodeType !== "number" && typeof obj.item !== "function";
        };
        var isWindow = function isWindow2(obj) {
          return obj != null && obj === obj.window;
        };
        var document2 = window2.document;
        var preservedScriptAttributes = {
          type: true,
          src: true,
          nonce: true,
          noModule: true
        };
        function DOMEval(code, node, doc) {
          doc = doc || document2;
          var i, val, script = doc.createElement("script");
          script.text = code;
          if (node) {
            for (i in preservedScriptAttributes) {
              val = node[i] || node.getAttribute && node.getAttribute(i);
              if (val) {
                script.setAttribute(i, val);
              }
            }
          }
          if (doc.head.appendChild(script).parentNode) {
            script.parentNode.removeChild(script);
          }
        }
        function toType(obj) {
          if (obj == null) {
            return obj + "";
          }
          return typeof obj === "object" || typeof obj === "function" ? class2type[toString.call(obj)] || "object" : typeof obj;
        }
        var version = "3.8.0", rhtmlSuffix = /HTML$/i, jQuery2 = function(selector, context) {
          return new jQuery2.fn.init(selector, context);
        };
        jQuery2.fn = jQuery2.prototype = {
          // The current version of jQuery being used
          jquery: version,
          constructor: jQuery2,
          // The default length of a jQuery object is 0
          length: 0,
          toArray: function() {
            return slice.call(this);
          },
          // Get the Nth element in the matched element set OR
          // Get the whole matched element set as a clean array
          get: function(num) {
            if (num == null) {
              return slice.call(this);
            }
            return num < 0 ? this[num + this.length] : this[num];
          },
          // Take an array of elements and push it onto the stack
          // (returning the new matched element set)
          pushStack: function(elems) {
            var ret = jQuery2.merge(this.constructor(), elems);
            ret.prevObject = this;
            return ret;
          },
          // Execute a callback for every element in the matched set.
          each: function(callback) {
            return jQuery2.each(this, callback);
          },
          map: function(callback) {
            return this.pushStack(jQuery2.map(this, function(elem, i) {
              return callback.call(elem, i, elem);
            }));
          },
          slice: function() {
            return this.pushStack(slice.apply(this, arguments));
          },
          first: function() {
            return this.eq(0);
          },
          last: function() {
            return this.eq(-1);
          },
          even: function() {
            return this.pushStack(jQuery2.grep(this, function(_elem, i) {
              return (i + 1) % 2;
            }));
          },
          odd: function() {
            return this.pushStack(jQuery2.grep(this, function(_elem, i) {
              return i % 2;
            }));
          },
          eq: function(i) {
            var len = this.length, j = +i + (i < 0 ? len : 0);
            return this.pushStack(j >= 0 && j < len ? [this[j]] : []);
          },
          end: function() {
            return this.prevObject || this.constructor();
          }
        };
        jQuery2.extend = jQuery2.fn.extend = function() {
          var options, name, src, copy, copyIsArray, clone, target = arguments[0] || {}, i = 1, length = arguments.length, deep = false;
          if (typeof target === "boolean") {
            deep = target;
            target = arguments[i] || {};
            i++;
          }
          if (typeof target !== "object" && !isFunction(target)) {
            target = {};
          }
          if (i === length) {
            target = this;
            i--;
          }
          for (; i < length; i++) {
            if ((options = arguments[i]) != null) {
              for (name in options) {
                copy = options[name];
                if (name === "__proto__" || target === copy) {
                  continue;
                }
                if (deep && copy && (jQuery2.isPlainObject(copy) || (copyIsArray = Array.isArray(copy)))) {
                  src = target[name];
                  if (copyIsArray && !Array.isArray(src)) {
                    clone = [];
                  } else if (!copyIsArray && !jQuery2.isPlainObject(src)) {
                    clone = {};
                  } else {
                    clone = src;
                  }
                  copyIsArray = false;
                  target[name] = jQuery2.extend(deep, clone, copy);
                } else if (copy !== void 0) {
                  target[name] = copy;
                }
              }
            }
          }
          return target;
        };
        jQuery2.extend({
          // Unique for each copy of jQuery on the page
          expando: "jQuery" + (version + Math.random()).replace(/\D/g, ""),
          // Assume jQuery is ready without the ready module
          isReady: true,
          error: function(msg) {
            throw new Error(msg);
          },
          noop: function() {
          },
          isPlainObject: function(obj) {
            var proto, Ctor;
            if (!obj || toString.call(obj) !== "[object Object]") {
              return false;
            }
            proto = getProto(obj);
            if (!proto) {
              return true;
            }
            Ctor = hasOwn.call(proto, "constructor") && proto.constructor;
            return typeof Ctor === "function" && fnToString.call(Ctor) === ObjectFunctionString;
          },
          isEmptyObject: function(obj) {
            var name;
            for (name in obj) {
              return false;
            }
            return true;
          },
          // Evaluates a script in a provided context; falls back to the global one
          // if not specified.
          globalEval: function(code, options, doc) {
            DOMEval(code, { nonce: options && options.nonce }, doc);
          },
          each: function(obj, callback) {
            var length, i = 0;
            if (isArrayLike(obj)) {
              length = obj.length;
              for (; i < length; i++) {
                if (callback.call(obj[i], i, obj[i]) === false) {
                  break;
                }
              }
            } else {
              for (i in obj) {
                if (callback.call(obj[i], i, obj[i]) === false) {
                  break;
                }
              }
            }
            return obj;
          },
          // Retrieve the text value of an array of DOM nodes
          text: function(elem) {
            var node, ret = "", i = 0, nodeType = elem.nodeType;
            if (!nodeType) {
              while (node = elem[i++]) {
                ret += jQuery2.text(node);
              }
            }
            if (nodeType === 1 || nodeType === 11) {
              return elem.textContent;
            }
            if (nodeType === 9) {
              return elem.documentElement.textContent;
            }
            if (nodeType === 3 || nodeType === 4) {
              return elem.nodeValue;
            }
            return ret;
          },
          // results is for internal usage only
          makeArray: function(arr2, results) {
            var ret = results || [];
            if (arr2 != null) {
              if (isArrayLike(Object(arr2))) {
                jQuery2.merge(
                  ret,
                  typeof arr2 === "string" ? [arr2] : arr2
                );
              } else {
                push.call(ret, arr2);
              }
            }
            return ret;
          },
          inArray: function(elem, arr2, i) {
            return arr2 == null ? -1 : indexOf.call(arr2, elem, i);
          },
          isXMLDoc: function(elem) {
            var namespace = elem && elem.namespaceURI, docElem = elem && (elem.ownerDocument || elem).documentElement;
            return !rhtmlSuffix.test(namespace || docElem && docElem.nodeName || "HTML");
          },
          // Support: Android <=4.0 only, PhantomJS 1 only
          // push.apply(_, arraylike) throws on ancient WebKit
          merge: function(first, second) {
            var len = +second.length, j = 0, i = first.length;
            for (; j < len; j++) {
              first[i++] = second[j];
            }
            first.length = i;
            return first;
          },
          grep: function(elems, callback, invert) {
            var callbackInverse, matches = [], i = 0, length = elems.length, callbackExpect = !invert;
            for (; i < length; i++) {
              callbackInverse = !callback(elems[i], i);
              if (callbackInverse !== callbackExpect) {
                matches.push(elems[i]);
              }
            }
            return matches;
          },
          // arg is for internal usage only
          map: function(elems, callback, arg) {
            var length, value, i = 0, ret = [];
            if (isArrayLike(elems)) {
              length = elems.length;
              for (; i < length; i++) {
                value = callback(elems[i], i, arg);
                if (value != null) {
                  ret.push(value);
                }
              }
            } else {
              for (i in elems) {
                value = callback(elems[i], i, arg);
                if (value != null) {
                  ret.push(value);
                }
              }
            }
            return flat(ret);
          },
          // A global GUID counter for objects
          guid: 1,
          // jQuery.support is not used in Core but other projects attach their
          // properties to it so it needs to exist.
          support
        });
        if (typeof Symbol === "function") {
          jQuery2.fn[Symbol.iterator] = arr[Symbol.iterator];
        }
        jQuery2.each(
          "Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
          function(_i, name) {
            class2type["[object " + name + "]"] = name.toLowerCase();
          }
        );
        function isArrayLike(obj) {
          var length = !!obj && "length" in obj && obj.length, type = toType(obj);
          if (isFunction(obj) || isWindow(obj)) {
            return false;
          }
          return type === "array" || length === 0 || typeof length === "number" && length > 0 && length - 1 in obj;
        }
        function nodeName(elem, name) {
          return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();
        }
        var pop = arr.pop;
        var sort = arr.sort;
        var splice = arr.splice;
        var whitespace = "[\\x20\\t\\r\\n\\f]";
        var rtrimCSS = new RegExp(
          "^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
          "g"
        );
        jQuery2.contains = function(a, b) {
          var bup = b && b.parentNode;
          return a === bup || !!(bup && bup.nodeType === 1 && // Support: IE 9 - 11+
          // IE doesn't have `contains` on SVG.
          (a.contains ? a.contains(bup) : a.compareDocumentPosition && a.compareDocumentPosition(bup) & 16));
        };
        var rcssescape = /^-$|([\0-\x1f\x7f]|^-?\d)|[^\x80-\uFFFF\w-]/g;
        function fcssescape(ch, asCodePoint) {
          if (asCodePoint) {
            if (ch === "\0") {
              return "\uFFFD";
            }
            return ch.slice(0, -1) + "\\" + ch.charCodeAt(ch.length - 1).toString(16) + " ";
          }
          return "\\" + ch;
        }
        jQuery2.escapeSelector = function(sel) {
          return (sel + "").replace(rcssescape, fcssescape);
        };
        var preferredDoc = document2, pushNative = push;
        (function() {
          var i, Expr, outermostContext, sortInput, hasDuplicate, push2 = pushNative, document3, documentElement2, documentIsHTML, rbuggyQSA, matches, expando = jQuery2.expando, dirruns = 0, done = 0, classCache = createCache(), tokenCache = createCache(), compilerCache = createCache(), nonnativeSelectorCache = createCache(), sortOrder = function(a, b) {
            if (a === b) {
              hasDuplicate = true;
            }
            return 0;
          }, booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", escape = "\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\[^\\da-fA-F\\r\\n\\f]", identifier = "(?:" + escape + "|[\\w-]|[^\\0-\\x7f])+", attributes = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace + // Operator (capture 2)
          "*([*^$|!~]?=)" + whitespace + // "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
          `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` + identifier + "))|)" + whitespace + "*\\]", pseudos = ":(" + identifier + `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` + attributes + ")*)|.*)\\)|)", rwhitespace = new RegExp(whitespace + "+", "g"), rcomma = new RegExp("^" + whitespace + "*," + whitespace + "*"), rleadingCombinator = new RegExp("^" + whitespace + "*([>+~]|" + whitespace + ")" + whitespace + "*"), rdescend = new RegExp(whitespace + "|>"), rpseudo = new RegExp(pseudos), ridentifier = new RegExp("^" + identifier + "$"), matchExpr = {
            ID: new RegExp("^#(" + identifier + ")"),
            CLASS: new RegExp("^\\.(" + identifier + ")"),
            TAG: new RegExp("^(" + identifier + "|[*])"),
            ATTR: new RegExp("^" + attributes),
            PSEUDO: new RegExp("^" + pseudos),
            CHILD: new RegExp(
              "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" + whitespace + "*(\\d+)|))" + whitespace + "*\\)|)",
              "i"
            ),
            bool: new RegExp("^(?:" + booleans + ")$", "i"),
            // For use in libraries implementing .is()
            // We use this for POS matching in `select`
            needsContext: new RegExp("^" + whitespace + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace + "*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i")
          }, rinputs = /^(?:input|select|textarea|button)$/i, rheader = /^h\d$/i, rquickExpr2 = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, rsibling = /[+~]/, runescape = new RegExp("\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\([^\\da-fA-F\\r\\n\\f])", "g"), funescape = function(escape2, nonHex) {
            var high = "0x" + escape2.slice(1) - 65536;
            if (nonHex) {
              return nonHex;
            }
            return high < 0 ? String.fromCharCode(high + 65536) : String.fromCharCode(high >> 10 | 55296, high & 1023 | 56320);
          }, unloadHandler = function() {
            setDocument();
          }, inDisabledFieldset = addCombinator(
            function(elem) {
              return elem.disabled === true && nodeName(elem, "fieldset");
            },
            { dir: "parentNode", next: "legend" }
          );
          function safeActiveElement() {
            try {
              return document3.activeElement;
            } catch (_) {
            }
          }
          try {
            push2.apply(
              arr = slice.call(preferredDoc.childNodes),
              preferredDoc.childNodes
            );
            arr[preferredDoc.childNodes.length].nodeType;
          } catch (_) {
            push2 = {
              apply: function(target, els) {
                pushNative.apply(target, slice.call(els));
              },
              call: function(target) {
                pushNative.apply(target, slice.call(arguments, 1));
              }
            };
          }
          function find(selector, context, results, seed) {
            var m, i2, elem, nid, match, groups, newSelector, newContext = context && context.ownerDocument, nodeType = context ? context.nodeType : 9;
            results = results || [];
            if (typeof selector !== "string" || !selector || nodeType !== 1 && nodeType !== 9 && nodeType !== 11) {
              return results;
            }
            if (!seed) {
              setDocument(context);
              context = context || document3;
              if (documentIsHTML) {
                if (nodeType !== 11 && (match = rquickExpr2.exec(selector))) {
                  if (m = match[1]) {
                    if (nodeType === 9) {
                      if (elem = context.getElementById(m)) {
                        if (elem.id === m) {
                          push2.call(results, elem);
                          return results;
                        }
                      } else {
                        return results;
                      }
                    } else {
                      if (newContext && (elem = newContext.getElementById(m)) && find.contains(context, elem) && elem.id === m) {
                        push2.call(results, elem);
                        return results;
                      }
                    }
                  } else if (match[2]) {
                    push2.apply(results, context.getElementsByTagName(selector));
                    return results;
                  } else if ((m = match[3]) && context.getElementsByClassName) {
                    push2.apply(results, context.getElementsByClassName(m));
                    return results;
                  }
                }
                if (!nonnativeSelectorCache[selector + " "] && (!rbuggyQSA || !rbuggyQSA.test(selector))) {
                  newSelector = selector;
                  newContext = context;
                  if (nodeType === 1 && (rdescend.test(selector) || rleadingCombinator.test(selector))) {
                    newContext = rsibling.test(selector) && testContext(context.parentNode) || context;
                    if (newContext != context || !support.scope) {
                      if (nid = context.getAttribute("id")) {
                        nid = jQuery2.escapeSelector(nid);
                      } else {
                        context.setAttribute("id", nid = expando);
                      }
                    }
                    groups = tokenize(selector);
                    i2 = groups.length;
                    while (i2--) {
                      groups[i2] = (nid ? "#" + nid : ":scope") + " " + toSelector(groups[i2]);
                    }
                    newSelector = groups.join(",");
                  }
                  try {
                    push2.apply(
                      results,
                      newContext.querySelectorAll(newSelector)
                    );
                    return results;
                  } catch (_) {
                    nonnativeSelectorCache(selector, true);
                  } finally {
                    if (nid === expando) {
                      context.removeAttribute("id");
                    }
                  }
                }
              }
            }
            return select(selector.replace(rtrimCSS, "$1"), context, results, seed);
          }
          function createCache() {
            var keys = [];
            function cache(key, value) {
              if (keys.push(key + " ") > Expr.cacheLength) {
                delete cache[keys.shift()];
              }
              return cache[key + " "] = value;
            }
            return cache;
          }
          function markFunction(fn) {
            fn[expando] = true;
            return fn;
          }
          function assert(fn) {
            var el = document3.createElement("fieldset");
            try {
              return !!fn(el);
            } catch (_) {
              return false;
            } finally {
              if (el.parentNode) {
                el.parentNode.removeChild(el);
              }
              el = null;
            }
          }
          function createInputPseudo(type) {
            return function(elem) {
              return nodeName(elem, "input") && elem.type === type;
            };
          }
          function createButtonPseudo(type) {
            return function(elem) {
              return (nodeName(elem, "input") || nodeName(elem, "button")) && elem.type === type;
            };
          }
          function createDisabledPseudo(disabled) {
            return function(elem) {
              if ("form" in elem) {
                if (elem.parentNode && elem.disabled === false) {
                  if ("label" in elem) {
                    if ("label" in elem.parentNode) {
                      return elem.parentNode.disabled === disabled;
                    } else {
                      return elem.disabled === disabled;
                    }
                  }
                  return elem.isDisabled === disabled || // Where there is no isDisabled, check manually
                  elem.isDisabled !== !disabled && inDisabledFieldset(elem) === disabled;
                }
                return elem.disabled === disabled;
              } else if ("label" in elem) {
                return elem.disabled === disabled;
              }
              return false;
            };
          }
          function createPositionalPseudo(fn) {
            return markFunction(function(argument) {
              argument = +argument;
              return markFunction(function(seed, matches2) {
                var j, matchIndexes = fn([], seed.length, argument), i2 = matchIndexes.length;
                while (i2--) {
                  if (seed[j = matchIndexes[i2]]) {
                    seed[j] = !(matches2[j] = seed[j]);
                  }
                }
              });
            });
          }
          function testContext(context) {
            return context && typeof context.getElementsByTagName !== "undefined" && context;
          }
          function setDocument(node) {
            var subWindow, doc = node ? node.ownerDocument || node : preferredDoc;
            if (doc == document3 || doc.nodeType !== 9 || !doc.documentElement) {
              return document3;
            }
            document3 = doc;
            documentElement2 = document3.documentElement;
            documentIsHTML = !jQuery2.isXMLDoc(document3);
            matches = documentElement2.matches || documentElement2.webkitMatchesSelector || documentElement2.msMatchesSelector;
            if (documentElement2.msMatchesSelector && // Support: IE 11+, Edge 17 - 18+
            // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
            // two documents; shallow comparisons work.
            // eslint-disable-next-line eqeqeq
            preferredDoc != document3 && (subWindow = document3.defaultView) && subWindow.top !== subWindow) {
              subWindow.addEventListener("unload", unloadHandler);
            }
            support.getById = assert(function(el) {
              documentElement2.appendChild(el).id = jQuery2.expando;
              return !document3.getElementsByName || !document3.getElementsByName(jQuery2.expando).length;
            });
            support.disconnectedMatch = assert(function(el) {
              return matches.call(el, "*");
            });
            support.scope = assert(function() {
              return document3.querySelectorAll(":scope");
            });
            support.cssHas = assert(function() {
              try {
                document3.querySelector(":has(*,:jqfake)");
                return false;
              } catch (_) {
                return true;
              }
            });
            if (support.getById) {
              Expr.filter.ID = function(id) {
                var attrId = id.replace(runescape, funescape);
                return function(elem) {
                  return elem.getAttribute("id") === attrId;
                };
              };
              Expr.find.ID = function(id, context) {
                if (typeof context.getElementById !== "undefined" && documentIsHTML) {
                  var elem = context.getElementById(id);
                  return elem ? [elem] : [];
                }
              };
            } else {
              Expr.filter.ID = function(id) {
                var attrId = id.replace(runescape, funescape);
                return function(elem) {
                  var node2 = typeof elem.getAttributeNode !== "undefined" && elem.getAttributeNode("id");
                  return node2 && node2.value === attrId;
                };
              };
              Expr.find.ID = function(id, context) {
                if (typeof context.getElementById !== "undefined" && documentIsHTML) {
                  var node2, i2, elems, elem = context.getElementById(id);
                  if (elem) {
                    node2 = elem.getAttributeNode("id");
                    if (node2 && node2.value === id) {
                      return [elem];
                    }
                    elems = context.getElementsByName(id);
                    i2 = 0;
                    while (elem = elems[i2++]) {
                      node2 = elem.getAttributeNode("id");
                      if (node2 && node2.value === id) {
                        return [elem];
                      }
                    }
                  }
                  return [];
                }
              };
            }
            Expr.find.TAG = function(tag, context) {
              if (typeof context.getElementsByTagName !== "undefined") {
                return context.getElementsByTagName(tag);
              } else {
                return context.querySelectorAll(tag);
              }
            };
            Expr.find.CLASS = function(className, context) {
              if (typeof context.getElementsByClassName !== "undefined" && documentIsHTML) {
                return context.getElementsByClassName(className);
              }
            };
            rbuggyQSA = [];
            assert(function(el) {
              var input;
              documentElement2.appendChild(el).innerHTML = "<a id='" + expando + "' href='' disabled='disabled'></a><select id='" + expando + "-\r\\' disabled='disabled'><option selected=''></option></select>";
              if (!el.querySelectorAll("[selected]").length) {
                rbuggyQSA.push("\\[" + whitespace + "*(?:value|" + booleans + ")");
              }
              if (!el.querySelectorAll("[id~=" + expando + "-]").length) {
                rbuggyQSA.push("~=");
              }
              if (!el.querySelectorAll("a#" + expando + "+*").length) {
                rbuggyQSA.push(".#.+[+~]");
              }
              if (!el.querySelectorAll(":checked").length) {
                rbuggyQSA.push(":checked");
              }
              input = document3.createElement("input");
              input.setAttribute("type", "hidden");
              el.appendChild(input).setAttribute("name", "D");
              documentElement2.appendChild(el).disabled = true;
              if (el.querySelectorAll(":disabled").length !== 2) {
                rbuggyQSA.push(":enabled", ":disabled");
              }
              input = document3.createElement("input");
              input.setAttribute("name", "");
              el.appendChild(input);
              if (!el.querySelectorAll("[name='']").length) {
                rbuggyQSA.push("\\[" + whitespace + "*name" + whitespace + "*=" + whitespace + `*(?:''|"")`);
              }
            });
            if (!support.cssHas) {
              rbuggyQSA.push(":has");
            }
            rbuggyQSA = rbuggyQSA.length && new RegExp(rbuggyQSA.join("|"));
            sortOrder = function(a, b) {
              if (a == b) {
                hasDuplicate = true;
                return 0;
              }
              var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
              if (compare) {
                return compare;
              }
              compare = (a.ownerDocument || a) == (b.ownerDocument || b) ? a.compareDocumentPosition(b) : (
                // Otherwise we know they are disconnected
                1
              );
              if (compare & 1 || !support.sortDetached && b.compareDocumentPosition(a) === compare) {
                if (a == document3 || a.ownerDocument == preferredDoc && find.contains(preferredDoc, a)) {
                  return -1;
                }
                if (b == document3 || b.ownerDocument == preferredDoc && find.contains(preferredDoc, b)) {
                  return 1;
                }
                return sortInput ? indexOf.call(sortInput, a) - indexOf.call(sortInput, b) : 0;
              }
              return compare & 4 ? -1 : 1;
            };
            return document3;
          }
          find.matches = function(expr, elements) {
            return find(expr, null, null, elements);
          };
          find.matchesSelector = function(elem, expr) {
            setDocument(elem);
            if (documentIsHTML && !nonnativeSelectorCache[expr + " "] && (!rbuggyQSA || !rbuggyQSA.test(expr))) {
              try {
                var ret = matches.call(elem, expr);
                if (ret || support.disconnectedMatch || // As well, disconnected nodes are said to be in a document
                // fragment in IE 9
                elem.document && elem.document.nodeType !== 11) {
                  return ret;
                }
              } catch (_) {
                nonnativeSelectorCache(expr, true);
              }
            }
            return find(expr, document3, null, [elem]).length > 0;
          };
          find.contains = function(context, elem) {
            if ((context.ownerDocument || context) != document3) {
              setDocument(context);
            }
            return jQuery2.contains(context, elem);
          };
          find.attr = function(elem, name) {
            if ((elem.ownerDocument || elem) != document3) {
              setDocument(elem);
            }
            var fn = Expr.attrHandle[name.toLowerCase()], val = fn && hasOwn.call(Expr.attrHandle, name.toLowerCase()) ? fn(elem, name, !documentIsHTML) : void 0;
            if (val !== void 0) {
              return val;
            }
            return elem.getAttribute(name);
          };
          find.error = function(msg) {
            throw new Error("Syntax error, unrecognized expression: " + msg);
          };
          jQuery2.uniqueSort = function(results) {
            var elem, duplicates = [], j = 0, i2 = 0;
            hasDuplicate = !support.sortStable;
            sortInput = !support.sortStable && slice.call(results, 0);
            sort.call(results, sortOrder);
            if (hasDuplicate) {
              while (elem = results[i2++]) {
                if (elem === results[i2]) {
                  j = duplicates.push(i2);
                }
              }
              while (j--) {
                splice.call(results, duplicates[j], 1);
              }
            }
            sortInput = null;
            return results;
          };
          jQuery2.fn.uniqueSort = function() {
            return this.pushStack(jQuery2.uniqueSort(slice.apply(this)));
          };
          Expr = jQuery2.expr = {
            // Can be adjusted by the user
            cacheLength: 50,
            createPseudo: markFunction,
            match: matchExpr,
            attrHandle: {},
            find: {},
            relative: {
              ">": { dir: "parentNode", first: true },
              " ": { dir: "parentNode" },
              "+": { dir: "previousSibling", first: true },
              "~": { dir: "previousSibling" }
            },
            preFilter: {
              ATTR: function(match) {
                match[1] = match[1].replace(runescape, funescape);
                match[3] = (match[3] || match[4] || match[5] || "").replace(runescape, funescape);
                if (match[2] === "~=") {
                  match[3] = " " + match[3] + " ";
                }
                return match.slice(0, 4);
              },
              CHILD: function(match) {
                match[1] = match[1].toLowerCase();
                if (match[1].slice(0, 3) === "nth") {
                  if (!match[3]) {
                    find.error(match[0]);
                  }
                  match[4] = +(match[4] ? match[5] + (match[6] || 1) : 2 * (match[3] === "even" || match[3] === "odd"));
                  match[5] = +(match[7] + match[8] || match[3] === "odd");
                } else if (match[3]) {
                  find.error(match[0]);
                }
                return match;
              },
              PSEUDO: function(match) {
                var excess, unquoted = !match[6] && match[2];
                if (matchExpr.CHILD.test(match[0])) {
                  return null;
                }
                if (match[3]) {
                  match[2] = match[4] || match[5] || "";
                } else if (unquoted && rpseudo.test(unquoted) && // Get excess from tokenize (recursively)
                (excess = tokenize(unquoted, true)) && // advance to the next closing parenthesis
                (excess = unquoted.indexOf(")", unquoted.length - excess) - unquoted.length)) {
                  match[0] = match[0].slice(0, excess);
                  match[2] = unquoted.slice(0, excess);
                }
                return match.slice(0, 3);
              }
            },
            filter: {
              TAG: function(nodeNameSelector) {
                var expectedNodeName = nodeNameSelector.replace(runescape, funescape).toLowerCase();
                return nodeNameSelector === "*" ? function() {
                  return true;
                } : function(elem) {
                  return nodeName(elem, expectedNodeName);
                };
              },
              CLASS: function(className) {
                var pattern = classCache[className + " "];
                return pattern || (pattern = new RegExp("(^|" + whitespace + ")" + className + "(" + whitespace + "|$)")) && classCache(className, function(elem) {
                  return pattern.test(
                    typeof elem.className === "string" && elem.className || typeof elem.getAttribute !== "undefined" && elem.getAttribute("class") || ""
                  );
                });
              },
              ATTR: function(name, operator, check) {
                return function(elem) {
                  var result = find.attr(elem, name);
                  if (result == null) {
                    return operator === "!=";
                  }
                  if (!operator) {
                    return true;
                  }
                  result += "";
                  if (operator === "=") {
                    return result === check;
                  }
                  if (operator === "!=") {
                    return result !== check;
                  }
                  if (operator === "^=") {
                    return check && result.indexOf(check) === 0;
                  }
                  if (operator === "*=") {
                    return check && result.indexOf(check) > -1;
                  }
                  if (operator === "$=") {
                    return check && result.slice(-check.length) === check;
                  }
                  if (operator === "~=") {
                    return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check) > -1;
                  }
                  if (operator === "|=") {
                    return result === check || result.slice(0, check.length + 1) === check + "-";
                  }
                  return false;
                };
              },
              CHILD: function(type, what, _argument, first, last) {
                var simple = type.slice(0, 3) !== "nth", forward = type.slice(-4) !== "last", ofType = what === "of-type";
                return first === 1 && last === 0 ? (
                  // Shortcut for :nth-*(n)
                  function(elem) {
                    return !!elem.parentNode;
                  }
                ) : function(elem, _context, xml) {
                  var cache, outerCache, node, nodeIndex, start, dir2 = simple !== forward ? "nextSibling" : "previousSibling", parent = elem.parentNode, name = ofType && elem.nodeName.toLowerCase(), useCache = !xml && !ofType, diff = false;
                  if (parent) {
                    if (simple) {
                      while (dir2) {
                        node = elem;
                        while (node = node[dir2]) {
                          if (ofType ? nodeName(node, name) : node.nodeType === 1) {
                            return false;
                          }
                        }
                        start = dir2 = type === "only" && !start && "nextSibling";
                      }
                      return true;
                    }
                    start = [forward ? parent.firstChild : parent.lastChild];
                    if (forward && useCache) {
                      outerCache = parent[expando] || (parent[expando] = {});
                      cache = outerCache[type] || [];
                      nodeIndex = cache[0] === dirruns && cache[1];
                      diff = nodeIndex && cache[2];
                      node = nodeIndex && parent.childNodes[nodeIndex];
                      while (node = ++nodeIndex && node && node[dir2] || // Fallback to seeking `elem` from the start
                      (diff = nodeIndex = 0) || start.pop()) {
                        if (node.nodeType === 1 && ++diff && node === elem) {
                          outerCache[type] = [dirruns, nodeIndex, diff];
                          break;
                        }
                      }
                    } else {
                      if (useCache) {
                        outerCache = elem[expando] || (elem[expando] = {});
                        cache = outerCache[type] || [];
                        nodeIndex = cache[0] === dirruns && cache[1];
                        diff = nodeIndex;
                      }
                      if (diff === false) {
                        while (node = ++nodeIndex && node && node[dir2] || (diff = nodeIndex = 0) || start.pop()) {
                          if ((ofType ? nodeName(node, name) : node.nodeType === 1) && ++diff) {
                            if (useCache) {
                              outerCache = node[expando] || (node[expando] = {});
                              outerCache[type] = [dirruns, diff];
                            }
                            if (node === elem) {
                              break;
                            }
                          }
                        }
                      }
                    }
                    diff -= last;
                    return diff === first || diff % first === 0 && diff / first >= 0;
                  }
                };
              },
              PSEUDO: function(pseudo, argument) {
                var args, fn = Expr.pseudos[pseudo] || Expr.setFilters[pseudo.toLowerCase()] || find.error("unsupported pseudo: " + pseudo);
                if (fn[expando]) {
                  return fn(argument);
                }
                if (fn.length > 1) {
                  args = [pseudo, pseudo, "", argument];
                  return Expr.setFilters.hasOwnProperty(pseudo.toLowerCase()) ? markFunction(function(seed, matches2) {
                    var idx, matched = fn(seed, argument), i2 = matched.length;
                    while (i2--) {
                      idx = indexOf.call(seed, matched[i2]);
                      seed[idx] = !(matches2[idx] = matched[i2]);
                    }
                  }) : function(elem) {
                    return fn(elem, 0, args);
                  };
                }
                return fn;
              }
            },
            pseudos: {
              // Potentially complex pseudos
              not: markFunction(function(selector) {
                var input = [], results = [], matcher = compile(selector.replace(rtrimCSS, "$1"));
                return matcher[expando] ? markFunction(function(seed, matches2, _context, xml) {
                  var elem, unmatched = matcher(seed, null, xml, []), i2 = seed.length;
                  while (i2--) {
                    if (elem = unmatched[i2]) {
                      seed[i2] = !(matches2[i2] = elem);
                    }
                  }
                }) : function(elem, _context, xml) {
                  input[0] = elem;
                  matcher(input, null, xml, results);
                  input[0] = null;
                  return !results.pop();
                };
              }),
              has: markFunction(function(selector) {
                return function(elem) {
                  return find(selector, elem).length > 0;
                };
              }),
              contains: markFunction(function(text) {
                text = text.replace(runescape, funescape);
                return function(elem) {
                  return (elem.textContent || jQuery2.text(elem)).indexOf(text) > -1;
                };
              }),
              // "Whether an element is represented by a :lang() selector
              // is based solely on the element's language value
              // being equal to the identifier C,
              // or beginning with the identifier C immediately followed by "-".
              // The matching of C against the element's language value is performed case-insensitively.
              // The identifier C does not have to be a valid language name."
              // https://www.w3.org/TR/selectors/#lang-pseudo
              lang: markFunction(function(lang) {
                if (!ridentifier.test(lang || "")) {
                  find.error("unsupported lang: " + lang);
                }
                lang = lang.replace(runescape, funescape).toLowerCase();
                return function(elem) {
                  var elemLang;
                  do {
                    if (elemLang = documentIsHTML ? elem.lang : elem.getAttribute("xml:lang") || elem.getAttribute("lang")) {
                      elemLang = elemLang.toLowerCase();
                      return elemLang === lang || elemLang.indexOf(lang + "-") === 0;
                    }
                  } while ((elem = elem.parentNode) && elem.nodeType === 1);
                  return false;
                };
              }),
              // Miscellaneous
              target: function(elem) {
                var hash = window2.location && window2.location.hash;
                return hash && hash.slice(1) === elem.id;
              },
              root: function(elem) {
                return elem === documentElement2;
              },
              focus: function(elem) {
                return elem === safeActiveElement() && document3.hasFocus() && !!(elem.type || elem.href || ~elem.tabIndex);
              },
              // Boolean properties
              enabled: createDisabledPseudo(false),
              disabled: createDisabledPseudo(true),
              checked: function(elem) {
                return nodeName(elem, "input") && !!elem.checked || nodeName(elem, "option") && !!elem.selected;
              },
              selected: function(elem) {
                if (elem.parentNode) {
                  elem.parentNode.selectedIndex;
                }
                return elem.selected === true;
              },
              // Contents
              empty: function(elem) {
                for (elem = elem.firstChild; elem; elem = elem.nextSibling) {
                  if (elem.nodeType < 6) {
                    return false;
                  }
                }
                return true;
              },
              parent: function(elem) {
                return !Expr.pseudos.empty(elem);
              },
              // Element/input types
              header: function(elem) {
                return rheader.test(elem.nodeName);
              },
              input: function(elem) {
                return rinputs.test(elem.nodeName);
              },
              button: function(elem) {
                return nodeName(elem, "input") && elem.type === "button" || nodeName(elem, "button");
              },
              text: function(elem) {
                var attr;
                return nodeName(elem, "input") && elem.type === "text" && // Support: IE <10 only
                // New HTML5 attribute values (e.g., "search") appear
                // with elem.type === "text"
                ((attr = elem.getAttribute("type")) == null || attr.toLowerCase() === "text");
              },
              // Position-in-collection
              first: createPositionalPseudo(function() {
                return [0];
              }),
              last: createPositionalPseudo(function(_matchIndexes, length) {
                return [length - 1];
              }),
              eq: createPositionalPseudo(function(_matchIndexes, length, argument) {
                return [argument < 0 ? argument + length : argument];
              }),
              even: createPositionalPseudo(function(matchIndexes, length) {
                var i2 = 0;
                for (; i2 < length; i2 += 2) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              odd: createPositionalPseudo(function(matchIndexes, length) {
                var i2 = 1;
                for (; i2 < length; i2 += 2) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              lt: createPositionalPseudo(function(matchIndexes, length, argument) {
                var i2;
                if (argument < 0) {
                  i2 = argument + length;
                } else if (argument > length) {
                  i2 = length;
                } else {
                  i2 = argument;
                }
                for (; --i2 >= 0; ) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              gt: createPositionalPseudo(function(matchIndexes, length, argument) {
                var i2 = argument < 0 ? argument + length : argument;
                for (; ++i2 < length; ) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              })
            }
          };
          Expr.pseudos.nth = Expr.pseudos.eq;
          for (i in { radio: true, checkbox: true, file: true, password: true, image: true }) {
            Expr.pseudos[i] = createInputPseudo(i);
          }
          for (i in { submit: true, reset: true }) {
            Expr.pseudos[i] = createButtonPseudo(i);
          }
          function setFilters() {
          }
          setFilters.prototype = Expr.pseudos;
          Expr.setFilters = new setFilters();
          function tokenize(selector, parseOnly) {
            var matched, match, tokens, type, soFar, groups, preFilters, cached = tokenCache[selector + " "];
            if (cached) {
              return parseOnly ? 0 : cached.slice(0);
            }
            soFar = selector;
            groups = [];
            preFilters = Expr.preFilter;
            while (soFar) {
              if (!matched || (match = rcomma.exec(soFar))) {
                if (match) {
                  soFar = soFar.slice(match[0].length) || soFar;
                }
                groups.push(tokens = []);
              }
              matched = false;
              if (match = rleadingCombinator.exec(soFar)) {
                matched = match.shift();
                tokens.push({
                  value: matched,
                  // Cast descendant combinators to space
                  type: match[0].replace(rtrimCSS, " ")
                });
                soFar = soFar.slice(matched.length);
              }
              for (type in Expr.filter) {
                if ((match = matchExpr[type].exec(soFar)) && (!preFilters[type] || (match = preFilters[type](match)))) {
                  matched = match.shift();
                  tokens.push({
                    value: matched,
                    type,
                    matches: match
                  });
                  soFar = soFar.slice(matched.length);
                }
              }
              if (!matched) {
                break;
              }
            }
            if (parseOnly) {
              return soFar.length;
            }
            return soFar ? find.error(selector) : (
              // Cache the tokens
              tokenCache(selector, groups).slice(0)
            );
          }
          function toSelector(tokens) {
            var i2 = 0, len = tokens.length, selector = "";
            for (; i2 < len; i2++) {
              selector += tokens[i2].value;
            }
            return selector;
          }
          function addCombinator(matcher, combinator, base) {
            var dir2 = combinator.dir, skip = combinator.next, key = skip || dir2, checkNonElements = base && key === "parentNode", doneName = done++;
            return combinator.first ? (
              // Check against closest ancestor/preceding element
              function(elem, context, xml) {
                while (elem = elem[dir2]) {
                  if (elem.nodeType === 1 || checkNonElements) {
                    return matcher(elem, context, xml);
                  }
                }
                return false;
              }
            ) : (
              // Check against all ancestor/preceding elements
              function(elem, context, xml) {
                var oldCache, outerCache, newCache = [dirruns, doneName];
                if (xml) {
                  while (elem = elem[dir2]) {
                    if (elem.nodeType === 1 || checkNonElements) {
                      if (matcher(elem, context, xml)) {
                        return true;
                      }
                    }
                  }
                } else {
                  while (elem = elem[dir2]) {
                    if (elem.nodeType === 1 || checkNonElements) {
                      outerCache = elem[expando] || (elem[expando] = {});
                      if (skip && nodeName(elem, skip)) {
                        elem = elem[dir2] || elem;
                      } else if ((oldCache = outerCache[key]) && oldCache[0] === dirruns && oldCache[1] === doneName) {
                        return newCache[2] = oldCache[2];
                      } else {
                        outerCache[key] = newCache;
                        if (newCache[2] = matcher(elem, context, xml)) {
                          return true;
                        }
                      }
                    }
                  }
                }
                return false;
              }
            );
          }
          function elementMatcher(matchers) {
            return matchers.length > 1 ? function(elem, context, xml) {
              var i2 = matchers.length;
              while (i2--) {
                if (!matchers[i2](elem, context, xml)) {
                  return false;
                }
              }
              return true;
            } : matchers[0];
          }
          function multipleContexts(selector, contexts, results) {
            var i2 = 0, len = contexts.length;
            for (; i2 < len; i2++) {
              find(selector, contexts[i2], results);
            }
            return results;
          }
          function condense(unmatched, map, filter, context, xml) {
            var elem, newUnmatched = [], i2 = 0, len = unmatched.length, mapped = map != null;
            for (; i2 < len; i2++) {
              if (elem = unmatched[i2]) {
                if (!filter || filter(elem, context, xml)) {
                  newUnmatched.push(elem);
                  if (mapped) {
                    map.push(i2);
                  }
                }
              }
            }
            return newUnmatched;
          }
          function setMatcher(preFilter, selector, matcher, postFilter, postFinder, postSelector) {
            if (postFilter && !postFilter[expando]) {
              postFilter = setMatcher(postFilter);
            }
            if (postFinder && !postFinder[expando]) {
              postFinder = setMatcher(postFinder, postSelector);
            }
            return markFunction(function(seed, results, context, xml) {
              var temp, i2, elem, matcherOut, preMap = [], postMap = [], preexisting = results.length, elems = seed || multipleContexts(
                selector || "*",
                context.nodeType ? [context] : context,
                []
              ), matcherIn = preFilter && (seed || !selector) ? condense(elems, preMap, preFilter, context, xml) : elems;
              if (matcher) {
                matcherOut = postFinder || (seed ? preFilter : preexisting || postFilter) ? (
                  // ...intermediate processing is necessary
                  []
                ) : (
                  // ...otherwise use results directly
                  results
                );
                matcher(matcherIn, matcherOut, context, xml);
              } else {
                matcherOut = matcherIn;
              }
              if (postFilter) {
                temp = condense(matcherOut, postMap);
                postFilter(temp, [], context, xml);
                i2 = temp.length;
                while (i2--) {
                  if (elem = temp[i2]) {
                    matcherOut[postMap[i2]] = !(matcherIn[postMap[i2]] = elem);
                  }
                }
              }
              if (seed) {
                if (postFinder || preFilter) {
                  if (postFinder) {
                    temp = [];
                    i2 = matcherOut.length;
                    while (i2--) {
                      if (elem = matcherOut[i2]) {
                        temp.push(matcherIn[i2] = elem);
                      }
                    }
                    postFinder(null, matcherOut = [], temp, xml);
                  }
                  i2 = matcherOut.length;
                  while (i2--) {
                    if ((elem = matcherOut[i2]) && (temp = postFinder ? indexOf.call(seed, elem) : preMap[i2]) > -1) {
                      seed[temp] = !(results[temp] = elem);
                    }
                  }
                }
              } else {
                matcherOut = condense(
                  matcherOut === results ? matcherOut.splice(preexisting, matcherOut.length) : matcherOut
                );
                if (postFinder) {
                  postFinder(null, results, matcherOut, xml);
                } else {
                  push2.apply(results, matcherOut);
                }
              }
            });
          }
          function matcherFromTokens(tokens) {
            var checkContext, matcher, j, len = tokens.length, leadingRelative = Expr.relative[tokens[0].type], implicitRelative = leadingRelative || Expr.relative[" "], i2 = leadingRelative ? 1 : 0, matchContext = addCombinator(function(elem) {
              return elem === checkContext;
            }, implicitRelative, true), matchAnyContext = addCombinator(function(elem) {
              return indexOf.call(checkContext, elem) > -1;
            }, implicitRelative, true), matchers = [function(elem, context, xml) {
              var ret = !leadingRelative && (xml || context != outermostContext) || ((checkContext = context).nodeType ? matchContext(elem, context, xml) : matchAnyContext(elem, context, xml));
              checkContext = null;
              return ret;
            }];
            for (; i2 < len; i2++) {
              if (matcher = Expr.relative[tokens[i2].type]) {
                matchers = [addCombinator(elementMatcher(matchers), matcher)];
              } else {
                matcher = Expr.filter[tokens[i2].type].apply(null, tokens[i2].matches);
                if (matcher[expando]) {
                  j = ++i2;
                  for (; j < len; j++) {
                    if (Expr.relative[tokens[j].type]) {
                      break;
                    }
                  }
                  return setMatcher(
                    i2 > 1 && elementMatcher(matchers),
                    i2 > 1 && toSelector(
                      // If the preceding token was a descendant combinator, insert an implicit any-element `*`
                      tokens.slice(0, i2 - 1).concat({ value: tokens[i2 - 2].type === " " ? "*" : "" })
                    ).replace(rtrimCSS, "$1"),
                    matcher,
                    i2 < j && matcherFromTokens(tokens.slice(i2, j)),
                    j < len && matcherFromTokens(tokens = tokens.slice(j)),
                    j < len && toSelector(tokens)
                  );
                }
                matchers.push(matcher);
              }
            }
            return elementMatcher(matchers);
          }
          function matcherFromGroupMatchers(elementMatchers, setMatchers) {
            var bySet = setMatchers.length > 0, byElement = elementMatchers.length > 0, superMatcher = function(seed, context, xml, results, outermost) {
              var elem, j, matcher, matchedCount = 0, i2 = "0", unmatched = seed && [], setMatched = [], contextBackup = outermostContext, elems = seed || byElement && Expr.find.TAG("*", outermost), dirrunsUnique = dirruns += contextBackup == null ? 1 : Math.random() || 0.1, len = elems.length;
              if (outermost) {
                outermostContext = context == document3 || context || outermost;
              }
              for (; i2 !== len && (elem = elems[i2]) != null; i2++) {
                if (byElement && elem) {
                  j = 0;
                  if (!context && elem.ownerDocument != document3) {
                    setDocument(elem);
                    xml = !documentIsHTML;
                  }
                  while (matcher = elementMatchers[j++]) {
                    if (matcher(elem, context || document3, xml)) {
                      push2.call(results, elem);
                      break;
                    }
                  }
                  if (outermost) {
                    dirruns = dirrunsUnique;
                  }
                }
                if (bySet) {
                  if (elem = !matcher && elem) {
                    matchedCount--;
                  }
                  if (seed) {
                    unmatched.push(elem);
                  }
                }
              }
              matchedCount += i2;
              if (bySet && i2 !== matchedCount) {
                j = 0;
                while (matcher = setMatchers[j++]) {
                  matcher(unmatched, setMatched, context, xml);
                }
                if (seed) {
                  if (matchedCount > 0) {
                    while (i2--) {
                      if (!(unmatched[i2] || setMatched[i2])) {
                        setMatched[i2] = pop.call(results);
                      }
                    }
                  }
                  setMatched = condense(setMatched);
                }
                push2.apply(results, setMatched);
                if (outermost && !seed && setMatched.length > 0 && matchedCount + setMatchers.length > 1) {
                  jQuery2.uniqueSort(results);
                }
              }
              if (outermost) {
                dirruns = dirrunsUnique;
                outermostContext = contextBackup;
              }
              return unmatched;
            };
            return bySet ? markFunction(superMatcher) : superMatcher;
          }
          function compile(selector, match) {
            var i2, setMatchers = [], elementMatchers = [], cached = compilerCache[selector + " "];
            if (!cached) {
              if (!match) {
                match = tokenize(selector);
              }
              i2 = match.length;
              while (i2--) {
                cached = matcherFromTokens(match[i2]);
                if (cached[expando]) {
                  setMatchers.push(cached);
                } else {
                  elementMatchers.push(cached);
                }
              }
              cached = compilerCache(
                selector,
                matcherFromGroupMatchers(elementMatchers, setMatchers)
              );
              cached.selector = selector;
            }
            return cached;
          }
          function select(selector, context, results, seed) {
            var i2, tokens, token, type, find2, compiled = typeof selector === "function" && selector, match = !seed && tokenize(selector = compiled.selector || selector);
            results = results || [];
            if (match.length === 1) {
              tokens = match[0] = match[0].slice(0);
              if (tokens.length > 2 && (token = tokens[0]).type === "ID" && context.nodeType === 9 && documentIsHTML && Expr.relative[tokens[1].type]) {
                context = (Expr.find.ID(
                  token.matches[0].replace(runescape, funescape),
                  context
                ) || [])[0];
                if (!context) {
                  return results;
                } else if (compiled) {
                  context = context.parentNode;
                }
                selector = selector.slice(tokens.shift().value.length);
              }
              i2 = matchExpr.needsContext.test(selector) ? 0 : tokens.length;
              while (i2--) {
                token = tokens[i2];
                if (Expr.relative[type = token.type]) {
                  break;
                }
                if (find2 = Expr.find[type]) {
                  if (seed = find2(
                    token.matches[0].replace(runescape, funescape),
                    rsibling.test(tokens[0].type) && testContext(context.parentNode) || context
                  )) {
                    tokens.splice(i2, 1);
                    selector = seed.length && toSelector(tokens);
                    if (!selector) {
                      push2.apply(results, seed);
                      return results;
                    }
                    break;
                  }
                }
              }
            }
            (compiled || compile(selector, match))(
              seed,
              context,
              !documentIsHTML,
              results,
              !context || rsibling.test(selector) && testContext(context.parentNode) || context
            );
            return results;
          }
          support.sortStable = expando.split("").sort(sortOrder).join("") === expando;
          setDocument();
          support.sortDetached = assert(function(el) {
            return el.compareDocumentPosition(document3.createElement("fieldset")) & 1;
          });
          jQuery2.find = find;
          find.compile = compile;
          find.select = select;
          find.setDocument = setDocument;
          find.tokenize = tokenize;
          find.escape = jQuery2.escapeSelector;
          find.getText = jQuery2.text;
          find.isXML = jQuery2.isXMLDoc;
          find.selectors = jQuery2.expr;
          find.support = jQuery2.support;
          find.uniqueSort = jQuery2.uniqueSort;
        })();
        var dir = function(elem, dir2, until) {
          var matched = [], truncate = until !== void 0;
          while ((elem = elem[dir2]) && elem.nodeType !== 9) {
            if (elem.nodeType === 1) {
              if (truncate && jQuery2(elem).is(until)) {
                break;
              }
              matched.push(elem);
            }
          }
          return matched;
        };
        var siblings = function(n, elem) {
          var matched = [];
          for (; n; n = n.nextSibling) {
            if (n.nodeType === 1 && n !== elem) {
              matched.push(n);
            }
          }
          return matched;
        };
        var rneedsContext = jQuery2.expr.match.needsContext;
        var rsingleTag = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
        function winnow(elements, qualifier, not) {
          if (isFunction(qualifier)) {
            return jQuery2.grep(elements, function(elem, i) {
              return !!qualifier.call(elem, i, elem) !== not;
            });
          }
          if (qualifier.nodeType) {
            return jQuery2.grep(elements, function(elem) {
              return elem === qualifier !== not;
            });
          }
          if (typeof qualifier !== "string") {
            return jQuery2.grep(elements, function(elem) {
              return indexOf.call(qualifier, elem) > -1 !== not;
            });
          }
          return jQuery2.filter(qualifier, elements, not);
        }
        jQuery2.filter = function(expr, elems, not) {
          var elem = elems[0];
          if (not) {
            expr = ":not(" + expr + ")";
          }
          if (elems.length === 1 && elem.nodeType === 1) {
            return jQuery2.find.matchesSelector(elem, expr) ? [elem] : [];
          }
          return jQuery2.find.matches(expr, jQuery2.grep(elems, function(elem2) {
            return elem2.nodeType === 1;
          }));
        };
        jQuery2.fn.extend({
          find: function(selector) {
            var i, ret, len = this.length, self = this;
            if (typeof selector !== "string") {
              return this.pushStack(jQuery2(selector).filter(function() {
                for (i = 0; i < len; i++) {
                  if (jQuery2.contains(self[i], this)) {
                    return true;
                  }
                }
              }));
            }
            ret = this.pushStack([]);
            for (i = 0; i < len; i++) {
              jQuery2.find(selector, self[i], ret);
            }
            return len > 1 ? jQuery2.uniqueSort(ret) : ret;
          },
          filter: function(selector) {
            return this.pushStack(winnow(this, selector || [], false));
          },
          not: function(selector) {
            return this.pushStack(winnow(this, selector || [], true));
          },
          is: function(selector) {
            return !!winnow(
              this,
              // If this is a positional/relative selector, check membership in the returned set
              // so $("p:first").is("p:last") won't return true for a doc with two "p".
              typeof selector === "string" && rneedsContext.test(selector) ? jQuery2(selector) : selector || [],
              false
            ).length;
          }
        });
        var rootjQuery, rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/, init = jQuery2.fn.init = function(selector, context, root) {
          var match, elem;
          if (!selector) {
            return this;
          }
          root = root || rootjQuery;
          if (typeof selector === "string") {
            if (selector[0] === "<" && selector[selector.length - 1] === ">" && selector.length >= 3) {
              match = [null, selector, null];
            } else {
              match = rquickExpr.exec(selector);
            }
            if (match && (match[1] || !context)) {
              if (match[1]) {
                context = context instanceof jQuery2 ? context[0] : context;
                jQuery2.merge(this, jQuery2.parseHTML(
                  match[1],
                  context && context.nodeType ? context.ownerDocument || context : document2,
                  true
                ));
                if (rsingleTag.test(match[1]) && jQuery2.isPlainObject(context)) {
                  for (match in context) {
                    if (isFunction(this[match])) {
                      this[match](context[match]);
                    } else {
                      this.attr(match, context[match]);
                    }
                  }
                }
                return this;
              } else {
                elem = document2.getElementById(match[2]);
                if (elem) {
                  this[0] = elem;
                  this.length = 1;
                }
                return this;
              }
            } else if (!context || context.jquery) {
              return (context || root).find(selector);
            } else {
              return this.constructor(context).find(selector);
            }
          } else if (selector.nodeType) {
            this[0] = selector;
            this.length = 1;
            return this;
          } else if (isFunction(selector)) {
            return root.ready !== void 0 ? root.ready(selector) : (
              // Execute immediately if ready is not present
              selector(jQuery2)
            );
          }
          return jQuery2.makeArray(selector, this);
        };
        init.prototype = jQuery2.fn;
        rootjQuery = jQuery2(document2);
        var rparentsprev = /^(?:parents|prev(?:Until|All))/, guaranteedUnique = {
          children: true,
          contents: true,
          next: true,
          prev: true
        };
        jQuery2.fn.extend({
          has: function(target) {
            var targets = jQuery2(target, this), l = targets.length;
            return this.filter(function() {
              var i = 0;
              for (; i < l; i++) {
                if (jQuery2.contains(this, targets[i])) {
                  return true;
                }
              }
            });
          },
          closest: function(selectors, context) {
            var cur, i = 0, l = this.length, matched = [], targets = typeof selectors !== "string" && jQuery2(selectors);
            if (!rneedsContext.test(selectors)) {
              for (; i < l; i++) {
                for (cur = this[i]; cur && cur !== context; cur = cur.parentNode) {
                  if (cur.nodeType < 11 && (targets ? targets.index(cur) > -1 : (
                    // Don't pass non-elements to jQuery#find
                    cur.nodeType === 1 && jQuery2.find.matchesSelector(cur, selectors)
                  ))) {
                    matched.push(cur);
                    break;
                  }
                }
              }
            }
            return this.pushStack(matched.length > 1 ? jQuery2.uniqueSort(matched) : matched);
          },
          // Determine the position of an element within the set
          index: function(elem) {
            if (!elem) {
              return this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
            }
            if (typeof elem === "string") {
              return indexOf.call(jQuery2(elem), this[0]);
            }
            return indexOf.call(
              this,
              // If it receives a jQuery object, the first element is used
              elem.jquery ? elem[0] : elem
            );
          },
          add: function(selector, context) {
            return this.pushStack(
              jQuery2.uniqueSort(
                jQuery2.merge(this.get(), jQuery2(selector, context))
              )
            );
          },
          addBack: function(selector) {
            return this.add(
              selector == null ? this.prevObject : this.prevObject.filter(selector)
            );
          }
        });
        function sibling(cur, dir2) {
          while ((cur = cur[dir2]) && cur.nodeType !== 1) {
          }
          return cur;
        }
        jQuery2.each({
          parent: function(elem) {
            var parent = elem.parentNode;
            return parent && parent.nodeType !== 11 ? parent : null;
          },
          parents: function(elem) {
            return dir(elem, "parentNode");
          },
          parentsUntil: function(elem, _i, until) {
            return dir(elem, "parentNode", until);
          },
          next: function(elem) {
            return sibling(elem, "nextSibling");
          },
          prev: function(elem) {
            return sibling(elem, "previousSibling");
          },
          nextAll: function(elem) {
            return dir(elem, "nextSibling");
          },
          prevAll: function(elem) {
            return dir(elem, "previousSibling");
          },
          nextUntil: function(elem, _i, until) {
            return dir(elem, "nextSibling", until);
          },
          prevUntil: function(elem, _i, until) {
            return dir(elem, "previousSibling", until);
          },
          siblings: function(elem) {
            return siblings((elem.parentNode || {}).firstChild, elem);
          },
          children: function(elem) {
            return siblings(elem.firstChild);
          },
          contents: function(elem) {
            if (elem.contentDocument != null && // Support: IE 11+
            // <object> elements with no `data` attribute has an object
            // `contentDocument` with a `null` prototype.
            getProto(elem.contentDocument)) {
              return elem.contentDocument;
            }
            if (nodeName(elem, "template")) {
              elem = elem.content || elem;
            }
            return jQuery2.merge([], elem.childNodes);
          }
        }, function(name, fn) {
          jQuery2.fn[name] = function(until, selector) {
            var matched = jQuery2.map(this, fn, until);
            if (name.slice(-5) !== "Until") {
              selector = until;
            }
            if (selector && typeof selector === "string") {
              matched = jQuery2.filter(selector, matched);
            }
            if (this.length > 1) {
              if (!guaranteedUnique[name]) {
                jQuery2.uniqueSort(matched);
              }
              if (rparentsprev.test(name)) {
                matched.reverse();
              }
            }
            return this.pushStack(matched);
          };
        });
        var rnothtmlwhite = /[^\x20\t\r\n\f]+/g;
        function createOptions(options) {
          var object = {};
          jQuery2.each(options.match(rnothtmlwhite) || [], function(_, flag) {
            object[flag] = true;
          });
          return object;
        }
        jQuery2.Callbacks = function(options) {
          options = typeof options === "string" ? createOptions(options) : jQuery2.extend({}, options);
          var firing, memory, fired, locked, list = [], queue = [], firingIndex = -1, fire = function() {
            locked = locked || options.once;
            fired = firing = true;
            for (; queue.length; firingIndex = -1) {
              memory = queue.shift();
              while (++firingIndex < list.length) {
                if (list[firingIndex].apply(memory[0], memory[1]) === false && options.stopOnFalse) {
                  firingIndex = list.length;
                  memory = false;
                }
              }
            }
            if (!options.memory) {
              memory = false;
            }
            firing = false;
            if (locked) {
              if (memory) {
                list = [];
              } else {
                list = "";
              }
            }
          }, self = {
            // Add a callback or a collection of callbacks to the list
            add: function() {
              if (list) {
                if (memory && !firing) {
                  firingIndex = list.length - 1;
                  queue.push(memory);
                }
                (function add(args) {
                  jQuery2.each(args, function(_, arg) {
                    if (isFunction(arg)) {
                      if (!options.unique || !self.has(arg)) {
                        list.push(arg);
                      }
                    } else if (arg && arg.length && toType(arg) !== "string") {
                      add(arg);
                    }
                  });
                })(arguments);
                if (memory && !firing) {
                  fire();
                }
              }
              return this;
            },
            // Remove a callback from the list
            remove: function() {
              jQuery2.each(arguments, function(_, arg) {
                var index;
                while ((index = jQuery2.inArray(arg, list, index)) > -1) {
                  list.splice(index, 1);
                  if (index <= firingIndex) {
                    firingIndex--;
                  }
                }
              });
              return this;
            },
            // Check if a given callback is in the list.
            // If no argument is given, return whether or not list has callbacks attached.
            has: function(fn) {
              return fn ? jQuery2.inArray(fn, list) > -1 : list.length > 0;
            },
            // Remove all callbacks from the list
            empty: function() {
              if (list) {
                list = [];
              }
              return this;
            },
            // Disable .fire and .add
            // Abort any current/pending executions
            // Clear all callbacks and values
            disable: function() {
              locked = queue = [];
              list = memory = "";
              return this;
            },
            disabled: function() {
              return !list;
            },
            // Disable .fire
            // Also disable .add unless we have memory (since it would have no effect)
            // Abort any pending executions
            lock: function() {
              locked = queue = [];
              if (!memory && !firing) {
                list = memory = "";
              }
              return this;
            },
            locked: function() {
              return !!locked;
            },
            // Call all callbacks with the given context and arguments
            fireWith: function(context, args) {
              if (!locked) {
                args = args || [];
                args = [context, args.slice ? args.slice() : args];
                queue.push(args);
                if (!firing) {
                  fire();
                }
              }
              return this;
            },
            // Call all the callbacks with the given arguments
            fire: function() {
              self.fireWith(this, arguments);
              return this;
            },
            // To know if the callbacks have already been called at least once
            fired: function() {
              return !!fired;
            }
          };
          return self;
        };
        function Identity(v) {
          return v;
        }
        function Thrower(ex) {
          throw ex;
        }
        function adoptValue(value, resolve, reject, noValue) {
          var method;
          try {
            if (value && isFunction(method = value.promise)) {
              method.call(value).done(resolve).fail(reject);
            } else if (value && isFunction(method = value.then)) {
              method.call(value, resolve, reject);
            } else {
              resolve.apply(void 0, [value].slice(noValue));
            }
          } catch (value2) {
            reject.apply(void 0, [value2]);
          }
        }
        jQuery2.extend({
          Deferred: function(func) {
            var tuples = [
              // action, add listener, callbacks,
              // ... .then handlers, argument index, [final state]
              [
                "notify",
                "progress",
                jQuery2.Callbacks("memory"),
                jQuery2.Callbacks("memory"),
                2
              ],
              [
                "resolve",
                "done",
                jQuery2.Callbacks("once memory"),
                jQuery2.Callbacks("once memory"),
                0,
                "resolved"
              ],
              [
                "reject",
                "fail",
                jQuery2.Callbacks("once memory"),
                jQuery2.Callbacks("once memory"),
                1,
                "rejected"
              ]
            ], state = "pending", promise = {
              state: function() {
                return state;
              },
              always: function() {
                deferred.done(arguments).fail(arguments);
                return this;
              },
              "catch": function(fn) {
                return promise.then(null, fn);
              },
              // Keep pipe for back-compat
              pipe: function() {
                var fns = arguments;
                return jQuery2.Deferred(function(newDefer) {
                  jQuery2.each(tuples, function(_i, tuple) {
                    var fn = isFunction(fns[tuple[4]]) && fns[tuple[4]];
                    deferred[tuple[1]](function() {
                      var returned = fn && fn.apply(this, arguments);
                      if (returned && isFunction(returned.promise)) {
                        returned.promise().progress(newDefer.notify).done(newDefer.resolve).fail(newDefer.reject);
                      } else {
                        newDefer[tuple[0] + "With"](
                          this,
                          fn ? [returned] : arguments
                        );
                      }
                    });
                  });
                  fns = null;
                }).promise();
              },
              then: function(onFulfilled, onRejected, onProgress) {
                var maxDepth = 0;
                function resolve(depth, deferred2, handler, special) {
                  return function() {
                    var that = this, args = arguments, mightThrow = function() {
                      var returned, then;
                      if (depth < maxDepth) {
                        return;
                      }
                      returned = handler.apply(that, args);
                      if (returned === deferred2.promise()) {
                        throw new TypeError("Thenable self-resolution");
                      }
                      then = returned && // Support: Promises/A+ section 2.3.4
                      // https://promisesaplus.com/#point-64
                      // Only check objects and functions for thenability
                      (typeof returned === "object" || typeof returned === "function") && returned.then;
                      if (isFunction(then)) {
                        if (special) {
                          then.call(
                            returned,
                            resolve(maxDepth, deferred2, Identity, special),
                            resolve(maxDepth, deferred2, Thrower, special)
                          );
                        } else {
                          maxDepth++;
                          then.call(
                            returned,
                            resolve(maxDepth, deferred2, Identity, special),
                            resolve(maxDepth, deferred2, Thrower, special),
                            resolve(
                              maxDepth,
                              deferred2,
                              Identity,
                              deferred2.notifyWith
                            )
                          );
                        }
                      } else {
                        if (handler !== Identity) {
                          that = void 0;
                          args = [returned];
                        }
                        (special || deferred2.resolveWith)(that, args);
                      }
                    }, process = special ? mightThrow : function() {
                      try {
                        mightThrow();
                      } catch (e) {
                        if (jQuery2.Deferred.exceptionHook) {
                          jQuery2.Deferred.exceptionHook(
                            e,
                            process.error
                          );
                        }
                        if (depth + 1 >= maxDepth) {
                          if (handler !== Thrower) {
                            that = void 0;
                            args = [e];
                          }
                          deferred2.rejectWith(that, args);
                        }
                      }
                    };
                    if (depth) {
                      process();
                    } else {
                      if (jQuery2.Deferred.getErrorHook) {
                        process.error = jQuery2.Deferred.getErrorHook();
                      } else if (jQuery2.Deferred.getStackHook) {
                        process.error = jQuery2.Deferred.getStackHook();
                      }
                      window2.setTimeout(process);
                    }
                  };
                }
                return jQuery2.Deferred(function(newDefer) {
                  tuples[0][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onProgress) ? onProgress : Identity,
                      newDefer.notifyWith
                    )
                  );
                  tuples[1][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onFulfilled) ? onFulfilled : Identity
                    )
                  );
                  tuples[2][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onRejected) ? onRejected : Thrower
                    )
                  );
                }).promise();
              },
              // Get a promise for this deferred
              // If obj is provided, the promise aspect is added to the object
              promise: function(obj) {
                return obj != null ? jQuery2.extend(obj, promise) : promise;
              }
            }, deferred = {};
            jQuery2.each(tuples, function(i, tuple) {
              var list = tuple[2], stateString = tuple[5];
              promise[tuple[1]] = list.add;
              if (stateString) {
                list.add(
                  function() {
                    state = stateString;
                  },
                  // rejected_callbacks.disable
                  // fulfilled_callbacks.disable
                  tuples[3 - i][2].disable,
                  // rejected_handlers.disable
                  // fulfilled_handlers.disable
                  tuples[3 - i][3].disable,
                  // progress_callbacks.lock
                  tuples[0][2].lock,
                  // progress_handlers.lock
                  tuples[0][3].lock
                );
              }
              list.add(tuple[3].fire);
              deferred[tuple[0]] = function() {
                deferred[tuple[0] + "With"](this === deferred ? void 0 : this, arguments);
                return this;
              };
              deferred[tuple[0] + "With"] = list.fireWith;
            });
            promise.promise(deferred);
            if (func) {
              func.call(deferred, deferred);
            }
            return deferred;
          },
          // Deferred helper
          when: function(singleValue) {
            var remaining = arguments.length, i = remaining, resolveContexts = Array(i), resolveValues = slice.call(arguments), primary = jQuery2.Deferred(), updateFunc = function(i2) {
              return function(value) {
                resolveContexts[i2] = this;
                resolveValues[i2] = arguments.length > 1 ? slice.call(arguments) : value;
                if (!--remaining) {
                  primary.resolveWith(resolveContexts, resolveValues);
                }
              };
            };
            if (remaining <= 1) {
              adoptValue(
                singleValue,
                primary.done(updateFunc(i)).resolve,
                primary.reject,
                !remaining
              );
              if (primary.state() === "pending" || isFunction(resolveValues[i] && resolveValues[i].then)) {
                return primary.then();
              }
            }
            while (i--) {
              adoptValue(resolveValues[i], updateFunc(i), primary.reject);
            }
            return primary.promise();
          }
        });
        var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
        jQuery2.Deferred.exceptionHook = function(error, asyncError) {
          if (window2.console && window2.console.warn && error && rerrorNames.test(error.name)) {
            window2.console.warn(
              "jQuery.Deferred exception: " + error.message,
              error.stack,
              asyncError
            );
          }
        };
        jQuery2.readyException = function(error) {
          window2.setTimeout(function() {
            throw error;
          });
        };
        var readyList = jQuery2.Deferred();
        jQuery2.fn.ready = function(fn) {
          readyList.then(fn).catch(function(error) {
            jQuery2.readyException(error);
          });
          return this;
        };
        jQuery2.extend({
          // Is the DOM ready to be used? Set to true once it occurs.
          isReady: false,
          // A counter to track how many items to wait for before
          // the ready event fires. See trac-6781
          readyWait: 1,
          // Handle when the DOM is ready
          ready: function(wait) {
            if (wait === true ? --jQuery2.readyWait : jQuery2.isReady) {
              return;
            }
            jQuery2.isReady = true;
            if (wait !== true && --jQuery2.readyWait > 0) {
              return;
            }
            readyList.resolveWith(document2, [jQuery2]);
          }
        });
        jQuery2.ready.then = readyList.then;
        function completed() {
          document2.removeEventListener("DOMContentLoaded", completed);
          window2.removeEventListener("load", completed);
          jQuery2.ready();
        }
        if (document2.readyState === "complete" || document2.readyState !== "loading" && !document2.documentElement.doScroll) {
          window2.setTimeout(jQuery2.ready);
        } else {
          document2.addEventListener("DOMContentLoaded", completed);
          window2.addEventListener("load", completed);
        }
        var access = function(elems, fn, key, value, chainable, emptyGet, raw) {
          var i = 0, len = elems.length, bulk = key == null;
          if (toType(key) === "object") {
            chainable = true;
            for (i in key) {
              access(elems, fn, i, key[i], true, emptyGet, raw);
            }
          } else if (value !== void 0) {
            chainable = true;
            if (!isFunction(value)) {
              raw = true;
            }
            if (bulk) {
              if (raw) {
                fn.call(elems, value);
                fn = null;
              } else {
                bulk = fn;
                fn = function(elem, _key, value2) {
                  return bulk.call(jQuery2(elem), value2);
                };
              }
            }
            if (fn) {
              for (; i < len; i++) {
                fn(
                  elems[i],
                  key,
                  raw ? value : value.call(elems[i], i, fn(elems[i], key))
                );
              }
            }
          }
          if (chainable) {
            return elems;
          }
          if (bulk) {
            return fn.call(elems);
          }
          return len ? fn(elems[0], key) : emptyGet;
        };
        var rmsPrefix = /^-ms-/, rdashAlpha = /-([a-z])/g;
        function fcamelCase(_all, letter) {
          return letter.toUpperCase();
        }
        function camelCase(string) {
          return string.replace(rmsPrefix, "ms-").replace(rdashAlpha, fcamelCase);
        }
        var acceptData = function(owner) {
          return owner.nodeType === 1 || owner.nodeType === 9 || !+owner.nodeType;
        };
        function Data() {
          this.expando = jQuery2.expando + Data.uid++;
        }
        Data.uid = 1;
        Data.prototype = {
          cache: function(owner) {
            var value = owner[this.expando];
            if (!value) {
              value = {};
              if (acceptData(owner)) {
                if (owner.nodeType) {
                  owner[this.expando] = value;
                } else {
                  Object.defineProperty(owner, this.expando, {
                    value,
                    configurable: true
                  });
                }
              }
            }
            return value;
          },
          set: function(owner, data, value) {
            var prop, cache = this.cache(owner);
            if (typeof data === "string") {
              cache[camelCase(data)] = value;
            } else {
              for (prop in data) {
                cache[camelCase(prop)] = data[prop];
              }
            }
            return cache;
          },
          get: function(owner, key) {
            return key === void 0 ? this.cache(owner) : (
              // Always use camelCase key (gh-2257)
              owner[this.expando] && owner[this.expando][camelCase(key)]
            );
          },
          access: function(owner, key, value) {
            if (key === void 0 || key && typeof key === "string" && value === void 0) {
              return this.get(owner, key);
            }
            this.set(owner, key, value);
            return value !== void 0 ? value : key;
          },
          remove: function(owner, key) {
            var i, cache = owner[this.expando];
            if (cache === void 0) {
              return;
            }
            if (key !== void 0) {
              if (Array.isArray(key)) {
                key = key.map(camelCase);
              } else {
                key = camelCase(key);
                key = key in cache ? [key] : key.match(rnothtmlwhite) || [];
              }
              i = key.length;
              while (i--) {
                delete cache[key[i]];
              }
            }
            if (key === void 0 || jQuery2.isEmptyObject(cache)) {
              if (owner.nodeType) {
                owner[this.expando] = void 0;
              } else {
                delete owner[this.expando];
              }
            }
          },
          hasData: function(owner) {
            var cache = owner[this.expando];
            return cache !== void 0 && !jQuery2.isEmptyObject(cache);
          }
        };
        var dataPriv = new Data();
        var dataUser = new Data();
        var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, rmultiDash = /[A-Z]/g;
        function getData(data) {
          if (data === "true") {
            return true;
          }
          if (data === "false") {
            return false;
          }
          if (data === "null") {
            return null;
          }
          if (data === +data + "") {
            return +data;
          }
          if (rbrace.test(data)) {
            return JSON.parse(data);
          }
          return data;
        }
        function dataAttr(elem, key, data) {
          var name;
          if (data === void 0 && elem.nodeType === 1) {
            name = "data-" + key.replace(rmultiDash, "-$&").toLowerCase();
            data = elem.getAttribute(name);
            if (typeof data === "string") {
              try {
                data = getData(data);
              } catch (_) {
              }
              dataUser.set(elem, key, data);
            } else {
              data = void 0;
            }
          }
          return data;
        }
        jQuery2.extend({
          hasData: function(elem) {
            return dataUser.hasData(elem) || dataPriv.hasData(elem);
          },
          data: function(elem, name, data) {
            return dataUser.access(elem, name, data);
          },
          removeData: function(elem, name) {
            dataUser.remove(elem, name);
          },
          // TODO: Now that all calls to _data and _removeData have been replaced
          // with direct calls to dataPriv methods, these can be deprecated.
          _data: function(elem, name, data) {
            return dataPriv.access(elem, name, data);
          },
          _removeData: function(elem, name) {
            dataPriv.remove(elem, name);
          }
        });
        jQuery2.fn.extend({
          data: function(key, value) {
            var i, name, data, elem = this[0], attrs = elem && elem.attributes;
            if (key === void 0) {
              if (this.length) {
                data = dataUser.get(elem);
                if (elem.nodeType === 1 && !dataPriv.get(elem, "hasDataAttrs")) {
                  i = attrs.length;
                  while (i--) {
                    if (attrs[i]) {
                      name = attrs[i].name;
                      if (name.indexOf("data-") === 0) {
                        name = camelCase(name.slice(5));
                        dataAttr(elem, name, data[name]);
                      }
                    }
                  }
                  dataPriv.set(elem, "hasDataAttrs", true);
                }
              }
              return data;
            }
            if (typeof key === "object") {
              return this.each(function() {
                dataUser.set(this, key);
              });
            }
            return access(this, function(value2) {
              if (elem && value2 === void 0) {
                return dataAttr(elem, key, dataUser.get(elem, key));
              }
              this.each(function() {
                dataUser.set(this, key, value2);
              });
            }, null, value, arguments.length > 1, null, true);
          },
          removeData: function(key) {
            return this.each(function() {
              dataUser.remove(this, key);
            });
          }
        });
        jQuery2.extend({
          queue: function(elem, type, data) {
            var queue;
            if (elem) {
              type = (type || "fx") + "queue";
              queue = dataPriv.get(elem, type);
              if (data) {
                if (!queue || Array.isArray(data)) {
                  queue = dataPriv.access(elem, type, jQuery2.makeArray(data));
                } else {
                  queue.push(data);
                }
              }
              return queue || [];
            }
          },
          dequeue: function(elem, type) {
            type = type || "fx";
            var queue = jQuery2.queue(elem, type), startLength = queue.length, fn = queue.shift(), hooks = jQuery2._queueHooks(elem, type), next = function() {
              jQuery2.dequeue(elem, type);
            };
            if (fn === "inprogress") {
              fn = queue.shift();
              startLength--;
            }
            if (fn) {
              if (type === "fx") {
                queue.unshift("inprogress");
              }
              delete hooks.stop;
              fn.call(elem, next, hooks);
            }
            if (!startLength && hooks) {
              hooks.empty.fire();
            }
          },
          // Not public - generate a queueHooks object, or return the current one
          _queueHooks: function(elem, type) {
            var key = type + "queueHooks";
            return dataPriv.get(elem, key) || dataPriv.access(elem, key, {
              empty: jQuery2.Callbacks("once memory").add(function() {
                dataPriv.remove(elem, [type + "queue", key]);
              })
            });
          }
        });
        jQuery2.fn.extend({
          queue: function(type, data) {
            var setter = 2;
            if (typeof type !== "string") {
              data = type;
              type = "fx";
              setter--;
            }
            if (arguments.length < setter) {
              return jQuery2.queue(this[0], type);
            }
            return data === void 0 ? this : this.each(function() {
              var queue = jQuery2.queue(this, type, data);
              jQuery2._queueHooks(this, type);
              if (type === "fx" && queue[0] !== "inprogress") {
                jQuery2.dequeue(this, type);
              }
            });
          },
          dequeue: function(type) {
            return this.each(function() {
              jQuery2.dequeue(this, type);
            });
          },
          clearQueue: function(type) {
            return this.queue(type || "fx", []);
          },
          // Get a promise resolved when queues of a certain type
          // are emptied (fx is the type by default)
          promise: function(type, obj) {
            var tmp, count = 1, defer = jQuery2.Deferred(), elements = this, i = this.length, resolve = function() {
              if (!--count) {
                defer.resolveWith(elements, [elements]);
              }
            };
            if (typeof type !== "string") {
              obj = type;
              type = void 0;
            }
            type = type || "fx";
            while (i--) {
              tmp = dataPriv.get(elements[i], type + "queueHooks");
              if (tmp && tmp.empty) {
                count++;
                tmp.empty.add(resolve);
              }
            }
            resolve();
            return defer.promise(obj);
          }
        });
        var pnum = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source;
        var rcssNum = new RegExp("^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i");
        var cssExpand = ["Top", "Right", "Bottom", "Left"];
        var documentElement = document2.documentElement;
        var isAttached = function(elem) {
          return jQuery2.contains(elem.ownerDocument, elem);
        }, composed = { composed: true };
        if (documentElement.getRootNode) {
          isAttached = function(elem) {
            return jQuery2.contains(elem.ownerDocument, elem) || elem.getRootNode(composed) === elem.ownerDocument;
          };
        }
        var isHiddenWithinTree = function(elem, el) {
          elem = el || elem;
          return elem.style.display === "none" || elem.style.display === "" && // Otherwise, check computed style
          // Support: Firefox <=43 - 45
          // Disconnected elements can have computed display: none, so first confirm that elem is
          // in the document.
          isAttached(elem) && jQuery2.css(elem, "display") === "none";
        };
        function adjustCSS(elem, prop, valueParts, tween) {
          var adjusted, scale, maxIterations = 20, currentValue = tween ? function() {
            return tween.cur();
          } : function() {
            return jQuery2.css(elem, prop, "");
          }, initial = currentValue(), unit = valueParts && valueParts[3] || (jQuery2.cssNumber[prop] ? "" : "px"), initialInUnit = elem.nodeType && (jQuery2.cssNumber[prop] || unit !== "px" && +initial) && rcssNum.exec(jQuery2.css(elem, prop));
          if (initialInUnit && initialInUnit[3] !== unit) {
            initial = initial / 2;
            unit = unit || initialInUnit[3];
            initialInUnit = +initial || 1;
            while (maxIterations--) {
              jQuery2.style(elem, prop, initialInUnit + unit);
              if ((1 - scale) * (1 - (scale = currentValue() / initial || 0.5)) <= 0) {
                maxIterations = 0;
              }
              initialInUnit = initialInUnit / scale;
            }
            initialInUnit = initialInUnit * 2;
            jQuery2.style(elem, prop, initialInUnit + unit);
            valueParts = valueParts || [];
          }
          if (valueParts) {
            initialInUnit = +initialInUnit || +initial || 0;
            adjusted = valueParts[1] ? initialInUnit + (valueParts[1] + 1) * valueParts[2] : +valueParts[2];
            if (tween) {
              tween.unit = unit;
              tween.start = initialInUnit;
              tween.end = adjusted;
            }
          }
          return adjusted;
        }
        var defaultDisplayMap = {};
        function getDefaultDisplay(elem) {
          var temp, doc = elem.ownerDocument, nodeName2 = elem.nodeName, display = defaultDisplayMap[nodeName2];
          if (display) {
            return display;
          }
          temp = doc.body.appendChild(doc.createElement(nodeName2));
          display = jQuery2.css(temp, "display");
          temp.parentNode.removeChild(temp);
          if (display === "none") {
            display = "block";
          }
          defaultDisplayMap[nodeName2] = display;
          return display;
        }
        function showHide(elements, show) {
          var display, elem, values = [], index = 0, length = elements.length;
          for (; index < length; index++) {
            elem = elements[index];
            if (!elem.style) {
              continue;
            }
            display = elem.style.display;
            if (show) {
              if (display === "none") {
                values[index] = dataPriv.get(elem, "display") || null;
                if (!values[index]) {
                  elem.style.display = "";
                }
              }
              if (elem.style.display === "" && isHiddenWithinTree(elem)) {
                values[index] = getDefaultDisplay(elem);
              }
            } else {
              if (display !== "none") {
                values[index] = "none";
                dataPriv.set(elem, "display", display);
              }
            }
          }
          for (index = 0; index < length; index++) {
            if (values[index] != null) {
              elements[index].style.display = values[index];
            }
          }
          return elements;
        }
        jQuery2.fn.extend({
          show: function() {
            return showHide(this, true);
          },
          hide: function() {
            return showHide(this);
          },
          toggle: function(state) {
            if (typeof state === "boolean") {
              return state ? this.show() : this.hide();
            }
            return this.each(function() {
              if (isHiddenWithinTree(this)) {
                jQuery2(this).show();
              } else {
                jQuery2(this).hide();
              }
            });
          }
        });
        var rcheckableType = /^(?:checkbox|radio)$/i;
        var rtagName = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i;
        var rscriptType = /^$|^module$|\/(?:java|ecma)script/i;
        (function() {
          var fragment = document2.createDocumentFragment(), div = fragment.appendChild(document2.createElement("div")), input = document2.createElement("input");
          input.setAttribute("type", "radio");
          input.setAttribute("checked", "checked");
          input.setAttribute("name", "t");
          div.appendChild(input);
          support.checkClone = div.cloneNode(true).cloneNode(true).lastChild.checked;
          div.innerHTML = "<textarea>x</textarea>";
          support.noCloneChecked = !!div.cloneNode(true).lastChild.defaultValue;
          div.innerHTML = "<option></option>";
          support.option = !!div.lastChild;
        })();
        var wrapMap = {
          // XHTML parsers do not magically insert elements in the
          // same way that tag soup parsers do. So we cannot shorten
          // this by omitting <tbody> or other required elements.
          thead: [1, "<table>", "</table>"],
          col: [2, "<table><colgroup>", "</colgroup></table>"],
          tr: [2, "<table><tbody>", "</tbody></table>"],
          td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
          _default: [0, "", ""]
        };
        wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
        wrapMap.th = wrapMap.td;
        if (!support.option) {
          wrapMap.optgroup = wrapMap.option = [1, "<select multiple='multiple'>", "</select>"];
        }
        function getAll(context, tag) {
          var ret;
          if (typeof context.getElementsByTagName !== "undefined") {
            ret = arr.slice.call(context.getElementsByTagName(tag || "*"));
          } else if (typeof context.querySelectorAll !== "undefined") {
            ret = context.querySelectorAll(tag || "*");
          } else {
            ret = [];
          }
          if (tag === void 0 || tag && nodeName(context, tag)) {
            return jQuery2.merge([context], ret);
          }
          return ret;
        }
        function setGlobalEval(elems, refElements) {
          var i = 0, l = elems.length;
          for (; i < l; i++) {
            dataPriv.set(
              elems[i],
              "globalEval",
              !refElements || dataPriv.get(refElements[i], "globalEval")
            );
          }
        }
        var rhtml = /<|&#?\w+;/;
        function buildFragment(elems, context, scripts, selection, ignored) {
          var elem, tmp, tag, wrap, attached, j, fragment = context.createDocumentFragment(), nodes = [], i = 0, l = elems.length;
          for (; i < l; i++) {
            elem = elems[i];
            if (elem || elem === 0) {
              if (toType(elem) === "object") {
                jQuery2.merge(nodes, elem.nodeType ? [elem] : elem);
              } else if (!rhtml.test(elem)) {
                nodes.push(context.createTextNode(elem));
              } else {
                tmp = tmp || fragment.appendChild(context.createElement("div"));
                tag = (rtagName.exec(elem) || ["", ""])[1].toLowerCase();
                wrap = wrapMap[tag] || wrapMap._default;
                tmp.innerHTML = wrap[1] + jQuery2.htmlPrefilter(elem) + wrap[2];
                j = wrap[0];
                while (j--) {
                  tmp = tmp.lastChild;
                }
                jQuery2.merge(nodes, tmp.childNodes);
                tmp = fragment.firstChild;
                tmp.textContent = "";
              }
            }
          }
          fragment.textContent = "";
          i = 0;
          while (elem = nodes[i++]) {
            if (selection && jQuery2.inArray(elem, selection) > -1) {
              if (ignored) {
                ignored.push(elem);
              }
              continue;
            }
            attached = isAttached(elem);
            tmp = getAll(fragment.appendChild(elem), "script");
            if (attached) {
              setGlobalEval(tmp);
            }
            if (scripts) {
              j = 0;
              while (elem = tmp[j++]) {
                if (rscriptType.test(elem.type || "")) {
                  scripts.push(elem);
                }
              }
            }
          }
          return fragment;
        }
        var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;
        function returnTrue() {
          return true;
        }
        function returnFalse() {
          return false;
        }
        function on(elem, types, selector, data, fn, one) {
          var origFn, type;
          if (typeof types === "object") {
            if (typeof selector !== "string") {
              data = data || selector;
              selector = void 0;
            }
            for (type in types) {
              on(elem, type, selector, data, types[type], one);
            }
            return elem;
          }
          if (data == null && fn == null) {
            fn = selector;
            data = selector = void 0;
          } else if (fn == null) {
            if (typeof selector === "string") {
              fn = data;
              data = void 0;
            } else {
              fn = data;
              data = selector;
              selector = void 0;
            }
          }
          if (fn === false) {
            fn = returnFalse;
          } else if (!fn) {
            return elem;
          }
          if (one === 1) {
            origFn = fn;
            fn = function(event) {
              jQuery2().off(event);
              return origFn.apply(this, arguments);
            };
            fn.guid = origFn.guid || (origFn.guid = jQuery2.guid++);
          }
          return elem.each(function() {
            jQuery2.event.add(this, types, fn, data, selector);
          });
        }
        jQuery2.event = {
          global: {},
          add: function(elem, types, handler, data, selector) {
            var handleObjIn, eventHandle, tmp, events, t, handleObj, special, handlers, type, namespaces, origType, elemData = dataPriv.get(elem);
            if (!acceptData(elem)) {
              return;
            }
            if (handler.handler) {
              handleObjIn = handler;
              handler = handleObjIn.handler;
              selector = handleObjIn.selector;
            }
            if (selector) {
              jQuery2.find.matchesSelector(documentElement, selector);
            }
            if (!handler.guid) {
              handler.guid = jQuery2.guid++;
            }
            if (!(events = elemData.events)) {
              events = elemData.events = /* @__PURE__ */ Object.create(null);
            }
            if (!(eventHandle = elemData.handle)) {
              eventHandle = elemData.handle = function(e) {
                return typeof jQuery2 !== "undefined" && jQuery2.event.triggered !== e.type ? jQuery2.event.dispatch.apply(elem, arguments) : void 0;
              };
            }
            types = (types || "").match(rnothtmlwhite) || [""];
            t = types.length;
            while (t--) {
              tmp = rtypenamespace.exec(types[t]) || [];
              type = origType = tmp[1];
              namespaces = (tmp[2] || "").split(".").sort();
              if (!type) {
                continue;
              }
              special = jQuery2.event.special[type] || {};
              type = (selector ? special.delegateType : special.bindType) || type;
              special = jQuery2.event.special[type] || {};
              handleObj = jQuery2.extend({
                type,
                origType,
                data,
                handler,
                guid: handler.guid,
                selector,
                needsContext: selector && jQuery2.expr.match.needsContext.test(selector),
                namespace: namespaces.join(".")
              }, handleObjIn);
              if (!(handlers = events[type])) {
                handlers = events[type] = [];
                handlers.delegateCount = 0;
                if (!special.setup || special.setup.call(elem, data, namespaces, eventHandle) === false) {
                  if (elem.addEventListener) {
                    elem.addEventListener(type, eventHandle);
                  }
                }
              }
              if (special.add) {
                special.add.call(elem, handleObj);
                if (!handleObj.handler.guid) {
                  handleObj.handler.guid = handler.guid;
                }
              }
              if (selector) {
                handlers.splice(handlers.delegateCount++, 0, handleObj);
              } else {
                handlers.push(handleObj);
              }
              jQuery2.event.global[type] = true;
            }
          },
          // Detach an event or set of events from an element
          remove: function(elem, types, handler, selector, mappedTypes) {
            var j, origCount, tmp, events, t, handleObj, special, handlers, type, namespaces, origType, elemData = dataPriv.hasData(elem) && dataPriv.get(elem);
            if (!elemData || !(events = elemData.events)) {
              return;
            }
            types = (types || "").match(rnothtmlwhite) || [""];
            t = types.length;
            while (t--) {
              tmp = rtypenamespace.exec(types[t]) || [];
              type = origType = tmp[1];
              namespaces = (tmp[2] || "").split(".").sort();
              if (!type) {
                for (type in events) {
                  jQuery2.event.remove(elem, type + types[t], handler, selector, true);
                }
                continue;
              }
              special = jQuery2.event.special[type] || {};
              type = (selector ? special.delegateType : special.bindType) || type;
              handlers = events[type] || [];
              tmp = tmp[2] && new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)");
              origCount = j = handlers.length;
              while (j--) {
                handleObj = handlers[j];
                if ((mappedTypes || origType === handleObj.origType) && (!handler || handler.guid === handleObj.guid) && (!tmp || tmp.test(handleObj.namespace)) && (!selector || selector === handleObj.selector || selector === "**" && handleObj.selector)) {
                  handlers.splice(j, 1);
                  if (handleObj.selector) {
                    handlers.delegateCount--;
                  }
                  if (special.remove) {
                    special.remove.call(elem, handleObj);
                  }
                }
              }
              if (origCount && !handlers.length) {
                if (!special.teardown || special.teardown.call(elem, namespaces, elemData.handle) === false) {
                  jQuery2.removeEvent(elem, type, elemData.handle);
                }
                delete events[type];
              }
            }
            if (jQuery2.isEmptyObject(events)) {
              dataPriv.remove(elem, "handle events");
            }
          },
          dispatch: function(nativeEvent) {
            var i, j, ret, matched, handleObj, handlerQueue, args = new Array(arguments.length), event = jQuery2.event.fix(nativeEvent), handlers = (dataPriv.get(this, "events") || /* @__PURE__ */ Object.create(null))[event.type] || [], special = jQuery2.event.special[event.type] || {};
            args[0] = event;
            for (i = 1; i < arguments.length; i++) {
              args[i] = arguments[i];
            }
            event.delegateTarget = this;
            if (special.preDispatch && special.preDispatch.call(this, event) === false) {
              return;
            }
            handlerQueue = jQuery2.event.handlers.call(this, event, handlers);
            i = 0;
            while ((matched = handlerQueue[i++]) && !event.isPropagationStopped()) {
              event.currentTarget = matched.elem;
              j = 0;
              while ((handleObj = matched.handlers[j++]) && !event.isImmediatePropagationStopped()) {
                if (!event.rnamespace || handleObj.namespace === false || event.rnamespace.test(handleObj.namespace)) {
                  event.handleObj = handleObj;
                  event.data = handleObj.data;
                  ret = ((jQuery2.event.special[handleObj.origType] || {}).handle || handleObj.handler).apply(matched.elem, args);
                  if (ret !== void 0) {
                    if ((event.result = ret) === false) {
                      event.preventDefault();
                      event.stopPropagation();
                    }
                  }
                }
              }
            }
            if (special.postDispatch) {
              special.postDispatch.call(this, event);
            }
            return event.result;
          },
          handlers: function(event, handlers) {
            var i, handleObj, sel, matchedHandlers, matchedSelectors, handlerQueue = [], delegateCount = handlers.delegateCount, cur = event.target;
            if (delegateCount && // Support: IE <=9
            // Black-hole SVG <use> instance trees (trac-13180)
            cur.nodeType && // Support: Firefox <=42
            // Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
            // https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
            // Support: IE 11 only
            // ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
            !(event.type === "click" && event.button >= 1)) {
              for (; cur !== this; cur = cur.parentNode || this) {
                if (cur.nodeType === 1 && !(event.type === "click" && cur.disabled === true)) {
                  matchedHandlers = [];
                  matchedSelectors = {};
                  for (i = 0; i < delegateCount; i++) {
                    handleObj = handlers[i];
                    sel = handleObj.selector + " ";
                    if (matchedSelectors[sel] === void 0) {
                      matchedSelectors[sel] = handleObj.needsContext ? jQuery2(sel, this).index(cur) > -1 : jQuery2.find(sel, this, null, [cur]).length;
                    }
                    if (matchedSelectors[sel]) {
                      matchedHandlers.push(handleObj);
                    }
                  }
                  if (matchedHandlers.length) {
                    handlerQueue.push({ elem: cur, handlers: matchedHandlers });
                  }
                }
              }
            }
            cur = this;
            if (delegateCount < handlers.length) {
              handlerQueue.push({ elem: cur, handlers: handlers.slice(delegateCount) });
            }
            return handlerQueue;
          },
          addProp: function(name, hook) {
            Object.defineProperty(jQuery2.Event.prototype, name, {
              enumerable: true,
              configurable: true,
              get: isFunction(hook) ? function() {
                if (this.originalEvent) {
                  return hook(this.originalEvent);
                }
              } : function() {
                if (this.originalEvent) {
                  return this.originalEvent[name];
                }
              },
              set: function(value) {
                Object.defineProperty(this, name, {
                  enumerable: true,
                  configurable: true,
                  writable: true,
                  value
                });
              }
            });
          },
          fix: function(originalEvent) {
            return originalEvent[jQuery2.expando] ? originalEvent : new jQuery2.Event(originalEvent);
          },
          special: {
            load: {
              // Prevent triggered image.load events from bubbling to window.load
              noBubble: true
            },
            click: {
              // Utilize native event to ensure correct state for checkable inputs
              setup: function(data) {
                var el = this || data;
                if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
                  leverageNative(el, "click", true);
                }
                return false;
              },
              trigger: function(data) {
                var el = this || data;
                if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
                  leverageNative(el, "click");
                }
                return true;
              },
              // For cross-browser consistency, suppress native .click() on links
              // Also prevent it if we're currently inside a leveraged native-event stack
              _default: function(event) {
                var target = event.target;
                return rcheckableType.test(target.type) && target.click && nodeName(target, "input") && dataPriv.get(target, "click") || nodeName(target, "a");
              }
            },
            beforeunload: {
              postDispatch: function(event) {
                if (event.result !== void 0 && event.originalEvent) {
                  event.originalEvent.returnValue = event.result;
                }
              }
            }
          }
        };
        function leverageNative(el, type, isSetup) {
          if (!isSetup) {
            if (dataPriv.get(el, type) === void 0) {
              jQuery2.event.add(el, type, returnTrue);
            }
            return;
          }
          dataPriv.set(el, type, false);
          jQuery2.event.add(el, type, {
            namespace: false,
            handler: function(event) {
              var result, saved = dataPriv.get(this, type);
              if (event.isTrigger & 1 && this[type]) {
                if (!saved.length) {
                  saved = slice.call(arguments);
                  dataPriv.set(this, type, saved);
                  this[type]();
                  result = dataPriv.get(this, type);
                  dataPriv.set(this, type, false);
                  if (saved !== result) {
                    event.stopImmediatePropagation();
                    event.preventDefault();
                    return result && result.value;
                  }
                } else if ((jQuery2.event.special[type] || {}).delegateType) {
                  event.stopPropagation();
                }
              } else if (saved.length) {
                dataPriv.set(this, type, {
                  value: jQuery2.event.trigger(
                    saved[0],
                    saved.slice(1),
                    this
                  )
                });
                event.stopPropagation();
                event.isImmediatePropagationStopped = returnTrue;
              }
            }
          });
        }
        jQuery2.removeEvent = function(elem, type, handle) {
          if (elem.removeEventListener) {
            elem.removeEventListener(type, handle);
          }
        };
        jQuery2.Event = function(src, props) {
          if (!(this instanceof jQuery2.Event)) {
            return new jQuery2.Event(src, props);
          }
          if (src && src.type) {
            this.originalEvent = src;
            this.type = src.type;
            this.isDefaultPrevented = src.defaultPrevented || src.defaultPrevented === void 0 && // Support: Android <=2.3 only
            src.returnValue === false ? returnTrue : returnFalse;
            this.target = src.target && src.target.nodeType === 3 ? src.target.parentNode : src.target;
            this.currentTarget = src.currentTarget;
            this.relatedTarget = src.relatedTarget;
          } else {
            this.type = src;
          }
          if (props) {
            jQuery2.extend(this, props);
          }
          this.timeStamp = src && src.timeStamp || Date.now();
          this[jQuery2.expando] = true;
        };
        jQuery2.Event.prototype = {
          constructor: jQuery2.Event,
          isDefaultPrevented: returnFalse,
          isPropagationStopped: returnFalse,
          isImmediatePropagationStopped: returnFalse,
          isSimulated: false,
          preventDefault: function() {
            var e = this.originalEvent;
            this.isDefaultPrevented = returnTrue;
            if (e && !this.isSimulated) {
              e.preventDefault();
            }
          },
          stopPropagation: function() {
            var e = this.originalEvent;
            this.isPropagationStopped = returnTrue;
            if (e && !this.isSimulated) {
              e.stopPropagation();
            }
          },
          stopImmediatePropagation: function() {
            var e = this.originalEvent;
            this.isImmediatePropagationStopped = returnTrue;
            if (e && !this.isSimulated) {
              e.stopImmediatePropagation();
            }
            this.stopPropagation();
          }
        };
        jQuery2.each({
          altKey: true,
          bubbles: true,
          cancelable: true,
          changedTouches: true,
          ctrlKey: true,
          detail: true,
          eventPhase: true,
          metaKey: true,
          pageX: true,
          pageY: true,
          shiftKey: true,
          view: true,
          "char": true,
          code: true,
          charCode: true,
          key: true,
          keyCode: true,
          button: true,
          buttons: true,
          clientX: true,
          clientY: true,
          offsetX: true,
          offsetY: true,
          pointerId: true,
          pointerType: true,
          screenX: true,
          screenY: true,
          targetTouches: true,
          toElement: true,
          touches: true,
          which: true
        }, jQuery2.event.addProp);
        jQuery2.each({ focus: "focusin", blur: "focusout" }, function(type, delegateType) {
          function focusMappedHandler(nativeEvent) {
            if (document2.documentMode) {
              var handle = dataPriv.get(this, "handle"), event = jQuery2.event.fix(nativeEvent);
              event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
              event.isSimulated = true;
              handle(nativeEvent);
              if (event.target === event.currentTarget) {
                handle(event);
              }
            } else {
              jQuery2.event.simulate(
                delegateType,
                nativeEvent.target,
                jQuery2.event.fix(nativeEvent)
              );
            }
          }
          jQuery2.event.special[type] = {
            // Utilize native event if possible so blur/focus sequence is correct
            setup: function() {
              var attaches;
              leverageNative(this, type, true);
              if (document2.documentMode) {
                attaches = dataPriv.get(this, delegateType);
                if (!attaches) {
                  this.addEventListener(delegateType, focusMappedHandler);
                }
                dataPriv.set(this, delegateType, (attaches || 0) + 1);
              } else {
                return false;
              }
            },
            trigger: function() {
              leverageNative(this, type);
              return true;
            },
            teardown: function() {
              var attaches;
              if (document2.documentMode) {
                attaches = dataPriv.get(this, delegateType) - 1;
                if (!attaches) {
                  this.removeEventListener(delegateType, focusMappedHandler);
                  dataPriv.remove(this, delegateType);
                } else {
                  dataPriv.set(this, delegateType, attaches);
                }
              } else {
                return false;
              }
            },
            // Suppress native focus or blur if we're currently inside
            // a leveraged native-event stack
            _default: function(event) {
              return dataPriv.get(event.target, type);
            },
            delegateType
          };
          jQuery2.event.special[delegateType] = {
            setup: function() {
              var doc = this.ownerDocument || this.document || this, dataHolder = document2.documentMode ? this : doc, attaches = dataPriv.get(dataHolder, delegateType);
              if (!attaches) {
                if (document2.documentMode) {
                  this.addEventListener(delegateType, focusMappedHandler);
                } else {
                  doc.addEventListener(type, focusMappedHandler, true);
                }
              }
              dataPriv.set(dataHolder, delegateType, (attaches || 0) + 1);
            },
            teardown: function() {
              var doc = this.ownerDocument || this.document || this, dataHolder = document2.documentMode ? this : doc, attaches = dataPriv.get(dataHolder, delegateType) - 1;
              if (!attaches) {
                if (document2.documentMode) {
                  this.removeEventListener(delegateType, focusMappedHandler);
                } else {
                  doc.removeEventListener(type, focusMappedHandler, true);
                }
                dataPriv.remove(dataHolder, delegateType);
              } else {
                dataPriv.set(dataHolder, delegateType, attaches);
              }
            }
          };
        });
        jQuery2.each({
          mouseenter: "mouseover",
          mouseleave: "mouseout",
          pointerenter: "pointerover",
          pointerleave: "pointerout"
        }, function(orig, fix) {
          jQuery2.event.special[orig] = {
            delegateType: fix,
            bindType: fix,
            handle: function(event) {
              var ret, target = this, related = event.relatedTarget, handleObj = event.handleObj;
              if (!related || related !== target && !jQuery2.contains(target, related)) {
                event.type = handleObj.origType;
                ret = handleObj.handler.apply(this, arguments);
                event.type = fix;
              }
              return ret;
            }
          };
        });
        jQuery2.fn.extend({
          on: function(types, selector, data, fn) {
            return on(this, types, selector, data, fn);
          },
          one: function(types, selector, data, fn) {
            return on(this, types, selector, data, fn, 1);
          },
          off: function(types, selector, fn) {
            var handleObj, type;
            if (types && types.preventDefault && types.handleObj) {
              handleObj = types.handleObj;
              jQuery2(types.delegateTarget).off(
                handleObj.namespace ? handleObj.origType + "." + handleObj.namespace : handleObj.origType,
                handleObj.selector,
                handleObj.handler
              );
              return this;
            }
            if (typeof types === "object") {
              for (type in types) {
                this.off(type, selector, types[type]);
              }
              return this;
            }
            if (selector === false || typeof selector === "function") {
              fn = selector;
              selector = void 0;
            }
            if (fn === false) {
              fn = returnFalse;
            }
            return this.each(function() {
              jQuery2.event.remove(this, types, fn, selector);
            });
          }
        });
        var rnoInnerhtml = /<script|<style|<link/i, rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i, rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
        function manipulationTarget(elem, content) {
          if (nodeName(elem, "table") && nodeName(content.nodeType !== 11 ? content : content.firstChild, "tr")) {
            return jQuery2(elem).children("tbody")[0] || elem;
          }
          return elem;
        }
        function disableScript(elem) {
          elem.type = (elem.getAttribute("type") !== null) + "/" + elem.type;
          return elem;
        }
        function restoreScript(elem) {
          if ((elem.type || "").slice(0, 5) === "true/") {
            elem.type = elem.type.slice(5);
          } else {
            elem.removeAttribute("type");
          }
          return elem;
        }
        function cloneCopyEvent(src, dest) {
          var i, l, type, pdataOld, udataOld, udataCur, events;
          if (dest.nodeType !== 1) {
            return;
          }
          if (dataPriv.hasData(src)) {
            pdataOld = dataPriv.get(src);
            events = pdataOld.events;
            if (events) {
              dataPriv.remove(dest, "handle events");
              for (type in events) {
                for (i = 0, l = events[type].length; i < l; i++) {
                  jQuery2.event.add(dest, type, events[type][i]);
                }
              }
            }
          }
          if (dataUser.hasData(src)) {
            udataOld = dataUser.access(src);
            udataCur = jQuery2.extend({}, udataOld);
            dataUser.set(dest, udataCur);
          }
        }
        function fixInput(src, dest) {
          var nodeName2 = dest.nodeName.toLowerCase();
          if (nodeName2 === "input" && rcheckableType.test(src.type)) {
            dest.checked = src.checked;
          } else if (nodeName2 === "input" || nodeName2 === "textarea") {
            dest.defaultValue = src.defaultValue;
          }
        }
        function domManip(collection, args, callback, ignored) {
          args = flat(args);
          var fragment, first, scripts, hasScripts, node, doc, i = 0, l = collection.length, iNoClone = l - 1, value = args[0], valueIsFunction = isFunction(value);
          if (valueIsFunction || l > 1 && typeof value === "string" && !support.checkClone && rchecked.test(value)) {
            return collection.each(function(index) {
              var self = collection.eq(index);
              if (valueIsFunction) {
                args[0] = value.call(this, index, self.html());
              }
              domManip(self, args, callback, ignored);
            });
          }
          if (l) {
            fragment = buildFragment(args, collection[0].ownerDocument, false, collection, ignored);
            first = fragment.firstChild;
            if (fragment.childNodes.length === 1) {
              fragment = first;
            }
            if (first || ignored) {
              scripts = jQuery2.map(getAll(fragment, "script"), disableScript);
              hasScripts = scripts.length;
              for (; i < l; i++) {
                node = fragment;
                if (i !== iNoClone) {
                  node = jQuery2.clone(node, true, true);
                  if (hasScripts) {
                    jQuery2.merge(scripts, getAll(node, "script"));
                  }
                }
                callback.call(collection[i], node, i);
              }
              if (hasScripts) {
                doc = scripts[scripts.length - 1].ownerDocument;
                jQuery2.map(scripts, restoreScript);
                for (i = 0; i < hasScripts; i++) {
                  node = scripts[i];
                  if (rscriptType.test(node.type || "") && !dataPriv.access(node, "globalEval") && jQuery2.contains(doc, node)) {
                    if (node.src && (node.type || "").toLowerCase() !== "module") {
                      if (jQuery2._evalUrl && !node.noModule) {
                        jQuery2._evalUrl(node.src, {
                          nonce: node.nonce || node.getAttribute("nonce")
                        }, doc);
                      }
                    } else {
                      DOMEval(node.textContent.replace(rcleanScript, ""), node, doc);
                    }
                  }
                }
              }
            }
          }
          return collection;
        }
        function remove(elem, selector, keepData) {
          var node, nodes = selector ? jQuery2.filter(selector, elem) : elem, i = 0;
          for (; (node = nodes[i]) != null; i++) {
            if (!keepData && node.nodeType === 1) {
              jQuery2.cleanData(getAll(node));
            }
            if (node.parentNode) {
              if (keepData && isAttached(node)) {
                setGlobalEval(getAll(node, "script"));
              }
              node.parentNode.removeChild(node);
            }
          }
          return elem;
        }
        jQuery2.extend({
          htmlPrefilter: function(html) {
            return html;
          },
          clone: function(elem, dataAndEvents, deepDataAndEvents) {
            var i, l, srcElements, destElements, clone = elem.cloneNode(true), inPage = isAttached(elem);
            if (!support.noCloneChecked && (elem.nodeType === 1 || elem.nodeType === 11) && !jQuery2.isXMLDoc(elem)) {
              destElements = getAll(clone);
              srcElements = getAll(elem);
              for (i = 0, l = srcElements.length; i < l; i++) {
                fixInput(srcElements[i], destElements[i]);
              }
            }
            if (dataAndEvents) {
              if (deepDataAndEvents) {
                srcElements = srcElements || getAll(elem);
                destElements = destElements || getAll(clone);
                for (i = 0, l = srcElements.length; i < l; i++) {
                  cloneCopyEvent(srcElements[i], destElements[i]);
                }
              } else {
                cloneCopyEvent(elem, clone);
              }
            }
            destElements = getAll(clone, "script");
            if (destElements.length > 0) {
              setGlobalEval(destElements, !inPage && getAll(elem, "script"));
            }
            return clone;
          },
          cleanData: function(elems) {
            var data, elem, type, special = jQuery2.event.special, i = 0;
            for (; (elem = elems[i]) !== void 0; i++) {
              if (acceptData(elem)) {
                if (data = elem[dataPriv.expando]) {
                  if (data.events) {
                    for (type in data.events) {
                      if (special[type]) {
                        jQuery2.event.remove(elem, type);
                      } else {
                        jQuery2.removeEvent(elem, type, data.handle);
                      }
                    }
                  }
                  elem[dataPriv.expando] = void 0;
                }
                if (elem[dataUser.expando]) {
                  elem[dataUser.expando] = void 0;
                }
              }
            }
          }
        });
        jQuery2.fn.extend({
          detach: function(selector) {
            return remove(this, selector, true);
          },
          remove: function(selector) {
            return remove(this, selector);
          },
          text: function(value) {
            return access(this, function(value2) {
              return value2 === void 0 ? jQuery2.text(this) : this.empty().each(function() {
                if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                  this.textContent = value2;
                }
              });
            }, null, value, arguments.length);
          },
          append: function() {
            return domManip(this, arguments, function(elem) {
              if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                var target = manipulationTarget(this, elem);
                target.appendChild(elem);
              }
            });
          },
          prepend: function() {
            return domManip(this, arguments, function(elem) {
              if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                var target = manipulationTarget(this, elem);
                target.insertBefore(elem, target.firstChild);
              }
            });
          },
          before: function() {
            return domManip(this, arguments, function(elem) {
              if (this.parentNode) {
                this.parentNode.insertBefore(elem, this);
              }
            });
          },
          after: function() {
            return domManip(this, arguments, function(elem) {
              if (this.parentNode) {
                this.parentNode.insertBefore(elem, this.nextSibling);
              }
            });
          },
          empty: function() {
            var elem, i = 0;
            for (; (elem = this[i]) != null; i++) {
              if (elem.nodeType === 1) {
                jQuery2.cleanData(getAll(elem, false));
                elem.textContent = "";
              }
            }
            return this;
          },
          clone: function(dataAndEvents, deepDataAndEvents) {
            dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
            deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;
            return this.map(function() {
              return jQuery2.clone(this, dataAndEvents, deepDataAndEvents);
            });
          },
          html: function(value) {
            return access(this, function(value2) {
              var elem = this[0] || {}, i = 0, l = this.length;
              if (value2 === void 0 && elem.nodeType === 1) {
                return elem.innerHTML;
              }
              if (typeof value2 === "string" && !rnoInnerhtml.test(value2) && !wrapMap[(rtagName.exec(value2) || ["", ""])[1].toLowerCase()]) {
                value2 = jQuery2.htmlPrefilter(value2);
                try {
                  for (; i < l; i++) {
                    elem = this[i] || {};
                    if (elem.nodeType === 1) {
                      jQuery2.cleanData(getAll(elem, false));
                      elem.innerHTML = value2;
                    }
                  }
                  elem = 0;
                } catch (_) {
                }
              }
              if (elem) {
                this.empty().append(value2);
              }
            }, null, value, arguments.length);
          },
          replaceWith: function() {
            var ignored = [];
            return domManip(this, arguments, function(elem) {
              var parent = this.parentNode;
              if (jQuery2.inArray(this, ignored) < 0) {
                jQuery2.cleanData(getAll(this));
                if (parent) {
                  parent.replaceChild(elem, this);
                }
              }
            }, ignored);
          }
        });
        jQuery2.each({
          appendTo: "append",
          prependTo: "prepend",
          insertBefore: "before",
          insertAfter: "after",
          replaceAll: "replaceWith"
        }, function(name, original) {
          jQuery2.fn[name] = function(selector) {
            var elems, ret = [], insert = jQuery2(selector), last = insert.length - 1, i = 0;
            for (; i <= last; i++) {
              elems = i === last ? this : this.clone(true);
              jQuery2(insert[i])[original](elems);
              push.apply(ret, elems.get());
            }
            return this.pushStack(ret);
          };
        });
        var rnumnonpx = new RegExp("^(" + pnum + ")(?!px)[a-z%]+$", "i");
        var rcustomProp = /^--/;
        var getStyles = function(elem) {
          var view = elem.ownerDocument.defaultView;
          if (!view || !view.opener) {
            view = window2;
          }
          return view.getComputedStyle(elem);
        };
        var swap = function(elem, options, callback) {
          var ret, name, old = {};
          for (name in options) {
            old[name] = elem.style[name];
            elem.style[name] = options[name];
          }
          ret = callback.call(elem);
          for (name in options) {
            elem.style[name] = old[name];
          }
          return ret;
        };
        var rboxStyle = new RegExp(cssExpand.join("|"), "i");
        (function() {
          var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal, reliableMarginLeftVal, reliableTrDimensionsVal, reliableColDimensionsVal, container = document2.createElement("div"), div = document2.createElement("div"), table = document2.createElement("table");
          if (!div.style) {
            return;
          }
          function roundPixelMeasures(measure) {
            return Math.round(parseFloat(measure));
          }
          function computeStyleTests() {
            if (!div) {
              return;
            }
            container.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0";
            div.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%";
            documentElement.appendChild(container).appendChild(div);
            var divStyle = window2.getComputedStyle(div);
            pixelPositionVal = divStyle && divStyle.top !== "1%";
            if (div.offsetWidth === 0) {
              documentElement.removeChild(container).textContent = "";
              return;
            }
            reliableMarginLeftVal = roundPixelMeasures(divStyle.marginLeft) === 12;
            div.style.right = "60%";
            pixelBoxStylesVal = roundPixelMeasures(divStyle.right) === 36;
            boxSizingReliableVal = roundPixelMeasures(divStyle.width) === 36;
            div.style.position = "absolute";
            scrollboxSizeVal = roundPixelMeasures(div.offsetWidth / 3) === 12;
            documentElement.removeChild(container);
            div = null;
          }
          function computeTableStyleTests() {
            if (!table) {
              return;
            }
            var trStyle, col = document2.createElement("col"), tr = document2.createElement("tr"), td = document2.createElement("td");
            table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate;border-spacing:0";
            tr.style.cssText = "box-sizing:content-box;border:1px solid;height:1px";
            td.style.cssText = "height:9px;width:9px;padding:0";
            col.span = 2;
            documentElement.appendChild(table).appendChild(col).parentNode.appendChild(tr).appendChild(td).parentNode.appendChild(td.cloneNode(true));
            if (table.offsetWidth === 0) {
              documentElement.removeChild(table);
              return;
            }
            trStyle = window2.getComputedStyle(tr);
            reliableColDimensionsVal = !!documentElement.msMatchesSelector || Math.round(
              parseFloat(
                window2.getComputedStyle(col).width
              )
            ) === 18;
            reliableTrDimensionsVal = Math.round(parseFloat(trStyle.height) + parseFloat(trStyle.borderTopWidth) + parseFloat(trStyle.borderBottomWidth)) === tr.offsetHeight;
            documentElement.removeChild(table);
            table = null;
          }
          div.style.backgroundClip = "content-box";
          div.cloneNode(true).style.backgroundClip = "";
          support.clearCloneStyle = div.style.backgroundClip === "content-box";
          jQuery2.extend(support, {
            boxSizingReliable: function() {
              computeStyleTests();
              return boxSizingReliableVal;
            },
            pixelBoxStyles: function() {
              computeStyleTests();
              return pixelBoxStylesVal;
            },
            pixelPosition: function() {
              computeStyleTests();
              return pixelPositionVal;
            },
            reliableMarginLeft: function() {
              computeStyleTests();
              return reliableMarginLeftVal;
            },
            scrollboxSize: function() {
              computeStyleTests();
              return scrollboxSizeVal;
            },
            reliableTrDimensions: function() {
              computeTableStyleTests();
              return reliableTrDimensionsVal;
            },
            reliableColDimensions: function() {
              computeTableStyleTests();
              return reliableColDimensionsVal;
            }
          });
        })();
        function curCSS(elem, name, computed) {
          var width, minWidth, maxWidth, ret, isCustomProp = rcustomProp.test(name), style = elem.style;
          computed = computed || getStyles(elem);
          if (computed) {
            ret = computed.getPropertyValue(name) || computed[name];
            if (isCustomProp && ret) {
              ret = ret.replace(rtrimCSS, "$1") || void 0;
            }
            if (ret === "" && !isAttached(elem)) {
              ret = jQuery2.style(elem, name);
            }
            if (!support.pixelBoxStyles() && rnumnonpx.test(ret) && rboxStyle.test(name)) {
              width = style.width;
              minWidth = style.minWidth;
              maxWidth = style.maxWidth;
              style.minWidth = style.maxWidth = style.width = ret;
              ret = computed.width;
              style.width = width;
              style.minWidth = minWidth;
              style.maxWidth = maxWidth;
            }
          }
          return ret !== void 0 ? (
            // Support: IE <=9 - 11 only
            // IE returns zIndex value as an integer.
            ret + ""
          ) : ret;
        }
        function addGetHookIf(conditionFn, hookFn) {
          return {
            get: function() {
              if (conditionFn()) {
                delete this.get;
                return;
              }
              return (this.get = hookFn).apply(this, arguments);
            }
          };
        }
        var cssPrefixes = ["Webkit", "Moz", "ms"], emptyStyle = document2.createElement("div").style, vendorProps = {};
        function vendorPropName(name) {
          var capName = name[0].toUpperCase() + name.slice(1), i = cssPrefixes.length;
          while (i--) {
            name = cssPrefixes[i] + capName;
            if (name in emptyStyle) {
              return name;
            }
          }
        }
        function finalPropName(name) {
          var final = jQuery2.cssProps[name] || vendorProps[name];
          if (final) {
            return final;
          }
          if (name in emptyStyle) {
            return name;
          }
          return vendorProps[name] = vendorPropName(name) || name;
        }
        var cssShow = { position: "absolute", visibility: "hidden", display: "block" }, cssNormalTransform = {
          letterSpacing: "0",
          fontWeight: "400"
        };
        function setPositiveNumber(_elem, value, subtract) {
          var matches = rcssNum.exec(value);
          return matches ? (
            // Guard against undefined "subtract", e.g., when used as in cssHooks
            Math.max(0, matches[2] - (subtract || 0)) + (matches[3] || "px")
          ) : value;
        }
        function boxModelAdjustment(elem, dimension, box, isBorderBox, styles, computedVal) {
          var i = dimension === "width" ? 1 : 0, extra = 0, delta = 0, marginDelta = 0;
          if (box === (isBorderBox ? "border" : "content")) {
            return 0;
          }
          for (; i < 4; i += 2) {
            if (box === "margin") {
              marginDelta += jQuery2.css(elem, box + cssExpand[i], true, styles);
            }
            if (!isBorderBox) {
              delta += jQuery2.css(elem, "padding" + cssExpand[i], true, styles);
              if (box !== "padding") {
                delta += jQuery2.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              } else {
                extra += jQuery2.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              }
            } else {
              if (box === "content") {
                delta -= jQuery2.css(elem, "padding" + cssExpand[i], true, styles);
              }
              if (box !== "margin") {
                delta -= jQuery2.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              }
            }
          }
          if (!isBorderBox && computedVal >= 0) {
            delta += Math.max(0, Math.ceil(
              elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] - computedVal - delta - extra - 0.5
              // If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
              // Use an explicit zero to avoid NaN (gh-3964)
            )) || 0;
          }
          return delta + marginDelta;
        }
        function getWidthOrHeight(elem, dimension, extra) {
          var styles = getStyles(elem), boxSizingNeeded = !support.boxSizingReliable() || extra, isBorderBox = boxSizingNeeded && jQuery2.css(elem, "boxSizing", false, styles) === "border-box", valueIsBorderBox = isBorderBox, val = curCSS(elem, dimension, styles), offsetProp = "offset" + dimension[0].toUpperCase() + dimension.slice(1);
          if (rnumnonpx.test(val)) {
            if (!extra) {
              return val;
            }
            val = "auto";
          }
          if (
            // Fall back to offsetWidth/offsetHeight when value is "auto"
            // This happens for inline elements with no explicit setting (gh-3571)
            (val === "auto" || // Support: IE 9 - 11 only
            // Use offsetWidth/offsetHeight for when box sizing is unreliable.
            // In those cases, the computed value can be trusted to be border-box.
            !support.boxSizingReliable() && isBorderBox || !support.reliableColDimensions() && nodeName(elem, "col") || !support.reliableTrDimensions() && nodeName(elem, "tr") || // Support: Android <=4.1 - 4.3 only
            // Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
            !parseFloat(val) && jQuery2.css(elem, "display", false, styles) === "inline") && // Make sure the element is visible & connected
            elem.getClientRects().length
          ) {
            isBorderBox = jQuery2.css(elem, "boxSizing", false, styles) === "border-box";
            valueIsBorderBox = offsetProp in elem;
            if (valueIsBorderBox) {
              val = elem[offsetProp];
            }
          }
          val = parseFloat(val) || 0;
          return val + boxModelAdjustment(
            elem,
            dimension,
            extra || (isBorderBox ? "border" : "content"),
            valueIsBorderBox,
            styles,
            // Provide the current computed size to request scroll gutter calculation (gh-3589)
            val
          ) + "px";
        }
        jQuery2.extend({
          // Add in style property hooks for overriding the default
          // behavior of getting and setting a style property
          cssHooks: {
            opacity: {
              get: function(elem, computed) {
                if (computed) {
                  var ret = curCSS(elem, "opacity");
                  return ret === "" ? "1" : ret;
                }
              }
            }
          },
          // Don't automatically add "px" to these possibly-unitless properties
          cssNumber: {
            animationIterationCount: true,
            aspectRatio: true,
            borderImageSlice: true,
            columnCount: true,
            flexGrow: true,
            flexShrink: true,
            fontWeight: true,
            gridArea: true,
            gridColumn: true,
            gridColumnEnd: true,
            gridColumnStart: true,
            gridRow: true,
            gridRowEnd: true,
            gridRowStart: true,
            lineHeight: true,
            opacity: true,
            order: true,
            orphans: true,
            scale: true,
            widows: true,
            zIndex: true,
            zoom: true,
            // SVG-related
            fillOpacity: true,
            floodOpacity: true,
            stopOpacity: true,
            strokeMiterlimit: true,
            strokeOpacity: true
          },
          // Add in properties whose names you wish to fix before
          // setting or getting the value
          cssProps: {},
          // Get and set the style property on a DOM Node
          style: function(elem, name, value, extra) {
            if (!elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style) {
              return;
            }
            var ret, type, hooks, origName = camelCase(name), isCustomProp = rcustomProp.test(name), style = elem.style;
            if (!isCustomProp) {
              name = finalPropName(origName);
            }
            hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
            if (value !== void 0) {
              type = typeof value;
              if (type === "string" && (ret = rcssNum.exec(value)) && ret[1]) {
                value = adjustCSS(elem, name, ret);
                type = "number";
              }
              if (value == null || value !== value) {
                return;
              }
              if (type === "number" && !isCustomProp) {
                value += ret && ret[3] || (jQuery2.cssNumber[origName] ? "" : "px");
              }
              if (!support.clearCloneStyle && value === "" && name.indexOf("background") === 0) {
                style[name] = "inherit";
              }
              if (!hooks || !("set" in hooks) || (value = hooks.set(elem, value, extra)) !== void 0) {
                if (isCustomProp) {
                  style.setProperty(name, value);
                } else {
                  style[name] = value;
                }
              }
            } else {
              if (hooks && "get" in hooks && (ret = hooks.get(elem, false, extra)) !== void 0) {
                return ret;
              }
              return style[name];
            }
          },
          css: function(elem, name, extra, styles) {
            var val, num, hooks, origName = camelCase(name), isCustomProp = rcustomProp.test(name);
            if (!isCustomProp) {
              name = finalPropName(origName);
            }
            hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
            if (hooks && "get" in hooks) {
              val = hooks.get(elem, true, extra);
            }
            if (val === void 0) {
              val = curCSS(elem, name, styles);
            }
            if (val === "normal" && name in cssNormalTransform) {
              val = cssNormalTransform[name];
            }
            if (extra === "" || extra) {
              num = parseFloat(val);
              return extra === true || isFinite(num) ? num || 0 : val;
            }
            return val;
          }
        });
        jQuery2.each(["height", "width"], function(_i, dimension) {
          jQuery2.cssHooks[dimension] = {
            get: function(elem, computed, extra) {
              if (computed) {
                return jQuery2.css(elem, "display") === "none" ? swap(elem, cssShow, function() {
                  return getWidthOrHeight(elem, dimension, extra);
                }) : getWidthOrHeight(elem, dimension, extra);
              }
            },
            set: function(elem, value, extra) {
              var matches, styles = getStyles(elem), scrollboxSizeBuggy = !support.scrollboxSize() && styles.position === "absolute", boxSizingNeeded = scrollboxSizeBuggy || extra, isBorderBox = boxSizingNeeded && jQuery2.css(elem, "boxSizing", false, styles) === "border-box", subtract = extra ? boxModelAdjustment(
                elem,
                dimension,
                extra,
                isBorderBox,
                styles
              ) : 0;
              if (isBorderBox && scrollboxSizeBuggy) {
                subtract -= Math.ceil(
                  elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] - parseFloat(styles[dimension]) - boxModelAdjustment(elem, dimension, "border", false, styles) - 0.5
                );
              }
              if (subtract && (matches = rcssNum.exec(value)) && (matches[3] || "px") !== "px") {
                elem.style[dimension] = value;
                value = jQuery2.css(elem, dimension);
              }
              return setPositiveNumber(elem, value, subtract);
            }
          };
        });
        jQuery2.cssHooks.marginLeft = addGetHookIf(
          support.reliableMarginLeft,
          function(elem, computed) {
            if (computed) {
              return (parseFloat(curCSS(elem, "marginLeft")) || elem.getBoundingClientRect().left - swap(elem, { marginLeft: 0 }, function() {
                return elem.getBoundingClientRect().left;
              })) + "px";
            }
          }
        );
        jQuery2.each({
          margin: "",
          padding: "",
          border: "Width"
        }, function(prefix, suffix) {
          jQuery2.cssHooks[prefix + suffix] = {
            expand: function(value) {
              var i = 0, expanded = {}, parts = typeof value === "string" ? value.split(" ") : [value];
              for (; i < 4; i++) {
                expanded[prefix + cssExpand[i] + suffix] = parts[i] || parts[i - 2] || parts[0];
              }
              return expanded;
            }
          };
          if (prefix !== "margin") {
            jQuery2.cssHooks[prefix + suffix].set = setPositiveNumber;
          }
        });
        jQuery2.fn.extend({
          css: function(name, value) {
            return access(this, function(elem, name2, value2) {
              var styles, len, map = {}, i = 0;
              if (Array.isArray(name2)) {
                styles = getStyles(elem);
                len = name2.length;
                for (; i < len; i++) {
                  map[name2[i]] = jQuery2.css(elem, name2[i], false, styles);
                }
                return map;
              }
              return value2 !== void 0 ? jQuery2.style(elem, name2, value2) : jQuery2.css(elem, name2);
            }, name, value, arguments.length > 1);
          }
        });
        function Tween(elem, options, prop, end, easing) {
          return new Tween.prototype.init(elem, options, prop, end, easing);
        }
        jQuery2.Tween = Tween;
        Tween.prototype = {
          constructor: Tween,
          init: function(elem, options, prop, end, easing, unit) {
            this.elem = elem;
            this.prop = prop;
            this.easing = easing || jQuery2.easing._default;
            this.options = options;
            this.start = this.now = this.cur();
            this.end = end;
            this.unit = unit || (jQuery2.cssNumber[prop] ? "" : "px");
          },
          cur: function() {
            var hooks = Tween.propHooks[this.prop];
            return hooks && hooks.get ? hooks.get(this) : Tween.propHooks._default.get(this);
          },
          run: function(percent) {
            var eased, hooks = Tween.propHooks[this.prop];
            if (this.options.duration) {
              this.pos = eased = jQuery2.easing[this.easing](
                percent,
                this.options.duration * percent,
                0,
                1,
                this.options.duration
              );
            } else {
              this.pos = eased = percent;
            }
            this.now = (this.end - this.start) * eased + this.start;
            if (this.options.step) {
              this.options.step.call(this.elem, this.now, this);
            }
            if (hooks && hooks.set) {
              hooks.set(this);
            } else {
              Tween.propHooks._default.set(this);
            }
            return this;
          }
        };
        Tween.prototype.init.prototype = Tween.prototype;
        Tween.propHooks = {
          _default: {
            get: function(tween) {
              var result;
              if (tween.elem.nodeType !== 1 || tween.elem[tween.prop] != null && tween.elem.style[tween.prop] == null) {
                return tween.elem[tween.prop];
              }
              result = jQuery2.css(tween.elem, tween.prop, "");
              return !result || result === "auto" ? 0 : result;
            },
            set: function(tween) {
              if (jQuery2.fx.step[tween.prop]) {
                jQuery2.fx.step[tween.prop](tween);
              } else if (tween.elem.nodeType === 1 && (jQuery2.cssHooks[tween.prop] || tween.elem.style[finalPropName(tween.prop)] != null)) {
                jQuery2.style(tween.elem, tween.prop, tween.now + tween.unit);
              } else {
                tween.elem[tween.prop] = tween.now;
              }
            }
          }
        };
        Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
          set: function(tween) {
            if (tween.elem.nodeType && tween.elem.parentNode) {
              tween.elem[tween.prop] = tween.now;
            }
          }
        };
        jQuery2.easing = {
          linear: function(p) {
            return p;
          },
          swing: function(p) {
            return 0.5 - Math.cos(p * Math.PI) / 2;
          },
          _default: "swing"
        };
        jQuery2.fx = Tween.prototype.init;
        jQuery2.fx.step = {};
        var fxNow, inProgress, rfxtypes = /^(?:toggle|show|hide)$/, rrun = /queueHooks$/;
        function schedule() {
          if (inProgress) {
            if (document2.hidden === false && window2.requestAnimationFrame) {
              window2.requestAnimationFrame(schedule);
            } else {
              window2.setTimeout(schedule, jQuery2.fx.interval);
            }
            jQuery2.fx.tick();
          }
        }
        function createFxNow() {
          window2.setTimeout(function() {
            fxNow = void 0;
          });
          return fxNow = Date.now();
        }
        function genFx(type, includeWidth) {
          var which, i = 0, attrs = { height: type };
          includeWidth = includeWidth ? 1 : 0;
          for (; i < 4; i += 2 - includeWidth) {
            which = cssExpand[i];
            attrs["margin" + which] = attrs["padding" + which] = type;
          }
          if (includeWidth) {
            attrs.opacity = attrs.width = type;
          }
          return attrs;
        }
        function createTween(value, prop, animation) {
          var tween, collection = (Animation.tweeners[prop] || []).concat(Animation.tweeners["*"]), index = 0, length = collection.length;
          for (; index < length; index++) {
            if (tween = collection[index].call(animation, prop, value)) {
              return tween;
            }
          }
        }
        function defaultPrefilter(elem, props, opts) {
          var prop, value, toggle, hooks, oldfire, propTween, restoreDisplay, display, isBox = "width" in props || "height" in props, anim = this, orig = {}, style = elem.style, hidden = elem.nodeType && isHiddenWithinTree(elem), dataShow = dataPriv.get(elem, "fxshow");
          if (!opts.queue) {
            hooks = jQuery2._queueHooks(elem, "fx");
            if (hooks.unqueued == null) {
              hooks.unqueued = 0;
              oldfire = hooks.empty.fire;
              hooks.empty.fire = function() {
                if (!hooks.unqueued) {
                  oldfire();
                }
              };
            }
            hooks.unqueued++;
            anim.always(function() {
              anim.always(function() {
                hooks.unqueued--;
                if (!jQuery2.queue(elem, "fx").length) {
                  hooks.empty.fire();
                }
              });
            });
          }
          for (prop in props) {
            value = props[prop];
            if (rfxtypes.test(value)) {
              delete props[prop];
              toggle = toggle || value === "toggle";
              if (value === (hidden ? "hide" : "show")) {
                if (value === "show" && dataShow && dataShow[prop] !== void 0) {
                  hidden = true;
                } else {
                  continue;
                }
              }
              orig[prop] = dataShow && dataShow[prop] || jQuery2.style(elem, prop);
            }
          }
          propTween = !jQuery2.isEmptyObject(props);
          if (!propTween && jQuery2.isEmptyObject(orig)) {
            return;
          }
          if (isBox && elem.nodeType === 1) {
            opts.overflow = [style.overflow, style.overflowX, style.overflowY];
            restoreDisplay = dataShow && dataShow.display;
            if (restoreDisplay == null) {
              restoreDisplay = dataPriv.get(elem, "display");
            }
            display = jQuery2.css(elem, "display");
            if (display === "none") {
              if (restoreDisplay) {
                display = restoreDisplay;
              } else {
                showHide([elem], true);
                restoreDisplay = elem.style.display || restoreDisplay;
                display = jQuery2.css(elem, "display");
                showHide([elem]);
              }
            }
            if (display === "inline" || display === "inline-block" && restoreDisplay != null) {
              if (jQuery2.css(elem, "float") === "none") {
                if (!propTween) {
                  anim.done(function() {
                    style.display = restoreDisplay;
                  });
                  if (restoreDisplay == null) {
                    display = style.display;
                    restoreDisplay = display === "none" ? "" : display;
                  }
                }
                style.display = "inline-block";
              }
            }
          }
          if (opts.overflow) {
            style.overflow = "hidden";
            anim.always(function() {
              style.overflow = opts.overflow[0];
              style.overflowX = opts.overflow[1];
              style.overflowY = opts.overflow[2];
            });
          }
          propTween = false;
          for (prop in orig) {
            if (!propTween) {
              if (dataShow) {
                if ("hidden" in dataShow) {
                  hidden = dataShow.hidden;
                }
              } else {
                dataShow = dataPriv.access(elem, "fxshow", { display: restoreDisplay });
              }
              if (toggle) {
                dataShow.hidden = !hidden;
              }
              if (hidden) {
                showHide([elem], true);
              }
              anim.done(function() {
                if (!hidden) {
                  showHide([elem]);
                }
                dataPriv.remove(elem, "fxshow");
                for (prop in orig) {
                  jQuery2.style(elem, prop, orig[prop]);
                }
              });
            }
            propTween = createTween(hidden ? dataShow[prop] : 0, prop, anim);
            if (!(prop in dataShow)) {
              dataShow[prop] = propTween.start;
              if (hidden) {
                propTween.end = propTween.start;
                propTween.start = 0;
              }
            }
          }
        }
        function propFilter(props, specialEasing) {
          var index, name, easing, value, hooks;
          for (index in props) {
            name = camelCase(index);
            easing = specialEasing[name];
            value = props[index];
            if (Array.isArray(value)) {
              easing = value[1];
              value = props[index] = value[0];
            }
            if (index !== name) {
              props[name] = value;
              delete props[index];
            }
            hooks = jQuery2.cssHooks[name];
            if (hooks && "expand" in hooks) {
              value = hooks.expand(value);
              delete props[name];
              for (index in value) {
                if (!(index in props)) {
                  props[index] = value[index];
                  specialEasing[index] = easing;
                }
              }
            } else {
              specialEasing[name] = easing;
            }
          }
        }
        function Animation(elem, properties, options) {
          var result, stopped, index = 0, length = Animation.prefilters.length, deferred = jQuery2.Deferred().always(function() {
            delete tick.elem;
          }), tick = function() {
            if (stopped) {
              return false;
            }
            var currentTime = fxNow || createFxNow(), remaining = Math.max(0, animation.startTime + animation.duration - currentTime), temp = remaining / animation.duration || 0, percent = 1 - temp, index2 = 0, length2 = animation.tweens.length;
            for (; index2 < length2; index2++) {
              animation.tweens[index2].run(percent);
            }
            deferred.notifyWith(elem, [animation, percent, remaining]);
            if (percent < 1 && length2) {
              return remaining;
            }
            if (!length2) {
              deferred.notifyWith(elem, [animation, 1, 0]);
            }
            deferred.resolveWith(elem, [animation]);
            return false;
          }, animation = deferred.promise({
            elem,
            props: jQuery2.extend({}, properties),
            opts: jQuery2.extend(true, {
              specialEasing: {},
              easing: jQuery2.easing._default
            }, options),
            originalProperties: properties,
            originalOptions: options,
            startTime: fxNow || createFxNow(),
            duration: options.duration,
            tweens: [],
            createTween: function(prop, end) {
              var tween = jQuery2.Tween(
                elem,
                animation.opts,
                prop,
                end,
                animation.opts.specialEasing[prop] || animation.opts.easing
              );
              animation.tweens.push(tween);
              return tween;
            },
            stop: function(gotoEnd) {
              var index2 = 0, length2 = gotoEnd ? animation.tweens.length : 0;
              if (stopped) {
                return this;
              }
              stopped = true;
              for (; index2 < length2; index2++) {
                animation.tweens[index2].run(1);
              }
              if (gotoEnd) {
                deferred.notifyWith(elem, [animation, 1, 0]);
                deferred.resolveWith(elem, [animation, gotoEnd]);
              } else {
                deferred.rejectWith(elem, [animation, gotoEnd]);
              }
              return this;
            }
          }), props = animation.props;
          propFilter(props, animation.opts.specialEasing);
          for (; index < length; index++) {
            result = Animation.prefilters[index].call(animation, elem, props, animation.opts);
            if (result) {
              if (isFunction(result.stop)) {
                jQuery2._queueHooks(animation.elem, animation.opts.queue).stop = result.stop.bind(result);
              }
              return result;
            }
          }
          jQuery2.map(props, createTween, animation);
          if (isFunction(animation.opts.start)) {
            animation.opts.start.call(elem, animation);
          }
          animation.progress(animation.opts.progress).done(animation.opts.done, animation.opts.complete).fail(animation.opts.fail).always(animation.opts.always);
          jQuery2.fx.timer(
            jQuery2.extend(tick, {
              elem,
              anim: animation,
              queue: animation.opts.queue
            })
          );
          return animation;
        }
        jQuery2.Animation = jQuery2.extend(Animation, {
          tweeners: {
            "*": [function(prop, value) {
              var tween = this.createTween(prop, value);
              adjustCSS(tween.elem, prop, rcssNum.exec(value), tween);
              return tween;
            }]
          },
          tweener: function(props, callback) {
            if (isFunction(props)) {
              callback = props;
              props = ["*"];
            } else {
              props = props.match(rnothtmlwhite);
            }
            var prop, index = 0, length = props.length;
            for (; index < length; index++) {
              prop = props[index];
              Animation.tweeners[prop] = Animation.tweeners[prop] || [];
              Animation.tweeners[prop].unshift(callback);
            }
          },
          prefilters: [defaultPrefilter],
          prefilter: function(callback, prepend) {
            if (prepend) {
              Animation.prefilters.unshift(callback);
            } else {
              Animation.prefilters.push(callback);
            }
          }
        });
        jQuery2.speed = function(speed, easing, fn) {
          var opt = speed && typeof speed === "object" ? jQuery2.extend({}, speed) : {
            complete: fn || easing || isFunction(speed) && speed,
            duration: speed,
            easing: fn && easing || easing && !isFunction(easing) && easing
          };
          if (jQuery2.fx.off) {
            opt.duration = 0;
          } else {
            if (typeof opt.duration !== "number") {
              if (opt.duration in jQuery2.fx.speeds) {
                opt.duration = jQuery2.fx.speeds[opt.duration];
              } else {
                opt.duration = jQuery2.fx.speeds._default;
              }
            }
          }
          if (opt.queue == null || opt.queue === true) {
            opt.queue = "fx";
          }
          opt.old = opt.complete;
          opt.complete = function() {
            if (isFunction(opt.old)) {
              opt.old.call(this);
            }
            if (opt.queue) {
              jQuery2.dequeue(this, opt.queue);
            }
          };
          return opt;
        };
        jQuery2.fn.extend({
          fadeTo: function(speed, to, easing, callback) {
            return this.filter(isHiddenWithinTree).css("opacity", 0).show().end().animate({ opacity: to }, speed, easing, callback);
          },
          animate: function(prop, speed, easing, callback) {
            var empty = jQuery2.isEmptyObject(prop), optall = jQuery2.speed(speed, easing, callback), doAnimation = function() {
              var anim = Animation(this, jQuery2.extend({}, prop), optall);
              if (empty || dataPriv.get(this, "finish")) {
                anim.stop(true);
              }
            };
            doAnimation.finish = doAnimation;
            return empty || optall.queue === false ? this.each(doAnimation) : this.queue(optall.queue, doAnimation);
          },
          stop: function(type, clearQueue, gotoEnd) {
            var stopQueue = function(hooks) {
              var stop = hooks.stop;
              delete hooks.stop;
              stop(gotoEnd);
            };
            if (typeof type !== "string") {
              gotoEnd = clearQueue;
              clearQueue = type;
              type = void 0;
            }
            if (clearQueue) {
              this.queue(type || "fx", []);
            }
            return this.each(function() {
              var dequeue = true, index = type != null && type + "queueHooks", timers = jQuery2.timers, data = dataPriv.get(this);
              if (index) {
                if (data[index] && data[index].stop) {
                  stopQueue(data[index]);
                }
              } else {
                for (index in data) {
                  if (data[index] && data[index].stop && rrun.test(index)) {
                    stopQueue(data[index]);
                  }
                }
              }
              for (index = timers.length; index--; ) {
                if (timers[index].elem === this && (type == null || timers[index].queue === type)) {
                  timers[index].anim.stop(gotoEnd);
                  dequeue = false;
                  timers.splice(index, 1);
                }
              }
              if (dequeue || !gotoEnd) {
                jQuery2.dequeue(this, type);
              }
            });
          },
          finish: function(type) {
            if (type !== false) {
              type = type || "fx";
            }
            return this.each(function() {
              var index, data = dataPriv.get(this), queue = data[type + "queue"], hooks = data[type + "queueHooks"], timers = jQuery2.timers, length = queue ? queue.length : 0;
              data.finish = true;
              jQuery2.queue(this, type, []);
              if (hooks && hooks.stop) {
                hooks.stop.call(this, true);
              }
              for (index = timers.length; index--; ) {
                if (timers[index].elem === this && timers[index].queue === type) {
                  timers[index].anim.stop(true);
                  timers.splice(index, 1);
                }
              }
              for (index = 0; index < length; index++) {
                if (queue[index] && queue[index].finish) {
                  queue[index].finish.call(this);
                }
              }
              delete data.finish;
            });
          }
        });
        jQuery2.each(["toggle", "show", "hide"], function(_i, name) {
          var cssFn = jQuery2.fn[name];
          jQuery2.fn[name] = function(speed, easing, callback) {
            return speed == null || typeof speed === "boolean" ? cssFn.apply(this, arguments) : this.animate(genFx(name, true), speed, easing, callback);
          };
        });
        jQuery2.each({
          slideDown: genFx("show"),
          slideUp: genFx("hide"),
          slideToggle: genFx("toggle"),
          fadeIn: { opacity: "show" },
          fadeOut: { opacity: "hide" },
          fadeToggle: { opacity: "toggle" }
        }, function(name, props) {
          jQuery2.fn[name] = function(speed, easing, callback) {
            return this.animate(props, speed, easing, callback);
          };
        });
        jQuery2.timers = [];
        jQuery2.fx.tick = function() {
          var timer, i = 0, timers = jQuery2.timers;
          fxNow = Date.now();
          for (; i < timers.length; i++) {
            timer = timers[i];
            if (!timer() && timers[i] === timer) {
              timers.splice(i--, 1);
            }
          }
          if (!timers.length) {
            jQuery2.fx.stop();
          }
          fxNow = void 0;
        };
        jQuery2.fx.timer = function(timer) {
          jQuery2.timers.push(timer);
          jQuery2.fx.start();
        };
        jQuery2.fx.interval = 13;
        jQuery2.fx.start = function() {
          if (inProgress) {
            return;
          }
          inProgress = true;
          schedule();
        };
        jQuery2.fx.stop = function() {
          inProgress = null;
        };
        jQuery2.fx.speeds = {
          slow: 600,
          fast: 200,
          // Default speed
          _default: 400
        };
        jQuery2.fn.delay = function(time, type) {
          time = jQuery2.fx ? jQuery2.fx.speeds[time] || time : time;
          type = type || "fx";
          return this.queue(type, function(next, hooks) {
            var timeout = window2.setTimeout(next, time);
            hooks.stop = function() {
              window2.clearTimeout(timeout);
            };
          });
        };
        (function() {
          var input = document2.createElement("input"), select = document2.createElement("select"), opt = select.appendChild(document2.createElement("option"));
          input.type = "checkbox";
          support.checkOn = input.value !== "";
          support.optSelected = opt.selected;
          input = document2.createElement("input");
          input.value = "t";
          input.type = "radio";
          support.radioValue = input.value === "t";
        })();
        var boolHook, attrHandle = jQuery2.expr.attrHandle;
        jQuery2.fn.extend({
          attr: function(name, value) {
            return access(this, jQuery2.attr, name, value, arguments.length > 1);
          },
          removeAttr: function(name) {
            return this.each(function() {
              jQuery2.removeAttr(this, name);
            });
          }
        });
        jQuery2.extend({
          attr: function(elem, name, value) {
            var ret, hooks, nType = elem.nodeType;
            if (nType === 3 || nType === 8 || nType === 2) {
              return;
            }
            if (typeof elem.getAttribute === "undefined") {
              return jQuery2.prop(elem, name, value);
            }
            if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
              hooks = jQuery2.attrHooks[name.toLowerCase()] || (jQuery2.expr.match.bool.test(name) ? boolHook : void 0);
            }
            if (value !== void 0) {
              if (value === null) {
                jQuery2.removeAttr(elem, name);
                return;
              }
              if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
                return ret;
              }
              elem.setAttribute(name, value + "");
              return value;
            }
            if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
              return ret;
            }
            ret = jQuery2.find.attr(elem, name);
            return ret == null ? void 0 : ret;
          },
          attrHooks: {
            type: {
              set: function(elem, value) {
                if (!support.radioValue && value === "radio" && nodeName(elem, "input")) {
                  var val = elem.value;
                  elem.setAttribute("type", value);
                  if (val) {
                    elem.value = val;
                  }
                  return value;
                }
              }
            }
          },
          removeAttr: function(elem, value) {
            var name, i = 0, attrNames = value && value.match(rnothtmlwhite);
            if (attrNames && elem.nodeType === 1) {
              while (name = attrNames[i++]) {
                elem.removeAttribute(name);
              }
            }
          }
        });
        boolHook = {
          set: function(elem, value, name) {
            var strValue = String(value);
            if (value === false) {
              jQuery2.removeAttr(elem, name);
            } else {
              elem.setAttribute(
                name,
                name.toLowerCase() === "hidden" && strValue.toLowerCase() === "until-found" ? strValue : name
              );
            }
            return name;
          }
        };
        jQuery2.each(jQuery2.expr.match.bool.source.match(/\w+/g), function(_i, name) {
          var getter = attrHandle[name] || jQuery2.find.attr;
          attrHandle[name] = function(elem, name2, isXML) {
            var ret, handle, lowercaseName = name2.toLowerCase();
            if (!isXML) {
              handle = attrHandle[lowercaseName];
              attrHandle[lowercaseName] = ret;
              ret = getter(elem, name2, isXML);
              ret = ret == null || lowercaseName === "hidden" && ret.toLowerCase() === "until-found" ? ret : lowercaseName;
              attrHandle[lowercaseName] = handle;
            }
            return ret;
          };
        });
        var rfocusable = /^(?:input|select|textarea|button)$/i, rclickable = /^(?:a|area)$/i;
        jQuery2.fn.extend({
          prop: function(name, value) {
            return access(this, jQuery2.prop, name, value, arguments.length > 1);
          },
          removeProp: function(name) {
            return this.each(function() {
              delete this[jQuery2.propFix[name] || name];
            });
          }
        });
        jQuery2.extend({
          prop: function(elem, name, value) {
            var ret, hooks, nType = elem.nodeType;
            if (nType === 3 || nType === 8 || nType === 2) {
              return;
            }
            if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
              name = jQuery2.propFix[name] || name;
              hooks = jQuery2.propHooks[name];
            }
            if (value !== void 0) {
              if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
                return ret;
              }
              return elem[name] = value;
            }
            if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
              return ret;
            }
            return elem[name];
          },
          propHooks: {
            tabIndex: {
              get: function(elem) {
                var tabindex = jQuery2.find.attr(elem, "tabindex");
                if (tabindex) {
                  return parseInt(tabindex, 10);
                }
                if (rfocusable.test(elem.nodeName) || rclickable.test(elem.nodeName) && elem.href) {
                  return 0;
                }
                return -1;
              }
            }
          },
          propFix: {
            "for": "htmlFor",
            "class": "className"
          }
        });
        if (!support.optSelected) {
          jQuery2.propHooks.selected = {
            get: function(elem) {
              var parent = elem.parentNode;
              if (parent && parent.parentNode) {
                parent.parentNode.selectedIndex;
              }
              return null;
            },
            set: function(elem) {
              var parent = elem.parentNode;
              if (parent) {
                parent.selectedIndex;
                if (parent.parentNode) {
                  parent.parentNode.selectedIndex;
                }
              }
            }
          };
        }
        jQuery2.each([
          "tabIndex",
          "readOnly",
          "maxLength",
          "cellSpacing",
          "cellPadding",
          "rowSpan",
          "colSpan",
          "useMap",
          "frameBorder",
          "contentEditable"
        ], function() {
          jQuery2.propFix[this.toLowerCase()] = this;
        });
        function stripAndCollapse(value) {
          var tokens = value.match(rnothtmlwhite) || [];
          return tokens.join(" ");
        }
        function getClass(elem) {
          return elem.getAttribute && elem.getAttribute("class") || "";
        }
        function classesToArray(value) {
          if (Array.isArray(value)) {
            return value;
          }
          if (typeof value === "string") {
            return value.match(rnothtmlwhite) || [];
          }
          return [];
        }
        jQuery2.fn.extend({
          addClass: function(value) {
            var classNames, cur, curValue, className, i, finalValue;
            if (isFunction(value)) {
              return this.each(function(j) {
                jQuery2(this).addClass(value.call(this, j, getClass(this)));
              });
            }
            classNames = classesToArray(value);
            if (classNames.length) {
              return this.each(function() {
                curValue = getClass(this);
                cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
                if (cur) {
                  for (i = 0; i < classNames.length; i++) {
                    className = classNames[i];
                    if (cur.indexOf(" " + className + " ") < 0) {
                      cur += className + " ";
                    }
                  }
                  finalValue = stripAndCollapse(cur);
                  if (curValue !== finalValue) {
                    this.setAttribute("class", finalValue);
                  }
                }
              });
            }
            return this;
          },
          removeClass: function(value) {
            var classNames, cur, curValue, className, i, finalValue;
            if (isFunction(value)) {
              return this.each(function(j) {
                jQuery2(this).removeClass(value.call(this, j, getClass(this)));
              });
            }
            if (!arguments.length) {
              return this.attr("class", "");
            }
            classNames = classesToArray(value);
            if (classNames.length) {
              return this.each(function() {
                curValue = getClass(this);
                cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
                if (cur) {
                  for (i = 0; i < classNames.length; i++) {
                    className = classNames[i];
                    while (cur.indexOf(" " + className + " ") > -1) {
                      cur = cur.replace(" " + className + " ", " ");
                    }
                  }
                  finalValue = stripAndCollapse(cur);
                  if (curValue !== finalValue) {
                    this.setAttribute("class", finalValue);
                  }
                }
              });
            }
            return this;
          },
          toggleClass: function(value, stateVal) {
            var classNames, className, i, self, type = typeof value, isValidValue = type === "string" || Array.isArray(value);
            if (isFunction(value)) {
              return this.each(function(i2) {
                jQuery2(this).toggleClass(
                  value.call(this, i2, getClass(this), stateVal),
                  stateVal
                );
              });
            }
            if (typeof stateVal === "boolean" && isValidValue) {
              return stateVal ? this.addClass(value) : this.removeClass(value);
            }
            classNames = classesToArray(value);
            return this.each(function() {
              if (isValidValue) {
                self = jQuery2(this);
                for (i = 0; i < classNames.length; i++) {
                  className = classNames[i];
                  if (self.hasClass(className)) {
                    self.removeClass(className);
                  } else {
                    self.addClass(className);
                  }
                }
              } else if (value === void 0 || type === "boolean") {
                className = getClass(this);
                if (className) {
                  dataPriv.set(this, "__className__", className);
                }
                if (this.setAttribute) {
                  this.setAttribute(
                    "class",
                    className || value === false ? "" : dataPriv.get(this, "__className__") || ""
                  );
                }
              }
            });
          },
          hasClass: function(selector) {
            var className, elem, i = 0;
            className = " " + selector + " ";
            while (elem = this[i++]) {
              if (elem.nodeType === 1 && (" " + stripAndCollapse(getClass(elem)) + " ").indexOf(className) > -1) {
                return true;
              }
            }
            return false;
          }
        });
        var rreturn = /\r/g;
        jQuery2.fn.extend({
          val: function(value) {
            var hooks, ret, valueIsFunction, elem = this[0];
            if (!arguments.length) {
              if (elem) {
                hooks = jQuery2.valHooks[elem.type] || jQuery2.valHooks[elem.nodeName.toLowerCase()];
                if (hooks && "get" in hooks && (ret = hooks.get(elem, "value")) !== void 0) {
                  return ret;
                }
                ret = elem.value;
                if (typeof ret === "string") {
                  return ret.replace(rreturn, "");
                }
                return ret == null ? "" : ret;
              }
              return;
            }
            valueIsFunction = isFunction(value);
            return this.each(function(i) {
              var val;
              if (this.nodeType !== 1) {
                return;
              }
              if (valueIsFunction) {
                val = value.call(this, i, jQuery2(this).val());
              } else {
                val = value;
              }
              if (val == null) {
                val = "";
              } else if (typeof val === "number") {
                val += "";
              } else if (Array.isArray(val)) {
                val = jQuery2.map(val, function(value2) {
                  return value2 == null ? "" : value2 + "";
                });
              }
              hooks = jQuery2.valHooks[this.type] || jQuery2.valHooks[this.nodeName.toLowerCase()];
              if (!hooks || !("set" in hooks) || hooks.set(this, val, "value") === void 0) {
                this.value = val;
              }
            });
          }
        });
        jQuery2.extend({
          valHooks: {
            option: {
              get: function(elem) {
                var val = jQuery2.find.attr(elem, "value");
                return val != null ? val : (
                  // Support: IE <=10 - 11 only
                  // option.text throws exceptions (trac-14686, trac-14858)
                  // Strip and collapse whitespace
                  // https://html.spec.whatwg.org/#strip-and-collapse-whitespace
                  stripAndCollapse(jQuery2.text(elem))
                );
              }
            },
            select: {
              get: function(elem) {
                var value, option, i, options = elem.options, index = elem.selectedIndex, one = elem.type === "select-one", values = one ? null : [], max = one ? index + 1 : options.length;
                if (index < 0) {
                  i = max;
                } else {
                  i = one ? index : 0;
                }
                for (; i < max; i++) {
                  option = options[i];
                  if ((option.selected || i === index) && // Don't return options that are disabled or in a disabled optgroup
                  !option.disabled && (!option.parentNode.disabled || !nodeName(option.parentNode, "optgroup"))) {
                    value = jQuery2(option).val();
                    if (one) {
                      return value;
                    }
                    values.push(value);
                  }
                }
                return values;
              },
              set: function(elem, value) {
                var optionSet, option, options = elem.options, values = jQuery2.makeArray(value), i = options.length;
                while (i--) {
                  option = options[i];
                  if (option.selected = jQuery2.inArray(jQuery2.valHooks.option.get(option), values) > -1) {
                    optionSet = true;
                  }
                }
                if (!optionSet) {
                  elem.selectedIndex = -1;
                }
                return values;
              }
            }
          }
        });
        jQuery2.each(["radio", "checkbox"], function() {
          jQuery2.valHooks[this] = {
            set: function(elem, value) {
              if (Array.isArray(value)) {
                return elem.checked = jQuery2.inArray(jQuery2(elem).val(), value) > -1;
              }
            }
          };
          if (!support.checkOn) {
            jQuery2.valHooks[this].get = function(elem) {
              return elem.getAttribute("value") === null ? "on" : elem.value;
            };
          }
        });
        var location = window2.location;
        var nonce = { guid: Date.now() };
        var rquery = /\?/;
        jQuery2.parseXML = function(data) {
          var xml, parserErrorElem;
          if (!data || typeof data !== "string") {
            return null;
          }
          try {
            xml = new window2.DOMParser().parseFromString(data, "text/xml");
          } catch (_) {
          }
          parserErrorElem = xml && xml.getElementsByTagName("parsererror")[0];
          if (!xml || parserErrorElem) {
            jQuery2.error("Invalid XML: " + (parserErrorElem ? jQuery2.map(parserErrorElem.childNodes, function(el) {
              return el.textContent;
            }).join("\n") : data));
          }
          return xml;
        };
        var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/, stopPropagationCallback = function(e) {
          e.stopPropagation();
        };
        jQuery2.extend(jQuery2.event, {
          trigger: function(event, data, elem, onlyHandlers) {
            var i, cur, tmp, bubbleType, ontype, handle, special, lastElement, eventPath = [elem || document2], type = hasOwn.call(event, "type") ? event.type : event, namespaces = hasOwn.call(event, "namespace") ? event.namespace.split(".") : [];
            cur = lastElement = tmp = elem = elem || document2;
            if (elem.nodeType === 3 || elem.nodeType === 8) {
              return;
            }
            if (rfocusMorph.test(type + jQuery2.event.triggered)) {
              return;
            }
            if (type.indexOf(".") > -1) {
              namespaces = type.split(".");
              type = namespaces.shift();
              namespaces.sort();
            }
            ontype = type.indexOf(":") < 0 && "on" + type;
            event = event[jQuery2.expando] ? event : new jQuery2.Event(type, typeof event === "object" && event);
            event.isTrigger = onlyHandlers ? 2 : 3;
            event.namespace = namespaces.join(".");
            event.rnamespace = event.namespace ? new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)") : null;
            event.result = void 0;
            if (!event.target) {
              event.target = elem;
            }
            data = data == null ? [event] : jQuery2.makeArray(data, [event]);
            special = jQuery2.event.special[type] || {};
            if (!onlyHandlers && special.trigger && special.trigger.apply(elem, data) === false) {
              return;
            }
            if (!onlyHandlers && !special.noBubble && !isWindow(elem)) {
              bubbleType = special.delegateType || type;
              if (!rfocusMorph.test(bubbleType + type)) {
                cur = cur.parentNode;
              }
              for (; cur; cur = cur.parentNode) {
                eventPath.push(cur);
                tmp = cur;
              }
              if (tmp === (elem.ownerDocument || document2)) {
                eventPath.push(tmp.defaultView || tmp.parentWindow || window2);
              }
            }
            i = 0;
            while ((cur = eventPath[i++]) && !event.isPropagationStopped()) {
              lastElement = cur;
              event.type = i > 1 ? bubbleType : special.bindType || type;
              handle = (dataPriv.get(cur, "events") || /* @__PURE__ */ Object.create(null))[event.type] && dataPriv.get(cur, "handle");
              if (handle) {
                handle.apply(cur, data);
              }
              handle = ontype && cur[ontype];
              if (handle && handle.apply && acceptData(cur)) {
                event.result = handle.apply(cur, data);
                if (event.result === false) {
                  event.preventDefault();
                }
              }
            }
            event.type = type;
            if (!onlyHandlers && !event.isDefaultPrevented()) {
              if ((!special._default || special._default.apply(eventPath.pop(), data) === false) && acceptData(elem)) {
                if (ontype && isFunction(elem[type]) && !isWindow(elem)) {
                  tmp = elem[ontype];
                  if (tmp) {
                    elem[ontype] = null;
                  }
                  jQuery2.event.triggered = type;
                  if (event.isPropagationStopped()) {
                    lastElement.addEventListener(type, stopPropagationCallback);
                  }
                  elem[type]();
                  if (event.isPropagationStopped()) {
                    lastElement.removeEventListener(type, stopPropagationCallback);
                  }
                  jQuery2.event.triggered = void 0;
                  if (tmp) {
                    elem[ontype] = tmp;
                  }
                }
              }
            }
            return event.result;
          },
          // Piggyback on a donor event to simulate a different one
          // Used only for `focus(in | out)` events
          simulate: function(type, elem, event) {
            var e = jQuery2.extend(
              new jQuery2.Event(),
              event,
              {
                type,
                isSimulated: true
              }
            );
            jQuery2.event.trigger(e, null, elem);
          }
        });
        jQuery2.fn.extend({
          trigger: function(type, data) {
            return this.each(function() {
              jQuery2.event.trigger(type, data, this);
            });
          },
          triggerHandler: function(type, data) {
            var elem = this[0];
            if (elem) {
              return jQuery2.event.trigger(type, data, elem, true);
            }
          }
        });
        var rbracket = /\[\]$/, rCRLF = /\r?\n/g, rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i, rsubmittable = /^(?:input|select|textarea|keygen)/i;
        function buildParams(prefix, obj, traditional, add) {
          var name;
          if (Array.isArray(obj)) {
            jQuery2.each(obj, function(i, v) {
              if (traditional || rbracket.test(prefix)) {
                add(prefix, v);
              } else {
                buildParams(
                  prefix + "[" + (typeof v === "object" && v != null ? i : "") + "]",
                  v,
                  traditional,
                  add
                );
              }
            });
          } else if (!traditional && toType(obj) === "object") {
            for (name in obj) {
              buildParams(prefix + "[" + name + "]", obj[name], traditional, add);
            }
          } else {
            add(prefix, obj);
          }
        }
        jQuery2.param = function(a, traditional) {
          var prefix, s = [], add = function(key, valueOrFunction) {
            var value = isFunction(valueOrFunction) ? valueOrFunction() : valueOrFunction;
            s[s.length] = encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : value);
          };
          if (a == null) {
            return "";
          }
          if (Array.isArray(a) || a.jquery && !jQuery2.isPlainObject(a)) {
            jQuery2.each(a, function() {
              add(this.name, this.value);
            });
          } else {
            for (prefix in a) {
              buildParams(prefix, a[prefix], traditional, add);
            }
          }
          return s.join("&");
        };
        jQuery2.fn.extend({
          serialize: function() {
            return jQuery2.param(this.serializeArray());
          },
          serializeArray: function() {
            return this.map(function() {
              var elements = jQuery2.prop(this, "elements");
              return elements ? jQuery2.makeArray(elements) : this;
            }).filter(function() {
              var type = this.type;
              return this.name && !jQuery2(this).is(":disabled") && rsubmittable.test(this.nodeName) && !rsubmitterTypes.test(type) && (this.checked || !rcheckableType.test(type));
            }).map(function(_i, elem) {
              var val = jQuery2(this).val();
              if (val == null) {
                return null;
              }
              if (Array.isArray(val)) {
                return jQuery2.map(val, function(val2) {
                  return { name: elem.name, value: val2.replace(rCRLF, "\r\n") };
                });
              }
              return { name: elem.name, value: val.replace(rCRLF, "\r\n") };
            }).get();
          }
        });
        var r20 = /%20/g, rhash = /#.*$/, rantiCache = /([?&])_=[^&]*/, rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg, rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/, rnoContent = /^(?:GET|HEAD)$/, rprotocol = /^\/\//, prefilters = {}, transports = {}, allTypes = "*/".concat("*"), originAnchor = document2.createElement("a");
        originAnchor.href = location.href;
        function addToPrefiltersOrTransports(structure) {
          return function(dataTypeExpression, func) {
            if (typeof dataTypeExpression !== "string") {
              func = dataTypeExpression;
              dataTypeExpression = "*";
            }
            var dataType, i = 0, dataTypes = dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];
            if (isFunction(func)) {
              while (dataType = dataTypes[i++]) {
                if (dataType[0] === "+") {
                  dataType = dataType.slice(1) || "*";
                  (structure[dataType] = structure[dataType] || []).unshift(func);
                } else {
                  (structure[dataType] = structure[dataType] || []).push(func);
                }
              }
            }
          };
        }
        function inspectPrefiltersOrTransports(structure, options, originalOptions, jqXHR) {
          var inspected = {}, seekingTransport = structure === transports;
          function inspect(dataType) {
            var selected;
            inspected[dataType] = true;
            jQuery2.each(structure[dataType] || [], function(_, prefilterOrFactory) {
              var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
              if (typeof dataTypeOrTransport === "string" && !seekingTransport && !inspected[dataTypeOrTransport]) {
                options.dataTypes.unshift(dataTypeOrTransport);
                inspect(dataTypeOrTransport);
                return false;
              } else if (seekingTransport) {
                return !(selected = dataTypeOrTransport);
              }
            });
            return selected;
          }
          return inspect(options.dataTypes[0]) || !inspected["*"] && inspect("*");
        }
        function ajaxExtend(target, src) {
          var key, deep, flatOptions = jQuery2.ajaxSettings.flatOptions || {};
          for (key in src) {
            if (src[key] !== void 0) {
              (flatOptions[key] ? target : deep || (deep = {}))[key] = src[key];
            }
          }
          if (deep) {
            jQuery2.extend(true, target, deep);
          }
          return target;
        }
        function ajaxHandleResponses(s, jqXHR, responses) {
          var ct, type, finalDataType, firstDataType, contents = s.contents, dataTypes = s.dataTypes;
          while (dataTypes[0] === "*") {
            dataTypes.shift();
            if (ct === void 0) {
              ct = s.mimeType || jqXHR.getResponseHeader("Content-Type");
            }
          }
          if (ct) {
            for (type in contents) {
              if (contents[type] && contents[type].test(ct)) {
                dataTypes.unshift(type);
                break;
              }
            }
          }
          if (dataTypes[0] in responses) {
            finalDataType = dataTypes[0];
          } else {
            for (type in responses) {
              if (!dataTypes[0] || s.converters[type + " " + dataTypes[0]]) {
                finalDataType = type;
                break;
              }
              if (!firstDataType) {
                firstDataType = type;
              }
            }
            finalDataType = finalDataType || firstDataType;
          }
          if (finalDataType) {
            if (finalDataType !== dataTypes[0]) {
              dataTypes.unshift(finalDataType);
            }
            return responses[finalDataType];
          }
        }
        function ajaxConvert(s, response, jqXHR, isSuccess) {
          var conv2, current, conv, tmp, prev, converters = {}, dataTypes = s.dataTypes.slice();
          if (dataTypes[1]) {
            for (conv in s.converters) {
              converters[conv.toLowerCase()] = s.converters[conv];
            }
          }
          current = dataTypes.shift();
          while (current) {
            if (s.responseFields[current]) {
              jqXHR[s.responseFields[current]] = response;
            }
            if (!prev && isSuccess && s.dataFilter) {
              response = s.dataFilter(response, s.dataType);
            }
            prev = current;
            current = dataTypes.shift();
            if (current) {
              if (current === "*") {
                current = prev;
              } else if (prev !== "*" && prev !== current) {
                conv = converters[prev + " " + current] || converters["* " + current];
                if (!conv) {
                  for (conv2 in converters) {
                    tmp = conv2.split(" ");
                    if (tmp[1] === current) {
                      conv = converters[prev + " " + tmp[0]] || converters["* " + tmp[0]];
                      if (conv) {
                        if (conv === true) {
                          conv = converters[conv2];
                        } else if (converters[conv2] !== true) {
                          current = tmp[0];
                          dataTypes.unshift(tmp[1]);
                        }
                        break;
                      }
                    }
                  }
                }
                if (conv !== true) {
                  if (conv && s.throws) {
                    response = conv(response);
                  } else {
                    try {
                      response = conv(response);
                    } catch (e) {
                      return {
                        state: "parsererror",
                        error: conv ? e : "No conversion from " + prev + " to " + current
                      };
                    }
                  }
                }
              }
            }
          }
          return { state: "success", data: response };
        }
        jQuery2.extend({
          // Counter for holding the number of active queries
          active: 0,
          // Last-Modified header cache for next request
          lastModified: {},
          etag: {},
          ajaxSettings: {
            url: location.href,
            type: "GET",
            isLocal: rlocalProtocol.test(location.protocol),
            global: true,
            processData: true,
            async: true,
            contentType: "application/x-www-form-urlencoded; charset=UTF-8",
            /*
            timeout: 0,
            data: null,
            dataType: null,
            username: null,
            password: null,
            cache: null,
            throws: false,
            traditional: false,
            headers: {},
            */
            accepts: {
              "*": allTypes,
              text: "text/plain",
              html: "text/html",
              xml: "application/xml, text/xml",
              json: "application/json, text/javascript"
            },
            contents: {
              xml: /\bxml\b/,
              html: /\bhtml/,
              json: /\bjson\b/
            },
            responseFields: {
              xml: "responseXML",
              text: "responseText",
              json: "responseJSON"
            },
            // Data converters
            // Keys separate source (or catchall "*") and destination types with a single space
            converters: {
              // Convert anything to text
              "* text": String,
              // Text to html (true = no transformation)
              "text html": true,
              // Evaluate text as a json expression
              "text json": JSON.parse,
              // Parse text as xml
              "text xml": jQuery2.parseXML
            },
            // For options that shouldn't be deep extended:
            // you can add your own custom options here if
            // and when you create one that shouldn't be
            // deep extended (see ajaxExtend)
            flatOptions: {
              url: true,
              context: true
            }
          },
          // Creates a full fledged settings object into target
          // with both ajaxSettings and settings fields.
          // If target is omitted, writes into ajaxSettings.
          ajaxSetup: function(target, settings) {
            return settings ? (
              // Building a settings object
              ajaxExtend(ajaxExtend(target, jQuery2.ajaxSettings), settings)
            ) : (
              // Extending ajaxSettings
              ajaxExtend(jQuery2.ajaxSettings, target)
            );
          },
          ajaxPrefilter: addToPrefiltersOrTransports(prefilters),
          ajaxTransport: addToPrefiltersOrTransports(transports),
          // Main method
          ajax: function(url, options) {
            if (typeof url === "object") {
              options = url;
              url = void 0;
            }
            options = options || {};
            var transport, cacheURL, responseHeadersString, responseHeaders, timeoutTimer, urlAnchor, completed2, fireGlobals, i, uncached, s = jQuery2.ajaxSetup({}, options), callbackContext = s.context || s, globalEventContext = s.context && (callbackContext.nodeType || callbackContext.jquery) ? jQuery2(callbackContext) : jQuery2.event, deferred = jQuery2.Deferred(), completeDeferred = jQuery2.Callbacks("once memory"), statusCode = s.statusCode || {}, requestHeaders = {}, requestHeadersNames = {}, strAbort = "canceled", jqXHR = {
              readyState: 0,
              // Builds headers hashtable if needed
              getResponseHeader: function(key) {
                var match;
                if (completed2) {
                  if (!responseHeaders) {
                    responseHeaders = {};
                    while (match = rheaders.exec(responseHeadersString)) {
                      responseHeaders[match[1].toLowerCase() + " "] = (responseHeaders[match[1].toLowerCase() + " "] || []).concat(match[2]);
                    }
                  }
                  match = responseHeaders[key.toLowerCase() + " "];
                }
                return match == null ? null : match.join(", ");
              },
              // Raw string
              getAllResponseHeaders: function() {
                return completed2 ? responseHeadersString : null;
              },
              // Caches the header
              setRequestHeader: function(name, value) {
                if (completed2 == null) {
                  name = requestHeadersNames[name.toLowerCase()] = requestHeadersNames[name.toLowerCase()] || name;
                  requestHeaders[name] = value;
                }
                return this;
              },
              // Overrides response content-type header
              overrideMimeType: function(type) {
                if (completed2 == null) {
                  s.mimeType = type;
                }
                return this;
              },
              // Status-dependent callbacks
              statusCode: function(map) {
                var code;
                if (map) {
                  if (completed2) {
                    jqXHR.always(map[jqXHR.status]);
                  } else {
                    for (code in map) {
                      statusCode[code] = [statusCode[code], map[code]];
                    }
                  }
                }
                return this;
              },
              // Cancel the request
              abort: function(statusText) {
                var finalText = statusText || strAbort;
                if (transport) {
                  transport.abort(finalText);
                }
                done(0, finalText);
                return this;
              }
            };
            deferred.promise(jqXHR);
            s.url = ((url || s.url || location.href) + "").replace(rprotocol, location.protocol + "//");
            s.type = options.method || options.type || s.method || s.type;
            s.dataTypes = (s.dataType || "*").toLowerCase().match(rnothtmlwhite) || [""];
            if (s.crossDomain == null) {
              urlAnchor = document2.createElement("a");
              try {
                urlAnchor.href = s.url;
                urlAnchor.href = urlAnchor.href;
                s.crossDomain = originAnchor.protocol + "//" + originAnchor.host !== urlAnchor.protocol + "//" + urlAnchor.host;
              } catch (_) {
                s.crossDomain = true;
              }
            }
            if (s.data && s.processData && typeof s.data !== "string") {
              s.data = jQuery2.param(s.data, s.traditional);
            }
            inspectPrefiltersOrTransports(prefilters, s, options, jqXHR);
            if (completed2) {
              return jqXHR;
            }
            fireGlobals = jQuery2.event && s.global;
            if (fireGlobals && jQuery2.active++ === 0) {
              jQuery2.event.trigger("ajaxStart");
            }
            s.type = s.type.toUpperCase();
            s.hasContent = !rnoContent.test(s.type);
            cacheURL = s.url.replace(rhash, "");
            if (!s.hasContent) {
              uncached = s.url.slice(cacheURL.length);
              if (s.data && (s.processData || typeof s.data === "string")) {
                cacheURL += (rquery.test(cacheURL) ? "&" : "?") + s.data;
                delete s.data;
              }
              if (s.cache === false) {
                cacheURL = cacheURL.replace(rantiCache, "$1");
                uncached = (rquery.test(cacheURL) ? "&" : "?") + "_=" + nonce.guid++ + uncached;
              }
              s.url = cacheURL + uncached;
            } else if (s.data && s.processData && (s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0) {
              s.data = s.data.replace(r20, "+");
            }
            if (s.ifModified) {
              if (jQuery2.lastModified[cacheURL]) {
                jqXHR.setRequestHeader("If-Modified-Since", jQuery2.lastModified[cacheURL]);
              }
              if (jQuery2.etag[cacheURL]) {
                jqXHR.setRequestHeader("If-None-Match", jQuery2.etag[cacheURL]);
              }
            }
            if (s.data && s.hasContent && s.contentType !== false || options.contentType) {
              jqXHR.setRequestHeader("Content-Type", s.contentType);
            }
            jqXHR.setRequestHeader(
              "Accept",
              s.dataTypes[0] && s.accepts[s.dataTypes[0]] ? s.accepts[s.dataTypes[0]] + (s.dataTypes[0] !== "*" ? ", " + allTypes + "; q=0.01" : "") : s.accepts["*"]
            );
            for (i in s.headers) {
              jqXHR.setRequestHeader(i, s.headers[i]);
            }
            if (s.beforeSend && (s.beforeSend.call(callbackContext, jqXHR, s) === false || completed2)) {
              return jqXHR.abort();
            }
            strAbort = "abort";
            completeDeferred.add(s.complete);
            jqXHR.done(s.success);
            jqXHR.fail(s.error);
            transport = inspectPrefiltersOrTransports(transports, s, options, jqXHR);
            if (!transport) {
              done(-1, "No Transport");
            } else {
              jqXHR.readyState = 1;
              if (fireGlobals) {
                globalEventContext.trigger("ajaxSend", [jqXHR, s]);
              }
              if (completed2) {
                return jqXHR;
              }
              if (s.async && s.timeout > 0) {
                timeoutTimer = window2.setTimeout(function() {
                  jqXHR.abort("timeout");
                }, s.timeout);
              }
              try {
                completed2 = false;
                transport.send(requestHeaders, done);
              } catch (e) {
                if (completed2) {
                  throw e;
                }
                done(-1, e);
              }
            }
            function done(status, nativeStatusText, responses, headers) {
              var isSuccess, success, error, response, modified, statusText;
              if (typeof status === "object") {
                nativeStatusText = status.statusText;
                responses = status.responses;
                headers = status.headers;
                status = status.status;
              }
              statusText = nativeStatusText;
              if (completed2) {
                return;
              }
              completed2 = true;
              if (timeoutTimer) {
                window2.clearTimeout(timeoutTimer);
              }
              transport = void 0;
              responseHeadersString = headers || "";
              jqXHR.readyState = status > 0 ? 4 : 0;
              isSuccess = status >= 200 && status < 300 || status === 304;
              if (responses) {
                response = ajaxHandleResponses(s, jqXHR, responses);
              }
              if (!isSuccess && jQuery2.inArray("script", s.dataTypes) > -1 && jQuery2.inArray("json", s.dataTypes) < 0) {
                s.converters["text script"] = function() {
                };
              }
              response = ajaxConvert(s, response, jqXHR, isSuccess);
              if (isSuccess) {
                if (s.ifModified) {
                  modified = jqXHR.getResponseHeader("Last-Modified");
                  if (modified) {
                    jQuery2.lastModified[cacheURL] = modified;
                  }
                  modified = jqXHR.getResponseHeader("etag");
                  if (modified) {
                    jQuery2.etag[cacheURL] = modified;
                  }
                }
                if (status === 204 || s.type === "HEAD") {
                  statusText = "nocontent";
                } else if (status === 304) {
                  statusText = "notmodified";
                } else {
                  statusText = response.state;
                  success = response.data;
                  error = response.error;
                  isSuccess = !error;
                }
              } else {
                error = statusText;
                if (status || !statusText) {
                  statusText = "error";
                  if (status < 0) {
                    status = 0;
                  }
                }
              }
              jqXHR.status = status;
              jqXHR.statusText = (nativeStatusText || statusText) + "";
              if (isSuccess) {
                deferred.resolveWith(callbackContext, [success, statusText, jqXHR]);
              } else {
                deferred.rejectWith(callbackContext, [jqXHR, statusText, error]);
              }
              jqXHR.statusCode(statusCode);
              statusCode = void 0;
              if (fireGlobals) {
                globalEventContext.trigger(
                  isSuccess ? "ajaxSuccess" : "ajaxError",
                  [jqXHR, s, isSuccess ? success : error]
                );
              }
              completeDeferred.fireWith(callbackContext, [jqXHR, statusText]);
              if (fireGlobals) {
                globalEventContext.trigger("ajaxComplete", [jqXHR, s]);
                if (!--jQuery2.active) {
                  jQuery2.event.trigger("ajaxStop");
                }
              }
            }
            return jqXHR;
          },
          getJSON: function(url, data, callback) {
            return jQuery2.get(url, data, callback, "json");
          },
          getScript: function(url, callback) {
            return jQuery2.get(url, void 0, callback, "script");
          }
        });
        jQuery2.each(["get", "post"], function(_i, method) {
          jQuery2[method] = function(url, data, callback, type) {
            if (isFunction(data)) {
              type = type || callback;
              callback = data;
              data = void 0;
            }
            return jQuery2.ajax(jQuery2.extend({
              url,
              type: method,
              dataType: type,
              data,
              success: callback
            }, jQuery2.isPlainObject(url) && url));
          };
        });
        jQuery2.ajaxPrefilter(function(s) {
          var i;
          for (i in s.headers) {
            if (i.toLowerCase() === "content-type") {
              s.contentType = s.headers[i] || "";
            }
          }
        });
        jQuery2._evalUrl = function(url, options, doc) {
          return jQuery2.ajax({
            url,
            // Make this explicit, since user can override this through ajaxSetup (trac-11264)
            type: "GET",
            dataType: "script",
            cache: true,
            async: false,
            global: false,
            // Only evaluate the response if it is successful (gh-4126)
            // dataFilter is not invoked for failure responses, so using it instead
            // of the default converter is kludgy but it works.
            converters: {
              "text script": function() {
              }
            },
            dataFilter: function(response) {
              jQuery2.globalEval(response, options, doc);
            }
          });
        };
        jQuery2.fn.extend({
          wrapAll: function(html) {
            var wrap;
            if (this[0]) {
              if (isFunction(html)) {
                html = html.call(this[0]);
              }
              wrap = jQuery2(html, this[0].ownerDocument).eq(0).clone(true);
              if (this[0].parentNode) {
                wrap.insertBefore(this[0]);
              }
              wrap.map(function() {
                var elem = this;
                while (elem.firstElementChild) {
                  elem = elem.firstElementChild;
                }
                return elem;
              }).append(this);
            }
            return this;
          },
          wrapInner: function(html) {
            if (isFunction(html)) {
              return this.each(function(i) {
                jQuery2(this).wrapInner(html.call(this, i));
              });
            }
            return this.each(function() {
              var self = jQuery2(this), contents = self.contents();
              if (contents.length) {
                contents.wrapAll(html);
              } else {
                self.append(html);
              }
            });
          },
          wrap: function(html) {
            var htmlIsFunction = isFunction(html);
            return this.each(function(i) {
              jQuery2(this).wrapAll(htmlIsFunction ? html.call(this, i) : html);
            });
          },
          unwrap: function(selector) {
            this.parent(selector).not("body").each(function() {
              jQuery2(this).replaceWith(this.childNodes);
            });
            return this;
          }
        });
        jQuery2.expr.pseudos.hidden = function(elem) {
          return !jQuery2.expr.pseudos.visible(elem);
        };
        jQuery2.expr.pseudos.visible = function(elem) {
          return !!(elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length);
        };
        jQuery2.ajaxSettings.xhr = function() {
          try {
            return new window2.XMLHttpRequest();
          } catch (_) {
          }
        };
        var xhrSuccessStatus = {
          // File protocol always yields status code 0, assume 200
          0: 200,
          // Support: IE <=9 only
          // trac-1450: sometimes IE returns 1223 when it should be 204
          1223: 204
        }, xhrSupported = jQuery2.ajaxSettings.xhr();
        support.cors = !!xhrSupported && "withCredentials" in xhrSupported;
        support.ajax = xhrSupported = !!xhrSupported;
        jQuery2.ajaxTransport(function(options) {
          var callback, errorCallback;
          if (support.cors || xhrSupported && !options.crossDomain) {
            return {
              send: function(headers, complete) {
                var i, xhr = options.xhr();
                xhr.open(
                  options.type,
                  options.url,
                  options.async,
                  options.username,
                  options.password
                );
                if (options.xhrFields) {
                  for (i in options.xhrFields) {
                    xhr[i] = options.xhrFields[i];
                  }
                }
                if (options.mimeType && xhr.overrideMimeType) {
                  xhr.overrideMimeType(options.mimeType);
                }
                if (!options.crossDomain && !headers["X-Requested-With"]) {
                  headers["X-Requested-With"] = "XMLHttpRequest";
                }
                for (i in headers) {
                  xhr.setRequestHeader(i, headers[i]);
                }
                callback = function(type) {
                  return function() {
                    if (callback) {
                      callback = errorCallback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = xhr.onreadystatechange = null;
                      if (type === "abort") {
                        xhr.abort();
                      } else if (type === "error") {
                        if (typeof xhr.status !== "number") {
                          complete(0, "error");
                        } else {
                          complete({
                            // File: protocol always yields status 0; see trac-8605, trac-14207
                            status: xhr.status,
                            statusText: xhr.statusText
                          });
                        }
                      } else {
                        complete({
                          status: xhrSuccessStatus[xhr.status] || xhr.status,
                          statusText: xhr.statusText,
                          // Support: IE <=9 only
                          // IE9 has no XHR2 but throws on binary (trac-11426)
                          // For XHR2 non-text, let the caller handle it (gh-2498)
                          responses: (xhr.responseType || "text") !== "text" || typeof xhr.responseText !== "string" ? { binary: xhr.response } : { text: xhr.responseText },
                          headers: xhr.getAllResponseHeaders()
                        });
                      }
                    }
                  };
                };
                xhr.onload = callback();
                errorCallback = xhr.onerror = xhr.ontimeout = callback("error");
                if (xhr.onabort !== void 0) {
                  xhr.onabort = errorCallback;
                } else {
                  xhr.onreadystatechange = function() {
                    if (xhr.readyState === 4) {
                      window2.setTimeout(function() {
                        if (callback) {
                          errorCallback();
                        }
                      });
                    }
                  };
                }
                callback = callback("abort");
                try {
                  xhr.send(options.hasContent && options.data || null);
                } catch (e) {
                  if (callback) {
                    throw e;
                  }
                }
              },
              abort: function() {
                if (callback) {
                  callback();
                }
              }
            };
          }
        });
        jQuery2.ajaxPrefilter(function(s) {
          if (s.crossDomain) {
            s.contents.script = false;
          }
        });
        jQuery2.ajaxSetup({
          accepts: {
            script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
          },
          contents: {
            script: /\b(?:java|ecma)script\b/
          },
          converters: {
            "text script": function(text) {
              jQuery2.globalEval(text);
              return text;
            }
          }
        });
        jQuery2.ajaxPrefilter("script", function(s) {
          if (s.cache === void 0) {
            s.cache = false;
          }
          if (s.crossDomain) {
            s.type = "GET";
          }
        });
        jQuery2.ajaxTransport("script", function(s) {
          if (s.crossDomain || s.scriptAttrs) {
            var script, callback;
            return {
              send: function(_, complete) {
                script = jQuery2("<script>").attr(s.scriptAttrs || {}).prop({ charset: s.scriptCharset, src: s.url }).on("load error", callback = function(evt) {
                  script.remove();
                  callback = null;
                  if (evt) {
                    complete(evt.type === "error" ? 404 : 200, evt.type);
                  }
                });
                document2.head.appendChild(script[0]);
              },
              abort: function() {
                if (callback) {
                  callback();
                }
              }
            };
          }
        });
        var oldCallbacks = [], rjsonp = /(=)\?(?=&|$)|\?\?/;
        jQuery2.ajaxSetup({
          jsonp: "callback",
          jsonpCallback: function() {
            var callback = oldCallbacks.pop() || jQuery2.expando + "_" + nonce.guid++;
            this[callback] = true;
            return callback;
          }
        });
        jQuery2.ajaxPrefilter("json jsonp", function(s, originalSettings, jqXHR) {
          var callbackName, overwritten, responseContainer, jsonProp = s.jsonp !== false && (rjsonp.test(s.url) ? "url" : typeof s.data === "string" && (s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && rjsonp.test(s.data) && "data");
          if (jsonProp || s.dataTypes[0] === "jsonp") {
            callbackName = s.jsonpCallback = isFunction(s.jsonpCallback) ? s.jsonpCallback() : s.jsonpCallback;
            if (jsonProp) {
              s[jsonProp] = s[jsonProp].replace(rjsonp, "$1" + callbackName);
            } else if (s.jsonp !== false) {
              s.url += (rquery.test(s.url) ? "&" : "?") + s.jsonp + "=" + callbackName;
            }
            s.converters["script json"] = function() {
              if (!responseContainer) {
                jQuery2.error(callbackName + " was not called");
              }
              return responseContainer[0];
            };
            s.dataTypes[0] = "json";
            overwritten = window2[callbackName];
            window2[callbackName] = function() {
              responseContainer = arguments;
            };
            jqXHR.always(function() {
              if (overwritten === void 0) {
                jQuery2(window2).removeProp(callbackName);
              } else {
                window2[callbackName] = overwritten;
              }
              if (s[callbackName]) {
                s.jsonpCallback = originalSettings.jsonpCallback;
                oldCallbacks.push(callbackName);
              }
              if (responseContainer && isFunction(overwritten)) {
                overwritten(responseContainer[0]);
              }
              responseContainer = overwritten = void 0;
            });
            return "script";
          }
        });
        support.createHTMLDocument = (function() {
          var body = document2.implementation.createHTMLDocument("").body;
          body.innerHTML = "<form></form><form></form>";
          return body.childNodes.length === 2;
        })();
        jQuery2.parseHTML = function(data, context, keepScripts) {
          if (typeof data !== "string") {
            return [];
          }
          if (typeof context === "boolean") {
            keepScripts = context;
            context = false;
          }
          var base, parsed, scripts;
          if (!context) {
            if (support.createHTMLDocument) {
              context = document2.implementation.createHTMLDocument("");
              base = context.createElement("base");
              base.href = document2.location.href;
              context.head.appendChild(base);
            } else {
              context = document2;
            }
          }
          parsed = rsingleTag.exec(data);
          scripts = !keepScripts && [];
          if (parsed) {
            return [context.createElement(parsed[1])];
          }
          parsed = buildFragment([data], context, scripts);
          if (scripts && scripts.length) {
            jQuery2(scripts).remove();
          }
          return jQuery2.merge([], parsed.childNodes);
        };
        jQuery2.fn.load = function(url, params, callback) {
          var selector, type, response, self = this, off = url.indexOf(" ");
          if (off > -1) {
            selector = stripAndCollapse(url.slice(off));
            url = url.slice(0, off);
          }
          if (isFunction(params)) {
            callback = params;
            params = void 0;
          } else if (params && typeof params === "object") {
            type = "POST";
          }
          if (self.length > 0) {
            jQuery2.ajax({
              url,
              // If "type" variable is undefined, then "GET" method will be used.
              // Make value of this field explicit since
              // user can override it through ajaxSetup method
              type: type || "GET",
              dataType: "html",
              data: params
            }).done(function(responseText) {
              response = arguments;
              self.html(selector ? (
                // If a selector was specified, locate the right elements in a dummy div
                // Exclude scripts to avoid IE 'Permission Denied' errors
                jQuery2("<div>").append(jQuery2.parseHTML(responseText)).find(selector)
              ) : (
                // Otherwise use the full result
                responseText
              ));
            }).always(callback && function(jqXHR, status) {
              self.each(function() {
                callback.apply(this, response || [jqXHR.responseText, status, jqXHR]);
              });
            });
          }
          return this;
        };
        jQuery2.expr.pseudos.animated = function(elem) {
          return jQuery2.grep(jQuery2.timers, function(fn) {
            return elem === fn.elem;
          }).length;
        };
        jQuery2.offset = {
          setOffset: function(elem, options, i) {
            var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition, position = jQuery2.css(elem, "position"), curElem = jQuery2(elem), props = {};
            if (position === "static") {
              elem.style.position = "relative";
            }
            curOffset = curElem.offset();
            curCSSTop = jQuery2.css(elem, "top");
            curCSSLeft = jQuery2.css(elem, "left");
            calculatePosition = (position === "absolute" || position === "fixed") && (curCSSTop + curCSSLeft).indexOf("auto") > -1;
            if (calculatePosition) {
              curPosition = curElem.position();
              curTop = curPosition.top;
              curLeft = curPosition.left;
            } else {
              curTop = parseFloat(curCSSTop) || 0;
              curLeft = parseFloat(curCSSLeft) || 0;
            }
            if (isFunction(options)) {
              options = options.call(elem, i, jQuery2.extend({}, curOffset));
            }
            if (options.top != null) {
              props.top = options.top - curOffset.top + curTop;
            }
            if (options.left != null) {
              props.left = options.left - curOffset.left + curLeft;
            }
            if ("using" in options) {
              options.using.call(elem, props);
            } else {
              curElem.css(props);
            }
          }
        };
        jQuery2.fn.extend({
          // offset() relates an element's border box to the document origin
          offset: function(options) {
            if (arguments.length) {
              return options === void 0 ? this : this.each(function(i) {
                jQuery2.offset.setOffset(this, options, i);
              });
            }
            var rect, win, elem = this[0];
            if (!elem) {
              return;
            }
            if (!elem.getClientRects().length) {
              return { top: 0, left: 0 };
            }
            rect = elem.getBoundingClientRect();
            win = elem.ownerDocument.defaultView;
            return {
              top: rect.top + win.pageYOffset,
              left: rect.left + win.pageXOffset
            };
          },
          // position() relates an element's margin box to its offset parent's padding box
          // This corresponds to the behavior of CSS absolute positioning
          position: function() {
            if (!this[0]) {
              return;
            }
            var offsetParent, offset, doc, elem = this[0], parentOffset = { top: 0, left: 0 };
            if (jQuery2.css(elem, "position") === "fixed") {
              offset = elem.getBoundingClientRect();
            } else {
              offset = this.offset();
              doc = elem.ownerDocument;
              offsetParent = elem.offsetParent || doc.documentElement;
              while (offsetParent && (offsetParent === doc.body || offsetParent === doc.documentElement) && jQuery2.css(offsetParent, "position") === "static") {
                offsetParent = offsetParent.parentNode;
              }
              if (offsetParent && offsetParent !== elem && offsetParent.nodeType === 1) {
                parentOffset = jQuery2(offsetParent).offset();
                parentOffset.top += jQuery2.css(offsetParent, "borderTopWidth", true);
                parentOffset.left += jQuery2.css(offsetParent, "borderLeftWidth", true);
              }
            }
            return {
              top: offset.top - parentOffset.top - jQuery2.css(elem, "marginTop", true),
              left: offset.left - parentOffset.left - jQuery2.css(elem, "marginLeft", true)
            };
          },
          // This method will return documentElement in the following cases:
          // 1) For the element inside the iframe without offsetParent, this method will return
          //    documentElement of the parent window
          // 2) For the hidden or detached element
          // 3) For body or html element, i.e. in case of the html node - it will return itself
          //
          // but those exceptions were never presented as a real life use-cases
          // and might be considered as more preferable results.
          //
          // This logic, however, is not guaranteed and can change at any point in the future
          offsetParent: function() {
            return this.map(function() {
              var offsetParent = this.offsetParent;
              while (offsetParent && jQuery2.css(offsetParent, "position") === "static") {
                offsetParent = offsetParent.offsetParent;
              }
              return offsetParent || documentElement;
            });
          }
        });
        jQuery2.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function(method, prop) {
          var top = "pageYOffset" === prop;
          jQuery2.fn[method] = function(val) {
            return access(this, function(elem, method2, val2) {
              var win;
              if (isWindow(elem)) {
                win = elem;
              } else if (elem.nodeType === 9) {
                win = elem.defaultView;
              }
              if (val2 === void 0) {
                return win ? win[prop] : elem[method2];
              }
              if (win) {
                win.scrollTo(
                  !top ? val2 : win.pageXOffset,
                  top ? val2 : win.pageYOffset
                );
              } else {
                elem[method2] = val2;
              }
            }, method, val, arguments.length);
          };
        });
        jQuery2.each(["top", "left"], function(_i, prop) {
          jQuery2.cssHooks[prop] = addGetHookIf(
            support.pixelPosition,
            function(elem, computed) {
              if (computed) {
                computed = curCSS(elem, prop);
                return rnumnonpx.test(computed) ? jQuery2(elem).position()[prop] + "px" : computed;
              }
            }
          );
        });
        jQuery2.each({ Height: "height", Width: "width" }, function(name, type) {
          jQuery2.each({
            padding: "inner" + name,
            content: type,
            "": "outer" + name
          }, function(defaultExtra, funcName) {
            jQuery2.fn[funcName] = function(margin, value) {
              var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"), extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
              return access(this, function(elem, type2, value2) {
                var doc;
                if (isWindow(elem)) {
                  return funcName.indexOf("outer") === 0 ? elem["inner" + name] : elem.document.documentElement["client" + name];
                }
                if (elem.nodeType === 9) {
                  doc = elem.documentElement;
                  return Math.max(
                    elem.body["scroll" + name],
                    doc["scroll" + name],
                    elem.body["offset" + name],
                    doc["offset" + name],
                    doc["client" + name]
                  );
                }
                return value2 === void 0 ? (
                  // Get width or height on the element, requesting but not forcing parseFloat
                  jQuery2.css(elem, type2, extra)
                ) : (
                  // Set width or height on the element
                  jQuery2.style(elem, type2, value2, extra)
                );
              }, type, chainable ? margin : void 0, chainable);
            };
          });
        });
        jQuery2.each([
          "ajaxStart",
          "ajaxStop",
          "ajaxComplete",
          "ajaxError",
          "ajaxSuccess",
          "ajaxSend"
        ], function(_i, type) {
          jQuery2.fn[type] = function(fn) {
            return this.on(type, fn);
          };
        });
        jQuery2.fn.extend({
          bind: function(types, data, fn) {
            return this.on(types, null, data, fn);
          },
          unbind: function(types, fn) {
            return this.off(types, null, fn);
          },
          delegate: function(selector, types, data, fn) {
            return this.on(types, selector, data, fn);
          },
          undelegate: function(selector, types, fn) {
            return arguments.length === 1 ? this.off(selector, "**") : this.off(types, selector || "**", fn);
          },
          hover: function(fnOver, fnOut) {
            return this.on("mouseenter", fnOver).on("mouseleave", fnOut || fnOver);
          }
        });
        jQuery2.each(
          "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
          function(_i, name) {
            jQuery2.fn[name] = function(data, fn) {
              return arguments.length > 0 ? this.on(name, null, data, fn) : this.trigger(name);
            };
          }
        );
        var rtrim = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
        jQuery2.proxy = function(fn, context) {
          var tmp, args, proxy;
          if (typeof context === "string") {
            tmp = fn[context];
            context = fn;
            fn = tmp;
          }
          if (!isFunction(fn)) {
            return void 0;
          }
          args = slice.call(arguments, 2);
          proxy = function() {
            return fn.apply(context || this, args.concat(slice.call(arguments)));
          };
          proxy.guid = fn.guid = fn.guid || jQuery2.guid++;
          return proxy;
        };
        jQuery2.holdReady = function(hold) {
          if (hold) {
            jQuery2.readyWait++;
          } else {
            jQuery2.ready(true);
          }
        };
        jQuery2.isArray = Array.isArray;
        jQuery2.parseJSON = JSON.parse;
        jQuery2.nodeName = nodeName;
        jQuery2.isFunction = isFunction;
        jQuery2.isWindow = isWindow;
        jQuery2.camelCase = camelCase;
        jQuery2.type = toType;
        jQuery2.now = Date.now;
        jQuery2.isNumeric = function(obj) {
          var type = jQuery2.type(obj);
          return (type === "number" || type === "string") && // parseFloat NaNs numeric-cast false positives ("")
          // ...but misinterprets leading-number strings, particularly hex literals ("0x...")
          // subtraction forces infinities to NaN
          !isNaN(obj - parseFloat(obj));
        };
        jQuery2.trim = function(text) {
          return text == null ? "" : (text + "").replace(rtrim, "$1");
        };
        jQuery2.expr[":"] = jQuery2.expr.filters = jQuery2.expr.pseudos;
        jQuery2.unique = jQuery2.uniqueSort;
        jQuery2.fn.extend({
          push,
          sort: arr.sort,
          splice: arr.splice
        });
        if (typeof define === "function" && define.amd) {
          define("jquery", [], function() {
            return jQuery2;
          });
        }
        var _jQuery = window2.jQuery, _$ = window2.$;
        jQuery2.noConflict = function(deep) {
          if (window2.$ === jQuery2) {
            window2.$ = _$;
          }
          if (deep && window2.jQuery === jQuery2) {
            window2.jQuery = _jQuery;
          }
          return jQuery2;
        };
        if (typeof noGlobal === "undefined") {
          window2.jQuery = window2.$ = jQuery2;
        }
        return jQuery2;
      });
    }
  });

  // app/assets/js/vendor/jquery-global.js
  var import_jquery = __toESM(require_jquery(), 1);
  window.jQuery = window.$ = import_jquery.default;

  // app/assets/js/vendor/jquery.tablesorter.js
  (function($3) {
    "use strict";
    var ts = $3.tablesorter = {
      version: "2.32.0",
      parsers: [],
      widgets: [],
      defaults: {
        // *** appearance
        theme: "default",
        // adds tablesorter-{theme} to the table for styling
        widthFixed: false,
        // adds colgroup to fix widths of columns
        showProcessing: false,
        // show an indeterminate timer icon in the header when the table is sorted or filtered.
        headerTemplate: "{content}",
        // header layout template (HTML ok); {content} = innerHTML, {icon} = <i></i> // class from cssIcon
        onRenderTemplate: null,
        // function( index, template ) { return template; }, // template is a string
        onRenderHeader: null,
        // function( index ) {}, // nothing to return
        // *** functionality
        cancelSelection: true,
        // prevent text selection in the header
        tabIndex: true,
        // add tabindex to header for keyboard accessibility
        dateFormat: "mmddyyyy",
        // other options: 'ddmmyyy' or 'yyyymmdd'
        sortMultiSortKey: "shiftKey",
        // key used to select additional columns
        sortResetKey: "ctrlKey",
        // key used to remove sorting on a column
        usNumberFormat: true,
        // false for German '1.234.567,89' or French '1 234 567,89'
        delayInit: false,
        // if false, the parsed table contents will not update until the first sort
        serverSideSorting: false,
        // if true, server-side sorting should be performed because client-side sorting will be disabled, but the ui and events will still be used.
        resort: true,
        // default setting to trigger a resort after an 'update', 'addRows', 'updateCell', etc has completed
        // *** sort options
        headers: null,
        // set sorter, string, empty, locked order, sortInitialOrder, filter, etc.
        ignoreCase: true,
        // ignore case while sorting
        sortForce: null,
        // column(s) first sorted; always applied
        sortList: [],
        // Initial sort order; applied initially; updated when manually sorted
        sortAppend: null,
        // column(s) sorted last; always applied
        sortStable: false,
        // when sorting two rows with exactly the same content, the original sort order is maintained
        sortInitialOrder: "asc",
        // sort direction on first click
        sortLocaleCompare: false,
        // replace equivalent character (accented characters)
        sortReset: false,
        // third click on the header will reset column to default - unsorted
        sortRestart: false,
        // restart sort to 'sortInitialOrder' when clicking on previously unsorted columns
        emptyTo: "bottom",
        // sort empty cell to bottom, top, none, zero, emptyMax, emptyMin
        stringTo: "max",
        // sort strings in numerical column as max, min, top, bottom, zero
        duplicateSpan: true,
        // colspan cells in the tbody will have duplicated content in the cache for each spanned column
        textExtraction: "basic",
        // text extraction method/function - function( node, table, cellIndex ) {}
        textAttribute: "data-text",
        // data-attribute that contains alternate cell text (used in default textExtraction function)
        textSorter: null,
        // choose overall or specific column sorter function( a, b, direction, table, columnIndex ) [alt: ts.sortText]
        numberSorter: null,
        // choose overall numeric sorter function( a, b, direction, maxColumnValue )
        // *** widget options
        initWidgets: true,
        // apply widgets on tablesorter initialization
        widgetClass: "widget-{name}",
        // table class name template to match to include a widget
        widgets: [],
        // method to add widgets, e.g. widgets: ['zebra']
        widgetOptions: {
          zebra: ["even", "odd"]
          // zebra widget alternating row class names
        },
        // *** callbacks
        initialized: null,
        // function( table ) {},
        // *** extra css class names
        tableClass: "",
        cssAsc: "",
        cssDesc: "",
        cssNone: "",
        cssHeader: "",
        cssHeaderRow: "",
        cssProcessing: "",
        // processing icon applied to header during sort/filter
        cssChildRow: "tablesorter-childRow",
        // class name indiciating that a row is to be attached to its parent
        cssInfoBlock: "tablesorter-infoOnly",
        // don't sort tbody with this class name (only one class name allowed here!)
        cssNoSort: "tablesorter-noSort",
        // class name added to element inside header; clicking on it won't cause a sort
        cssIgnoreRow: "tablesorter-ignoreRow",
        // header row to ignore; cells within this row will not be added to c.$headers
        cssIcon: "tablesorter-icon",
        // if this class does not exist, the {icon} will not be added from the headerTemplate
        cssIconNone: "",
        // class name added to the icon when there is no column sort
        cssIconAsc: "",
        // class name added to the icon when the column has an ascending sort
        cssIconDesc: "",
        // class name added to the icon when the column has a descending sort
        cssIconDisabled: "",
        // class name added to the icon when the column has a disabled sort
        // *** events
        pointerClick: "click",
        pointerDown: "mousedown",
        pointerUp: "mouseup",
        // *** selectors
        selectorHeaders: "> thead th, > thead td",
        selectorSort: "th, td",
        // jQuery selector of content within selectorHeaders that is clickable to trigger a sort
        selectorRemove: ".remove-me",
        // *** advanced
        debug: false,
        // *** Internal variables
        headerList: [],
        empties: {},
        strings: {},
        parsers: [],
        // *** parser options for validator; values must be falsy!
        globalize: 0,
        imgAttr: 0
        // removed: widgetZebra: { css: ['even', 'odd'] }
      },
      // internal css classes - these will ALWAYS be added to
      // the table and MUST only contain one class name - fixes #381
      css: {
        table: "tablesorter",
        cssHasChild: "tablesorter-hasChildRow",
        childRow: "tablesorter-childRow",
        colgroup: "tablesorter-colgroup",
        header: "tablesorter-header",
        headerRow: "tablesorter-headerRow",
        headerIn: "tablesorter-header-inner",
        icon: "tablesorter-icon",
        processing: "tablesorter-processing",
        sortAsc: "tablesorter-headerAsc",
        sortDesc: "tablesorter-headerDesc",
        sortNone: "tablesorter-headerUnSorted"
      },
      // labels applied to sortable headers for accessibility (aria) support
      language: {
        sortAsc: "Ascending sort applied, ",
        sortDesc: "Descending sort applied, ",
        sortNone: "No sort applied, ",
        sortDisabled: "sorting is disabled",
        nextAsc: "activate to apply an ascending sort",
        nextDesc: "activate to apply a descending sort",
        nextNone: "activate to remove the sort"
      },
      regex: {
        templateContent: /\{content\}/g,
        templateIcon: /\{icon\}/g,
        templateName: /\{name\}/i,
        spaces: /\s+/g,
        nonWord: /\W/g,
        formElements: /(input|select|button|textarea)/i,
        // *** sort functions ***
        // regex used in natural sort
        // chunk/tokenize numbers & letters
        chunk: /(^([+\-]?(?:\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?)?$|^0x[0-9a-f]+$|\d+)/gi,
        // replace chunks @ ends
        chunks: /(^\\0|\\0$)/,
        hex: /^0x[0-9a-f]+$/i,
        // *** formatFloat ***
        comma: /,/g,
        digitNonUS: /[\s|\.]/g,
        digitNegativeTest: /^\s*\([.\d]+\)/,
        digitNegativeReplace: /^\s*\(([.\d]+)\)/,
        // *** isDigit ***
        digitTest: /^[\-+(]?\d+[)]?$/,
        digitReplace: /[,.'"\s]/g
      },
      // digit sort, text location
      string: {
        max: 1,
        min: -1,
        emptymin: 1,
        emptymax: -1,
        zero: 0,
        none: 0,
        "null": 0,
        top: true,
        bottom: false
      },
      keyCodes: {
        enter: 13
      },
      // placeholder date parser data (globalize)
      dates: {},
      // These methods can be applied on table.config instance
      instanceMethods: {},
      /*
      ▄█████ ██████ ██████ ██  ██ █████▄
      ▀█▄    ██▄▄     ██   ██  ██ ██▄▄██
         ▀█▄ ██▀▀     ██   ██  ██ ██▀▀▀
      █████▀ ██████   ██   ▀████▀ ██
      */
      setup: function(table, c) {
        if (!table || !table.tHead || table.tBodies.length === 0 || table.hasInitialized === true) {
          if (ts.debug(c, "core")) {
            if (table.hasInitialized) {
              console.warn("Stopping initialization. Tablesorter has already been initialized");
            } else {
              console.error("Stopping initialization! No table, thead or tbody", table);
            }
          }
          return;
        }
        var tmp = "", $table = $3(table), meta = $3.metadata;
        table.hasInitialized = false;
        table.isProcessing = true;
        table.config = c;
        $3.data(table, "tablesorter", c);
        if (ts.debug(c, "core")) {
          console[console.group ? "group" : "log"]("Initializing tablesorter v" + ts.version);
          $3.data(table, "startoveralltimer", /* @__PURE__ */ new Date());
        }
        c.supportsDataObject = (function(version) {
          version[0] = parseInt(version[0], 10);
          return version[0] > 1 || version[0] === 1 && parseInt(version[1], 10) >= 4;
        })($3.fn.jquery.split("."));
        c.emptyTo = c.emptyTo.toLowerCase();
        c.stringTo = c.stringTo.toLowerCase();
        c.last = { sortList: [], clickedIndex: -1 };
        if (!/tablesorter\-/.test($table.attr("class"))) {
          tmp = c.theme !== "" ? " tablesorter-" + c.theme : "";
        }
        if (!c.namespace) {
          c.namespace = ".tablesorter" + Math.random().toString(16).slice(2);
        } else {
          c.namespace = "." + c.namespace.replace(ts.regex.nonWord, "");
        }
        c.table = table;
        c.$table = $table.addClass(ts.css.table + " " + c.tableClass + tmp + " " + c.namespace.slice(1)).attr("role", "grid");
        c.$headers = $table.find(c.selectorHeaders);
        c.$table.children().children("tr").attr("role", "row");
        c.$tbodies = $table.children("tbody:not(." + c.cssInfoBlock + ")").attr({
          "aria-live": "polite",
          "aria-relevant": "all"
        });
        if (c.$table.children("caption").length) {
          tmp = c.$table.children("caption")[0];
          if (!tmp.id) {
            tmp.id = c.namespace.slice(1) + "caption";
          }
          c.$table.attr("aria-labelledby", tmp.id);
        }
        c.widgetInit = {};
        c.textExtraction = c.$table.attr("data-text-extraction") || c.textExtraction || "basic";
        ts.buildHeaders(c);
        ts.fixColumnWidth(table);
        ts.addWidgetFromClass(table);
        ts.applyWidgetOptions(table);
        ts.setupParsers(c);
        c.totalRows = 0;
        if (c.debug) {
          ts.validateOptions(c);
        }
        if (!c.delayInit) {
          ts.buildCache(c);
        }
        ts.bindEvents(table, c.$headers, true);
        ts.bindMethods(c);
        if (c.supportsDataObject && typeof $table.data().sortlist !== "undefined") {
          c.sortList = $table.data().sortlist;
        } else if (meta && ($table.metadata() && $table.metadata().sortlist)) {
          c.sortList = $table.metadata().sortlist;
        }
        ts.applyWidget(table, true);
        if (c.sortList.length > 0) {
          c.last.sortList = c.sortList;
          ts.sortOn(c, c.sortList, {}, !c.initWidgets);
        } else {
          ts.setHeadersCss(c);
          if (c.initWidgets) {
            ts.applyWidget(table, false);
          }
        }
        if (c.showProcessing) {
          $table.unbind("sortBegin" + c.namespace + " sortEnd" + c.namespace).bind("sortBegin" + c.namespace + " sortEnd" + c.namespace, function(e) {
            clearTimeout(c.timerProcessing);
            ts.isProcessing(table);
            if (e.type === "sortBegin") {
              c.timerProcessing = setTimeout(function() {
                ts.isProcessing(table, true);
              }, 500);
            }
          });
        }
        table.hasInitialized = true;
        table.isProcessing = false;
        if (ts.debug(c, "core")) {
          console.log("Overall initialization time:" + ts.benchmark($3.data(table, "startoveralltimer")));
          if (ts.debug(c, "core") && console.groupEnd) {
            console.groupEnd();
          }
        }
        $table.triggerHandler("tablesorter-initialized", table);
        if (typeof c.initialized === "function") {
          c.initialized(table);
        }
      },
      bindMethods: function(c) {
        var $table = c.$table, namespace = c.namespace, events = "sortReset update updateRows updateAll updateHeaders addRows updateCell updateComplete sorton appendCache updateCache applyWidgetId applyWidgets refreshWidgets destroy mouseup mouseleave ".split(" ").join(namespace + " ");
        $table.unbind(events.replace(ts.regex.spaces, " ")).bind("sortReset" + namespace, function(e, callback) {
          e.stopPropagation();
          ts.sortReset(this.config, function(table) {
            if (table.isApplyingWidgets) {
              setTimeout(function() {
                ts.applyWidget(table, "", callback);
              }, 100);
            } else {
              ts.applyWidget(table, "", callback);
            }
          });
        }).bind("updateAll" + namespace, function(e, resort, callback) {
          e.stopPropagation();
          ts.updateAll(this.config, resort, callback);
        }).bind("update" + namespace + " updateRows" + namespace, function(e, resort, callback) {
          e.stopPropagation();
          ts.update(this.config, resort, callback);
        }).bind("updateHeaders" + namespace, function(e, callback) {
          e.stopPropagation();
          ts.updateHeaders(this.config, callback);
        }).bind("updateCell" + namespace, function(e, cell, resort, callback) {
          e.stopPropagation();
          ts.updateCell(this.config, cell, resort, callback);
        }).bind("addRows" + namespace, function(e, $row, resort, callback) {
          e.stopPropagation();
          ts.addRows(this.config, $row, resort, callback);
        }).bind("updateComplete" + namespace, function() {
          this.isUpdating = false;
        }).bind("sorton" + namespace, function(e, list, callback, init) {
          e.stopPropagation();
          ts.sortOn(this.config, list, callback, init);
        }).bind("appendCache" + namespace, function(e, callback, init) {
          e.stopPropagation();
          ts.appendCache(this.config, init);
          if ($3.isFunction(callback)) {
            callback(this);
          }
        }).bind("updateCache" + namespace, function(e, callback, $tbodies) {
          e.stopPropagation();
          ts.updateCache(this.config, callback, $tbodies);
        }).bind("applyWidgetId" + namespace, function(e, id) {
          e.stopPropagation();
          ts.applyWidgetId(this, id);
        }).bind("applyWidgets" + namespace, function(e, callback) {
          e.stopPropagation();
          ts.applyWidget(this, false, callback);
        }).bind("refreshWidgets" + namespace, function(e, all, dontapply) {
          e.stopPropagation();
          ts.refreshWidgets(this, all, dontapply);
        }).bind("removeWidget" + namespace, function(e, name, refreshing) {
          e.stopPropagation();
          ts.removeWidget(this, name, refreshing);
        }).bind("destroy" + namespace, function(e, removeClasses, callback) {
          e.stopPropagation();
          ts.destroy(this, removeClasses, callback);
        }).bind("resetToLoadState" + namespace, function(e) {
          e.stopPropagation();
          ts.removeWidget(this, true, false);
          var tmp = $3.extend(true, {}, c.originalSettings);
          c = $3.extend(true, {}, ts.defaults, tmp);
          c.originalSettings = tmp;
          this.hasInitialized = false;
          ts.setup(this, c);
        });
      },
      bindEvents: function(table, $headers, core) {
        table = $3(table)[0];
        var tmp, c = table.config, namespace = c.namespace, downTarget = null;
        if (core !== true) {
          $headers.addClass(namespace.slice(1) + "_extra_headers");
          tmp = ts.getClosest($headers, "table");
          if (tmp.length && tmp[0].nodeName === "TABLE" && tmp[0] !== table) {
            $3(tmp[0]).addClass(namespace.slice(1) + "_extra_table");
          }
        }
        tmp = (c.pointerDown + " " + c.pointerUp + " " + c.pointerClick + " sort keyup ").replace(ts.regex.spaces, " ").split(" ").join(namespace + " ");
        $headers.find(c.selectorSort).add($headers.filter(c.selectorSort)).unbind(tmp).bind(tmp, function(e, external) {
          var $cell, cell, temp, $target = $3(e.target), type = " " + e.type + " ";
          if ((e.which || e.button) !== 1 && !type.match(" " + c.pointerClick + " | sort | keyup ") || // allow pressing enter
          type === " keyup " && e.which !== ts.keyCodes.enter || // allow triggering a click event (e.which is undefined) & ignore physical clicks
          type.match(" " + c.pointerClick + " ") && typeof e.which !== "undefined") {
            return;
          }
          if (type.match(" " + c.pointerUp + " ") && downTarget !== e.target && external !== true) {
            return;
          }
          if (type.match(" " + c.pointerDown + " ")) {
            downTarget = e.target;
            temp = $target.jquery.split(".");
            if (temp[0] === "1" && temp[1] < 4) {
              e.preventDefault();
            }
            return;
          }
          downTarget = null;
          $cell = ts.getClosest($3(this), "." + ts.css.header);
          if (ts.regex.formElements.test(e.target.nodeName) || // nosort class name, or elements within a nosort container
          $target.hasClass(c.cssNoSort) || $target.parents("." + c.cssNoSort).length > 0 || // disabled cell directly clicked
          $cell.hasClass("sorter-false") || // elements within a button
          $target.parents("button").length > 0) {
            return !c.cancelSelection;
          }
          if (c.delayInit && ts.isEmptyObject(c.cache)) {
            ts.buildCache(c);
          }
          c.last.clickedIndex = $cell.attr("data-column") || $cell.index();
          cell = c.$headerIndexed[c.last.clickedIndex][0];
          if (cell && !cell.sortDisabled) {
            ts.initSort(c, cell, e);
          }
        });
        if (c.cancelSelection) {
          $headers.attr("unselectable", "on").bind("selectstart", false).css({
            "user-select": "none",
            "MozUserSelect": "none"
            // not needed for jQuery 1.8+
          });
        }
      },
      buildHeaders: function(c) {
        var $temp, icon, timer, indx;
        c.headerList = [];
        c.headerContent = [];
        c.sortVars = [];
        if (ts.debug(c, "core")) {
          timer = /* @__PURE__ */ new Date();
        }
        c.columns = ts.computeColumnIndex(c.$table.children("thead, tfoot").children("tr"));
        icon = c.cssIcon ? '<i class="' + (c.cssIcon === ts.css.icon ? ts.css.icon : c.cssIcon + " " + ts.css.icon) + '"></i>' : "";
        c.$headers = $3($3.map(c.$table.find(c.selectorHeaders), function(elem, index) {
          var configHeaders, header, column, template, tmp, $elem = $3(elem);
          if (ts.getClosest($elem, "tr").hasClass(c.cssIgnoreRow)) {
            return;
          }
          if (!/(th|td)/i.test(elem.nodeName)) {
            tmp = ts.getClosest($elem, "th, td");
            $elem.attr("data-column", tmp.attr("data-column"));
          }
          configHeaders = ts.getColumnData(c.table, c.headers, index, true);
          c.headerContent[index] = $elem.html();
          if (c.headerTemplate !== "" && !$elem.find("." + ts.css.headerIn).length) {
            template = c.headerTemplate.replace(ts.regex.templateContent, $elem.html()).replace(ts.regex.templateIcon, $elem.find("." + ts.css.icon).length ? "" : icon);
            if (c.onRenderTemplate) {
              header = c.onRenderTemplate.apply($elem, [index, template]);
              if (header && typeof header === "string") {
                template = header;
              }
            }
            $elem.html('<div class="' + ts.css.headerIn + '">' + template + "</div>");
          }
          if (c.onRenderHeader) {
            c.onRenderHeader.apply($elem, [index, c, c.$table]);
          }
          column = parseInt($elem.attr("data-column"), 10);
          elem.column = column;
          tmp = ts.getOrder(ts.getData($elem, configHeaders, "sortInitialOrder") || c.sortInitialOrder);
          c.sortVars[column] = {
            count: -1,
            // set to -1 because clicking on the header automatically adds one
            order: tmp ? c.sortReset ? [1, 0, 2] : [1, 0] : (
              // desc, asc, unsorted
              c.sortReset ? [0, 1, 2] : [0, 1]
            ),
            // asc, desc, unsorted
            lockedOrder: false,
            sortedBy: ""
          };
          tmp = ts.getData($elem, configHeaders, "lockedOrder") || false;
          if (typeof tmp !== "undefined" && tmp !== false) {
            c.sortVars[column].lockedOrder = true;
            c.sortVars[column].order = ts.getOrder(tmp) ? [1, 1] : [0, 0];
          }
          c.headerList[index] = elem;
          $elem.addClass(ts.css.header + " " + c.cssHeader);
          ts.getClosest($elem, "tr").addClass(ts.css.headerRow + " " + c.cssHeaderRow).attr("role", "row");
          if (c.tabIndex) {
            $elem.attr("tabindex", 0);
          }
          return elem;
        }));
        c.$headerIndexed = [];
        for (indx = 0; indx < c.columns; indx++) {
          if (ts.isEmptyObject(c.sortVars[indx])) {
            c.sortVars[indx] = {};
          }
          $temp = c.$headers.filter('[data-column="' + indx + '"]');
          c.$headerIndexed[indx] = $temp.length ? $temp.not(".sorter-false").length ? $temp.not(".sorter-false").filter(":last") : $temp.filter(":last") : $3();
        }
        c.$table.find(c.selectorHeaders).attr({
          scope: "col",
          role: "columnheader"
        });
        ts.updateHeader(c);
        if (ts.debug(c, "core")) {
          console.log("Built headers:" + ts.benchmark(timer));
          console.log(c.$headers);
        }
      },
      // Use it to add a set of methods to table.config which will be available for all tables.
      // This should be done before table initialization
      addInstanceMethods: function(methods) {
        $3.extend(ts.instanceMethods, methods);
      },
      /*
      █████▄ ▄████▄ █████▄ ▄█████ ██████ █████▄ ▄█████
      ██▄▄██ ██▄▄██ ██▄▄██ ▀█▄    ██▄▄   ██▄▄██ ▀█▄
      ██▀▀▀  ██▀▀██ ██▀██     ▀█▄ ██▀▀   ██▀██     ▀█▄
      ██     ██  ██ ██  ██ █████▀ ██████ ██  ██ █████▀
      */
      setupParsers: function(c, $tbodies) {
        var rows, list, span, max, colIndex, indx, header, configHeaders, noParser, parser, extractor, time, tbody, len, table = c.table, tbodyIndex = 0, debug = ts.debug(c, "core"), debugOutput = {};
        c.$tbodies = c.$table.children("tbody:not(." + c.cssInfoBlock + ")");
        tbody = typeof $tbodies === "undefined" ? c.$tbodies : $tbodies;
        len = tbody.length;
        if (len === 0) {
          return debug ? console.warn("Warning: *Empty table!* Not building a parser cache") : "";
        } else if (debug) {
          time = /* @__PURE__ */ new Date();
          console[console.group ? "group" : "log"]("Detecting parsers for each column");
        }
        list = {
          extractors: [],
          parsers: []
        };
        while (tbodyIndex < len) {
          rows = tbody[tbodyIndex].rows;
          if (rows.length) {
            colIndex = 0;
            max = c.columns;
            for (indx = 0; indx < max; indx++) {
              header = c.$headerIndexed[colIndex];
              if (header && header.length) {
                configHeaders = ts.getColumnData(table, c.headers, colIndex);
                extractor = ts.getParserById(ts.getData(header, configHeaders, "extractor"));
                parser = ts.getParserById(ts.getData(header, configHeaders, "sorter"));
                noParser = ts.getData(header, configHeaders, "parser") === "false";
                c.empties[colIndex] = (ts.getData(header, configHeaders, "empty") || c.emptyTo || (c.emptyToBottom ? "bottom" : "top")).toLowerCase();
                c.strings[colIndex] = (ts.getData(header, configHeaders, "string") || c.stringTo || "max").toLowerCase();
                if (noParser) {
                  parser = ts.getParserById("no-parser");
                }
                if (!extractor) {
                  extractor = false;
                }
                if (!parser) {
                  parser = ts.detectParserForColumn(c, rows, -1, colIndex);
                }
                if (debug) {
                  debugOutput["(" + colIndex + ") " + header.text()] = {
                    parser: parser.id,
                    extractor: extractor ? extractor.id : "none",
                    string: c.strings[colIndex],
                    empty: c.empties[colIndex]
                  };
                }
                list.parsers[colIndex] = parser;
                list.extractors[colIndex] = extractor;
                span = header[0].colSpan - 1;
                if (span > 0) {
                  colIndex += span;
                  max += span;
                  while (span + 1 > 0) {
                    list.parsers[colIndex - span] = parser;
                    list.extractors[colIndex - span] = extractor;
                    span--;
                  }
                }
              }
              colIndex++;
            }
          }
          tbodyIndex += list.parsers.length ? len : 1;
        }
        if (debug) {
          if (!ts.isEmptyObject(debugOutput)) {
            console[console.table ? "table" : "log"](debugOutput);
          } else {
            console.warn("  No parsers detected!");
          }
          console.log("Completed detecting parsers" + ts.benchmark(time));
          if (console.groupEnd) {
            console.groupEnd();
          }
        }
        c.parsers = list.parsers;
        c.extractors = list.extractors;
      },
      addParser: function(parser) {
        var indx, len = ts.parsers.length, add = true;
        for (indx = 0; indx < len; indx++) {
          if (ts.parsers[indx].id.toLowerCase() === parser.id.toLowerCase()) {
            add = false;
          }
        }
        if (add) {
          ts.parsers[ts.parsers.length] = parser;
        }
      },
      getParserById: function(name) {
        if (name == "false") {
          return false;
        }
        var indx, len = ts.parsers.length;
        for (indx = 0; indx < len; indx++) {
          if (ts.parsers[indx].id.toLowerCase() === name.toString().toLowerCase()) {
            return ts.parsers[indx];
          }
        }
        return false;
      },
      detectParserForColumn: function(c, rows, rowIndex, cellIndex) {
        var cur, $node, row, indx = ts.parsers.length, node = false, nodeValue = "", debug = ts.debug(c, "core"), keepLooking = true;
        while (nodeValue === "" && keepLooking) {
          rowIndex++;
          row = rows[rowIndex];
          if (row && rowIndex < 50) {
            if (row.className.indexOf(ts.cssIgnoreRow) < 0) {
              node = rows[rowIndex].cells[cellIndex];
              nodeValue = ts.getElementText(c, node, cellIndex);
              $node = $3(node);
              if (debug) {
                console.log("Checking if value was empty on row " + rowIndex + ", column: " + cellIndex + ': "' + nodeValue + '"');
              }
            }
          } else {
            keepLooking = false;
          }
        }
        while (--indx >= 0) {
          cur = ts.parsers[indx];
          if (cur && cur.id !== "text" && cur.is && cur.is(nodeValue, c.table, node, $node)) {
            return cur;
          }
        }
        return ts.getParserById("text");
      },
      getElementText: function(c, node, cellIndex) {
        if (!node) {
          return "";
        }
        var tmp, extract = c.textExtraction || "", $node = node.jquery ? node : $3(node);
        if (typeof extract === "string") {
          if (extract === "basic" && typeof (tmp = $node.attr(c.textAttribute)) !== "undefined") {
            return $3.trim(tmp);
          }
          return $3.trim(node.textContent || $node.text());
        } else {
          if (typeof extract === "function") {
            return $3.trim(extract($node[0], c.table, cellIndex));
          } else if (typeof (tmp = ts.getColumnData(c.table, extract, cellIndex)) === "function") {
            return $3.trim(tmp($node[0], c.table, cellIndex));
          }
        }
        return $3.trim($node[0].textContent || $node.text());
      },
      // centralized function to extract/parse cell contents
      getParsedText: function(c, cell, colIndex, txt) {
        if (typeof txt === "undefined") {
          txt = ts.getElementText(c, cell, colIndex);
        }
        var val = "" + txt, parser = c.parsers[colIndex], extractor = c.extractors[colIndex];
        if (parser) {
          if (extractor && typeof extractor.format === "function") {
            txt = extractor.format(txt, c.table, cell, colIndex);
          }
          val = parser.id === "no-parser" ? "" : (
            // make sure txt is a string (extractor may have converted it)
            parser.format("" + txt, c.table, cell, colIndex)
          );
          if (c.ignoreCase && typeof val === "string") {
            val = val.toLowerCase();
          }
        }
        return val;
      },
      /*
      ▄████▄ ▄████▄ ▄████▄ ██  ██ ██████
      ██  ▀▀ ██▄▄██ ██  ▀▀ ██▄▄██ ██▄▄
      ██  ▄▄ ██▀▀██ ██  ▄▄ ██▀▀██ ██▀▀
      ▀████▀ ██  ██ ▀████▀ ██  ██ ██████
      */
      buildCache: function(c, callback, $tbodies) {
        var cache, val, txt, rowIndex, colIndex, tbodyIndex, $tbody, $row, cols, $cells, cell, cacheTime, totalRows, rowData, prevRowData, colMax, span, cacheIndex, hasParser, max, len, index, table = c.table, parsers = c.parsers, debug = ts.debug(c, "core");
        c.$tbodies = c.$table.children("tbody:not(." + c.cssInfoBlock + ")");
        $tbody = typeof $tbodies === "undefined" ? c.$tbodies : $tbodies, c.cache = {};
        c.totalRows = 0;
        if (!parsers) {
          return debug ? console.warn("Warning: *Empty table!* Not building a cache") : "";
        }
        if (debug) {
          cacheTime = /* @__PURE__ */ new Date();
        }
        if (c.showProcessing) {
          ts.isProcessing(table, true);
        }
        for (tbodyIndex = 0; tbodyIndex < $tbody.length; tbodyIndex++) {
          colMax = [];
          cache = c.cache[tbodyIndex] = {
            normalized: []
            // array of normalized row data; last entry contains 'rowData' above
            // colMax: #   // added at the end
          };
          totalRows = $tbody[tbodyIndex] && $tbody[tbodyIndex].rows.length || 0;
          for (rowIndex = 0; rowIndex < totalRows; ++rowIndex) {
            rowData = {
              // order: original row order #
              // $row : jQuery Object[]
              child: [],
              // child row text (filter widget)
              raw: []
              // original row text
            };
            $row = $3($tbody[tbodyIndex].rows[rowIndex]);
            cols = [];
            if ($row.hasClass(c.selectorRemove.slice(1))) {
              continue;
            }
            if ($row.hasClass(c.cssChildRow) && rowIndex !== 0) {
              len = cache.normalized.length - 1;
              prevRowData = cache.normalized[len][c.columns];
              prevRowData.$row = prevRowData.$row.add($row);
              if (!$row.prev().hasClass(c.cssChildRow)) {
                $row.prev().addClass(ts.css.cssHasChild);
              }
              $cells = $row.children("th, td");
              len = prevRowData.child.length;
              prevRowData.child[len] = [];
              cacheIndex = 0;
              max = c.columns;
              for (colIndex = 0; colIndex < max; colIndex++) {
                cell = $cells[colIndex];
                if (cell) {
                  prevRowData.child[len][colIndex] = ts.getParsedText(c, cell, colIndex);
                  span = $cells[colIndex].colSpan - 1;
                  if (span > 0) {
                    cacheIndex += span;
                    max += span;
                  }
                }
                cacheIndex++;
              }
              continue;
            }
            rowData.$row = $row;
            rowData.order = rowIndex;
            cacheIndex = 0;
            max = c.columns;
            for (colIndex = 0; colIndex < max; ++colIndex) {
              cell = $row[0].cells[colIndex];
              if (cell && cacheIndex < c.columns) {
                hasParser = typeof parsers[cacheIndex] !== "undefined";
                if (!hasParser && debug) {
                  console.warn("No parser found for row: " + rowIndex + ", column: " + colIndex + '; cell containing: "' + $3(cell).text() + '"; does it have a header?');
                }
                val = ts.getElementText(c, cell, cacheIndex);
                rowData.raw[cacheIndex] = val;
                txt = ts.getParsedText(c, cell, cacheIndex, val);
                cols[cacheIndex] = txt;
                if (hasParser && (parsers[cacheIndex].type || "").toLowerCase() === "numeric") {
                  colMax[cacheIndex] = Math.max(Math.abs(txt) || 0, colMax[cacheIndex] || 0);
                }
                span = cell.colSpan - 1;
                if (span > 0) {
                  index = 0;
                  while (index <= span) {
                    txt = c.duplicateSpan || index === 0 ? txt : typeof c.textExtraction !== "string" ? ts.getElementText(c, cell, cacheIndex + index) || "" : "";
                    rowData.raw[cacheIndex + index] = txt;
                    cols[cacheIndex + index] = txt;
                    index++;
                  }
                  cacheIndex += span;
                  max += span;
                }
              }
              cacheIndex++;
            }
            cols[c.columns] = rowData;
            cache.normalized[cache.normalized.length] = cols;
          }
          cache.colMax = colMax;
          c.totalRows += cache.normalized.length;
        }
        if (c.showProcessing) {
          ts.isProcessing(table);
        }
        if (debug) {
          len = Math.min(5, c.cache[0].normalized.length);
          console[console.group ? "group" : "log"]("Building cache for " + c.totalRows + " rows (showing " + len + " rows in log) and " + c.columns + " columns" + ts.benchmark(cacheTime));
          val = {};
          for (colIndex = 0; colIndex < c.columns; colIndex++) {
            for (cacheIndex = 0; cacheIndex < len; cacheIndex++) {
              if (!val["row: " + cacheIndex]) {
                val["row: " + cacheIndex] = {};
              }
              val["row: " + cacheIndex][c.$headerIndexed[colIndex].text()] = c.cache[0].normalized[cacheIndex][colIndex];
            }
          }
          console[console.table ? "table" : "log"](val);
          if (console.groupEnd) {
            console.groupEnd();
          }
        }
        if ($3.isFunction(callback)) {
          callback(table);
        }
      },
      getColumnText: function(table, column, callback, rowFilter) {
        table = $3(table)[0];
        var tbodyIndex, rowIndex, cache, row, tbodyLen, rowLen, raw, parsed, $cell, result, hasCallback = typeof callback === "function", allColumns = column === "all", data = { raw: [], parsed: [], $cell: [] }, c = table.config;
        if (ts.isEmptyObject(c)) {
          if (ts.debug(c, "core")) {
            console.warn("No cache found - aborting getColumnText function!");
          }
        } else {
          tbodyLen = c.$tbodies.length;
          for (tbodyIndex = 0; tbodyIndex < tbodyLen; tbodyIndex++) {
            cache = c.cache[tbodyIndex].normalized;
            rowLen = cache.length;
            for (rowIndex = 0; rowIndex < rowLen; rowIndex++) {
              row = cache[rowIndex];
              if (rowFilter && !row[c.columns].$row.is(rowFilter)) {
                continue;
              }
              result = true;
              parsed = allColumns ? row.slice(0, c.columns) : row[column];
              row = row[c.columns];
              raw = allColumns ? row.raw : row.raw[column];
              $cell = allColumns ? row.$row.children() : row.$row.children().eq(column);
              if (hasCallback) {
                result = callback({
                  tbodyIndex,
                  rowIndex,
                  parsed,
                  raw,
                  $row: row.$row,
                  $cell
                });
              }
              if (result !== false) {
                data.parsed[data.parsed.length] = parsed;
                data.raw[data.raw.length] = raw;
                data.$cell[data.$cell.length] = $cell;
              }
            }
          }
          return data;
        }
      },
      /*
      ██  ██ █████▄ █████▄ ▄████▄ ██████ ██████
      ██  ██ ██▄▄██ ██  ██ ██▄▄██   ██   ██▄▄
      ██  ██ ██▀▀▀  ██  ██ ██▀▀██   ██   ██▀▀
      ▀████▀ ██     █████▀ ██  ██   ██   ██████
      */
      setHeadersCss: function(c) {
        var indx, column, list = c.sortList, len = list.length, none = ts.css.sortNone + " " + c.cssNone, css = [ts.css.sortAsc + " " + c.cssAsc, ts.css.sortDesc + " " + c.cssDesc], cssIcon = [c.cssIconAsc, c.cssIconDesc, c.cssIconNone], aria = ["ascending", "descending"], updateColumnSort = function($el, index) {
          $el.removeClass(none).addClass(css[index]).attr("aria-sort", aria[index]).find("." + ts.css.icon).removeClass(cssIcon[2]).addClass(cssIcon[index]);
        }, $extras = c.$table.find("tfoot tr").children("td, th").add($3(c.namespace + "_extra_headers")).removeClass(css.join(" ")), $sorted = c.$headers.add($3("thead " + c.namespace + "_extra_headers")).removeClass(css.join(" ")).addClass(none).attr("aria-sort", "none").find("." + ts.css.icon).removeClass(cssIcon.join(" ")).end();
        $sorted.not(".sorter-false").find("." + ts.css.icon).addClass(cssIcon[2]);
        if (c.cssIconDisabled) {
          $sorted.filter(".sorter-false").find("." + ts.css.icon).addClass(c.cssIconDisabled);
        }
        for (indx = 0; indx < len; indx++) {
          if (list[indx][1] !== 2) {
            $sorted = c.$headers.filter(function(i) {
              var include = true, $el = c.$headers.eq(i), col = parseInt($el.attr("data-column"), 10), end = col + ts.getClosest($el, "th, td")[0].colSpan;
              for (; col < end; col++) {
                include = include ? include || ts.isValueInArray(col, c.sortList) > -1 : false;
              }
              return include;
            });
            $sorted = $sorted.not(".sorter-false").filter('[data-column="' + list[indx][0] + '"]' + (len === 1 ? ":last" : ""));
            if ($sorted.length) {
              for (column = 0; column < $sorted.length; column++) {
                if (!$sorted[column].sortDisabled) {
                  updateColumnSort($sorted.eq(column), list[indx][1]);
                }
              }
            }
            if ($extras.length) {
              updateColumnSort($extras.filter('[data-column="' + list[indx][0] + '"]'), list[indx][1]);
            }
          }
        }
        len = c.$headers.length;
        for (indx = 0; indx < len; indx++) {
          ts.setColumnAriaLabel(c, c.$headers.eq(indx));
        }
      },
      getClosest: function($el, selector) {
        if ($3.fn.closest) {
          return $el.closest(selector);
        }
        return $el.is(selector) ? $el : $el.parents(selector).filter(":first");
      },
      // nextSort (optional), lets you disable next sort text
      setColumnAriaLabel: function(c, $header, nextSort) {
        if ($header.length) {
          var column = parseInt($header.attr("data-column"), 10), vars = c.sortVars[column], tmp = $header.hasClass(ts.css.sortAsc) ? "sortAsc" : $header.hasClass(ts.css.sortDesc) ? "sortDesc" : "sortNone", txt = $3.trim($header.text()) + ": " + ts.language[tmp];
          if ($header.hasClass("sorter-false") || nextSort === false) {
            txt += ts.language.sortDisabled;
          } else {
            tmp = (vars.count + 1) % vars.order.length;
            nextSort = vars.order[tmp];
            txt += ts.language[nextSort === 0 ? "nextAsc" : nextSort === 1 ? "nextDesc" : "nextNone"];
          }
          $header.attr("aria-label", txt);
          if (vars.sortedBy) {
            $header.attr("data-sortedBy", vars.sortedBy);
          } else {
            $header.removeAttr("data-sortedBy");
          }
        }
      },
      updateHeader: function(c) {
        var index, isDisabled, $header, col, table = c.table, len = c.$headers.length;
        for (index = 0; index < len; index++) {
          $header = c.$headers.eq(index);
          col = ts.getColumnData(table, c.headers, index, true);
          isDisabled = ts.getData($header, col, "sorter") === "false" || ts.getData($header, col, "parser") === "false";
          ts.setColumnSort(c, $header, isDisabled);
        }
      },
      setColumnSort: function(c, $header, isDisabled) {
        var id = c.table.id;
        $header[0].sortDisabled = isDisabled;
        $header[isDisabled ? "addClass" : "removeClass"]("sorter-false").attr("aria-disabled", "" + isDisabled);
        if (c.tabIndex) {
          if (isDisabled) {
            $header.removeAttr("tabindex");
          } else {
            $header.attr("tabindex", "0");
          }
        }
        if (id) {
          if (isDisabled) {
            $header.removeAttr("aria-controls");
          } else {
            $header.attr("aria-controls", id);
          }
        }
      },
      updateHeaderSortCount: function(c, list) {
        var col, dir, group, indx, primary, temp, val, order, sortList = list || c.sortList, len = sortList.length;
        c.sortList = [];
        for (indx = 0; indx < len; indx++) {
          val = sortList[indx];
          col = parseInt(val[0], 10);
          if (col < c.columns) {
            if (!c.sortVars[col].order) {
              if (ts.getOrder(c.sortInitialOrder)) {
                order = c.sortReset ? [1, 0, 2] : [1, 0];
              } else {
                order = c.sortReset ? [0, 1, 2] : [0, 1];
              }
              c.sortVars[col].order = order;
              c.sortVars[col].count = 0;
            }
            order = c.sortVars[col].order;
            dir = ("" + val[1]).match(/^(1|d|s|o|n)/);
            dir = dir ? dir[0] : "";
            switch (dir) {
              case "1":
              case "d":
                dir = 1;
                break;
              case "s":
                dir = primary || 0;
                break;
              case "o":
                temp = order[(primary || 0) % order.length];
                dir = temp === 0 ? 1 : temp === 1 ? 0 : 2;
                break;
              case "n":
                dir = order[++c.sortVars[col].count % order.length];
                break;
              default:
                dir = 0;
                break;
            }
            primary = indx === 0 ? dir : primary;
            group = [col, parseInt(dir, 10) || 0];
            c.sortList[c.sortList.length] = group;
            dir = $3.inArray(group[1], order);
            c.sortVars[col].count = dir >= 0 ? dir : group[1] % order.length;
          }
        }
      },
      updateAll: function(c, resort, callback) {
        var table = c.table;
        table.isUpdating = true;
        ts.refreshWidgets(table, true, true);
        ts.buildHeaders(c);
        ts.bindEvents(table, c.$headers, true);
        ts.bindMethods(c);
        ts.commonUpdate(c, resort, callback);
      },
      update: function(c, resort, callback) {
        var table = c.table;
        table.isUpdating = true;
        ts.updateHeader(c);
        ts.commonUpdate(c, resort, callback);
      },
      // simple header update - see #989
      updateHeaders: function(c, callback) {
        c.table.isUpdating = true;
        ts.buildHeaders(c);
        ts.bindEvents(c.table, c.$headers, true);
        ts.resortComplete(c, callback);
      },
      updateCell: function(c, cell, resort, callback) {
        if ($3(cell).closest("tr").hasClass(c.cssChildRow)) {
          console.warn('Tablesorter Warning! "updateCell" for child row content has been disabled, use "update" instead');
          return;
        }
        if (ts.isEmptyObject(c.cache)) {
          ts.updateHeader(c);
          ts.commonUpdate(c, resort, callback);
          return;
        }
        c.table.isUpdating = true;
        c.$table.find(c.selectorRemove).remove();
        var tmp, indx, row, icell, cache, len, $tbodies = c.$tbodies, $cell = $3(cell), tbodyIndex = $tbodies.index(ts.getClosest($cell, "tbody")), tbcache = c.cache[tbodyIndex], $row = ts.getClosest($cell, "tr");
        cell = $cell[0];
        if ($tbodies.length && tbodyIndex >= 0) {
          row = $tbodies.eq(tbodyIndex).find("tr").not("." + c.cssChildRow).index($row);
          cache = tbcache.normalized[row];
          len = $row[0].cells.length;
          if (len !== c.columns) {
            icell = 0;
            tmp = false;
            for (indx = 0; indx < len; indx++) {
              if (!tmp && $row[0].cells[indx] !== cell) {
                icell += $row[0].cells[indx].colSpan;
              } else {
                tmp = true;
              }
            }
          } else {
            icell = $cell.index();
          }
          tmp = ts.getElementText(c, cell, icell);
          cache[c.columns].raw[icell] = tmp;
          tmp = ts.getParsedText(c, cell, icell, tmp);
          cache[icell] = tmp;
          if ((c.parsers[icell].type || "").toLowerCase() === "numeric") {
            tbcache.colMax[icell] = Math.max(Math.abs(tmp) || 0, tbcache.colMax[icell] || 0);
          }
          tmp = resort !== "undefined" ? resort : c.resort;
          if (tmp !== false) {
            ts.checkResort(c, tmp, callback);
          } else {
            ts.resortComplete(c, callback);
          }
        } else {
          if (ts.debug(c, "core")) {
            console.error("updateCell aborted, tbody missing or not within the indicated table");
          }
          c.table.isUpdating = false;
        }
      },
      addRows: function(c, $row, resort, callback) {
        var txt, val, tbodyIndex, rowIndex, rows, cellIndex, len, order, cacheIndex, rowData, cells, cell, span, valid = typeof $row === "string" && c.$tbodies.length === 1 && /<tr/.test($row || ""), table = c.table;
        if (valid) {
          $row = $3($row);
          c.$tbodies.append($row);
        } else if (!$row || // row is a jQuery object?
        !($row instanceof $3) || // row contained in the table?
        ts.getClosest($row, "table")[0] !== c.table) {
          if (ts.debug(c, "core")) {
            console.error("addRows method requires (1) a jQuery selector reference to rows that have already been added to the table, or (2) row HTML string to be added to a table with only one tbody");
          }
          return false;
        }
        table.isUpdating = true;
        if (ts.isEmptyObject(c.cache)) {
          ts.updateHeader(c);
          ts.commonUpdate(c, resort, callback);
        } else {
          rows = $row.filter("tr").attr("role", "row").length;
          tbodyIndex = c.$tbodies.index($row.parents("tbody").filter(":first"));
          if (!(c.parsers && c.parsers.length)) {
            ts.setupParsers(c);
          }
          for (rowIndex = 0; rowIndex < rows; rowIndex++) {
            cacheIndex = 0;
            len = $row[rowIndex].cells.length;
            order = c.cache[tbodyIndex].normalized.length;
            cells = [];
            rowData = {
              child: [],
              raw: [],
              $row: $row.eq(rowIndex),
              order
            };
            for (cellIndex = 0; cellIndex < len; cellIndex++) {
              cell = $row[rowIndex].cells[cellIndex];
              txt = ts.getElementText(c, cell, cacheIndex);
              rowData.raw[cacheIndex] = txt;
              val = ts.getParsedText(c, cell, cacheIndex, txt);
              cells[cacheIndex] = val;
              if ((c.parsers[cacheIndex].type || "").toLowerCase() === "numeric") {
                c.cache[tbodyIndex].colMax[cacheIndex] = Math.max(Math.abs(val) || 0, c.cache[tbodyIndex].colMax[cacheIndex] || 0);
              }
              span = cell.colSpan - 1;
              if (span > 0) {
                cacheIndex += span;
              }
              cacheIndex++;
            }
            cells[c.columns] = rowData;
            c.cache[tbodyIndex].normalized[order] = cells;
          }
          ts.checkResort(c, resort, callback);
        }
      },
      updateCache: function(c, callback, $tbodies) {
        if (!(c.parsers && c.parsers.length)) {
          ts.setupParsers(c, $tbodies);
        }
        ts.buildCache(c, callback, $tbodies);
      },
      // init flag (true) used by pager plugin to prevent widget application
      // renamed from appendToTable
      appendCache: function(c, init) {
        var parsed, totalRows, $tbody, $curTbody, rowIndex, tbodyIndex, appendTime, table = c.table, $tbodies = c.$tbodies, rows = [], cache = c.cache;
        if (ts.isEmptyObject(cache)) {
          return c.appender ? c.appender(table, rows) : table.isUpdating ? c.$table.triggerHandler("updateComplete", table) : "";
        }
        if (ts.debug(c, "core")) {
          appendTime = /* @__PURE__ */ new Date();
        }
        for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
          $tbody = $tbodies.eq(tbodyIndex);
          if ($tbody.length) {
            $curTbody = ts.processTbody(table, $tbody, true);
            parsed = cache[tbodyIndex].normalized;
            totalRows = parsed.length;
            for (rowIndex = 0; rowIndex < totalRows; rowIndex++) {
              rows[rows.length] = parsed[rowIndex][c.columns].$row;
              if (!c.appender || c.pager && !c.pager.removeRows && !c.pager.ajax) {
                $curTbody.append(parsed[rowIndex][c.columns].$row);
              }
            }
            ts.processTbody(table, $curTbody, false);
          }
        }
        if (c.appender) {
          c.appender(table, rows);
        }
        if (ts.debug(c, "core")) {
          console.log("Rebuilt table" + ts.benchmark(appendTime));
        }
        if (!init && !c.appender) {
          ts.applyWidget(table);
        }
        if (table.isUpdating) {
          c.$table.triggerHandler("updateComplete", table);
        }
      },
      commonUpdate: function(c, resort, callback) {
        c.$table.find(c.selectorRemove).remove();
        ts.setupParsers(c);
        ts.buildCache(c);
        ts.checkResort(c, resort, callback);
      },
      /*
      ▄█████ ▄████▄ █████▄ ██████ ██ █████▄ ▄████▄
      ▀█▄    ██  ██ ██▄▄██   ██   ██ ██  ██ ██ ▄▄▄
         ▀█▄ ██  ██ ██▀██    ██   ██ ██  ██ ██ ▀██
      █████▀ ▀████▀ ██  ██   ██   ██ ██  ██ ▀████▀
      */
      initSort: function(c, cell, event) {
        if (c.table.isUpdating) {
          return setTimeout(function() {
            ts.initSort(c, cell, event);
          }, 50);
        }
        var arry, indx, headerIndx, dir, temp, tmp, $header, notMultiSort = !event[c.sortMultiSortKey], table = c.table, len = c.$headers.length, th = ts.getClosest($3(cell), "th, td"), col = parseInt(th.attr("data-column"), 10), sortedBy = event.type === "mouseup" ? "user" : event.type, order = c.sortVars[col].order;
        th = th[0];
        c.$table.triggerHandler("sortStart", table);
        tmp = (c.sortVars[col].count + 1) % order.length;
        c.sortVars[col].count = event[c.sortResetKey] ? 2 : tmp;
        if (c.sortRestart) {
          for (headerIndx = 0; headerIndx < len; headerIndx++) {
            $header = c.$headers.eq(headerIndx);
            tmp = parseInt($header.attr("data-column"), 10);
            if (col !== tmp && (notMultiSort || $header.hasClass(ts.css.sortNone))) {
              c.sortVars[tmp].count = -1;
            }
          }
        }
        if (notMultiSort) {
          $3.each(c.sortVars, function(i) {
            c.sortVars[i].sortedBy = "";
          });
          c.sortList = [];
          c.last.sortList = [];
          if (c.sortForce !== null) {
            arry = c.sortForce;
            for (indx = 0; indx < arry.length; indx++) {
              if (arry[indx][0] !== col) {
                c.sortList[c.sortList.length] = arry[indx];
                c.sortVars[arry[indx][0]].sortedBy = "sortForce";
              }
            }
          }
          dir = order[c.sortVars[col].count];
          if (dir < 2) {
            c.sortList[c.sortList.length] = [col, dir];
            c.sortVars[col].sortedBy = sortedBy;
            if (th.colSpan > 1) {
              for (indx = 1; indx < th.colSpan; indx++) {
                c.sortList[c.sortList.length] = [col + indx, dir];
                c.sortVars[col + indx].count = $3.inArray(dir, order);
                c.sortVars[col + indx].sortedBy = sortedBy;
              }
            }
          }
        } else {
          c.sortList = $3.extend([], c.last.sortList);
          if (ts.isValueInArray(col, c.sortList) >= 0) {
            c.sortVars[col].sortedBy = sortedBy;
            for (indx = 0; indx < c.sortList.length; indx++) {
              tmp = c.sortList[indx];
              if (tmp[0] === col) {
                tmp[1] = order[c.sortVars[col].count];
                if (tmp[1] === 2) {
                  c.sortList.splice(indx, 1);
                  c.sortVars[col].count = -1;
                }
              }
            }
          } else {
            dir = order[c.sortVars[col].count];
            c.sortVars[col].sortedBy = sortedBy;
            if (dir < 2) {
              c.sortList[c.sortList.length] = [col, dir];
              if (th.colSpan > 1) {
                for (indx = 1; indx < th.colSpan; indx++) {
                  c.sortList[c.sortList.length] = [col + indx, dir];
                  c.sortVars[col + indx].count = $3.inArray(dir, order);
                  c.sortVars[col + indx].sortedBy = sortedBy;
                }
              }
            }
          }
        }
        c.last.sortList = $3.extend([], c.sortList);
        if (c.sortList.length && c.sortAppend) {
          arry = $3.isArray(c.sortAppend) ? c.sortAppend : c.sortAppend[c.sortList[0][0]];
          if (!ts.isEmptyObject(arry)) {
            for (indx = 0; indx < arry.length; indx++) {
              if (arry[indx][0] !== col && ts.isValueInArray(arry[indx][0], c.sortList) < 0) {
                dir = arry[indx][1];
                temp = ("" + dir).match(/^(a|d|s|o|n)/);
                if (temp) {
                  tmp = c.sortList[0][1];
                  switch (temp[0]) {
                    case "d":
                      dir = 1;
                      break;
                    case "s":
                      dir = tmp;
                      break;
                    case "o":
                      dir = tmp === 0 ? 1 : 0;
                      break;
                    case "n":
                      dir = (tmp + 1) % order.length;
                      break;
                    default:
                      dir = 0;
                      break;
                  }
                }
                c.sortList[c.sortList.length] = [arry[indx][0], dir];
                c.sortVars[arry[indx][0]].sortedBy = "sortAppend";
              }
            }
          }
        }
        c.$table.triggerHandler("sortBegin", table);
        setTimeout(function() {
          ts.setHeadersCss(c);
          ts.multisort(c);
          ts.appendCache(c);
          c.$table.triggerHandler("sortBeforeEnd", table);
          c.$table.triggerHandler("sortEnd", table);
        }, 1);
      },
      // sort multiple columns
      multisort: function(c) {
        var tbodyIndex, sortTime, colMax, rows, tmp, table = c.table, sorter = [], dir = 0, textSorter = c.textSorter || "", sortList = c.sortList, sortLen = sortList.length, len = c.$tbodies.length;
        if (c.serverSideSorting || ts.isEmptyObject(c.cache)) {
          return;
        }
        if (ts.debug(c, "core")) {
          sortTime = /* @__PURE__ */ new Date();
        }
        if (typeof textSorter === "object") {
          colMax = c.columns;
          while (colMax--) {
            tmp = ts.getColumnData(table, textSorter, colMax);
            if (typeof tmp === "function") {
              sorter[colMax] = tmp;
            }
          }
        }
        for (tbodyIndex = 0; tbodyIndex < len; tbodyIndex++) {
          colMax = c.cache[tbodyIndex].colMax;
          rows = c.cache[tbodyIndex].normalized;
          rows.sort(function(a, b) {
            var sortIndex, num, col, order, sort, x, y;
            for (sortIndex = 0; sortIndex < sortLen; sortIndex++) {
              col = sortList[sortIndex][0];
              order = sortList[sortIndex][1];
              dir = order === 0;
              if (c.sortStable && a[col] === b[col] && sortLen === 1) {
                return a[c.columns].order - b[c.columns].order;
              }
              num = /n/i.test(ts.getSortType(c.parsers, col));
              if (num && c.strings[col]) {
                if (typeof ts.string[c.strings[col]] === "boolean") {
                  num = (dir ? 1 : -1) * (ts.string[c.strings[col]] ? -1 : 1);
                } else {
                  num = c.strings[col] ? ts.string[c.strings[col]] || 0 : 0;
                }
                sort = c.numberSorter ? c.numberSorter(a[col], b[col], dir, colMax[col], table) : ts["sortNumeric" + (dir ? "Asc" : "Desc")](a[col], b[col], num, colMax[col], col, c);
              } else {
                x = dir ? a : b;
                y = dir ? b : a;
                if (typeof textSorter === "function") {
                  sort = textSorter(x[col], y[col], dir, col, table);
                } else if (typeof sorter[col] === "function") {
                  sort = sorter[col](x[col], y[col], dir, col, table);
                } else {
                  sort = ts["sortNatural" + (dir ? "Asc" : "Desc")](a[col] || "", b[col] || "", col, c);
                }
              }
              if (sort) {
                return sort;
              }
            }
            return a[c.columns].order - b[c.columns].order;
          });
        }
        if (ts.debug(c, "core")) {
          console.log("Applying sort " + sortList.toString() + ts.benchmark(sortTime));
        }
      },
      resortComplete: function(c, callback) {
        if (c.table.isUpdating) {
          c.$table.triggerHandler("updateComplete", c.table);
        }
        if ($3.isFunction(callback)) {
          callback(c.table);
        }
      },
      checkResort: function(c, resort, callback) {
        var sortList = $3.isArray(resort) ? resort : c.sortList, resrt = typeof resort === "undefined" ? c.resort : resort;
        if (resrt !== false && !c.serverSideSorting && !c.table.isProcessing) {
          if (sortList.length) {
            ts.sortOn(c, sortList, function() {
              ts.resortComplete(c, callback);
            }, true);
          } else {
            ts.sortReset(c, function() {
              ts.resortComplete(c, callback);
              ts.applyWidget(c.table, false);
            });
          }
        } else {
          ts.resortComplete(c, callback);
          ts.applyWidget(c.table, false);
        }
      },
      sortOn: function(c, list, callback, init) {
        var indx, table = c.table;
        c.$table.triggerHandler("sortStart", table);
        for (indx = 0; indx < c.columns; indx++) {
          c.sortVars[indx].sortedBy = ts.isValueInArray(indx, list) > -1 ? "sorton" : "";
        }
        ts.updateHeaderSortCount(c, list);
        ts.setHeadersCss(c);
        if (c.delayInit && ts.isEmptyObject(c.cache)) {
          ts.buildCache(c);
        }
        c.$table.triggerHandler("sortBegin", table);
        ts.multisort(c);
        ts.appendCache(c, init);
        c.$table.triggerHandler("sortBeforeEnd", table);
        c.$table.triggerHandler("sortEnd", table);
        ts.applyWidget(table);
        if ($3.isFunction(callback)) {
          callback(table);
        }
      },
      sortReset: function(c, callback) {
        c.sortList = [];
        var indx;
        for (indx = 0; indx < c.columns; indx++) {
          c.sortVars[indx].count = -1;
          c.sortVars[indx].sortedBy = "";
        }
        ts.setHeadersCss(c);
        ts.multisort(c);
        ts.appendCache(c);
        if ($3.isFunction(callback)) {
          callback(c.table);
        }
      },
      getSortType: function(parsers, column) {
        return parsers && parsers[column] ? parsers[column].type || "" : "";
      },
      getOrder: function(val) {
        return /^d/i.test(val) || val === 1;
      },
      // Natural sort - https://github.com/overset/javascript-natural-sort (date sorting removed)
      sortNatural: function(a, b) {
        if (a === b) {
          return 0;
        }
        a = (a || "").toString();
        b = (b || "").toString();
        var aNum, bNum, aFloat, bFloat, indx, max, regex = ts.regex;
        if (regex.hex.test(b)) {
          aNum = parseInt(a.match(regex.hex), 16);
          bNum = parseInt(b.match(regex.hex), 16);
          if (aNum < bNum) {
            return -1;
          }
          if (aNum > bNum) {
            return 1;
          }
        }
        aNum = a.replace(regex.chunk, "\\0$1\\0").replace(regex.chunks, "").split("\\0");
        bNum = b.replace(regex.chunk, "\\0$1\\0").replace(regex.chunks, "").split("\\0");
        max = Math.max(aNum.length, bNum.length);
        for (indx = 0; indx < max; indx++) {
          aFloat = isNaN(aNum[indx]) ? aNum[indx] || 0 : parseFloat(aNum[indx]) || 0;
          bFloat = isNaN(bNum[indx]) ? bNum[indx] || 0 : parseFloat(bNum[indx]) || 0;
          if (isNaN(aFloat) !== isNaN(bFloat)) {
            return isNaN(aFloat) ? 1 : -1;
          }
          if (typeof aFloat !== typeof bFloat) {
            aFloat += "";
            bFloat += "";
          }
          if (aFloat < bFloat) {
            return -1;
          }
          if (aFloat > bFloat) {
            return 1;
          }
        }
        return 0;
      },
      sortNaturalAsc: function(a, b, col, c) {
        if (a === b) {
          return 0;
        }
        var empty = ts.string[c.empties[col] || c.emptyTo];
        if (a === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? -1 : 1 : -empty || -1;
        }
        if (b === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? 1 : -1 : empty || 1;
        }
        return ts.sortNatural(a, b);
      },
      sortNaturalDesc: function(a, b, col, c) {
        if (a === b) {
          return 0;
        }
        var empty = ts.string[c.empties[col] || c.emptyTo];
        if (a === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? -1 : 1 : empty || 1;
        }
        if (b === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? 1 : -1 : -empty || -1;
        }
        return ts.sortNatural(b, a);
      },
      // basic alphabetical sort
      sortText: function(a, b) {
        return a > b ? 1 : a < b ? -1 : 0;
      },
      // return text string value by adding up ascii value
      // so the text is somewhat sorted when using a digital sort
      // this is NOT an alphanumeric sort
      getTextValue: function(val, num, max) {
        if (max) {
          var indx, len = val ? val.length : 0, n = max + num;
          for (indx = 0; indx < len; indx++) {
            n += val.charCodeAt(indx);
          }
          return num * n;
        }
        return 0;
      },
      sortNumericAsc: function(a, b, num, max, col, c) {
        if (a === b) {
          return 0;
        }
        var empty = ts.string[c.empties[col] || c.emptyTo];
        if (a === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? -1 : 1 : -empty || -1;
        }
        if (b === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? 1 : -1 : empty || 1;
        }
        if (isNaN(a)) {
          a = ts.getTextValue(a, num, max);
        }
        if (isNaN(b)) {
          b = ts.getTextValue(b, num, max);
        }
        return a - b;
      },
      sortNumericDesc: function(a, b, num, max, col, c) {
        if (a === b) {
          return 0;
        }
        var empty = ts.string[c.empties[col] || c.emptyTo];
        if (a === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? -1 : 1 : empty || 1;
        }
        if (b === "" && empty !== 0) {
          return typeof empty === "boolean" ? empty ? 1 : -1 : -empty || -1;
        }
        if (isNaN(a)) {
          a = ts.getTextValue(a, num, max);
        }
        if (isNaN(b)) {
          b = ts.getTextValue(b, num, max);
        }
        return b - a;
      },
      sortNumeric: function(a, b) {
        return a - b;
      },
      /*
      ██ ██ ██ ██ █████▄ ▄████▄ ██████ ██████ ▄█████
      ██ ██ ██ ██ ██  ██ ██ ▄▄▄ ██▄▄     ██   ▀█▄
      ██ ██ ██ ██ ██  ██ ██ ▀██ ██▀▀     ██      ▀█▄
      ███████▀ ██ █████▀ ▀████▀ ██████   ██   █████▀
      */
      addWidget: function(widget) {
        if (widget.id && !ts.isEmptyObject(ts.getWidgetById(widget.id))) {
          console.warn('"' + widget.id + '" widget was loaded more than once!');
        }
        ts.widgets[ts.widgets.length] = widget;
      },
      hasWidget: function($table, name) {
        $table = $3($table);
        return $table.length && $table[0].config && $table[0].config.widgetInit[name] || false;
      },
      getWidgetById: function(name) {
        var indx, widget, len = ts.widgets.length;
        for (indx = 0; indx < len; indx++) {
          widget = ts.widgets[indx];
          if (widget && widget.id && widget.id.toLowerCase() === name.toLowerCase()) {
            return widget;
          }
        }
      },
      applyWidgetOptions: function(table) {
        var indx, widget, wo, c = table.config, len = c.widgets.length;
        if (len) {
          for (indx = 0; indx < len; indx++) {
            widget = ts.getWidgetById(c.widgets[indx]);
            if (widget && widget.options) {
              wo = $3.extend(true, {}, widget.options);
              c.widgetOptions = $3.extend(true, wo, c.widgetOptions);
              $3.extend(true, ts.defaults.widgetOptions, widget.options);
            }
          }
        }
      },
      addWidgetFromClass: function(table) {
        var len, indx, c = table.config, regex = "^" + c.widgetClass.replace(ts.regex.templateName, "(\\S+)+") + "$", widgetClass = new RegExp(regex, "g"), widgets = (table.className || "").split(ts.regex.spaces);
        if (widgets.length) {
          len = widgets.length;
          for (indx = 0; indx < len; indx++) {
            if (widgets[indx].match(widgetClass)) {
              c.widgets[c.widgets.length] = widgets[indx].replace(widgetClass, "$1");
            }
          }
        }
      },
      applyWidgetId: function(table, id, init) {
        table = $3(table)[0];
        var applied, time, name, c = table.config, wo = c.widgetOptions, debug = ts.debug(c, "core"), widget = ts.getWidgetById(id);
        if (widget) {
          name = widget.id;
          applied = false;
          if ($3.inArray(name, c.widgets) < 0) {
            c.widgets[c.widgets.length] = name;
          }
          if (debug) {
            time = /* @__PURE__ */ new Date();
          }
          if (init || !c.widgetInit[name]) {
            c.widgetInit[name] = true;
            if (table.hasInitialized) {
              ts.applyWidgetOptions(table);
            }
            if (typeof widget.init === "function") {
              applied = true;
              if (debug) {
                console[console.group ? "group" : "log"]("Initializing " + name + " widget");
              }
              widget.init(table, widget, c, wo);
            }
          }
          if (!init && typeof widget.format === "function") {
            applied = true;
            if (debug) {
              console[console.group ? "group" : "log"]("Updating " + name + " widget");
            }
            widget.format(table, c, wo, false);
          }
          if (debug) {
            if (applied) {
              console.log("Completed " + (init ? "initializing " : "applying ") + name + " widget" + ts.benchmark(time));
              if (console.groupEnd) {
                console.groupEnd();
              }
            }
          }
        }
      },
      applyWidget: function(table, init, callback) {
        table = $3(table)[0];
        var indx, len, names, widget, time, c = table.config, debug = ts.debug(c, "core"), widgets = [];
        if (init !== false && table.hasInitialized && (table.isApplyingWidgets || table.isUpdating)) {
          return;
        }
        if (debug) {
          time = /* @__PURE__ */ new Date();
        }
        ts.addWidgetFromClass(table);
        clearTimeout(c.timerReady);
        if (c.widgets.length) {
          table.isApplyingWidgets = true;
          c.widgets = $3.grep(c.widgets, function(val, index) {
            return $3.inArray(val, c.widgets) === index;
          });
          names = c.widgets || [];
          len = names.length;
          for (indx = 0; indx < len; indx++) {
            widget = ts.getWidgetById(names[indx]);
            if (widget && widget.id) {
              if (!widget.priority) {
                widget.priority = 10;
              }
              widgets[indx] = widget;
            } else if (debug) {
              console.warn('"' + names[indx] + '" was enabled, but the widget code has not been loaded!');
            }
          }
          widgets.sort(function(a, b) {
            return a.priority < b.priority ? -1 : a.priority === b.priority ? 0 : 1;
          });
          len = widgets.length;
          if (debug) {
            console[console.group ? "group" : "log"]("Start " + (init ? "initializing" : "applying") + " widgets");
          }
          for (indx = 0; indx < len; indx++) {
            widget = widgets[indx];
            if (widget && widget.id) {
              ts.applyWidgetId(table, widget.id, init);
            }
          }
          if (debug && console.groupEnd) {
            console.groupEnd();
          }
        }
        c.timerReady = setTimeout(function() {
          table.isApplyingWidgets = false;
          $3.data(table, "lastWidgetApplication", /* @__PURE__ */ new Date());
          c.$table.triggerHandler("tablesorter-ready");
          if (!init && typeof callback === "function") {
            callback(table);
          }
          if (debug) {
            widget = c.widgets.length;
            console.log("Completed " + (init === true ? "initializing " : "applying ") + widget + " widget" + (widget !== 1 ? "s" : "") + ts.benchmark(time));
          }
        }, 10);
      },
      removeWidget: function(table, name, refreshing) {
        table = $3(table)[0];
        var index, widget, indx, len, c = table.config;
        if (name === true) {
          name = [];
          len = ts.widgets.length;
          for (indx = 0; indx < len; indx++) {
            widget = ts.widgets[indx];
            if (widget && widget.id) {
              name[name.length] = widget.id;
            }
          }
        } else {
          name = ($3.isArray(name) ? name.join(",") : name || "").toLowerCase().split(/[\s,]+/);
        }
        len = name.length;
        for (index = 0; index < len; index++) {
          widget = ts.getWidgetById(name[index]);
          indx = $3.inArray(name[index], c.widgets);
          if (indx >= 0 && refreshing !== true) {
            c.widgets.splice(indx, 1);
          }
          if (widget && widget.remove) {
            if (ts.debug(c, "core")) {
              console.log((refreshing ? "Refreshing" : "Removing") + ' "' + name[index] + '" widget');
            }
            widget.remove(table, c, c.widgetOptions, refreshing);
            c.widgetInit[name[index]] = false;
          }
        }
        c.$table.triggerHandler("widgetRemoveEnd", table);
      },
      refreshWidgets: function(table, doAll, dontapply) {
        table = $3(table)[0];
        var indx, widget, c = table.config, curWidgets = c.widgets, widgets = ts.widgets, len = widgets.length, list = [], callback = function(table2) {
          $3(table2).triggerHandler("refreshComplete");
        };
        for (indx = 0; indx < len; indx++) {
          widget = widgets[indx];
          if (widget && widget.id && (doAll || $3.inArray(widget.id, curWidgets) < 0)) {
            list[list.length] = widget.id;
          }
        }
        ts.removeWidget(table, list.join(","), true);
        if (dontapply !== true) {
          ts.applyWidget(table, doAll || false, callback);
          if (doAll) {
            ts.applyWidget(table, false, callback);
          }
        } else {
          callback(table);
        }
      },
      /*
      ██  ██ ██████ ██ ██     ██ ██████ ██ ██████ ▄█████
      ██  ██   ██   ██ ██     ██   ██   ██ ██▄▄   ▀█▄
      ██  ██   ██   ██ ██     ██   ██   ██ ██▀▀      ▀█▄
      ▀████▀   ██   ██ ██████ ██   ██   ██ ██████ █████▀
      */
      benchmark: function(diff) {
        return " (" + ((/* @__PURE__ */ new Date()).getTime() - diff.getTime()) + " ms)";
      },
      // deprecated ts.log
      log: function() {
        console.log(arguments);
      },
      debug: function(c, name) {
        return c && (c.debug === true || typeof c.debug === "string" && c.debug.indexOf(name) > -1);
      },
      // $.isEmptyObject from jQuery v1.4
      isEmptyObject: function(obj) {
        for (var name in obj) {
          return false;
        }
        return true;
      },
      isValueInArray: function(column, arry) {
        var indx, len = arry && arry.length || 0;
        for (indx = 0; indx < len; indx++) {
          if (arry[indx][0] === column) {
            return indx;
          }
        }
        return -1;
      },
      formatFloat: function(str, table) {
        if (typeof str !== "string" || str === "") {
          return str;
        }
        var num, usFormat = table && table.config ? table.config.usNumberFormat !== false : typeof table !== "undefined" ? table : true;
        if (usFormat) {
          str = str.replace(ts.regex.comma, "");
        } else {
          str = str.replace(ts.regex.digitNonUS, "").replace(ts.regex.comma, ".");
        }
        if (ts.regex.digitNegativeTest.test(str)) {
          str = str.replace(ts.regex.digitNegativeReplace, "-$1");
        }
        num = parseFloat(str);
        return isNaN(num) ? $3.trim(str) : num;
      },
      isDigit: function(str) {
        return isNaN(str) ? ts.regex.digitTest.test(str.toString().replace(ts.regex.digitReplace, "")) : str !== "";
      },
      // computeTableHeaderCellIndexes from:
      // http://www.javascripttoolbox.com/lib/table/examples.php
      // http://www.javascripttoolbox.com/temp/table_cellindex.html
      computeColumnIndex: function($rows, c) {
        var i, j, k, l, cell, cells, rowIndex, rowSpan, colSpan, firstAvailCol, columns = c && c.columns || 0, matrix = [], matrixrow = new Array(columns);
        for (i = 0; i < $rows.length; i++) {
          cells = $rows[i].cells;
          for (j = 0; j < cells.length; j++) {
            cell = cells[j];
            rowIndex = i;
            rowSpan = cell.rowSpan || 1;
            colSpan = cell.colSpan || 1;
            if (typeof matrix[rowIndex] === "undefined") {
              matrix[rowIndex] = [];
            }
            for (k = 0; k < matrix[rowIndex].length + 1; k++) {
              if (typeof matrix[rowIndex][k] === "undefined") {
                firstAvailCol = k;
                break;
              }
            }
            if (columns && cell.cellIndex === firstAvailCol) {
            } else if (cell.setAttribute) {
              cell.setAttribute("data-column", firstAvailCol);
            } else {
              $3(cell).attr("data-column", firstAvailCol);
            }
            for (k = rowIndex; k < rowIndex + rowSpan; k++) {
              if (typeof matrix[k] === "undefined") {
                matrix[k] = [];
              }
              matrixrow = matrix[k];
              for (l = firstAvailCol; l < firstAvailCol + colSpan; l++) {
                matrixrow[l] = "x";
              }
            }
          }
        }
        ts.checkColumnCount($rows, matrix, matrixrow.length);
        return matrixrow.length;
      },
      checkColumnCount: function($rows, matrix, columns) {
        var i, len, valid = true, cells = [];
        for (i = 0; i < matrix.length; i++) {
          if (matrix[i]) {
            len = matrix[i].length;
            if (matrix[i].length !== columns) {
              valid = false;
              break;
            }
          }
        }
        if (!valid) {
          $rows.each(function(indx, el) {
            var cell = el.parentElement.nodeName;
            if (cells.indexOf(cell) < 0) {
              cells.push(cell);
            }
          });
          console.error(
            "Invalid or incorrect number of columns in the " + cells.join(" or ") + "; expected " + columns + ", but found " + len + " columns"
          );
        }
      },
      // automatically add a colgroup with col elements set to a percentage width
      fixColumnWidth: function(table) {
        table = $3(table)[0];
        var overallWidth, percent, $tbodies, len, index, c = table.config, $colgroup = c.$table.children("colgroup");
        if ($colgroup.length && $colgroup.hasClass(ts.css.colgroup)) {
          $colgroup.remove();
        }
        if (c.widthFixed && c.$table.children("colgroup").length === 0) {
          $colgroup = $3('<colgroup class="' + ts.css.colgroup + '">');
          overallWidth = c.$table.width();
          $tbodies = c.$tbodies.find("tr:first").children(":visible");
          len = $tbodies.length;
          for (index = 0; index < len; index++) {
            percent = parseInt($tbodies.eq(index).width() / overallWidth * 1e3, 10) / 10 + "%";
            $colgroup.append($3("<col>").css("width", percent));
          }
          c.$table.prepend($colgroup);
        }
      },
      // get sorter, string, empty, etc options for each column from
      // jQuery data, metadata, header option or header class name ('sorter-false')
      // priority = jQuery data > meta > headers option > header class name
      getData: function(header, configHeader, key) {
        var meta, cl4ss, val = "", $header = $3(header);
        if (!$header.length) {
          return "";
        }
        meta = $3.metadata ? $header.metadata() : false;
        cl4ss = " " + ($header.attr("class") || "");
        if (typeof $header.data(key) !== "undefined" || typeof $header.data(key.toLowerCase()) !== "undefined") {
          val += $header.data(key) || $header.data(key.toLowerCase());
        } else if (meta && typeof meta[key] !== "undefined") {
          val += meta[key];
        } else if (configHeader && typeof configHeader[key] !== "undefined") {
          val += configHeader[key];
        } else if (cl4ss !== " " && cl4ss.match(" " + key + "-")) {
          val = cl4ss.match(new RegExp("\\s" + key + "-([\\w-]+)"))[1] || "";
        }
        return $3.trim(val);
      },
      getColumnData: function(table, obj, indx, getCell, $headers) {
        if (typeof obj !== "object" || obj === null) {
          return obj;
        }
        table = $3(table)[0];
        var $header, key, c = table.config, $cells = $headers || c.$headers, $cell = c.$headerIndexed && c.$headerIndexed[indx] || $cells.find('[data-column="' + indx + '"]:last');
        if (typeof obj[indx] !== "undefined") {
          return getCell ? obj[indx] : obj[$cells.index($cell)];
        }
        for (key in obj) {
          if (typeof key === "string") {
            $header = $cell.filter(key).add($cell.find(key));
            if ($header.length) {
              return obj[key];
            }
          }
        }
        return;
      },
      // *** Process table ***
      // add processing indicator
      isProcessing: function($table, toggle, $headers) {
        $table = $3($table);
        var c = $table[0].config, $header = $headers || $table.find("." + ts.css.header);
        if (toggle) {
          if (typeof $headers !== "undefined" && c.sortList.length > 0) {
            $header = $header.filter(function() {
              return this.sortDisabled ? false : ts.isValueInArray(parseFloat($3(this).attr("data-column")), c.sortList) >= 0;
            });
          }
          $table.add($header).addClass(ts.css.processing + " " + c.cssProcessing);
        } else {
          $table.add($header).removeClass(ts.css.processing + " " + c.cssProcessing);
        }
      },
      // detach tbody but save the position
      // don't use tbody because there are portions that look for a tbody index (updateCell)
      processTbody: function(table, $tb, getIt) {
        table = $3(table)[0];
        if (getIt) {
          table.isProcessing = true;
          $tb.before('<colgroup class="tablesorter-savemyplace"/>');
          return $3.fn.detach ? $tb.detach() : $tb.remove();
        }
        var holdr = $3(table).find("colgroup.tablesorter-savemyplace");
        $tb.insertAfter(holdr);
        holdr.remove();
        table.isProcessing = false;
      },
      clearTableBody: function(table) {
        $3(table)[0].config.$tbodies.children().detach();
      },
      // used when replacing accented characters during sorting
      characterEquivalents: {
        "a": "\xE1\xE0\xE2\xE3\xE4\u0105\xE5",
        // áàâãäąå
        "A": "\xC1\xC0\xC2\xC3\xC4\u0104\xC5",
        // ÁÀÂÃÄĄÅ
        "c": "\xE7\u0107\u010D",
        // çćč
        "C": "\xC7\u0106\u010C",
        // ÇĆČ
        "e": "\xE9\xE8\xEA\xEB\u011B\u0119",
        // éèêëěę
        "E": "\xC9\xC8\xCA\xCB\u011A\u0118",
        // ÉÈÊËĚĘ
        "i": "\xED\xEC\u0130\xEE\xEF\u0131",
        // íìİîïı
        "I": "\xCD\xCC\u0130\xCE\xCF",
        // ÍÌİÎÏ
        "o": "\xF3\xF2\xF4\xF5\xF6\u014D",
        // óòôõöō
        "O": "\xD3\xD2\xD4\xD5\xD6\u014C",
        // ÓÒÔÕÖŌ
        "ss": "\xDF",
        // ß (s sharp)
        "SS": "\u1E9E",
        // ẞ (Capital sharp s)
        "u": "\xFA\xF9\xFB\xFC\u016F",
        // úùûüů
        "U": "\xDA\xD9\xDB\xDC\u016E"
        // ÚÙÛÜŮ
      },
      replaceAccents: function(str) {
        var chr, acc = "[", eq = ts.characterEquivalents;
        if (!ts.characterRegex) {
          ts.characterRegexArray = {};
          for (chr in eq) {
            if (typeof chr === "string") {
              acc += eq[chr];
              ts.characterRegexArray[chr] = new RegExp("[" + eq[chr] + "]", "g");
            }
          }
          ts.characterRegex = new RegExp(acc + "]");
        }
        if (ts.characterRegex.test(str)) {
          for (chr in eq) {
            if (typeof chr === "string") {
              str = str.replace(ts.characterRegexArray[chr], chr);
            }
          }
        }
        return str;
      },
      validateOptions: function(c) {
        var setting, setting2, typ, timer, ignore = "headers sortForce sortList sortAppend widgets".split(" "), orig = c.originalSettings;
        if (orig) {
          if (ts.debug(c, "core")) {
            timer = /* @__PURE__ */ new Date();
          }
          for (setting in orig) {
            typ = typeof ts.defaults[setting];
            if (typ === "undefined") {
              console.warn('Tablesorter Warning! "table.config.' + setting + '" option not recognized');
            } else if (typ === "object") {
              for (setting2 in orig[setting]) {
                typ = ts.defaults[setting] && typeof ts.defaults[setting][setting2];
                if ($3.inArray(setting, ignore) < 0 && typ === "undefined") {
                  console.warn('Tablesorter Warning! "table.config.' + setting + "." + setting2 + '" option not recognized');
                }
              }
            }
          }
          if (ts.debug(c, "core")) {
            console.log("validate options time:" + ts.benchmark(timer));
          }
        }
      },
      // restore headers
      restoreHeaders: function(table) {
        var index, $cell, c = $3(table)[0].config, $headers = c.$table.find(c.selectorHeaders), len = $headers.length;
        for (index = 0; index < len; index++) {
          $cell = $headers.eq(index);
          if ($cell.find("." + ts.css.headerIn).length) {
            $cell.html(c.headerContent[index]);
          }
        }
      },
      destroy: function(table, removeClasses, callback) {
        table = $3(table)[0];
        if (!table.hasInitialized) {
          return;
        }
        ts.removeWidget(table, true, false);
        var events, $t = $3(table), c = table.config, $h = $t.find("thead:first"), $r = $h.find("tr." + ts.css.headerRow).removeClass(ts.css.headerRow + " " + c.cssHeaderRow), $f = $t.find("tfoot:first > tr").children("th, td");
        if (removeClasses === false && $3.inArray("uitheme", c.widgets) >= 0) {
          $t.triggerHandler("applyWidgetId", ["uitheme"]);
          $t.triggerHandler("applyWidgetId", ["zebra"]);
        }
        $h.find("tr").not($r).remove();
        events = "sortReset update updateRows updateAll updateHeaders updateCell addRows updateComplete sorton appendCache updateCache applyWidgetId applyWidgets refreshWidgets removeWidget destroy mouseup mouseleave " + "keypress sortBegin sortEnd resetToLoadState ".split(" ").join(c.namespace + " ");
        $t.removeData("tablesorter").unbind(events.replace(ts.regex.spaces, " "));
        c.$headers.add($f).removeClass([ts.css.header, c.cssHeader, c.cssAsc, c.cssDesc, ts.css.sortAsc, ts.css.sortDesc, ts.css.sortNone].join(" ")).removeAttr("data-column").removeAttr("aria-label").attr("aria-disabled", "true");
        $r.find(c.selectorSort).unbind("mousedown mouseup keypress ".split(" ").join(c.namespace + " ").replace(ts.regex.spaces, " "));
        ts.restoreHeaders(table);
        $t.toggleClass(ts.css.table + " " + c.tableClass + " tablesorter-" + c.theme, removeClasses === false);
        $t.removeClass(c.namespace.slice(1));
        table.hasInitialized = false;
        delete table.config.cache;
        if (typeof callback === "function") {
          callback(table);
        }
        if (ts.debug(c, "core")) {
          console.log("tablesorter has been removed");
        }
      }
    };
    $3.fn.tablesorter = function(settings) {
      return this.each(function() {
        var table = this, c = $3.extend(true, {}, ts.defaults, settings, ts.instanceMethods);
        c.originalSettings = settings;
        if (!table.hasInitialized && ts.buildTable && this.nodeName !== "TABLE") {
          ts.buildTable(table, c);
        } else {
          ts.setup(table, c);
        }
      });
    };
    if (!(window.console && window.console.log)) {
      ts.logs = [];
      console = {};
      console.log = console.warn = console.error = console.table = function() {
        var arg = arguments.length > 1 ? arguments : arguments[0];
        ts.logs[ts.logs.length] = { date: Date.now(), log: arg };
      };
    }
    ts.addParser({
      id: "no-parser",
      is: function() {
        return false;
      },
      format: function() {
        return "";
      },
      type: "text"
    });
    ts.addParser({
      id: "text",
      is: function() {
        return true;
      },
      format: function(str, table) {
        var c = table.config;
        if (str) {
          str = $3.trim(c.ignoreCase ? str.toLocaleLowerCase() : str);
          str = c.sortLocaleCompare ? ts.replaceAccents(str) : str;
        }
        return str;
      },
      type: "text"
    });
    ts.regex.nondigit = /[^\w,. \-()]/g;
    ts.addParser({
      id: "digit",
      is: function(str) {
        return ts.isDigit(str);
      },
      format: function(str, table) {
        var num = ts.formatFloat((str || "").replace(ts.regex.nondigit, ""), table);
        return str && typeof num === "number" ? num : str ? $3.trim(str && table.config.ignoreCase ? str.toLocaleLowerCase() : str) : str;
      },
      type: "numeric"
    });
    ts.regex.currencyReplace = /[+\-,. ]/g;
    ts.regex.currencyTest = /^\(?\d+[\u00a3$\u20ac\u00a4\u00a5\u00a2?.]|[\u00a3$\u20ac\u00a4\u00a5\u00a2?.]\d+\)?$/;
    ts.addParser({
      id: "currency",
      is: function(str) {
        str = (str || "").replace(ts.regex.currencyReplace, "");
        return ts.regex.currencyTest.test(str);
      },
      format: function(str, table) {
        var num = ts.formatFloat((str || "").replace(ts.regex.nondigit, ""), table);
        return str && typeof num === "number" ? num : str ? $3.trim(str && table.config.ignoreCase ? str.toLocaleLowerCase() : str) : str;
      },
      type: "numeric"
    });
    ts.regex.urlProtocolTest = /^(https?|ftp|file):\/\//;
    ts.regex.urlProtocolReplace = /(https?|ftp|file):\/\/(www\.)?/;
    ts.addParser({
      id: "url",
      is: function(str) {
        return ts.regex.urlProtocolTest.test(str);
      },
      format: function(str) {
        return str ? $3.trim(str.replace(ts.regex.urlProtocolReplace, "")) : str;
      },
      type: "text"
    });
    ts.regex.dash = /-/g;
    ts.regex.isoDate = /^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}/;
    ts.addParser({
      id: "isoDate",
      is: function(str) {
        return ts.regex.isoDate.test(str);
      },
      format: function(str) {
        var date = str ? new Date(str.replace(ts.regex.dash, "/")) : str;
        return date instanceof Date && isFinite(date) ? date.getTime() : str;
      },
      type: "numeric"
    });
    ts.regex.percent = /%/g;
    ts.regex.percentTest = /(\d\s*?%|%\s*?\d)/;
    ts.addParser({
      id: "percent",
      is: function(str) {
        return ts.regex.percentTest.test(str) && str.length < 15;
      },
      format: function(str, table) {
        return str ? ts.formatFloat(str.replace(ts.regex.percent, ""), table) : str;
      },
      type: "numeric"
    });
    ts.addParser({
      id: "image",
      is: function(str, table, node, $node) {
        return $node.find("img").length > 0;
      },
      format: function(str, table, cell) {
        return $3(cell).find("img").attr(table.config.imgAttr || "alt") || str;
      },
      parsed: true,
      // filter widget flag
      type: "text"
    });
    ts.regex.dateReplace = /(\S)([AP]M)$/i;
    ts.regex.usLongDateTest1 = /^[A-Z]{3,10}\.?\s+\d{1,2},?\s+(\d{4})(\s+\d{1,2}:\d{2}(:\d{2})?(\s+[AP]M)?)?$/i;
    ts.regex.usLongDateTest2 = /^\d{1,2}\s+[A-Z]{3,10}\s+\d{4}/i;
    ts.addParser({
      id: "usLongDate",
      is: function(str) {
        return ts.regex.usLongDateTest1.test(str) || ts.regex.usLongDateTest2.test(str);
      },
      format: function(str) {
        var date = str ? new Date(str.replace(ts.regex.dateReplace, "$1 $2")) : str;
        return date instanceof Date && isFinite(date) ? date.getTime() : str;
      },
      type: "numeric"
    });
    ts.regex.shortDateTest = /(^\d{1,2}[\/\s]\d{1,2}[\/\s]\d{4})|(^\d{4}[\/\s]\d{1,2}[\/\s]\d{1,2})/;
    ts.regex.shortDateReplace = /[\-.,]/g;
    ts.regex.shortDateXXY = /(\d{1,2})[\/\s](\d{1,2})[\/\s](\d{4})/;
    ts.regex.shortDateYMD = /(\d{4})[\/\s](\d{1,2})[\/\s](\d{1,2})/;
    ts.convertFormat = function(dateString, format) {
      dateString = (dateString || "").replace(ts.regex.spaces, " ").replace(ts.regex.shortDateReplace, "/");
      if (format === "mmddyyyy") {
        dateString = dateString.replace(ts.regex.shortDateXXY, "$3/$1/$2");
      } else if (format === "ddmmyyyy") {
        dateString = dateString.replace(ts.regex.shortDateXXY, "$3/$2/$1");
      } else if (format === "yyyymmdd") {
        dateString = dateString.replace(ts.regex.shortDateYMD, "$1/$2/$3");
      }
      var date = new Date(dateString);
      return date instanceof Date && isFinite(date) ? date.getTime() : "";
    };
    ts.addParser({
      id: "shortDate",
      // 'mmddyyyy', 'ddmmyyyy' or 'yyyymmdd'
      is: function(str) {
        str = (str || "").replace(ts.regex.spaces, " ").replace(ts.regex.shortDateReplace, "/");
        return ts.regex.shortDateTest.test(str);
      },
      format: function(str, table, cell, cellIndex) {
        if (str) {
          var c = table.config, $header = c.$headerIndexed[cellIndex], format = $header.length && $header.data("dateFormat") || ts.getData($header, ts.getColumnData(table, c.headers, cellIndex), "dateFormat") || c.dateFormat;
          if ($header.length) {
            $header.data("dateFormat", format);
          }
          return ts.convertFormat(str, format) || str;
        }
        return str;
      },
      type: "numeric"
    });
    ts.regex.timeTest = /^(0?[1-9]|1[0-2]):([0-5]\d)(\s[AP]M)$|^((?:[01]\d|[2][0-4]):[0-5]\d)$/i;
    ts.regex.timeMatch = /(0?[1-9]|1[0-2]):([0-5]\d)(\s[AP]M)|((?:[01]\d|[2][0-4]):[0-5]\d)/i;
    ts.addParser({
      id: "time",
      is: function(str) {
        return ts.regex.timeTest.test(str);
      },
      format: function(str) {
        var temp, timePart = (str || "").match(ts.regex.timeMatch), orig = new Date(str), time = str && (timePart !== null ? timePart[0] : "00:00 AM"), date = time ? /* @__PURE__ */ new Date("2000/01/01 " + time.replace(ts.regex.dateReplace, "$1 $2")) : time;
        if (date instanceof Date && isFinite(date)) {
          temp = orig instanceof Date && isFinite(orig) ? orig.getTime() : 0;
          return temp ? parseFloat(date.getTime() + "." + orig.getTime()) : date.getTime();
        }
        return str;
      },
      type: "numeric"
    });
    ts.addParser({
      id: "metadata",
      is: function() {
        return false;
      },
      format: function(str, table, cell) {
        var c = table.config, p = !c.parserMetadataName ? "sortValue" : c.parserMetadataName;
        return $3(cell).metadata()[p];
      },
      type: "numeric"
    });
    ts.addWidget({
      id: "zebra",
      priority: 90,
      format: function(table, c, wo) {
        var $visibleRows, $row, count, isEven, tbodyIndex, rowIndex, len, child = new RegExp(c.cssChildRow, "i"), $tbodies = c.$tbodies.add($3(c.namespace + "_extra_table").children("tbody:not(." + c.cssInfoBlock + ")"));
        for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
          count = 0;
          $visibleRows = $tbodies.eq(tbodyIndex).children("tr:visible").not(c.selectorRemove);
          len = $visibleRows.length;
          for (rowIndex = 0; rowIndex < len; rowIndex++) {
            $row = $visibleRows.eq(rowIndex);
            if (!child.test($row[0].className)) {
              count++;
            }
            isEven = count % 2 === 0;
            $row.removeClass(wo.zebra[isEven ? 1 : 0]).addClass(wo.zebra[isEven ? 0 : 1]);
          }
        }
      },
      remove: function(table, c, wo, refreshing) {
        if (refreshing) {
          return;
        }
        var tbodyIndex, $tbody, $tbodies = c.$tbodies, toRemove = (wo.zebra || ["even", "odd"]).join(" ");
        for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
          $tbody = ts.processTbody(table, $tbodies.eq(tbodyIndex), true);
          $tbody.children().removeClass(toRemove);
          ts.processTbody(table, $tbody, false);
        }
      }
    });
  })(jQuery);

  // app/assets/js/vendor/jquery.tablesorter.widgets.js
  (function(factory) {
    if (typeof define === "function" && define.amd) {
      define(["jquery"], factory);
    } else if (typeof module === "object" && typeof module.exports === "object") {
      module.exports = factory(require_jquery());
    } else {
      factory(jQuery);
    }
  })(function(jQuery2) {
    ;
    (function($3, window2, document2) {
      "use strict";
      var ts = $3.tablesorter || {};
      $3.extend(true, ts.defaults, {
        fixedUrl: "",
        widgetOptions: {
          storage_fixedUrl: "",
          storage_group: "",
          storage_page: "",
          storage_storageType: "",
          storage_tableId: "",
          storage_useSessionStorage: ""
        }
      });
      ts.storage = function(table, key, value, options) {
        table = $3(table)[0];
        var cookieIndex, cookies, date, hasStorage = false, values = {}, c = table.config, wo = c && c.widgetOptions, debug = ts.debug(c, "storage"), storageType = (options && options.storageType || wo && wo.storage_storageType).toString().charAt(0).toLowerCase(), session = storageType ? "" : options && options.useSessionStorage || wo && wo.storage_useSessionStorage, $table = $3(table), id = options && options.id || $table.attr(options && options.group || wo && wo.storage_group || "data-table-group") || wo && wo.storage_tableId || table.id || $3(".tablesorter").index($table), url = options && options.url || $table.attr(options && options.page || wo && wo.storage_page || "data-table-page") || wo && wo.storage_fixedUrl || c && c.fixedUrl || window2.location.pathname;
        if (storageType !== "c") {
          storageType = storageType === "s" || session ? "sessionStorage" : "localStorage";
          if (storageType in window2) {
            try {
              window2[storageType].setItem("_tmptest", "temp");
              hasStorage = true;
              window2[storageType].removeItem("_tmptest");
            } catch (error) {
              console.warn(storageType + " is not supported in this browser");
            }
          }
        }
        if (debug) {
          console.log("Storage >> Using", hasStorage ? storageType : "cookies");
        }
        if ($3.parseJSON) {
          if (hasStorage) {
            values = $3.parseJSON(window2[storageType][key] || "null") || {};
          } else {
            cookies = document2.cookie.split(/[;\s|=]/);
            cookieIndex = $3.inArray(key, cookies) + 1;
            values = cookieIndex !== 0 ? $3.parseJSON(cookies[cookieIndex] || "null") || {} : {};
          }
        }
        if (typeof value !== "undefined" && window2.JSON && JSON.hasOwnProperty("stringify")) {
          if (!values[url]) {
            values[url] = {};
          }
          values[url][id] = value;
          if (hasStorage) {
            window2[storageType][key] = JSON.stringify(values);
          } else {
            date = /* @__PURE__ */ new Date();
            date.setTime(date.getTime() + 31536e6);
            document2.cookie = key + "=" + JSON.stringify(values).replace(/\"/g, '"') + "; expires=" + date.toGMTString() + "; path=/";
          }
        } else {
          return values && values[url] ? values[url][id] : "";
        }
      };
    })(jQuery2, window, document);
    ;
    (function($3) {
      "use strict";
      var ts = $3.tablesorter || {};
      ts.themes = {
        "bootstrap": {
          table: "table table-bordered table-striped",
          caption: "caption",
          // header class names
          header: "bootstrap-header",
          // give the header a gradient background (theme.bootstrap_2.css)
          sortNone: "",
          sortAsc: "",
          sortDesc: "",
          active: "",
          // applied when column is sorted
          hover: "",
          // custom css required - a defined bootstrap style may not override other classes
          // icon class names
          icons: "",
          // add 'bootstrap-icon-white' to make them white; this icon class is added to the <i> in the header
          iconSortNone: "bootstrap-icon-unsorted",
          // class name added to icon when column is not sorted
          iconSortAsc: "glyphicon glyphicon-chevron-up",
          // class name added to icon when column has ascending sort
          iconSortDesc: "glyphicon glyphicon-chevron-down",
          // class name added to icon when column has descending sort
          filterRow: "",
          // filter row class
          footerRow: "",
          footerCells: "",
          even: "",
          // even row zebra striping
          odd: ""
          // odd row zebra striping
        },
        "jui": {
          table: "ui-widget ui-widget-content ui-corner-all",
          // table classes
          caption: "ui-widget-content",
          // header class names
          header: "ui-widget-header ui-corner-all ui-state-default",
          // header classes
          sortNone: "",
          sortAsc: "",
          sortDesc: "",
          active: "ui-state-active",
          // applied when column is sorted
          hover: "ui-state-hover",
          // hover class
          // icon class names
          icons: "ui-icon",
          // icon class added to the <i> in the header
          iconSortNone: "ui-icon-carat-2-n-s ui-icon-caret-2-n-s",
          // class name added to icon when column is not sorted
          iconSortAsc: "ui-icon-carat-1-n ui-icon-caret-1-n",
          // class name added to icon when column has ascending sort
          iconSortDesc: "ui-icon-carat-1-s ui-icon-caret-1-s",
          // class name added to icon when column has descending sort
          filterRow: "",
          footerRow: "",
          footerCells: "",
          even: "ui-widget-content",
          // even row zebra striping
          odd: "ui-state-default"
          // odd row zebra striping
        }
      };
      $3.extend(ts.css, {
        wrapper: "tablesorter-wrapper"
        // ui theme & resizable
      });
      ts.addWidget({
        id: "uitheme",
        priority: 10,
        format: function(table, c, wo) {
          var i, tmp, hdr, icon, time, $header, $icon, $tfoot, $h, oldtheme, oldremove, oldIconRmv, hasOldTheme, themesAll = ts.themes, $table = c.$table.add($3(c.namespace + "_extra_table")), $headers = c.$headers.add($3(c.namespace + "_extra_headers")), theme = c.theme || "jui", themes = themesAll[theme] || {}, remove = $3.trim([themes.sortNone, themes.sortDesc, themes.sortAsc, themes.active].join(" ")), iconRmv = $3.trim([themes.iconSortNone, themes.iconSortDesc, themes.iconSortAsc].join(" ")), debug = ts.debug(c, "uitheme");
          if (debug) {
            time = /* @__PURE__ */ new Date();
          }
          if (!$table.hasClass("tablesorter-" + theme) || c.theme !== c.appliedTheme || !wo.uitheme_applied) {
            wo.uitheme_applied = true;
            oldtheme = themesAll[c.appliedTheme] || {};
            hasOldTheme = !$3.isEmptyObject(oldtheme);
            oldremove = hasOldTheme ? [oldtheme.sortNone, oldtheme.sortDesc, oldtheme.sortAsc, oldtheme.active].join(" ") : "";
            oldIconRmv = hasOldTheme ? [oldtheme.iconSortNone, oldtheme.iconSortDesc, oldtheme.iconSortAsc].join(" ") : "";
            if (hasOldTheme) {
              wo.zebra[0] = $3.trim(" " + wo.zebra[0].replace(" " + oldtheme.even, ""));
              wo.zebra[1] = $3.trim(" " + wo.zebra[1].replace(" " + oldtheme.odd, ""));
              c.$tbodies.children().removeClass([oldtheme.even, oldtheme.odd].join(" "));
            }
            if (themes.even) {
              wo.zebra[0] += " " + themes.even;
            }
            if (themes.odd) {
              wo.zebra[1] += " " + themes.odd;
            }
            $table.children("caption").removeClass(oldtheme.caption || "").addClass(themes.caption);
            $tfoot = $table.removeClass((c.appliedTheme ? "tablesorter-" + (c.appliedTheme || "") : "") + " " + (oldtheme.table || "")).addClass("tablesorter-" + theme + " " + (themes.table || "")).children("tfoot");
            c.appliedTheme = c.theme;
            if ($tfoot.length) {
              $tfoot.children("tr").removeClass(oldtheme.footerRow || "").addClass(themes.footerRow).children("th, td").removeClass(oldtheme.footerCells || "").addClass(themes.footerCells);
            }
            $headers.removeClass((hasOldTheme ? [oldtheme.header, oldtheme.hover, oldremove].join(" ") : "") || "").addClass(themes.header).not(".sorter-false").unbind("mouseenter.tsuitheme mouseleave.tsuitheme").bind("mouseenter.tsuitheme mouseleave.tsuitheme", function(event) {
              $3(this)[event.type === "mouseenter" ? "addClass" : "removeClass"](themes.hover || "");
            });
            $headers.each(function() {
              var $this = $3(this);
              if (!$this.find("." + ts.css.wrapper).length) {
                $this.wrapInner('<div class="' + ts.css.wrapper + '" style="position:relative;height:100%;width:100%"></div>');
              }
            });
            if (c.cssIcon) {
              $headers.find("." + ts.css.icon).removeClass(hasOldTheme ? [oldtheme.icons, oldIconRmv].join(" ") : "").addClass(themes.icons || "");
            }
            if (ts.hasWidget(c.table, "filter")) {
              tmp = function() {
                $table.children("thead").children("." + ts.css.filterRow).removeClass(hasOldTheme ? oldtheme.filterRow || "" : "").addClass(themes.filterRow || "");
              };
              if (wo.filter_initialized) {
                tmp();
              } else {
                $table.one("filterInit", function() {
                  tmp();
                });
              }
            }
          }
          for (i = 0; i < c.columns; i++) {
            $header = c.$headers.add($3(c.namespace + "_extra_headers")).not(".sorter-false").filter('[data-column="' + i + '"]');
            $icon = ts.css.icon ? $header.find("." + ts.css.icon) : $3();
            $h = $headers.not(".sorter-false").filter('[data-column="' + i + '"]:last');
            if ($h.length) {
              $header.removeClass(remove);
              $icon.removeClass(iconRmv);
              if ($h[0].sortDisabled) {
                $icon.removeClass(themes.icons || "");
              } else {
                hdr = themes.sortNone;
                icon = themes.iconSortNone;
                if ($h.hasClass(ts.css.sortAsc)) {
                  hdr = [themes.sortAsc, themes.active].join(" ");
                  icon = themes.iconSortAsc;
                } else if ($h.hasClass(ts.css.sortDesc)) {
                  hdr = [themes.sortDesc, themes.active].join(" ");
                  icon = themes.iconSortDesc;
                }
                $header.addClass(hdr);
                $icon.addClass(icon || "");
              }
            }
          }
          if (debug) {
            console.log("uitheme >> Applied " + theme + " theme" + ts.benchmark(time));
          }
        },
        remove: function(table, c, wo, refreshing) {
          if (!wo.uitheme_applied) {
            return;
          }
          var $table = c.$table, theme = c.appliedTheme || "jui", themes = ts.themes[theme] || ts.themes.jui, $headers = $table.children("thead").children(), remove = themes.sortNone + " " + themes.sortDesc + " " + themes.sortAsc, iconRmv = themes.iconSortNone + " " + themes.iconSortDesc + " " + themes.iconSortAsc;
          $table.removeClass("tablesorter-" + theme + " " + themes.table);
          wo.uitheme_applied = false;
          if (refreshing) {
            return;
          }
          $table.find(ts.css.header).removeClass(themes.header);
          $headers.unbind("mouseenter.tsuitheme mouseleave.tsuitheme").removeClass(themes.hover + " " + remove + " " + themes.active).filter("." + ts.css.filterRow).removeClass(themes.filterRow);
          $headers.find("." + ts.css.icon).removeClass(themes.icons + " " + iconRmv);
        }
      });
    })(jQuery2);
    ;
    (function($3) {
      "use strict";
      var ts = $3.tablesorter || {};
      ts.addWidget({
        id: "columns",
        priority: 65,
        options: {
          columns: ["primary", "secondary", "tertiary"]
        },
        format: function(table, c, wo) {
          var $tbody, tbodyIndex, $rows, rows, $row, $cells, remove, indx, $table = c.$table, $tbodies = c.$tbodies, sortList = c.sortList, len = sortList.length, css = wo && wo.columns || ["primary", "secondary", "tertiary"], last = css.length - 1;
          remove = css.join(" ");
          for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
            $tbody = ts.processTbody(table, $tbodies.eq(tbodyIndex), true);
            $rows = $tbody.children("tr");
            $rows.each(function() {
              $row = $3(this);
              if (this.style.display !== "none") {
                $cells = $row.children().removeClass(remove);
                if (sortList && sortList[0]) {
                  $cells.eq(sortList[0][0]).addClass(css[0]);
                  if (len > 1) {
                    for (indx = 1; indx < len; indx++) {
                      $cells.eq(sortList[indx][0]).addClass(css[indx] || css[last]);
                    }
                  }
                }
              }
            });
            ts.processTbody(table, $tbody, false);
          }
          rows = wo.columns_thead !== false ? ["thead tr"] : [];
          if (wo.columns_tfoot !== false) {
            rows.push("tfoot tr");
          }
          if (rows.length) {
            $rows = $table.find(rows.join(",")).children().removeClass(remove);
            if (len) {
              for (indx = 0; indx < len; indx++) {
                $rows.filter('[data-column="' + sortList[indx][0] + '"]').addClass(css[indx] || css[last]);
              }
            }
          }
        },
        remove: function(table, c, wo) {
          var tbodyIndex, $tbody, $tbodies = c.$tbodies, remove = (wo.columns || ["primary", "secondary", "tertiary"]).join(" ");
          c.$headers.removeClass(remove);
          c.$table.children("tfoot").children("tr").children("th, td").removeClass(remove);
          for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
            $tbody = ts.processTbody(table, $tbodies.eq(tbodyIndex), true);
            $tbody.children("tr").each(function() {
              $3(this).children().removeClass(remove);
            });
            ts.processTbody(table, $tbody, false);
          }
        }
      });
    })(jQuery2);
    ;
    (function($3) {
      "use strict";
      var tsf, tsfRegex, ts = $3.tablesorter || {}, tscss = ts.css, tskeyCodes = ts.keyCodes;
      $3.extend(tscss, {
        filterRow: "tablesorter-filter-row",
        filter: "tablesorter-filter",
        filterDisabled: "disabled",
        filterRowHide: "hideme"
      });
      $3.extend(tskeyCodes, {
        backSpace: 8,
        escape: 27,
        space: 32,
        left: 37,
        down: 40
      });
      ts.addWidget({
        id: "filter",
        priority: 50,
        options: {
          filter_cellFilter: "",
          // css class name added to the filter cell ( string or array )
          filter_childRows: false,
          // if true, filter includes child row content in the search
          filter_childByColumn: false,
          // ( filter_childRows must be true ) if true = search child rows by column; false = search all child row text grouped
          filter_childWithSibs: true,
          // if true, include matching child row siblings
          filter_columnAnyMatch: true,
          // if true, allows using '#:{query}' in AnyMatch searches ( column:query )
          filter_columnFilters: true,
          // if true, a filter will be added to the top of each table column
          filter_cssFilter: "",
          // css class name added to the filter row & each input in the row ( tablesorter-filter is ALWAYS added )
          filter_defaultAttrib: "data-value",
          // data attribute in the header cell that contains the default filter value
          filter_defaultFilter: {},
          // add a default column filter type '~{query}' to make fuzzy searches default; '{q1} AND {q2}' to make all searches use a logical AND.
          filter_excludeFilter: {},
          // filters to exclude, per column
          filter_external: "",
          // jQuery selector string ( or jQuery object ) of external filters
          filter_filteredRow: "filtered",
          // class added to filtered rows; define in css with "display:none" to hide the filtered-out rows
          filter_filterLabel: 'Filter "{{label}}" column by...',
          // Aria-label added to filter input/select; see #1495
          filter_formatter: null,
          // add custom filter elements to the filter row
          filter_functions: null,
          // add custom filter functions using this option
          filter_hideEmpty: true,
          // hide filter row when table is empty
          filter_hideFilters: false,
          // collapse filter row when mouse leaves the area
          filter_ignoreCase: true,
          // if true, make all searches case-insensitive
          filter_liveSearch: true,
          // if true, search column content while the user types ( with a delay )
          filter_matchType: { "input": "exact", "select": "exact" },
          // global query settings ('exact' or 'match'); overridden by "filter-match" or "filter-exact" class
          filter_onlyAvail: "filter-onlyAvail",
          // a header with a select dropdown & this class name will only show available ( visible ) options within the drop down
          filter_placeholder: { search: "", select: "" },
          // default placeholder text ( overridden by any header 'data-placeholder' setting )
          filter_reset: null,
          // jQuery selector string of an element used to reset the filters
          filter_resetOnEsc: true,
          // Reset filter input when the user presses escape - normalized across browsers
          filter_saveFilters: false,
          // Use the $.tablesorter.storage utility to save the most recent filters
          filter_searchDelay: 300,
          // typing delay in milliseconds before starting a search
          filter_searchFiltered: true,
          // allow searching through already filtered rows in special circumstances; will speed up searching in large tables if true
          filter_selectSource: null,
          // include a function to return an array of values to be added to the column filter select
          filter_selectSourceSeparator: "|",
          // filter_selectSource array text left of the separator is added to the option value, right into the option text
          filter_serversideFiltering: false,
          // if true, must perform server-side filtering b/c client-side filtering is disabled, but the ui and events will still be used.
          filter_startsWith: false,
          // if true, filter start from the beginning of the cell contents
          filter_useParsedData: false
          // filter all data using parsed content
        },
        format: function(table, c, wo) {
          if (!c.$table.hasClass("hasFilters")) {
            tsf.init(table, c, wo);
          }
        },
        remove: function(table, c, wo, refreshing) {
          var tbodyIndex, $tbody, $table = c.$table, $tbodies = c.$tbodies, events = "addRows updateCell update updateRows updateComplete appendCache filterReset filterAndSortReset filterFomatterUpdate filterEnd search stickyHeadersInit ".split(" ").join(c.namespace + "filter ");
          $table.removeClass("hasFilters").unbind(events.replace(ts.regex.spaces, " ")).find("." + tscss.filterRow).remove();
          wo.filter_initialized = false;
          if (refreshing) {
            return;
          }
          for (tbodyIndex = 0; tbodyIndex < $tbodies.length; tbodyIndex++) {
            $tbody = ts.processTbody(table, $tbodies.eq(tbodyIndex), true);
            $tbody.children().removeClass(wo.filter_filteredRow).show();
            ts.processTbody(table, $tbody, false);
          }
          if (wo.filter_reset) {
            $3(document).undelegate(wo.filter_reset, "click" + c.namespace + "filter");
          }
        }
      });
      tsf = ts.filter = {
        // regex used in filter 'check' functions - not for general use and not documented
        regex: {
          regex: /^\/((?:\\\/|[^\/])+)\/([migyu]{0,5})?$/,
          // regex to test for regex
          child: /tablesorter-childRow/,
          // child row class name; this gets updated in the script
          filtered: /filtered/,
          // filtered (hidden) row class name; updated in the script
          type: /undefined|number/,
          // check type
          exact: /(^[\"\'=]+)|([\"\'=]+$)/g,
          // exact match (allow '==')
          operators: /[<>=]/g,
          // replace operators
          query: "(q|query)",
          // replace filter queries
          wild01: /\?/g,
          // wild card match 0 or 1
          wild0More: /\*/g,
          // wild care match 0 or more
          quote: /\"/g,
          isNeg1: /(>=?\s*-\d)/,
          isNeg2: /(<=?\s*\d)/
        },
        // function( c, data ) { }
        // c = table.config
        // data.$row = jQuery object of the row currently being processed
        // data.$cells = jQuery object of all cells within the current row
        // data.filters = array of filters for all columns ( some may be undefined )
        // data.filter = filter for the current column
        // data.iFilter = same as data.filter, except lowercase ( if wo.filter_ignoreCase is true )
        // data.exact = table cell text ( or parsed data if column parser enabled; may be a number & not a string )
        // data.iExact = same as data.exact, except lowercase ( if wo.filter_ignoreCase is true; may be a number & not a string )
        // data.cache = table cell text from cache, so it has been parsed ( & in all lower case if c.ignoreCase is true )
        // data.cacheArray = An array of parsed content from each table cell in the row being processed
        // data.index = column index; table = table element ( DOM )
        // data.parsed = array ( by column ) of boolean values ( from filter_useParsedData or 'filter-parsed' class )
        types: {
          or: function(c, data, vars) {
            if ((tsfRegex.orTest.test(data.iFilter) || tsfRegex.orSplit.test(data.filter)) && // this test for regex has potential to slow down the overall search
            !tsfRegex.regex.test(data.filter)) {
              var indx, filterMatched, query, regex, data2 = $3.extend({}, data), filter = data.filter.split(tsfRegex.orSplit), iFilter = data.iFilter.split(tsfRegex.orSplit), len = filter.length;
              for (indx = 0; indx < len; indx++) {
                data2.nestedFilters = true;
                data2.filter = "" + (tsf.parseFilter(c, filter[indx], data) || "");
                data2.iFilter = "" + (tsf.parseFilter(c, iFilter[indx], data) || "");
                query = "(" + (tsf.parseFilter(c, data2.filter, data) || "") + ")";
                try {
                  regex = new RegExp(data.isMatch ? query : "^" + query + "$", c.widgetOptions.filter_ignoreCase ? "i" : "");
                  filterMatched = regex.test(data2.exact) || tsf.processTypes(c, data2, vars);
                  if (filterMatched) {
                    return filterMatched;
                  }
                } catch (error) {
                  return null;
                }
              }
              return filterMatched || false;
            }
            return null;
          },
          // Look for an AND or && operator ( logical and )
          and: function(c, data, vars) {
            if (tsfRegex.andTest.test(data.filter)) {
              var indx, filterMatched, result, query, regex, data2 = $3.extend({}, data), filter = data.filter.split(tsfRegex.andSplit), iFilter = data.iFilter.split(tsfRegex.andSplit), len = filter.length;
              for (indx = 0; indx < len; indx++) {
                data2.nestedFilters = true;
                data2.filter = "" + (tsf.parseFilter(c, filter[indx], data) || "");
                data2.iFilter = "" + (tsf.parseFilter(c, iFilter[indx], data) || "");
                query = ("(" + (tsf.parseFilter(c, data2.filter, data) || "") + ")").replace(tsfRegex.wild01, "\\S{1}").replace(tsfRegex.wild0More, "\\S*");
                try {
                  regex = new RegExp(data.isMatch ? query : "^" + query + "$", c.widgetOptions.filter_ignoreCase ? "i" : "");
                  result = regex.test(data2.exact) || tsf.processTypes(c, data2, vars);
                  if (indx === 0) {
                    filterMatched = result;
                  } else {
                    filterMatched = filterMatched && result;
                  }
                } catch (error) {
                  return null;
                }
              }
              return filterMatched || false;
            }
            return null;
          },
          // Look for regex
          regex: function(c, data) {
            if (tsfRegex.regex.test(data.filter)) {
              var matches, regex = data.filter_regexCache[data.index] || tsfRegex.regex.exec(data.filter), isRegex = regex instanceof RegExp;
              try {
                if (!isRegex) {
                  data.filter_regexCache[data.index] = regex = new RegExp(regex[1], regex[2]);
                }
                matches = regex.test(data.exact);
              } catch (error) {
                matches = false;
              }
              return matches;
            }
            return null;
          },
          // Look for operators >, >=, < or <=
          operators: function(c, data) {
            if (tsfRegex.operTest.test(data.iFilter) && data.iExact !== "") {
              var cachedValue, result, txt, table = c.table, parsed = data.parsed[data.index], query = ts.formatFloat(data.iFilter.replace(tsfRegex.operators, ""), table), parser = c.parsers[data.index] || {}, savedSearch = query;
              if (parsed || parser.type === "numeric") {
                txt = $3.trim("" + data.iFilter.replace(tsfRegex.operators, ""));
                result = tsf.parseFilter(c, txt, data, true);
                query = typeof result === "number" && result !== "" && !isNaN(result) ? result : query;
              }
              if ((parsed || parser.type === "numeric") && !isNaN(query) && typeof data.cache !== "undefined") {
                cachedValue = data.cache;
              } else {
                txt = isNaN(data.iExact) ? data.iExact.replace(ts.regex.nondigit, "") : data.iExact;
                cachedValue = ts.formatFloat(txt, table);
              }
              if (tsfRegex.gtTest.test(data.iFilter)) {
                result = tsfRegex.gteTest.test(data.iFilter) ? cachedValue >= query : cachedValue > query;
              } else if (tsfRegex.ltTest.test(data.iFilter)) {
                result = tsfRegex.lteTest.test(data.iFilter) ? cachedValue <= query : cachedValue < query;
              }
              if (!result && savedSearch === "") {
                result = true;
              }
              return result;
            }
            return null;
          },
          // Look for a not match
          notMatch: function(c, data) {
            if (tsfRegex.notTest.test(data.iFilter)) {
              var indx, txt = data.iFilter.replace("!", ""), filter = tsf.parseFilter(c, txt, data) || "";
              if (tsfRegex.exact.test(filter)) {
                filter = filter.replace(tsfRegex.exact, "");
                return filter === "" ? true : $3.trim(filter) !== data.iExact;
              } else {
                indx = data.iExact.search($3.trim(filter));
                return filter === "" ? true : (
                  // return true if not found
                  data.anyMatch ? indx < 0 : (
                    // return false if found
                    !(c.widgetOptions.filter_startsWith ? indx === 0 : indx >= 0)
                  )
                );
              }
            }
            return null;
          },
          // Look for quotes or equals to get an exact match; ignore type since iExact could be numeric
          exact: function(c, data) {
            if (tsfRegex.exact.test(data.iFilter)) {
              var txt = data.iFilter.replace(tsfRegex.exact, ""), filter = tsf.parseFilter(c, txt, data) || "";
              return data.anyMatch ? $3.inArray(filter, data.rowArray) >= 0 : filter == data.iExact;
            }
            return null;
          },
          // Look for a range ( using ' to ' or ' - ' ) - see issue #166; thanks matzhu!
          range: function(c, data) {
            if (tsfRegex.toTest.test(data.iFilter)) {
              var result, tmp, range1, range2, table = c.table, index = data.index, parsed = data.parsed[index], query = data.iFilter.split(tsfRegex.toSplit);
              tmp = query[0].replace(ts.regex.nondigit, "") || "";
              range1 = ts.formatFloat(tsf.parseFilter(c, tmp, data), table);
              tmp = query[1].replace(ts.regex.nondigit, "") || "";
              range2 = ts.formatFloat(tsf.parseFilter(c, tmp, data), table);
              if (parsed || c.parsers[index].type === "numeric") {
                result = c.parsers[index].format("" + query[0], table, c.$headers.eq(index), index);
                range1 = result !== "" && !isNaN(result) ? result : range1;
                result = c.parsers[index].format("" + query[1], table, c.$headers.eq(index), index);
                range2 = result !== "" && !isNaN(result) ? result : range2;
              }
              if ((parsed || c.parsers[index].type === "numeric") && !isNaN(range1) && !isNaN(range2)) {
                result = data.cache;
              } else {
                tmp = isNaN(data.iExact) ? data.iExact.replace(ts.regex.nondigit, "") : data.iExact;
                result = ts.formatFloat(tmp, table);
              }
              if (range1 > range2) {
                tmp = range1;
                range1 = range2;
                range2 = tmp;
              }
              return result >= range1 && result <= range2 || (range1 === "" || range2 === "");
            }
            return null;
          },
          // Look for wild card: ? = single, * = multiple, or | = logical OR
          wild: function(c, data) {
            if (tsfRegex.wildOrTest.test(data.iFilter)) {
              var query = "" + (tsf.parseFilter(c, data.iFilter, data) || "");
              if (!tsfRegex.wildTest.test(query) && data.nestedFilters) {
                query = data.isMatch ? query : "^(" + query + ")$";
              }
              try {
                return new RegExp(
                  query.replace(tsfRegex.wild01, "\\S{1}").replace(tsfRegex.wild0More, "\\S*"),
                  c.widgetOptions.filter_ignoreCase ? "i" : ""
                ).test(data.exact);
              } catch (error) {
                return null;
              }
            }
            return null;
          },
          // fuzzy text search; modified from https://github.com/mattyork/fuzzy ( MIT license )
          fuzzy: function(c, data) {
            if (tsfRegex.fuzzyTest.test(data.iFilter)) {
              var indx, patternIndx = 0, len = data.iExact.length, txt = data.iFilter.slice(1), pattern = tsf.parseFilter(c, txt, data) || "";
              for (indx = 0; indx < len; indx++) {
                if (data.iExact[indx] === pattern[patternIndx]) {
                  patternIndx += 1;
                }
              }
              return patternIndx === pattern.length;
            }
            return null;
          }
        },
        init: function(table) {
          ts.language = $3.extend(true, {}, {
            to: "to",
            or: "or",
            and: "and"
          }, ts.language);
          var options, string, txt, $header, column, val, fxn, noSelect, c = table.config, wo = c.widgetOptions, processStr = function(prefix, str, suffix) {
            str = str.trim();
            return str === "" ? "" : (prefix || "") + str + (suffix || "");
          };
          c.$table.addClass("hasFilters");
          c.lastSearch = [];
          wo.filter_searchTimer = null;
          wo.filter_initTimer = null;
          wo.filter_formatterCount = 0;
          wo.filter_formatterInit = [];
          wo.filter_anyColumnSelector = '[data-column="all"],[data-column="any"]';
          wo.filter_multipleColumnSelector = '[data-column*="-"],[data-column*=","]';
          val = "\\{" + tsfRegex.query + "\\}";
          $3.extend(tsfRegex, {
            child: new RegExp(c.cssChildRow),
            filtered: new RegExp(wo.filter_filteredRow),
            alreadyFiltered: new RegExp("(\\s+(-" + processStr("|", ts.language.or) + processStr("|", ts.language.to) + ")\\s+)", "i"),
            toTest: new RegExp("\\s+(-" + processStr("|", ts.language.to) + ")\\s+", "i"),
            toSplit: new RegExp("(?:\\s+(?:-" + processStr("|", ts.language.to) + ")\\s+)", "gi"),
            andTest: new RegExp("\\s+(" + processStr("", ts.language.and, "|") + "&&)\\s+", "i"),
            andSplit: new RegExp("(?:\\s+(?:" + processStr("", ts.language.and, "|") + "&&)\\s+)", "gi"),
            orTest: new RegExp("(\\|" + processStr("|\\s+", ts.language.or, "\\s+") + ")", "i"),
            orSplit: new RegExp("(?:\\|" + processStr("|\\s+(?:", ts.language.or, ")\\s+") + ")", "gi"),
            iQuery: new RegExp(val, "i"),
            igQuery: new RegExp(val, "ig"),
            operTest: /^[<>]=?/,
            gtTest: />/,
            gteTest: />=/,
            ltTest: /</,
            lteTest: /<=/,
            notTest: /^\!/,
            wildOrTest: /[\?\*\|]/,
            wildTest: /\?\*/,
            fuzzyTest: /^~/,
            exactTest: /[=\"\|!]/
          });
          val = c.$headers.filter(".filter-false, .parser-false").length;
          if (wo.filter_columnFilters !== false && val !== c.$headers.length) {
            tsf.buildRow(table, c, wo);
          }
          txt = "addRows updateCell update updateRows updateComplete appendCache filterReset " + "filterAndSortReset filterResetSaved filterEnd search ".split(" ").join(c.namespace + "filter ");
          c.$table.bind(txt, function(event, filter) {
            val = wo.filter_hideEmpty && $3.isEmptyObject(c.cache) && !(c.delayInit && event.type === "appendCache");
            c.$table.find("." + tscss.filterRow).toggleClass(wo.filter_filteredRow, val);
            if (!/(search|filter)/.test(event.type)) {
              event.stopPropagation();
              tsf.buildDefault(table, true);
            }
            if (event.type === "filterReset" || event.type === "filterAndSortReset") {
              c.$table.find("." + tscss.filter).add(wo.filter_$externalFilters).val("");
              if (event.type === "filterAndSortReset") {
                ts.sortReset(this.config, function() {
                  tsf.searching(table, []);
                });
              } else {
                tsf.searching(table, []);
              }
            } else if (event.type === "filterResetSaved") {
              ts.storage(table, "tablesorter-filters", "");
            } else if (event.type === "filterEnd") {
              tsf.buildDefault(table, true);
            } else {
              filter = event.type === "search" ? filter : event.type === "updateComplete" ? c.$table.data("lastSearch") : "";
              if (/(update|add)/.test(event.type) && event.type !== "updateComplete") {
                c.lastCombinedFilter = null;
                c.lastSearch = [];
                setTimeout(function() {
                  c.$table.triggerHandler("filterFomatterUpdate");
                }, 100);
              }
              tsf.searching(table, filter, true);
            }
            return false;
          });
          if (wo.filter_reset) {
            if (wo.filter_reset instanceof $3) {
              wo.filter_reset.click(function() {
                c.$table.triggerHandler("filterReset");
              });
            } else if ($3(wo.filter_reset).length) {
              $3(document).undelegate(wo.filter_reset, "click" + c.namespace + "filter").delegate(wo.filter_reset, "click" + c.namespace + "filter", function() {
                c.$table.triggerHandler("filterReset");
              });
            }
          }
          if (wo.filter_functions) {
            for (column = 0; column < c.columns; column++) {
              fxn = ts.getColumnData(table, wo.filter_functions, column);
              if (fxn) {
                $header = c.$headerIndexed[column].removeClass("filter-select");
                noSelect = !($header.hasClass("filter-false") || $header.hasClass("parser-false"));
                options = "";
                if (fxn === true && noSelect) {
                  tsf.buildSelect(table, column);
                } else if (typeof fxn === "object" && noSelect) {
                  for (string in fxn) {
                    if (typeof string === "string") {
                      options += options === "" ? '<option value="">' + ($header.data("placeholder") || $header.attr("data-placeholder") || wo.filter_placeholder.select || "") + "</option>" : "";
                      val = string;
                      txt = string;
                      if (string.indexOf(wo.filter_selectSourceSeparator) >= 0) {
                        val = string.split(wo.filter_selectSourceSeparator);
                        txt = val[1];
                        val = val[0];
                      }
                      options += "<option " + (txt === val ? "" : 'data-function-name="' + string + '" ') + 'value="' + val + '">' + txt + "</option>";
                    }
                  }
                  c.$table.find("thead").find("select." + tscss.filter + '[data-column="' + column + '"]').append(options);
                  txt = wo.filter_selectSource;
                  fxn = typeof txt === "function" ? true : ts.getColumnData(table, txt, column);
                  if (fxn) {
                    tsf.buildSelect(c.table, column, "", true, $header.hasClass(wo.filter_onlyAvail));
                  }
                }
              }
            }
          }
          tsf.buildDefault(table, true);
          tsf.bindSearch(table, c.$table.find("." + tscss.filter), true);
          if (wo.filter_external) {
            tsf.bindSearch(table, wo.filter_external);
          }
          if (wo.filter_hideFilters) {
            tsf.hideFilters(c);
          }
          if (c.showProcessing) {
            txt = "filterStart filterEnd ".split(" ").join(c.namespace + "filter-sp ");
            c.$table.unbind(txt.replace(ts.regex.spaces, " ")).bind(txt, function(event, columns) {
              $header = columns ? c.$table.find("." + tscss.header).filter("[data-column]").filter(function() {
                return columns[$3(this).data("column")] !== "";
              }) : "";
              ts.isProcessing(table, event.type === "filterStart", columns ? $header : "");
            });
          }
          c.filteredRows = c.totalRows;
          txt = "tablesorter-initialized pagerBeforeInitialized ".split(" ").join(c.namespace + "filter ");
          c.$table.unbind(txt.replace(ts.regex.spaces, " ")).bind(txt, function() {
            tsf.completeInit(this);
          });
          if (c.pager && c.pager.initialized && !wo.filter_initialized) {
            c.$table.triggerHandler("filterFomatterUpdate");
            setTimeout(function() {
              tsf.filterInitComplete(c);
            }, 100);
          } else if (!wo.filter_initialized) {
            tsf.completeInit(table);
          }
        },
        completeInit: function(table) {
          var c = table.config, wo = c.widgetOptions, filters = tsf.setDefaults(table, c, wo) || [];
          if (filters.length) {
            if (!(c.delayInit && filters.join("") === "")) {
              ts.setFilters(table, filters, true);
            }
          }
          c.$table.triggerHandler("filterFomatterUpdate");
          setTimeout(function() {
            if (!wo.filter_initialized) {
              tsf.filterInitComplete(c);
            }
          }, 100);
        },
        // $cell parameter, but not the config, is passed to the filter_formatters,
        // so we have to work with it instead
        formatterUpdated: function($cell, column) {
          var $table = $cell && $cell.closest("table");
          var config = $table.length && $table[0].config, wo = config && config.widgetOptions;
          if (wo && !wo.filter_initialized) {
            wo.filter_formatterInit[column] = 1;
          }
        },
        filterInitComplete: function(c) {
          var indx, len, wo = c.widgetOptions, count = 0, completed = function() {
            wo.filter_initialized = true;
            c.lastSearch = c.$table.data("lastSearch");
            c.$table.triggerHandler("filterInit", c);
            tsf.findRows(c.table, c.lastSearch || []);
            if (ts.debug(c, "filter")) {
              console.log("Filter >> Widget initialized");
            }
          };
          if ($3.isEmptyObject(wo.filter_formatter)) {
            completed();
          } else {
            len = wo.filter_formatterInit.length;
            for (indx = 0; indx < len; indx++) {
              if (wo.filter_formatterInit[indx] === 1) {
                count++;
              }
            }
            clearTimeout(wo.filter_initTimer);
            if (!wo.filter_initialized && count === wo.filter_formatterCount) {
              completed();
            } else if (!wo.filter_initialized) {
              wo.filter_initTimer = setTimeout(function() {
                completed();
              }, 500);
            }
          }
        },
        // encode or decode filters for storage; see #1026
        processFilters: function(filters, encode) {
          var indx, result = [], mode = encode ? encodeURIComponent : decodeURIComponent, len = filters.length;
          for (indx = 0; indx < len; indx++) {
            if (filters[indx]) {
              result[indx] = mode(filters[indx]);
            }
          }
          return result;
        },
        setDefaults: function(table, c, wo) {
          var isArray, saved, indx, col, $filters, filters = ts.getFilters(table) || [];
          if (wo.filter_saveFilters && ts.storage) {
            saved = ts.storage(table, "tablesorter-filters") || [];
            isArray = $3.isArray(saved);
            if (!(isArray && saved.join("") === "" || !isArray)) {
              filters = tsf.processFilters(saved);
            }
          }
          if (filters.join("") === "") {
            $filters = c.$headers.add(wo.filter_$externalFilters).filter("[" + wo.filter_defaultAttrib + "]");
            for (indx = 0; indx <= c.columns; indx++) {
              col = indx === c.columns ? "all" : indx;
              filters[indx] = $filters.filter('[data-column="' + col + '"]').attr(wo.filter_defaultAttrib) || filters[indx] || "";
            }
          }
          c.$table.data("lastSearch", filters);
          return filters;
        },
        parseFilter: function(c, filter, data, parsed) {
          return parsed || data.parsed[data.index] ? c.parsers[data.index].format(filter, c.table, [], data.index) : filter;
        },
        buildRow: function(table, c, wo) {
          var $filter, col, column, $header, makeSelect, disabled, name, ffxn, tmp, cellFilter = wo.filter_cellFilter, columns = c.columns, arry = $3.isArray(cellFilter), buildFilter = '<tr role="search" class="' + tscss.filterRow + " " + c.cssIgnoreRow + '">';
          for (column = 0; column < columns; column++) {
            if (c.$headerIndexed[column].length) {
              tmp = c.$headerIndexed[column] && c.$headerIndexed[column][0].colSpan || 0;
              if (tmp > 1) {
                buildFilter += '<td data-column="' + column + "-" + (column + tmp - 1) + '" colspan="' + tmp + '"';
              } else {
                buildFilter += '<td data-column="' + column + '"';
              }
              if (arry) {
                buildFilter += cellFilter[column] ? ' class="' + cellFilter[column] + '"' : "";
              } else {
                buildFilter += cellFilter !== "" ? ' class="' + cellFilter + '"' : "";
              }
              buildFilter += "></td>";
            }
          }
          c.$filters = $3(buildFilter += "</tr>").appendTo(c.$table.children("thead").eq(0)).children("td");
          for (column = 0; column < columns; column++) {
            disabled = false;
            $header = c.$headerIndexed[column];
            if ($header && $header.length) {
              $filter = tsf.getColumnElm(c, c.$filters, column);
              ffxn = ts.getColumnData(table, wo.filter_functions, column);
              makeSelect = wo.filter_functions && ffxn && typeof ffxn !== "function" || $header.hasClass("filter-select");
              col = ts.getColumnData(table, c.headers, column);
              disabled = ts.getData($header[0], col, "filter") === "false" || ts.getData($header[0], col, "parser") === "false";
              if (makeSelect) {
                buildFilter = $3("<select>").appendTo($filter);
              } else {
                ffxn = ts.getColumnData(table, wo.filter_formatter, column);
                if (ffxn) {
                  wo.filter_formatterCount++;
                  buildFilter = ffxn($filter, column);
                  if (buildFilter && buildFilter.length === 0) {
                    buildFilter = $filter.children("input");
                  }
                  if (buildFilter && (buildFilter.parent().length === 0 || buildFilter.parent().length && buildFilter.parent()[0] !== $filter[0])) {
                    $filter.append(buildFilter);
                  }
                } else {
                  buildFilter = $3('<input type="search">').appendTo($filter);
                }
                if (buildFilter) {
                  tmp = $header.data("placeholder") || $header.attr("data-placeholder") || wo.filter_placeholder.search || "";
                  buildFilter.attr("placeholder", tmp);
                }
              }
              if (buildFilter) {
                name = ($3.isArray(wo.filter_cssFilter) ? typeof wo.filter_cssFilter[column] !== "undefined" ? wo.filter_cssFilter[column] || "" : "" : wo.filter_cssFilter) || "";
                buildFilter.addClass(tscss.filter + " " + name);
                name = wo.filter_filterLabel;
                tmp = name.match(/{{([^}]+?)}}/g);
                if (!tmp) {
                  tmp = ["{{label}}"];
                }
                $3.each(tmp, function(indx, attr) {
                  var regex = new RegExp(attr, "g"), data = $header.attr("data-" + attr.replace(/{{|}}/g, "")), text = typeof data === "undefined" ? $header.text() : data;
                  name = name.replace(regex, $3.trim(text));
                });
                buildFilter.attr({
                  "data-column": $filter.attr("data-column"),
                  "aria-label": name
                });
                if (disabled) {
                  buildFilter.attr("placeholder", "").addClass(tscss.filterDisabled)[0].disabled = true;
                }
              }
            }
          }
        },
        bindSearch: function(table, $el, internal) {
          table = $3(table)[0];
          $el = $3($el);
          if (!$el.length) {
            return;
          }
          var tmp, c = table.config, wo = c.widgetOptions, namespace = c.namespace + "filter", $ext = wo.filter_$externalFilters;
          if (internal !== true) {
            tmp = wo.filter_anyColumnSelector + "," + wo.filter_multipleColumnSelector;
            wo.filter_$anyMatch = $el.filter(tmp);
            if ($ext && $ext.length) {
              wo.filter_$externalFilters = wo.filter_$externalFilters.add($el);
            } else {
              wo.filter_$externalFilters = $el;
            }
            ts.setFilters(table, c.$table.data("lastSearch") || [], internal === false);
          }
          tmp = "keypress keyup keydown search change input ".split(" ").join(namespace + " ");
          $el.attr("data-lastSearchTime", (/* @__PURE__ */ new Date()).getTime()).unbind(tmp.replace(ts.regex.spaces, " ")).bind("keydown" + namespace, function(event) {
            if (event.which === tskeyCodes.escape && !table.config.widgetOptions.filter_resetOnEsc) {
              return false;
            }
          }).bind("keyup" + namespace, function(event) {
            wo = table.config.widgetOptions;
            var column = parseInt($3(this).attr("data-column"), 10), liveSearch = typeof wo.filter_liveSearch === "boolean" ? wo.filter_liveSearch : ts.getColumnData(table, wo.filter_liveSearch, column);
            if (typeof liveSearch === "undefined") {
              liveSearch = wo.filter_liveSearch.fallback || false;
            }
            $3(this).attr("data-lastSearchTime", (/* @__PURE__ */ new Date()).getTime());
            if (event.which === tskeyCodes.escape) {
              this.value = wo.filter_resetOnEsc ? "" : c.lastSearch[column];
            } else if (this.value !== "" && // liveSearch can contain a min value length; ignore arrow and meta keys, but allow backspace
            (typeof liveSearch === "number" && this.value.length < liveSearch || // let return & backspace continue on, but ignore arrows & non-valid characters
            event.which !== tskeyCodes.enter && event.which !== tskeyCodes.backSpace && (event.which < tskeyCodes.space || event.which >= tskeyCodes.left && event.which <= tskeyCodes.down))) {
              return;
            } else if (liveSearch === false) {
              if (this.value !== "" && event.which !== tskeyCodes.enter) {
                return;
              }
            }
            tsf.searching(table, true, true, column);
          }).bind("search change keypress input blur ".split(" ").join(namespace + " "), function(event) {
            var column = parseInt($3(this).attr("data-column"), 10), eventType = event.type, liveSearch = typeof wo.filter_liveSearch === "boolean" ? wo.filter_liveSearch : ts.getColumnData(table, wo.filter_liveSearch, column);
            if (table.config.widgetOptions.filter_initialized && // immediate search if user presses enter
            (event.which === tskeyCodes.enter || // immediate search if a "search" or "blur" is triggered on the input
            (eventType === "search" || eventType === "blur") || // change & input events must be ignored if liveSearch !== true
            (eventType === "change" || eventType === "input") && // prevent search if liveSearch is a number
            (liveSearch === true || liveSearch !== true && event.target.nodeName !== "INPUT") && // don't allow 'change' or 'input' event to process if the input value
            // is the same - fixes #685
            this.value !== c.lastSearch[column])) {
              event.preventDefault();
              $3(this).attr("data-lastSearchTime", (/* @__PURE__ */ new Date()).getTime());
              tsf.searching(table, eventType !== "keypress" || event.which === tskeyCodes.enter, true, column);
            }
          });
        },
        searching: function(table, filter, skipFirst, column) {
          var liveSearch, wo = table.config.widgetOptions;
          if (typeof column === "undefined") {
            liveSearch = false;
          } else {
            liveSearch = typeof wo.filter_liveSearch === "boolean" ? wo.filter_liveSearch : (
              // get column setting, or set to fallback value, or default to false
              ts.getColumnData(table, wo.filter_liveSearch, column)
            );
            if (typeof liveSearch === "undefined") {
              liveSearch = wo.filter_liveSearch.fallback || false;
            }
          }
          clearTimeout(wo.filter_searchTimer);
          if (typeof filter === "undefined" || filter === true) {
            wo.filter_searchTimer = setTimeout(function() {
              tsf.checkFilters(table, filter, skipFirst);
            }, liveSearch ? wo.filter_searchDelay : 10);
          } else {
            tsf.checkFilters(table, filter, skipFirst);
          }
        },
        equalFilters: function(c, filter1, filter2) {
          var indx, f1 = [], f2 = [], len = c.columns + 1;
          filter1 = $3.isArray(filter1) ? filter1 : [];
          filter2 = $3.isArray(filter2) ? filter2 : [];
          for (indx = 0; indx < len; indx++) {
            f1[indx] = filter1[indx] || "";
            f2[indx] = filter2[indx] || "";
          }
          return f1.join(",") === f2.join(",");
        },
        checkFilters: function(table, filter, skipFirst) {
          var c = table.config, wo = c.widgetOptions, filterArray = $3.isArray(filter), filters = filterArray ? filter : ts.getFilters(table, true), currentFilters = filters || [];
          if ($3.isEmptyObject(c.cache)) {
            if (c.delayInit && (!c.pager || c.pager && c.pager.initialized)) {
              ts.updateCache(c, function() {
                tsf.checkFilters(table, false, skipFirst);
              });
            }
            return;
          }
          if (filterArray) {
            ts.setFilters(table, filters, false, skipFirst !== true);
            if (!wo.filter_initialized) {
              c.lastSearch = [];
              c.lastCombinedFilter = "";
            }
          }
          if (wo.filter_hideFilters) {
            c.$table.find("." + tscss.filterRow).triggerHandler(tsf.hideFiltersCheck(c) ? "mouseleave" : "mouseenter");
          }
          if (tsf.equalFilters(c, c.lastSearch, currentFilters)) {
            if (filter !== false) {
              return;
            } else {
              c.lastCombinedFilter = "";
              c.lastSearch = [];
            }
          }
          filters = filters || [];
          filters = Array.prototype.map ? filters.map(String) : (
            // for IE8 & older browsers - maybe not the best method
            filters.join("\uFFFD").split("\uFFFD")
          );
          if (wo.filter_initialized) {
            c.$table.triggerHandler("filterStart", [filters]);
          }
          if (c.showProcessing) {
            setTimeout(function() {
              tsf.findRows(table, filters, currentFilters);
              return false;
            }, 30);
          } else {
            tsf.findRows(table, filters, currentFilters);
            return false;
          }
        },
        hideFiltersCheck: function(c) {
          if (typeof c.widgetOptions.filter_hideFilters === "function") {
            var val = c.widgetOptions.filter_hideFilters(c);
            if (typeof val === "boolean") {
              return val;
            }
          }
          return ts.getFilters(c.$table).join("") === "";
        },
        hideFilters: function(c, $table) {
          var timer;
          ($table || c.$table).find("." + tscss.filterRow).addClass(tscss.filterRowHide).bind("mouseenter mouseleave", function(e) {
            var event = e, $row = $3(this);
            clearTimeout(timer);
            timer = setTimeout(function() {
              if (/enter|over/.test(event.type)) {
                $row.removeClass(tscss.filterRowHide);
              } else {
                if ($3(document.activeElement).closest("tr")[0] !== $row[0]) {
                  $row.toggleClass(tscss.filterRowHide, tsf.hideFiltersCheck(c));
                }
              }
            }, 200);
          }).find("input, select").bind("focus blur", function(e) {
            var event = e, $row = $3(this).closest("tr");
            clearTimeout(timer);
            timer = setTimeout(function() {
              clearTimeout(timer);
              $row.toggleClass(tscss.filterRowHide, tsf.hideFiltersCheck(c) && event.type !== "focus");
            }, 200);
          });
        },
        defaultFilter: function(filter, mask) {
          if (filter === "") {
            return filter;
          }
          var regex = tsfRegex.iQuery, maskLen = mask.match(tsfRegex.igQuery).length, query = maskLen > 1 ? $3.trim(filter).split(/\s/) : [$3.trim(filter)], len = query.length - 1, indx = 0, val = mask;
          if (len < 1 && maskLen > 1) {
            query[1] = query[0];
          }
          while (regex.test(val)) {
            val = val.replace(regex, query[indx++] || "");
            if (regex.test(val) && indx < len && (query[indx] || "") !== "") {
              val = mask.replace(regex, val);
            }
          }
          return val;
        },
        getLatestSearch: function($input) {
          if ($input) {
            return $input.sort(function(a, b) {
              return $3(b).attr("data-lastSearchTime") - $3(a).attr("data-lastSearchTime");
            });
          }
          return $input || $3();
        },
        findRange: function(c, val, ignoreRanges) {
          var temp, ranges, range, start, end, singles, i, indx, len, columns = [];
          if (/^[0-9]+$/.test(val)) {
            return [parseInt(val, 10)];
          }
          if (!ignoreRanges && /-/.test(val)) {
            ranges = val.match(/(\d+)\s*-\s*(\d+)/g);
            len = ranges ? ranges.length : 0;
            for (indx = 0; indx < len; indx++) {
              range = ranges[indx].split(/\s*-\s*/);
              start = parseInt(range[0], 10) || 0;
              end = parseInt(range[1], 10) || c.columns - 1;
              if (start > end) {
                temp = start;
                start = end;
                end = temp;
              }
              if (end >= c.columns) {
                end = c.columns - 1;
              }
              for (; start <= end; start++) {
                columns[columns.length] = start;
              }
              val = val.replace(ranges[indx], "");
            }
          }
          if (!ignoreRanges && /,/.test(val)) {
            singles = val.split(/\s*,\s*/);
            len = singles.length;
            for (i = 0; i < len; i++) {
              if (singles[i] !== "") {
                indx = parseInt(singles[i], 10);
                if (indx < c.columns) {
                  columns[columns.length] = indx;
                }
              }
            }
          }
          if (!columns.length) {
            for (indx = 0; indx < c.columns; indx++) {
              columns[columns.length] = indx;
            }
          }
          return columns;
        },
        getColumnElm: function(c, $elements, column) {
          return $elements.filter(function() {
            var cols = tsf.findRange(c, $3(this).attr("data-column"));
            return $3.inArray(column, cols) > -1;
          });
        },
        multipleColumns: function(c, $input) {
          var wo = c.widgetOptions, targets = wo.filter_initialized || !$input.filter(wo.filter_anyColumnSelector).length, val = $3.trim(tsf.getLatestSearch($input).attr("data-column") || "");
          return tsf.findRange(c, val, !targets);
        },
        processTypes: function(c, data, vars) {
          var ffxn, filterMatched = null, matches = null;
          for (ffxn in tsf.types) {
            if ($3.inArray(ffxn, vars.excludeMatch) < 0 && matches === null) {
              matches = tsf.types[ffxn](c, data, vars);
              if (matches !== null) {
                data.matchedOn = ffxn;
                filterMatched = matches;
              }
            }
          }
          return filterMatched;
        },
        matchType: function(c, columnIndex) {
          var isMatch, wo = c.widgetOptions, $el = c.$headerIndexed[columnIndex];
          if ($el.hasClass("filter-exact")) {
            isMatch = false;
          } else if ($el.hasClass("filter-match")) {
            isMatch = true;
          } else {
            if (wo.filter_columnFilters) {
              $el = c.$filters.find("." + tscss.filter).add(wo.filter_$externalFilters).filter('[data-column="' + columnIndex + '"]');
            } else if (wo.filter_$externalFilters) {
              $el = wo.filter_$externalFilters.filter('[data-column="' + columnIndex + '"]');
            }
            isMatch = $el.length ? c.widgetOptions.filter_matchType[($el[0].nodeName || "").toLowerCase()] === "match" : (
              // default to exact, if no inputs found
              false
            );
          }
          return isMatch;
        },
        processRow: function(c, data, vars) {
          var result, filterMatched, fxn, ffxn, txt, wo = c.widgetOptions, showRow = true, hasAnyMatchInput = wo.filter_$anyMatch && wo.filter_$anyMatch.length, columnIndex = wo.filter_$anyMatch && wo.filter_$anyMatch.length ? (
            // look for multiple columns '1-3,4-6,8'
            tsf.multipleColumns(c, wo.filter_$anyMatch)
          ) : [];
          data.$cells = data.$row.children();
          data.matchedOn = null;
          if (data.anyMatchFlag && columnIndex.length > 1 || data.anyMatchFilter && !hasAnyMatchInput) {
            data.anyMatch = true;
            data.isMatch = true;
            data.rowArray = data.$cells.map(function(i) {
              if ($3.inArray(i, columnIndex) > -1 || data.anyMatchFilter && !hasAnyMatchInput) {
                if (data.parsed[i]) {
                  txt = data.cacheArray[i];
                } else {
                  txt = data.rawArray[i];
                  txt = $3.trim(wo.filter_ignoreCase ? txt.toLowerCase() : txt);
                  if (c.sortLocaleCompare) {
                    txt = ts.replaceAccents(txt);
                  }
                }
                return txt;
              }
            }).get();
            data.filter = data.anyMatchFilter;
            data.iFilter = data.iAnyMatchFilter;
            data.exact = data.rowArray.join(" ");
            data.iExact = wo.filter_ignoreCase ? data.exact.toLowerCase() : data.exact;
            data.cache = data.cacheArray.slice(0, -1).join(" ");
            vars.excludeMatch = vars.noAnyMatch;
            filterMatched = tsf.processTypes(c, data, vars);
            if (filterMatched !== null) {
              showRow = filterMatched;
            } else {
              if (wo.filter_startsWith) {
                showRow = false;
                columnIndex = Math.min(c.columns, data.rowArray.length);
                while (!showRow && columnIndex > 0) {
                  columnIndex--;
                  showRow = showRow || data.rowArray[columnIndex].indexOf(data.iFilter) === 0;
                }
              } else {
                showRow = (data.iExact + data.childRowText).indexOf(data.iFilter) >= 0;
              }
            }
            data.anyMatch = false;
            if (data.filters.join("") === data.filter) {
              return showRow;
            }
          }
          for (columnIndex = 0; columnIndex < c.columns; columnIndex++) {
            data.filter = data.filters[columnIndex];
            data.index = columnIndex;
            vars.excludeMatch = vars.excludeFilter[columnIndex];
            if (data.filter) {
              data.cache = data.cacheArray[columnIndex];
              result = data.parsed[columnIndex] ? data.cache : data.rawArray[columnIndex] || "";
              data.exact = c.sortLocaleCompare ? ts.replaceAccents(result) : result;
              data.iExact = !tsfRegex.type.test(typeof data.exact) && wo.filter_ignoreCase ? data.exact.toLowerCase() : data.exact;
              data.isMatch = tsf.matchType(c, columnIndex);
              result = showRow;
              ffxn = wo.filter_columnFilters ? c.$filters.add(wo.filter_$externalFilters).filter('[data-column="' + columnIndex + '"]').find("select option:selected").attr("data-function-name") || "" : "";
              if (c.sortLocaleCompare) {
                data.filter = ts.replaceAccents(data.filter);
              }
              if (wo.filter_defaultFilter && tsfRegex.iQuery.test(vars.defaultColFilter[columnIndex])) {
                data.filter = tsf.defaultFilter(data.filter, vars.defaultColFilter[columnIndex]);
              }
              data.iFilter = wo.filter_ignoreCase ? (data.filter || "").toLowerCase() : data.filter;
              fxn = vars.functions[columnIndex];
              filterMatched = null;
              if (fxn) {
                if (typeof fxn === "function") {
                  filterMatched = fxn(data.exact, data.cache, data.filter, columnIndex, data.$row, c, data);
                } else if (typeof fxn[ffxn || data.filter] === "function") {
                  txt = ffxn || data.filter;
                  filterMatched = fxn[txt](data.exact, data.cache, data.filter, columnIndex, data.$row, c, data);
                }
              }
              if (filterMatched === null) {
                filterMatched = tsf.processTypes(c, data, vars);
                txt = fxn === true && (data.matchedOn === "and" || data.matchedOn === "or");
                if (filterMatched !== null && !txt) {
                  result = filterMatched;
                } else {
                  if (fxn === true) {
                    result = data.isMatch ? (
                      // data.iExact may be a number
                      ("" + data.iExact).search(data.iFilter) >= 0
                    ) : data.filter === data.exact;
                  } else {
                    txt = (data.iExact + data.childRowText).indexOf(tsf.parseFilter(c, data.iFilter, data));
                    result = !wo.filter_startsWith && txt >= 0 || wo.filter_startsWith && txt === 0;
                  }
                }
              } else {
                result = filterMatched;
              }
              showRow = result ? showRow : false;
            }
          }
          return showRow;
        },
        findRows: function(table, filters, currentFilters) {
          if (tsf.equalFilters(table.config, table.config.lastSearch, currentFilters) || !table.config.widgetOptions.filter_initialized) {
            return;
          }
          var len, norm_rows, rowData, $rows, $row, rowIndex, tbodyIndex, $tbody, columnIndex, isChild, childRow, lastSearch, showRow, showParent, time, val, indx, notFiltered, searchFiltered, query, injected, res, id, txt, storedFilters = $3.extend([], filters), c = table.config, wo = c.widgetOptions, debug = ts.debug(c, "filter"), data = {
            anyMatch: false,
            filters,
            // regex filter type cache
            filter_regexCache: []
          }, vars = {
            // anyMatch really screws up with these types of filters
            noAnyMatch: ["range", "operators"],
            // cache filter variables that use ts.getColumnData in the main loop
            functions: [],
            excludeFilter: [],
            defaultColFilter: [],
            defaultAnyFilter: ts.getColumnData(table, wo.filter_defaultFilter, c.columns, true) || ""
          };
          data.parsed = [];
          for (columnIndex = 0; columnIndex < c.columns; columnIndex++) {
            data.parsed[columnIndex] = wo.filter_useParsedData || // parser has a "parsed" parameter
            (c.parsers && c.parsers[columnIndex] && c.parsers[columnIndex].parsed || // getData may not return 'parsed' if other 'filter-' class names exist
            // ( e.g. <th class="filter-select filter-parsed"> )
            ts.getData && ts.getData(
              c.$headerIndexed[columnIndex],
              ts.getColumnData(table, c.headers, columnIndex),
              "filter"
            ) === "parsed" || c.$headerIndexed[columnIndex].hasClass("filter-parsed"));
            vars.functions[columnIndex] = ts.getColumnData(table, wo.filter_functions, columnIndex) || c.$headerIndexed[columnIndex].hasClass("filter-select");
            vars.defaultColFilter[columnIndex] = ts.getColumnData(table, wo.filter_defaultFilter, columnIndex) || "";
            vars.excludeFilter[columnIndex] = (ts.getColumnData(table, wo.filter_excludeFilter, columnIndex, true) || "").split(/\s+/);
          }
          if (debug) {
            console.log("Filter >> Starting filter widget search", filters);
            time = /* @__PURE__ */ new Date();
          }
          c.filteredRows = 0;
          c.totalRows = 0;
          currentFilters = storedFilters || [];
          for (tbodyIndex = 0; tbodyIndex < c.$tbodies.length; tbodyIndex++) {
            $tbody = ts.processTbody(table, c.$tbodies.eq(tbodyIndex), true);
            columnIndex = c.columns;
            norm_rows = c.cache[tbodyIndex].normalized;
            $rows = $3($3.map(norm_rows, function(el) {
              return el[columnIndex].$row.get();
            }));
            if (currentFilters.join("") === "" || wo.filter_serversideFiltering) {
              $rows.removeClass(wo.filter_filteredRow).not("." + c.cssChildRow).css("display", "");
            } else {
              $rows = $rows.not("." + c.cssChildRow);
              len = $rows.length;
              if (wo.filter_$anyMatch && wo.filter_$anyMatch.length || typeof filters[c.columns] !== "undefined") {
                data.anyMatchFlag = true;
                data.anyMatchFilter = "" + (filters[c.columns] || wo.filter_$anyMatch && tsf.getLatestSearch(wo.filter_$anyMatch).val() || "");
                if (wo.filter_columnAnyMatch) {
                  query = data.anyMatchFilter.split(tsfRegex.andSplit);
                  injected = false;
                  for (indx = 0; indx < query.length; indx++) {
                    res = query[indx].split(":");
                    if (res.length > 1) {
                      if (isNaN(res[0])) {
                        $3.each(c.headerContent, function(i, txt2) {
                          if (txt2.toLowerCase().indexOf(res[0]) > -1) {
                            id = i;
                            filters[id] = res[1];
                          }
                        });
                      } else {
                        id = parseInt(res[0], 10) - 1;
                      }
                      if (id >= 0 && id < c.columns) {
                        filters[id] = res[1];
                        query.splice(indx, 1);
                        indx--;
                        injected = true;
                      }
                    }
                  }
                  if (injected) {
                    data.anyMatchFilter = query.join(" && ");
                  }
                }
              }
              searchFiltered = wo.filter_searchFiltered;
              lastSearch = c.lastSearch || c.$table.data("lastSearch") || [];
              if (searchFiltered) {
                for (indx = 0; indx < columnIndex + 1; indx++) {
                  val = filters[indx] || "";
                  if (!searchFiltered) {
                    indx = columnIndex;
                  }
                  searchFiltered = searchFiltered && lastSearch.length && // there are no changes from beginning of filter
                  val.indexOf(lastSearch[indx] || "") === 0 && // if there is NOT a logical 'or', or range ( 'to' or '-' ) in the string
                  !tsfRegex.alreadyFiltered.test(val) && // if we are not doing exact matches, using '|' ( logical or ) or not '!'
                  !tsfRegex.exactTest.test(val) && // don't search only filtered if the value is negative
                  // ( '> -10' => '> -100' will ignore hidden rows )
                  !(tsfRegex.isNeg1.test(val) || tsfRegex.isNeg2.test(val)) && // if filtering using a select without a 'filter-match' class ( exact match ) - fixes #593
                  !(val !== "" && c.$filters && c.$filters.filter('[data-column="' + indx + '"]').find("select").length && !tsf.matchType(c, indx));
                }
              }
              notFiltered = $rows.not("." + wo.filter_filteredRow).length;
              if (searchFiltered && notFiltered === 0) {
                searchFiltered = false;
              }
              if (debug) {
                console.log("Filter >> Searching through " + (searchFiltered && notFiltered < len ? notFiltered : "all") + " rows");
              }
              if (data.anyMatchFlag) {
                if (c.sortLocaleCompare) {
                  data.anyMatchFilter = ts.replaceAccents(data.anyMatchFilter);
                }
                if (wo.filter_defaultFilter && tsfRegex.iQuery.test(vars.defaultAnyFilter)) {
                  data.anyMatchFilter = tsf.defaultFilter(data.anyMatchFilter, vars.defaultAnyFilter);
                  searchFiltered = false;
                }
                data.iAnyMatchFilter = !(wo.filter_ignoreCase && c.ignoreCase) ? data.anyMatchFilter : data.anyMatchFilter.toLowerCase();
              }
              for (rowIndex = 0; rowIndex < len; rowIndex++) {
                txt = $rows[rowIndex].className;
                isChild = rowIndex && tsfRegex.child.test(txt);
                if (isChild || searchFiltered && tsfRegex.filtered.test(txt)) {
                  continue;
                }
                data.$row = $rows.eq(rowIndex);
                data.rowIndex = rowIndex;
                data.cacheArray = norm_rows[rowIndex];
                rowData = data.cacheArray[c.columns];
                data.rawArray = rowData.raw;
                data.childRowText = "";
                if (!wo.filter_childByColumn) {
                  txt = "";
                  childRow = rowData.child;
                  for (indx = 0; indx < childRow.length; indx++) {
                    txt += " " + childRow[indx].join(" ") || "";
                  }
                  data.childRowText = wo.filter_childRows ? wo.filter_ignoreCase ? txt.toLowerCase() : txt : "";
                }
                showRow = false;
                showParent = tsf.processRow(c, data, vars);
                $row = rowData.$row;
                val = showParent ? true : false;
                childRow = rowData.$row.filter(":gt(0)");
                if (wo.filter_childRows && childRow.length) {
                  if (wo.filter_childByColumn) {
                    if (!wo.filter_childWithSibs) {
                      childRow.addClass(wo.filter_filteredRow);
                      $row = $row.eq(0);
                    }
                    for (indx = 0; indx < childRow.length; indx++) {
                      data.$row = childRow.eq(indx);
                      data.cacheArray = rowData.child[indx];
                      data.rawArray = data.cacheArray;
                      val = tsf.processRow(c, data, vars);
                      showRow = showRow || val;
                      if (!wo.filter_childWithSibs && val) {
                        childRow.eq(indx).removeClass(wo.filter_filteredRow);
                      }
                    }
                  }
                  showRow = showRow || showParent;
                } else {
                  showRow = val;
                }
                $row.toggleClass(wo.filter_filteredRow, !showRow)[0].display = showRow ? "" : "none";
              }
            }
            c.filteredRows += $rows.not("." + wo.filter_filteredRow).length;
            c.totalRows += $rows.length;
            ts.processTbody(table, $tbody, false);
          }
          c.lastCombinedFilter = storedFilters.join("");
          c.lastSearch = storedFilters;
          c.$table.data("lastSearch", storedFilters);
          if (wo.filter_saveFilters && ts.storage) {
            ts.storage(table, "tablesorter-filters", tsf.processFilters(storedFilters, true));
          }
          if (debug) {
            console.log("Filter >> Completed search" + ts.benchmark(time));
          }
          if (wo.filter_initialized) {
            c.$table.triggerHandler("filterBeforeEnd", c);
            c.$table.triggerHandler("filterEnd", c);
          }
          setTimeout(function() {
            ts.applyWidget(c.table);
          }, 0);
        },
        getOptionSource: function(table, column, onlyAvail) {
          table = $3(table)[0];
          var c = table.config, wo = c.widgetOptions, arry = false, source = wo.filter_selectSource, last = c.$table.data("lastSearch") || [], fxn = typeof source === "function" ? true : ts.getColumnData(table, source, column);
          if (onlyAvail && last[column] !== "") {
            onlyAvail = false;
          }
          if (fxn === true) {
            arry = source(table, column, onlyAvail);
          } else if (fxn instanceof $3 || $3.type(fxn) === "string" && fxn.indexOf("</option>") >= 0) {
            return fxn;
          } else if ($3.isArray(fxn)) {
            arry = fxn;
          } else if ($3.type(source) === "object" && fxn) {
            arry = fxn(table, column, onlyAvail);
            if (arry === null) {
              return null;
            }
          }
          if (arry === false) {
            arry = tsf.getOptions(table, column, onlyAvail);
          }
          return tsf.processOptions(table, column, arry);
        },
        processOptions: function(table, column, arry) {
          if (!$3.isArray(arry)) {
            return false;
          }
          table = $3(table)[0];
          var cts, txt, indx, len, parsedTxt, str, c = table.config, validColumn = typeof column !== "undefined" && column !== null && column >= 0 && column < c.columns, direction = validColumn ? c.$headerIndexed[column].hasClass("filter-select-sort-desc") : false, parsed = [];
          arry = $3.grep(arry, function(value, indx2) {
            if (value.text) {
              return true;
            }
            return $3.inArray(value, arry) === indx2;
          });
          if (validColumn && c.$headerIndexed[column].hasClass("filter-select-nosort")) {
            return arry;
          } else {
            len = arry.length;
            for (indx = 0; indx < len; indx++) {
              txt = arry[indx];
              str = txt.text ? txt.text : txt;
              parsedTxt = (validColumn && c.parsers && c.parsers.length && c.parsers[column].format(str, table, [], column) || str).toString();
              parsedTxt = c.widgetOptions.filter_ignoreCase ? parsedTxt.toLowerCase() : parsedTxt;
              if (txt.text) {
                txt.parsed = parsedTxt;
                parsed[parsed.length] = txt;
              } else {
                parsed[parsed.length] = {
                  text: txt,
                  // check parser length - fixes #934
                  parsed: parsedTxt
                };
              }
            }
            cts = c.textSorter || "";
            parsed.sort(function(a, b) {
              var x = direction ? b.parsed : a.parsed, y = direction ? a.parsed : b.parsed;
              if (validColumn && typeof cts === "function") {
                return cts(x, y, true, column, table);
              } else if (validColumn && typeof cts === "object" && cts.hasOwnProperty(column)) {
                return cts[column](x, y, true, column, table);
              } else if (ts.sortNatural) {
                return ts.sortNatural(x, y);
              }
              return true;
            });
            arry = [];
            len = parsed.length;
            for (indx = 0; indx < len; indx++) {
              arry[arry.length] = parsed[indx];
            }
            return arry;
          }
        },
        getOptions: function(table, column, onlyAvail) {
          table = $3(table)[0];
          var rowIndex, tbodyIndex, len, row, cache, indx, child, childLen, c = table.config, wo = c.widgetOptions, arry = [];
          for (tbodyIndex = 0; tbodyIndex < c.$tbodies.length; tbodyIndex++) {
            cache = c.cache[tbodyIndex];
            len = c.cache[tbodyIndex].normalized.length;
            for (rowIndex = 0; rowIndex < len; rowIndex++) {
              row = cache.row ? cache.row[rowIndex] : cache.normalized[rowIndex][c.columns].$row[0];
              if (onlyAvail && row.className.match(wo.filter_filteredRow)) {
                continue;
              }
              if (wo.filter_useParsedData || c.parsers[column].parsed || c.$headerIndexed[column].hasClass("filter-parsed")) {
                arry[arry.length] = "" + cache.normalized[rowIndex][column];
                if (wo.filter_childRows && wo.filter_childByColumn) {
                  childLen = cache.normalized[rowIndex][c.columns].$row.length - 1;
                  for (indx = 0; indx < childLen; indx++) {
                    arry[arry.length] = "" + cache.normalized[rowIndex][c.columns].child[indx][column];
                  }
                }
              } else {
                arry[arry.length] = cache.normalized[rowIndex][c.columns].raw[column];
                if (wo.filter_childRows && wo.filter_childByColumn) {
                  childLen = cache.normalized[rowIndex][c.columns].$row.length;
                  for (indx = 1; indx < childLen; indx++) {
                    child = cache.normalized[rowIndex][c.columns].$row.eq(indx).children().eq(column);
                    arry[arry.length] = "" + ts.getElementText(c, child, column);
                  }
                }
              }
            }
          }
          return arry;
        },
        buildSelect: function(table, column, arry, updating, onlyAvail) {
          table = $3(table)[0];
          column = parseInt(column, 10);
          if (!table.config.cache || $3.isEmptyObject(table.config.cache)) {
            return;
          }
          var indx, val, txt, t, $filters, $filter, option, c = table.config, wo = c.widgetOptions, node = c.$headerIndexed[column], options = '<option value="">' + (node.data("placeholder") || node.attr("data-placeholder") || wo.filter_placeholder.select || "") + "</option>", currentValue = c.$table.find("thead").find("select." + tscss.filter + '[data-column="' + column + '"]').val();
          if (typeof arry === "undefined" || arry === "") {
            arry = tsf.getOptionSource(table, column, onlyAvail);
            if (arry === null) {
              return;
            }
          }
          if ($3.isArray(arry)) {
            for (indx = 0; indx < arry.length; indx++) {
              option = arry[indx];
              if (option.text) {
                option["data-function-name"] = typeof option.value === "undefined" ? option.text : option.value;
                options += "<option";
                for (val in option) {
                  if (option.hasOwnProperty(val) && val !== "text") {
                    options += " " + val + '="' + option[val].replace(tsfRegex.quote, "&quot;") + '"';
                  }
                }
                if (!option.value) {
                  options += ' value="' + option.text.replace(tsfRegex.quote, "&quot;") + '"';
                }
                options += ">" + option.text.replace(tsfRegex.quote, "&quot;") + "</option>";
              } else if ("" + option !== "[object Object]") {
                txt = option = ("" + option).replace(tsfRegex.quote, "&quot;");
                val = txt;
                if (txt.indexOf(wo.filter_selectSourceSeparator) >= 0) {
                  t = txt.split(wo.filter_selectSourceSeparator);
                  val = t[0];
                  txt = t[1];
                }
                options += option !== "" ? "<option " + (val === txt ? "" : 'data-function-name="' + option + '" ') + 'value="' + val + '">' + txt + "</option>" : "";
              }
            }
            arry = [];
          }
          $filters = (c.$filters ? c.$filters : c.$table.children("thead")).find("." + tscss.filter);
          if (wo.filter_$externalFilters) {
            $filters = $filters && $filters.length ? $filters.add(wo.filter_$externalFilters) : wo.filter_$externalFilters;
          }
          $filter = $filters.filter('select[data-column="' + column + '"]');
          if ($filter.length) {
            $filter[updating ? "html" : "append"](options);
            if (!$3.isArray(arry)) {
              $filter.append(arry).val(currentValue);
            }
            $filter.val(currentValue);
          }
        },
        buildDefault: function(table, updating) {
          var columnIndex, $header, noSelect, c = table.config, wo = c.widgetOptions, columns = c.columns;
          for (columnIndex = 0; columnIndex < columns; columnIndex++) {
            $header = c.$headerIndexed[columnIndex];
            noSelect = !($header.hasClass("filter-false") || $header.hasClass("parser-false"));
            if (($header.hasClass("filter-select") || ts.getColumnData(table, wo.filter_functions, columnIndex) === true) && noSelect) {
              tsf.buildSelect(table, columnIndex, "", updating, $header.hasClass(wo.filter_onlyAvail));
            }
          }
        }
      };
      tsfRegex = tsf.regex;
      ts.getFilters = function(table, getRaw, setFilters, skipFirst) {
        var i, $filters, $column, cols, filters = [], c = table ? $3(table)[0].config : "", wo = c ? c.widgetOptions : "";
        if (getRaw !== true && wo && !wo.filter_columnFilters || // setFilters called, but last search is exactly the same as the current
        // fixes issue #733 & #903 where calling update causes the input values to reset
        $3.isArray(setFilters) && tsf.equalFilters(c, setFilters, c.lastSearch)) {
          return $3(table).data("lastSearch") || [];
        }
        if (c) {
          if (c.$filters) {
            $filters = c.$filters.find("." + tscss.filter);
          }
          if (wo.filter_$externalFilters) {
            $filters = $filters && $filters.length ? $filters.add(wo.filter_$externalFilters) : wo.filter_$externalFilters;
          }
          if ($filters && $filters.length) {
            filters = setFilters || [];
            for (i = 0; i < c.columns + 1; i++) {
              cols = i === c.columns ? (
                // 'all' columns can now include a range or set of columms ( data-column='0-2,4,6-7' )
                wo.filter_anyColumnSelector + "," + wo.filter_multipleColumnSelector
              ) : '[data-column="' + i + '"]';
              $column = $filters.filter(cols);
              if ($column.length) {
                $column = tsf.getLatestSearch($column);
                if ($3.isArray(setFilters)) {
                  if (skipFirst && $column.length > 1) {
                    $column = $column.slice(1);
                  }
                  if (i === c.columns) {
                    cols = $column.filter(wo.filter_anyColumnSelector);
                    $column = cols.length ? cols : $column;
                  }
                  $column.val(setFilters[i]).trigger("change" + c.namespace);
                } else {
                  filters[i] = $column.val() || "";
                  if (i === c.columns) {
                    $column.slice(1).filter('[data-column*="' + $column.attr("data-column") + '"]').val(filters[i]);
                  } else {
                    $column.slice(1).val(filters[i]);
                  }
                }
                if (i === c.columns && $column.length) {
                  wo.filter_$anyMatch = $column;
                }
              }
            }
          }
        }
        return filters;
      };
      ts.setFilters = function(table, filter, apply, skipFirst) {
        var c = table ? $3(table)[0].config : "", valid = ts.getFilters(table, true, filter, skipFirst);
        if (typeof apply === "undefined") {
          apply = true;
        }
        if (c && apply) {
          c.lastCombinedFilter = null;
          c.lastSearch = [];
          tsf.searching(c.table, filter, skipFirst);
          c.$table.triggerHandler("filterFomatterUpdate");
        }
        return valid.length !== 0;
      };
    })(jQuery2);
    ;
    (function($3, window2) {
      "use strict";
      var ts = $3.tablesorter || {};
      $3.extend(ts.css, {
        sticky: "tablesorter-stickyHeader",
        // stickyHeader
        stickyVis: "tablesorter-sticky-visible",
        stickyHide: "tablesorter-sticky-hidden",
        stickyWrap: "tablesorter-sticky-wrapper"
      });
      ts.addHeaderResizeEvent = function(table, disable, settings) {
        table = $3(table)[0];
        if (!table.config) {
          return;
        }
        var defaults = {
          timer: 250
        }, options = $3.extend({}, defaults, settings), c = table.config, wo = c.widgetOptions, checkSizes = function(triggerEvent) {
          var index, headers, $header, sizes, width, height, len = c.$headers.length;
          wo.resize_flag = true;
          headers = [];
          for (index = 0; index < len; index++) {
            $header = c.$headers.eq(index);
            sizes = $header.data("savedSizes") || [0, 0];
            width = $header[0].offsetWidth;
            height = $header[0].offsetHeight;
            if (width !== sizes[0] || height !== sizes[1]) {
              $header.data("savedSizes", [width, height]);
              headers.push($header[0]);
            }
          }
          if (headers.length && triggerEvent !== false) {
            c.$table.triggerHandler("resize", [headers]);
          }
          wo.resize_flag = false;
        };
        clearInterval(wo.resize_timer);
        if (disable) {
          wo.resize_flag = false;
          return false;
        }
        checkSizes(false);
        wo.resize_timer = setInterval(function() {
          if (wo.resize_flag) {
            return;
          }
          checkSizes();
        }, options.timer);
      };
      function getStickyOffset(c, wo) {
        var $el = isNaN(wo.stickyHeaders_offset) ? $3(wo.stickyHeaders_offset) : [];
        return $el.length ? $el.height() || 0 : parseInt(wo.stickyHeaders_offset, 10) || 0;
      }
      ts.addWidget({
        id: "stickyHeaders",
        priority: 54,
        // sticky widget must be initialized after the filter & before pager widget!
        options: {
          stickyHeaders: "",
          // extra class name added to the sticky header row
          stickyHeaders_appendTo: null,
          // jQuery selector or object to phycially attach the sticky headers
          stickyHeaders_attachTo: null,
          // jQuery selector or object to attach scroll listener to (overridden by xScroll & yScroll settings)
          stickyHeaders_xScroll: null,
          // jQuery selector or object to monitor horizontal scroll position (defaults: xScroll > attachTo > window)
          stickyHeaders_yScroll: null,
          // jQuery selector or object to monitor vertical scroll position (defaults: yScroll > attachTo > window)
          stickyHeaders_offset: 0,
          // number or jquery selector targeting the position:fixed element
          stickyHeaders_filteredToTop: true,
          // scroll table top into view after filtering
          stickyHeaders_cloneId: "-sticky",
          // added to table ID, if it exists
          stickyHeaders_addResizeEvent: true,
          // trigger 'resize' event on headers
          stickyHeaders_includeCaption: true,
          // if false and a caption exist, it won't be included in the sticky header
          stickyHeaders_zIndex: 2
          // The zIndex of the stickyHeaders, allows the user to adjust this to their needs
        },
        format: function(table, c, wo) {
          if (c.$table.hasClass("hasStickyHeaders") || $3.inArray("filter", c.widgets) >= 0 && !c.$table.hasClass("hasFilters")) {
            return;
          }
          var index, len, $t, $table = c.$table, $attach = $3(wo.stickyHeaders_attachTo || wo.stickyHeaders_appendTo), namespace = c.namespace + "stickyheaders ", $yScroll = $3(wo.stickyHeaders_yScroll || wo.stickyHeaders_attachTo || window2), $xScroll = $3(wo.stickyHeaders_xScroll || wo.stickyHeaders_attachTo || window2), $thead = $table.children("thead:first"), $header = $thead.children("tr").not(".sticky-false").children(), $tfoot = $table.children("tfoot"), stickyOffset = getStickyOffset(c, wo), $nestedSticky = $table.parent().closest("." + ts.css.table).hasClass("hasStickyHeaders") ? $table.parent().closest("table.tablesorter")[0].config.widgetOptions.$sticky.parent() : [], nestedStickyTop = $nestedSticky.length ? $nestedSticky.height() : 0, $stickyTable = wo.$sticky = $table.clone().addClass("containsStickyHeaders " + ts.css.sticky + " " + wo.stickyHeaders + " " + c.namespace.slice(1) + "_extra_table").wrap('<div class="' + ts.css.stickyWrap + '">'), $stickyWrap = $stickyTable.parent().addClass(ts.css.stickyHide).css({
            position: $attach.length ? "absolute" : "fixed",
            padding: parseInt($stickyTable.parent().parent().css("padding-left"), 10),
            top: stickyOffset + nestedStickyTop,
            left: 0,
            visibility: "hidden",
            zIndex: wo.stickyHeaders_zIndex || 2
          }), $stickyThead = $stickyTable.children("thead:first"), $stickyCells, laststate = "", setWidth = function($orig, $clone) {
            var index2, width, border, $cell, $this, $cells = $orig.filter(":visible"), len2 = $cells.length;
            for (index2 = 0; index2 < len2; index2++) {
              $cell = $clone.filter(":visible").eq(index2);
              $this = $cells.eq(index2);
              if ($this.css("box-sizing") === "border-box") {
                width = $this.outerWidth();
              } else {
                if ($cell.css("border-collapse") === "collapse") {
                  if (window2.getComputedStyle) {
                    width = parseFloat(window2.getComputedStyle($this[0], null).width);
                  } else {
                    border = parseFloat($this.css("border-width"));
                    width = $this.outerWidth() - parseFloat($this.css("padding-left")) - parseFloat($this.css("padding-right")) - border;
                  }
                } else {
                  width = $this.width();
                }
              }
              $cell.css({
                "width": width,
                "min-width": width,
                "max-width": width
              });
            }
          }, getLeftPosition = function(yWindow) {
            if (yWindow === false && $nestedSticky.length) {
              return $table.position().left;
            }
            return $attach.length ? parseInt($attach.css("padding-left"), 10) || 0 : $table.offset().left - parseInt($table.css("margin-left"), 10) - $3(window2).scrollLeft();
          }, resizeHeader = function() {
            $stickyWrap.css({
              left: getLeftPosition(),
              width: $table.outerWidth()
            });
            setWidth($table, $stickyTable);
            setWidth($header, $stickyCells);
          }, scrollSticky = function(resizing) {
            if (!$table.is(":visible")) {
              return;
            }
            nestedStickyTop = $nestedSticky.length ? $nestedSticky.offset().top - $yScroll.scrollTop() + $nestedSticky.height() : 0;
            var tmp, offset = $table.offset(), stickyOffset2 = getStickyOffset(c, wo), yWindow = $3.isWindow($yScroll[0]), yScroll = yWindow ? $yScroll.scrollTop() : (
              // use parent sticky position if nested AND inside of a scrollable element - see #1512
              $nestedSticky.length ? parseInt($nestedSticky[0].style.top, 10) : $yScroll.offset().top
            ), attachTop = $attach.length ? yScroll : $yScroll.scrollTop(), captionHeight = wo.stickyHeaders_includeCaption ? 0 : $table.children("caption").height() || 0, scrollTop = attachTop + stickyOffset2 + nestedStickyTop - captionHeight, tableHeight = $table.height() - ($stickyWrap.height() + ($tfoot.height() || 0)) - captionHeight, isVisible = scrollTop > offset.top && scrollTop < offset.top + tableHeight ? "visible" : "hidden", state = isVisible === "visible" ? ts.css.stickyVis : ts.css.stickyHide, needsUpdating = !$stickyWrap.hasClass(state), cssSettings = { visibility: isVisible };
            if ($attach.length) {
              needsUpdating = true;
              cssSettings.top = yWindow ? scrollTop - $attach.offset().top : $attach.scrollTop();
            }
            tmp = getLeftPosition(yWindow);
            if (tmp !== parseInt($stickyWrap.css("left"), 10)) {
              needsUpdating = true;
              cssSettings.left = tmp;
            }
            cssSettings.top = (cssSettings.top || 0) + // If nested AND inside of a scrollable element, only add parent sticky height
            (!yWindow && $nestedSticky.length ? $nestedSticky.height() : stickyOffset2 + nestedStickyTop);
            if (needsUpdating) {
              $stickyWrap.removeClass(ts.css.stickyVis + " " + ts.css.stickyHide).addClass(state).css(cssSettings);
            }
            if (isVisible !== laststate || resizing) {
              resizeHeader();
              laststate = isVisible;
            }
          };
          if ($attach.length && !$attach.css("position")) {
            $attach.css("position", "relative");
          }
          if ($stickyTable.attr("id")) {
            $stickyTable[0].id += wo.stickyHeaders_cloneId;
          }
          $stickyTable.find("> thead:gt(0), tr.sticky-false").hide();
          $stickyTable.find("> tbody, > tfoot").remove();
          $stickyTable.find("caption").toggle(wo.stickyHeaders_includeCaption);
          $stickyCells = $stickyThead.children().children();
          $stickyTable.css({ height: 0, width: 0, margin: 0 });
          $stickyCells.find("." + ts.css.resizer).remove();
          $table.addClass("hasStickyHeaders").bind("pagerComplete" + namespace, function() {
            resizeHeader();
          });
          ts.bindEvents(table, $stickyThead.children().children("." + ts.css.header));
          if (wo.stickyHeaders_appendTo) {
            $3(wo.stickyHeaders_appendTo).append($stickyWrap);
          } else {
            $table.after($stickyWrap);
          }
          if (c.onRenderHeader) {
            $t = $stickyThead.children("tr").children();
            len = $t.length;
            for (index = 0; index < len; index++) {
              c.onRenderHeader.apply($t.eq(index), [index, c, $stickyTable]);
            }
          }
          $xScroll.add($yScroll).unbind("scroll resize ".split(" ").join(namespace).replace(/\s+/g, " ")).bind("scroll resize ".split(" ").join(namespace), function(event) {
            scrollSticky(event.type === "resize");
          });
          c.$table.unbind("stickyHeadersUpdate" + namespace).bind("stickyHeadersUpdate" + namespace, function() {
            scrollSticky(true);
          });
          if (wo.stickyHeaders_addResizeEvent) {
            ts.addHeaderResizeEvent(table);
          }
          if ($table.hasClass("hasFilters") && wo.filter_columnFilters) {
            $table.bind("filterEnd" + namespace, function() {
              var $td = $3(document.activeElement).closest("td"), column = $td.parent().children().index($td);
              if ($stickyWrap.hasClass(ts.css.stickyVis) && wo.stickyHeaders_filteredToTop) {
                window2.scrollTo(0, $table.position().top);
                if (column >= 0 && c.$filters) {
                  c.$filters.eq(column).find("a, select, input").filter(":visible").focus();
                }
              }
            });
            ts.filter.bindSearch($table, $stickyCells.find("." + ts.css.filter));
            if (wo.filter_hideFilters) {
              ts.filter.hideFilters(c, $stickyTable);
            }
          }
          if (wo.stickyHeaders_addResizeEvent) {
            $table.bind("resize" + c.namespace + "stickyheaders", function() {
              resizeHeader();
            });
          }
          scrollSticky(true);
          $table.triggerHandler("stickyHeadersInit");
        },
        remove: function(table, c, wo) {
          var namespace = c.namespace + "stickyheaders ";
          c.$table.removeClass("hasStickyHeaders").unbind("pagerComplete resize filterEnd stickyHeadersUpdate ".split(" ").join(namespace).replace(/\s+/g, " ")).next("." + ts.css.stickyWrap).remove();
          if (wo.$sticky && wo.$sticky.length) {
            wo.$sticky.remove();
          }
          $3(window2).add(wo.stickyHeaders_xScroll).add(wo.stickyHeaders_yScroll).add(wo.stickyHeaders_attachTo).unbind("scroll resize ".split(" ").join(namespace).replace(/\s+/g, " "));
          ts.addHeaderResizeEvent(table, true);
        }
      });
    })(jQuery2, window);
    ;
    (function($3, window2) {
      "use strict";
      var ts = $3.tablesorter || {};
      $3.extend(ts.css, {
        resizableContainer: "tablesorter-resizable-container",
        resizableHandle: "tablesorter-resizable-handle",
        resizableNoSelect: "tablesorter-disableSelection",
        resizableStorage: "tablesorter-resizable"
      });
      $3(function() {
        var s = "<style>body." + ts.css.resizableNoSelect + " { -ms-user-select: none; -moz-user-select: -moz-none;-khtml-user-select: none; -webkit-user-select: none; user-select: none; }." + ts.css.resizableContainer + " { position: relative; height: 1px; }." + ts.css.resizableHandle + " { position: absolute; display: inline-block; width: 8px;top: 1px; cursor: ew-resize; z-index: 3; user-select: none; -moz-user-select: none; }</style>";
        $3("head").append(s);
      });
      ts.resizable = {
        init: function(c, wo) {
          if (c.$table.hasClass("hasResizable")) {
            return;
          }
          c.$table.addClass("hasResizable");
          var noResize, $header, column, storedSizes, tmp, $table = c.$table, $parent = $table.parent(), marginTop = parseInt($table.css("margin-top"), 10), vars = wo.resizable_vars = {
            useStorage: ts.storage && wo.resizable !== false,
            $wrap: $parent,
            mouseXPosition: 0,
            $target: null,
            $next: null,
            overflow: $parent.css("overflow") === "auto" || $parent.css("overflow") === "scroll" || $parent.css("overflow-x") === "auto" || $parent.css("overflow-x") === "scroll",
            storedSizes: []
          };
          ts.resizableReset(c.table, true);
          vars.tableWidth = $table.width();
          vars.fullWidth = Math.abs($parent.width() - vars.tableWidth) < 20;
          if (vars.useStorage && vars.overflow) {
            ts.storage(c.table, "tablesorter-table-original-css-width", vars.tableWidth);
            tmp = ts.storage(c.table, "tablesorter-table-resized-width") || "auto";
            ts.resizable.setWidth($table, tmp, true);
          }
          wo.resizable_vars.storedSizes = storedSizes = (vars.useStorage ? ts.storage(c.table, ts.css.resizableStorage) : []) || [];
          ts.resizable.setWidths(c, wo, storedSizes);
          ts.resizable.updateStoredSizes(c, wo);
          wo.$resizable_container = $3('<div class="' + ts.css.resizableContainer + '">').css({ top: marginTop }).insertBefore($table);
          for (column = 0; column < c.columns; column++) {
            $header = c.$headerIndexed[column];
            tmp = ts.getColumnData(c.table, c.headers, column);
            noResize = ts.getData($header, tmp, "resizable") === "false";
            if (!noResize) {
              $3('<div class="' + ts.css.resizableHandle + '">').appendTo(wo.$resizable_container).attr({
                "data-column": column,
                "unselectable": "on"
              }).data("header", $header).bind("selectstart", false);
            }
          }
          ts.resizable.bindings(c, wo);
        },
        updateStoredSizes: function(c, wo) {
          var column, $header, len = c.columns, vars = wo.resizable_vars;
          vars.storedSizes = [];
          for (column = 0; column < len; column++) {
            $header = c.$headerIndexed[column];
            vars.storedSizes[column] = $header.is(":visible") ? $header.width() : 0;
          }
        },
        setWidth: function($el, width, overflow) {
          $el.css({
            "width": width,
            "min-width": overflow ? width : "",
            "max-width": overflow ? width : ""
          });
        },
        setWidths: function(c, wo, storedSizes) {
          var column, $temp, vars = wo.resizable_vars, $extra = $3(c.namespace + "_extra_headers"), $col = c.$table.children("colgroup").children("col");
          storedSizes = storedSizes || vars.storedSizes || [];
          if (storedSizes.length) {
            for (column = 0; column < c.columns; column++) {
              ts.resizable.setWidth(c.$headerIndexed[column], storedSizes[column], vars.overflow);
              if ($extra.length) {
                $temp = $extra.eq(column).add($col.eq(column));
                ts.resizable.setWidth($temp, storedSizes[column], vars.overflow);
              }
            }
            $temp = $3(c.namespace + "_extra_table");
            if ($temp.length && !ts.hasWidget(c.table, "scroller")) {
              ts.resizable.setWidth($temp, c.$table.outerWidth(), vars.overflow);
            }
          }
        },
        setHandlePosition: function(c, wo) {
          var startPosition, tableHeight = c.$table.height(), $handles = wo.$resizable_container.children(), handleCenter = Math.floor($handles.width() / 2);
          if (ts.hasWidget(c.table, "scroller")) {
            tableHeight = 0;
            c.$table.closest("." + ts.css.scrollerWrap).children().each(function() {
              var $this = $3(this);
              tableHeight += $this.filter('[style*="height"]').length ? $this.height() : $this.children("table").height();
            });
          }
          if (!wo.resizable_includeFooter && c.$table.children("tfoot").length) {
            tableHeight -= c.$table.children("tfoot").height();
          }
          startPosition = parseFloat($3.fn.jquery) >= 3.3 ? 0 : c.$table.position().left;
          $handles.each(function() {
            var $this = $3(this), column = parseInt($this.attr("data-column"), 10), columns = c.columns - 1, $header = $this.data("header");
            if (!$header) {
              return;
            }
            if (!$header.is(":visible") || !wo.resizable_addLastColumn && ts.resizable.checkVisibleColumns(c, column)) {
              $this.hide();
            } else if (column < columns || column === columns && wo.resizable_addLastColumn) {
              $this.css({
                display: "inline-block",
                height: tableHeight,
                left: $header.position().left - startPosition + $header.outerWidth() - handleCenter
              });
            }
          });
        },
        // Fixes #1485
        checkVisibleColumns: function(c, column) {
          var i, len = 0;
          for (i = column + 1; i < c.columns; i++) {
            len += c.$headerIndexed[i].is(":visible") ? 1 : 0;
          }
          return len === 0;
        },
        // prevent text selection while dragging resize bar
        toggleTextSelection: function(c, wo, toggle) {
          var namespace = c.namespace + "tsresize";
          wo.resizable_vars.disabled = toggle;
          $3("body").toggleClass(ts.css.resizableNoSelect, toggle);
          if (toggle) {
            $3("body").attr("unselectable", "on").bind("selectstart" + namespace, false);
          } else {
            $3("body").removeAttr("unselectable").unbind("selectstart" + namespace);
          }
        },
        bindings: function(c, wo) {
          var namespace = c.namespace + "tsresize";
          wo.$resizable_container.children().bind("mousedown", function(event) {
            var column, vars = wo.resizable_vars, $extras = $3(c.namespace + "_extra_headers"), $header = $3(event.target).data("header");
            column = parseInt($header.attr("data-column"), 10);
            vars.$target = $header = $header.add($extras.filter('[data-column="' + column + '"]'));
            vars.target = column;
            vars.$next = event.shiftKey || wo.resizable_targetLast ? $header.parent().children().not(".resizable-false").filter(":last") : $header.nextAll(":not(.resizable-false)").eq(0);
            column = parseInt(vars.$next.attr("data-column"), 10);
            vars.$next = vars.$next.add($extras.filter('[data-column="' + column + '"]'));
            vars.next = column;
            vars.mouseXPosition = event.pageX;
            ts.resizable.updateStoredSizes(c, wo);
            ts.resizable.toggleTextSelection(c, wo, true);
          });
          $3(document).bind("mousemove" + namespace, function(event) {
            var vars = wo.resizable_vars;
            if (!vars.disabled || vars.mouseXPosition === 0 || !vars.$target) {
              return;
            }
            if (wo.resizable_throttle) {
              clearTimeout(vars.timer);
              vars.timer = setTimeout(function() {
                ts.resizable.mouseMove(c, wo, event);
              }, isNaN(wo.resizable_throttle) ? 5 : wo.resizable_throttle);
            } else {
              ts.resizable.mouseMove(c, wo, event);
            }
          }).bind("mouseup" + namespace, function() {
            if (!wo.resizable_vars.disabled) {
              return;
            }
            ts.resizable.toggleTextSelection(c, wo, false);
            ts.resizable.stopResize(c, wo);
            ts.resizable.setHandlePosition(c, wo);
          });
          $3(window2).bind("resize" + namespace + " resizeEnd" + namespace, function() {
            ts.resizable.setHandlePosition(c, wo);
          });
          c.$table.bind("columnUpdate pagerComplete resizableUpdate ".split(" ").join(namespace + " "), function() {
            ts.resizable.setHandlePosition(c, wo);
          }).bind("resizableReset" + namespace, function() {
            ts.resizableReset(c.table);
          }).find("thead:first").add($3(c.namespace + "_extra_table").find("thead:first")).bind("contextmenu" + namespace, function() {
            var allowClick = wo.resizable_vars.storedSizes.length === 0;
            ts.resizableReset(c.table);
            ts.resizable.setHandlePosition(c, wo);
            wo.resizable_vars.storedSizes = [];
            return allowClick;
          });
        },
        mouseMove: function(c, wo, event) {
          if (wo.resizable_vars.mouseXPosition === 0 || !wo.resizable_vars.$target) {
            return;
          }
          var column, total = 0, vars = wo.resizable_vars, $next = vars.$next, tar = vars.storedSizes[vars.target], leftEdge = event.pageX - vars.mouseXPosition;
          if (vars.overflow) {
            if (tar + leftEdge > 0) {
              vars.storedSizes[vars.target] += leftEdge;
              ts.resizable.setWidth(vars.$target, vars.storedSizes[vars.target], true);
              for (column = 0; column < c.columns; column++) {
                total += vars.storedSizes[column];
              }
              ts.resizable.setWidth(c.$table.add($3(c.namespace + "_extra_table")), total);
            }
            if (!$next.length) {
              vars.$wrap[0].scrollLeft = c.$table.width();
            }
          } else if (vars.fullWidth) {
            vars.storedSizes[vars.target] += leftEdge;
            vars.storedSizes[vars.next] -= leftEdge;
            ts.resizable.setWidths(c, wo);
          } else {
            vars.storedSizes[vars.target] += leftEdge;
            ts.resizable.setWidths(c, wo);
          }
          vars.mouseXPosition = event.pageX;
          c.$table.triggerHandler("stickyHeadersUpdate");
        },
        stopResize: function(c, wo) {
          var vars = wo.resizable_vars;
          ts.resizable.updateStoredSizes(c, wo);
          if (vars.useStorage) {
            ts.storage(c.table, ts.css.resizableStorage, vars.storedSizes);
            ts.storage(c.table, "tablesorter-table-resized-width", c.$table.width());
          }
          vars.mouseXPosition = 0;
          vars.$target = vars.$next = null;
          c.$table.triggerHandler("stickyHeadersUpdate");
          c.$table.triggerHandler("resizableComplete");
        }
      };
      ts.addWidget({
        id: "resizable",
        priority: 40,
        options: {
          resizable: true,
          // save column widths to storage
          resizable_addLastColumn: false,
          resizable_includeFooter: true,
          resizable_widths: [],
          resizable_throttle: false,
          // set to true (5ms) or any number 0-10 range
          resizable_targetLast: false
        },
        init: function(table, thisWidget, c, wo) {
          ts.resizable.init(c, wo);
        },
        format: function(table, c, wo) {
          ts.resizable.setHandlePosition(c, wo);
        },
        remove: function(table, c, wo, refreshing) {
          if (wo.$resizable_container) {
            var namespace = c.namespace + "tsresize";
            c.$table.add($3(c.namespace + "_extra_table")).removeClass("hasResizable").children("thead").unbind("contextmenu" + namespace);
            wo.$resizable_container.remove();
            ts.resizable.toggleTextSelection(c, wo, false);
            ts.resizableReset(table, refreshing);
            $3(document).unbind("mousemove" + namespace + " mouseup" + namespace);
          }
        }
      });
      ts.resizableReset = function(table, refreshing) {
        $3(table).each(function() {
          var index, $t, c = this.config, wo = c && c.widgetOptions, vars = wo.resizable_vars;
          if (table && c && c.$headerIndexed.length) {
            if (vars.overflow && vars.tableWidth) {
              ts.resizable.setWidth(c.$table, vars.tableWidth, true);
              if (vars.useStorage) {
                ts.storage(table, "tablesorter-table-resized-width", vars.tableWidth);
              }
            }
            for (index = 0; index < c.columns; index++) {
              $t = c.$headerIndexed[index];
              if (wo.resizable_widths && wo.resizable_widths[index]) {
                ts.resizable.setWidth($t, wo.resizable_widths[index], vars.overflow);
              } else if (!$t.hasClass("resizable-false")) {
                ts.resizable.setWidth($t, "", vars.overflow);
              }
            }
            c.$table.triggerHandler("stickyHeadersUpdate");
            if (ts.storage && !refreshing) {
              ts.storage(this, ts.css.resizableStorage, []);
            }
          }
        });
      };
    })(jQuery2, window);
    ;
    (function($3) {
      "use strict";
      var ts = $3.tablesorter || {};
      function getStoredSortList(c) {
        var stored = ts.storage(c.table, "tablesorter-savesort");
        return stored && stored.hasOwnProperty("sortList") && $3.isArray(stored.sortList) ? stored.sortList : [];
      }
      function sortListChanged(c, sortList) {
        return (sortList || getStoredSortList(c)).join(",") !== c.sortList.join(",");
      }
      ts.addWidget({
        id: "saveSort",
        priority: 20,
        options: {
          saveSort: true
        },
        init: function(table, thisWidget, c, wo) {
          thisWidget.format(table, c, wo, true);
        },
        format: function(table, c, wo, init) {
          var time, $table = c.$table, saveSort = wo.saveSort !== false, sortList = { "sortList": c.sortList }, debug = ts.debug(c, "saveSort");
          if (debug) {
            time = /* @__PURE__ */ new Date();
          }
          if ($table.hasClass("hasSaveSort")) {
            if (saveSort && table.hasInitialized && ts.storage && sortListChanged(c)) {
              ts.storage(table, "tablesorter-savesort", sortList);
              if (debug) {
                console.log("saveSort >> Saving last sort: " + c.sortList + ts.benchmark(time));
              }
            }
          } else {
            $table.addClass("hasSaveSort");
            sortList = "";
            if (ts.storage) {
              sortList = getStoredSortList(c);
              if (debug) {
                console.log('saveSort >> Last sort loaded: "' + sortList + '"' + ts.benchmark(time));
              }
              $table.bind("saveSortReset", function(event) {
                event.stopPropagation();
                ts.storage(table, "tablesorter-savesort", "");
              });
            }
            if (init && sortList && sortList.length > 0) {
              c.sortList = sortList;
            } else if (table.hasInitialized && sortList && sortList.length > 0) {
              if (sortListChanged(c, sortList)) {
                ts.sortOn(c, sortList);
              }
            }
          }
        },
        remove: function(table, c) {
          c.$table.removeClass("hasSaveSort");
          if (ts.storage) {
            ts.storage(table, "tablesorter-savesort", "");
          }
        }
      });
    })(jQuery2);
    return jQuery2.tablesorter;
  });

  // app/assets/js/app.js
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-confirm]");
    if (!trigger) return;
    event.preventDefault();
    if (window.confirm(trigger.dataset.confirm)) {
      document.getElementById(trigger.dataset.confirmForm).submit();
    }
  });
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("a[data-method]");
    if (!trigger) return;
    event.preventDefault();
    const form = document.createElement("form");
    form.method = trigger.dataset.method;
    form.action = trigger.getAttribute("href");
    form.hidden = true;
    const csrfParam = document.querySelector('meta[name="csrf-param"]')?.content;
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
    if (csrfParam && csrfToken) {
      const tokenField = document.createElement("input");
      tokenField.type = "hidden";
      tokenField.name = csrfParam;
      tokenField.value = csrfToken;
      form.appendChild(tokenField);
    }
    document.body.appendChild(form);
    form.submit();
  });
  function boot() {
    const { createApp } = Vue;
    createApp().use(Lux.default).mount("#app");
    jQuery(function() {
      $("table").tablesorter({
        widthFixed: true,
        widgets: ["stickyHeaders", "filter", "zebra"]
      });
      const search = document.querySelector(".tablesorter-filter-row.tablesorter-ignoreRow");
      search?.removeAttribute("role");
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
/*! TableSorter (FORK) v2.32.0 */
/*! tablesorter (FORK) - updated 2024-08-13 (v2.32.0)*/
/*! Widget: storage - updated 2018-03-18 (v2.30.0) */
/*! Widget: uitheme - updated 2018-03-18 (v2.30.0) */
/*! Widget: columns - updated 5/24/2017 (v2.28.11) */
/*! Widget: filter - updated 2018-03-18 (v2.30.0) */
/*! Widget: stickyHeaders - updated 9/27/2017 (v2.29.0) */
/*! Widget: resizable - updated 2018-03-26 (v2.30.2) */
/*! Widget: saveSort - updated 2018-03-19 (v2.30.1) */
/*! Bundled license information:

jquery/dist/jquery.js:
  (*!
   * jQuery JavaScript Library v3.8.0
   * https://jquery.com/
   *
   * Copyright OpenJS Foundation and other contributors
   * Released under the MIT license
   * https://jquery.com/license/
   *
   * Date: 2026-11-17T15:47Z
   *)
*/
