(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/CartDrawer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function CartDrawer() {
    _s();
    const { items, isLoaded, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal, total } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    if (!isCartOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-in absolute inset-0 bg-[#17191b]/50 backdrop-blur-xs",
                onClick: ()=>setIsCartOpen(false)
            }, void 0, false, {
                fileName: "[project]/src/components/CartDrawer.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-y-0 right-0 max-w-full flex pl-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "animate-drawer-in w-screen max-w-md bg-[#f9faf7] shadow-2xl flex flex-col border-l border-[#c5c6ca]/40",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-6 py-5 bg-white border-b border-[#c5c6ca]/30 flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined text-[#191c1b] text-xl",
                                            children: "shopping_bag"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 35,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-lg font-bold text-[#191c1b]",
                                            children: [
                                                "Your Cart (",
                                                items.reduce((acc, i)=>acc + i.quantity, 0),
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 38,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setIsCartOpen(false),
                                    className: "w-11 h-11 rounded-full bg-[#f3f4f1] text-[#44474a] hover:text-[#191c1b] flex items-center justify-center transition-colors",
                                    "aria-label": "Close cart",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "material-symbols-outlined text-[18px]",
                                        children: "close"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 48,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#bcf511]/20 px-6 py-2.5 border-b border-[#bcf511]/30 flex items-center gap-2 text-xs font-semibold text-[#151f00]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "material-symbols-outlined text-[16px] text-[#4d6700]",
                                    children: "verified"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Free Insured Doorstep Delivery Included Across Pakistan"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto px-6 py-4 space-y-4",
                            children: !isLoaded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                role: "status",
                                className: "py-16 text-center text-sm text-[#6b6e70]",
                                children: "Checking your saved cart…"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 65,
                                columnNumber: 15
                            }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center py-16 flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-16 h-16 rounded-full bg-[#edeeeb] flex items-center justify-center text-[#6b6e70] mb-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined text-3xl",
                                            children: "shopping_cart_checkout"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 71,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-bold text-lg text-[#191c1b]",
                                        children: "Your cart is empty"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 75,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-[#44474a] mt-1 max-w-xs",
                                        children: "Discover reliable LiFePO4 battery power stations designed for outage resilience."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 78,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/power-stations",
                                        onClick: ()=>setIsCartOpen(false),
                                        className: "mt-6 inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-lg bg-[#17191b] text-white text-sm font-semibold hover:bg-[#bcf511] hover:text-[#151f00] transition-colors",
                                        children: "Explore Power Stations"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CartDrawer.tsx",
                                        lineNumber: 82,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CartDrawer.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, this) : items.map(({ product, quantity, expansionTier = 0 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "wq-card shadow-xs bg-white p-4 border border-[#c5c6ca]/30 flex gap-3.5 items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-20 h-20 rounded-xl bg-[#f3f4f1] flex items-center justify-center p-2 shrink-0 border border-[#c5c6ca]/20",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: product.image,
                                                alt: product.name,
                                                className: "max-h-full max-w-full object-contain"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CartDrawer.tsx",
                                                lineNumber: 97,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 96,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "font-bold text-sm text-[#191c1b] truncate",
                                                    children: product.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-[#6b6e70] mt-0.5",
                                                    children: [
                                                        (product.capacityWh + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expansionCapacity"])(expansionTier)).toLocaleString(),
                                                        " Wh • ",
                                                        product.acContinuousW,
                                                        "W Pure Sine",
                                                        expansionTier > 0 && ` • +${expansionTier} Expansion Pack${expansionTier > 1 ? "s" : ""}`
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-black text-[#191c1b] mt-1",
                                                    children: [
                                                        "PKR ",
                                                        ((product.price + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expansionPrice"])(expansionTier)) * quantity).toLocaleString()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 112,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between mt-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center border border-[#c5c6ca]/40 rounded-lg overflow-hidden bg-[#f9faf7]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>updateQuantity(product.id, quantity - 1, expansionTier),
                                                                    className: "w-11 h-11 flex items-center justify-center hover:bg-[#edeeeb] text-[#191c1b]",
                                                                    "aria-label": "Decrease quantity",
                                                                    children: "-"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                                    lineNumber: 118,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "w-8 text-center text-xs font-bold",
                                                                    children: quantity
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                                    lineNumber: 126,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>updateQuantity(product.id, quantity + 1, expansionTier),
                                                                    className: "w-11 h-11 flex items-center justify-center hover:bg-[#edeeeb] text-[#191c1b]",
                                                                    "aria-label": "Increase quantity",
                                                                    children: "+"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                                    lineNumber: 129,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                                            lineNumber: 117,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>removeFromCart(product.id, expansionTier),
                                                            className: "text-xs text-[#ba1a1a] hover:underline font-medium min-h-11 inline-flex items-center",
                                                            children: "Remove"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                                            lineNumber: 139,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 116,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 104,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, `${product.id}-${expansionTier}`, true, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 92,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this),
                        isLoaded && items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-6 py-5 bg-white border-t border-[#c5c6ca]/30 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-[#44474a]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Subtotal"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold text-[#191c1b]",
                                                    children: [
                                                        "PKR ",
                                                        subtotal.toLocaleString()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 157,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-[#44474a]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Doorstep Delivery"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 164,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#4d6700] font-bold",
                                                    children: "FREE"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 165,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 163,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-[#191c1b] text-base font-extrabold pt-2 border-t border-[#c5c6ca]/30",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Total Amount"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg",
                                                    children: [
                                                        "PKR ",
                                                        total.toLocaleString()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-2 space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/checkout",
                                            onClick: ()=>setIsCartOpen(false),
                                            className: "w-full inline-flex items-center justify-center gap-2 min-h-11 py-3.5 rounded-xl bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] font-bold text-sm tracking-wide transition-all shadow-md",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Proceed to Checkout"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "material-symbols-outlined text-[18px]",
                                                    children: "arrow_forward"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 174,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setIsCartOpen(false),
                                            className: "w-full min-h-11 py-2.5 text-xs text-[#6b6e70] hover:text-[#191c1b] transition-colors",
                                            children: "Continue Shopping"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/CartDrawer.tsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CartDrawer.tsx",
                                    lineNumber: 173,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CartDrawer.tsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CartDrawer.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/CartDrawer.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CartDrawer.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s(CartDrawer, "CuRX+T0lOP2DoA3x7qnAr/sYUms=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CartDrawer;
var _c;
__turbopack_context__.k.register(_c, "CartDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// Evaluated once at module load so the value is stable during prerendering.
// Reading new Date() inside the render body fails the cacheComponents check.
const CURRENT_YEAR = new Date().getFullYear();
const SOCIAL_LINKS = [
    {
        name: "tiktok",
        label: "TikTok",
        href: "https://www.tiktok.com/@wattqila"
    },
    {
        name: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/wattqila/"
    },
    {
        name: "whatsapp",
        label: "WhatsApp",
        href: "https://wa.me/923138869009"
    },
    {
        name: "twitter",
        label: "Twitter / X",
        href: "https://x.com/wattqila"
    }
];
function SocialIcon({ name }) {
    const shared = {
        viewBox: "0 0 24 24",
        "aria-hidden": true,
        className: "h-[18px] w-[18px]"
    };
    if (name === "instagram") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...shared,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "3",
                    width: "18",
                    height: "18",
                    rx: "5"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "4"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "17.4",
                    cy: "6.6",
                    r: "1.1",
                    fill: "currentColor",
                    stroke: "none"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this);
    }
    if (name === "tiktok") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...shared,
            fill: "currentColor",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16.6 3c.35 2.25 1.55 3.5 3.65 3.75v2.4c-1.35.1-2.55-.3-3.65-1.1v5.95a5.55 5.55 0 1 1-5.55-5.55c.3 0 .6 0 .9.05v2.5a3.05 3.05 0 1 0 2.1 2.9V3h2.55Z"
            }, void 0, false, {
                fileName: "[project]/src/components/Footer.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 48,
            columnNumber: 7
        }, this);
    }
    if (name === "whatsapp") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...shared,
            fill: "currentColor",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.55 3.7-8.25 8.26-8.25 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.24-8.24 8.24Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m16.8 15.6-1.18-.57c-.16-.08-.27-.12-.39.08-.11.2-.45.57-.55.69-.1.12-.2.13-.37.04-.16-.08-.7-.26-1.33-.82-.49-.44-.82-.98-.92-1.15-.1-.16-.01-.25.07-.33.08-.08.16-.2.24-.29.08-.1.1-.16.16-.27.05-.1.03-.2-.02-.29-.04-.08-.38-.92-.52-1.25-.14-.33-.28-.29-.39-.3h-.33c-.11 0-.29.04-.45.2-.15.17-.59.57-.59 1.39s.6 1.61.69 1.72c.08.1 1.18 1.8 2.87 2.53.4.17.71.27.96.35.4.13.76.11 1.05.07.32-.05.98-.4 1.12-.79.14-.39.14-.72.1-.79-.04-.07-.15-.11-.33-.2Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 58,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 56,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...shared,
        fill: "currentColor",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M22.16 5.7c.01.15.01.3.01.45 0 4.72-3.59 10.16-10.17 10.16a10.1 10.1 0 0 1-5.47-1.6c.14.02.28.03.42.03 3.33 0 6.4-2.27 7.23-5.3-.34.07-.69.1-1.05.1a3.72 3.72 0 0 1-3.48-2.58c.46.09.96.07 1.4-.03a3.72 3.72 0 0 1-2.98-3.65v-.05c.5.28 1.08.45 1.7.47a3.71 3.71 0 0 1 1.15-4.96 10.55 10.55 0 0 0 7.66 3.88 3.72 3.72 0 0 1-.08-.85 3.72 3.72 0 0 1 3.72-3.76c1.07 0 2.03.45 2.71 1.17a7.3 7.3 0 0 0 2.36-.9 3.71 3.71 0 0 1-1.63 2.05 7.38 7.38 0 0 0 2.15-.58 7.53 7.53 0 0 1-1.87 1.94Z"
        }, void 0, false, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 65,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_c = SocialIcon;
function SocialLink({ name, label, href }) {
    const className = "group/social inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c5c6ca]/60 bg-white text-[#44474a] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#bcf511] hover:bg-[#bcf511] hover:text-[#151f00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d6700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f4f1]";
    const inner = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SocialIcon, {
                name: name
            }, void 0, false, {
                fileName: "[project]/src/components/Footer.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/Footer.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
    if (href.startsWith("http")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": label,
            title: label,
            className: className,
            children: inner
        }, void 0, false, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 90,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        "aria-label": label,
        title: label,
        className: className,
        children: inner
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
_c1 = SocialLink;
function Footer() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { isAdmin } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const standaloneRoutes = [
        "/account/login",
        "/account/register",
        "/account/reset-password",
        "/account",
        "/account/orders",
        "/cart",
        "/checkout",
        "/order-success"
    ];
    if (standaloneRoutes.includes(pathname)) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        "data-global-footer": true,
        className: "w-full bg-[#f3f4f1] text-[#191c1b] wq-section border-t border-[#c5c6ca]/30 mt-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[1360px] mx-auto wq-gutter",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-motion-stagger": true,
                    className: "grid grid-cols-2 md:grid-cols-6 gap-[clamp(1rem,2.5vw,2rem)] mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-span-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-10 w-10 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 border border-[#c5c6ca]/30 shadow-xs",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                alt: "WATTQILA Logo",
                                                className: "h-full w-full object-contain",
                                                src: "/images/brand/wattqila-logo-512.png"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 137,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 136,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg tracking-tight font-extrabold uppercase text-[#191c1b] leading-none",
                                                    children: "WATTQILA"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[10px] tracking-widest text-[#4d6700] font-semibold uppercase mt-0.5",
                                                    children: "Architectural Clean Power"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 147,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#44474a] max-w-sm mb-5 leading-relaxed",
                                    children: "Engineered clean energy systems, automotive-grade LiFePO4 storage, and advanced off-grid resilience designed for Pakistani homes, businesses, and field operations."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 153,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-1.5 h-1.5 rounded-full bg-[#bcf511]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 17
                                                }, this),
                                                "GRID RESILIENT"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase",
                                            children: "LOCAL HARDWARE WARRANTY"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 164,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center px-3 py-1 rounded-full bg-[#edeeeb] text-[11px] font-semibold tracking-wider text-[#191c1b] uppercase",
                                            children: "LiFePO4 CERTIFIED"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 167,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "wq-label-caps text-[#6b6e70] font-bold mb-2",
                                            children: "Follow WATTQILA"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 173,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center gap-2",
                                            children: SOCIAL_LINKS.map((social)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SocialLink, {
                                                    ...social
                                                }, social.name, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 178,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 176,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 172,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 134,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider",
                                    children: "Power Stations"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 186,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1 text-sm text-[#44474a]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/power-stations/ecoflow-delta-3-1800w",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "Delta 3 (1800W)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 191,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 190,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/power-stations/ecoflow-delta-3-ultra",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "Ultra 2400 Home"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 199,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 198,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/power-stations/ecoflow-river-3-max-plus",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "River 3 Max Plus"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 207,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 206,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/power-stations",
                                                className: "hover:text-[#191c1b] transition-colors font-semibold text-[#191c1b]",
                                                children: "View All Models →"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 215,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 214,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 185,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider",
                                    children: "Sizing & Tools"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1 text-sm text-[#44474a]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/calculator",
                                            className: "hover:text-[#191c1b] transition-colors",
                                            children: "Load Sizing Calculator"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 232,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.tsx",
                                        lineNumber: 231,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 230,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 226,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider",
                                    children: "Customer Account"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1 text-sm text-[#44474a]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/account/login",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "Customer Sign In"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 249,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 248,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/account/register",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "Create Account"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 257,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 256,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 247,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-[#191c1b] uppercase mb-4 tracking-wider",
                                    children: "Operations & Contact"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 269,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1 text-sm text-[#44474a]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/contact",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "Karachi Service Hub"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 274,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 273,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/about-us",
                                                className: "hover:text-[#191c1b] transition-colors",
                                                children: "About WattQila"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 282,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 281,
                                            columnNumber: 15
                                        }, this),
                                        isAdmin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/admin/dashboard",
                                                className: "hover:text-[#191c1b] transition-colors text-xs font-mono text-[#6b6e70]",
                                                children: "Admin Operations Console"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 291,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 290,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 272,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 268,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pt-8 border-t border-[#c5c6ca]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b6e70]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "© ",
                                CURRENT_YEAR,
                                " WATTQILA Energy Systems (Pvt) Ltd. All Rights Reserved."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 305,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                className: "hover:text-[#191c1b]",
                                children: "WhatsApp Consultation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Footer.tsx",
                                lineNumber: 307,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 306,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 304,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 131,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
_s(Footer, "2dWhyfz4qobH5Ok1vnwHF5LYSzI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c2 = Footer;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "SocialIcon");
__turbopack_context__.k.register(_c1, "SocialLink");
__turbopack_context__.k.register(_c2, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/MotionProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MotionProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/motion.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function MotionProvider({ children }) {
    _s();
    const scope = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const firstRun = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MotionProvider.useEffect": ()=>{
            let frame = 0;
            let context;
            // GSAP writes inline styles to `data-motion-*` elements. Waiting one frame
            // lets streamed/Suspense page content hydrate first; doing this in a layout
            // effect made React see styles it never rendered and caused hydration
            // mismatches on every route.
            frame = requestAnimationFrame({
                "MotionProvider.useEffect": ()=>{
                    context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].context({
                        "MotionProvider.useEffect": ()=>{
                            const root = scope.current;
                            if (!root) return;
                            const q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].utils.selector(root);
                            const cleanups = [];
                            const isFirstRun = firstRun.current;
                            firstRun.current = false;
                            const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].matchMedia();
                            mm.add({
                                desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
                                compact: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
                                reduced: "(prefers-reduced-motion: reduce)"
                            }, {
                                "MotionProvider.useEffect": (ctx)=>{
                                    const conditions = ctx.conditions;
                                    // Reduced motion: no inline opacity/transform is ever written, so
                                    // all content stays fully visible and no GSAP tween runs.
                                    if (conditions.reduced) return;
                                    const isDesktop = Boolean(conditions.desktop);
                                    const travel = isDesktop ? 26 : 14;
                                    const stagger = isDesktop ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].stagger : 0.05;
                                    // 1. Page-load timeline: nav, hero copy, CTAs and hero image.
                                    const intro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].timeline({
                                        defaults: {
                                            duration: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].duration,
                                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].ease
                                        }
                                    });
                                    if (isFirstRun) {
                                        const nav = q("[data-motion-nav]");
                                        if (nav.length) intro.from(nav, {
                                            opacity: 0,
                                            y: -12
                                        }, 0);
                                    }
                                    const heroHeading = q("[data-motion-hero-heading]");
                                    const heroText = q("[data-motion-hero-text]");
                                    const heroCta = q("[data-motion-hero-cta]");
                                    const heroImage = q("[data-motion-hero-image]");
                                    if (heroHeading.length) {
                                        intro.from(heroHeading, {
                                            opacity: 0,
                                            y: travel
                                        }, 0.05);
                                    }
                                    if (heroText.length) {
                                        intro.from(heroText, {
                                            opacity: 0,
                                            y: travel
                                        }, 0.12);
                                    }
                                    if (heroCta.length) {
                                        intro.from(heroCta, {
                                            opacity: 0,
                                            y: travel * 0.6,
                                            stagger
                                        }, 0.2);
                                    }
                                    if (heroImage.length) {
                                        intro.from(heroImage, {
                                            opacity: 0,
                                            x: isDesktop ? 32 : 12
                                        }, 0.15);
                                    }
                                    // 2. Scroll reveals for sections and standalone blocks.
                                    q("[data-motion-reveal]").forEach({
                                        "MotionProvider.useEffect": (element)=>{
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].from(element, {
                                                opacity: 0,
                                                y: travel,
                                                duration: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].duration,
                                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].ease,
                                                scrollTrigger: {
                                                    trigger: element,
                                                    start: "top 88%",
                                                    once: true
                                                }
                                            });
                                        }
                                    }["MotionProvider.useEffect"]);
                                    // 3. Staggered cards / list items inside grids and rows.
                                    q("[data-motion-stagger]").forEach({
                                        "MotionProvider.useEffect": (group)=>{
                                            const items = Array.from(group.children);
                                            if (!items.length) return;
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].from(items, {
                                                opacity: 0,
                                                y: travel * 0.7,
                                                duration: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].duration,
                                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].ease,
                                                stagger,
                                                scrollTrigger: {
                                                    trigger: group,
                                                    start: "top 85%",
                                                    once: true
                                                }
                                            });
                                        }
                                    }["MotionProvider.useEffect"]);
                                    // 4. Hover micro-interactions. `quickTo` keeps these on the GPU by
                                    //    animating only transform properties.
                                    q("[data-motion-hover]").forEach({
                                        "MotionProvider.useEffect": (element)=>{
                                            const moveY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].quickTo(element, "y", {
                                                duration: 0.35,
                                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].ease
                                            });
                                            const scaleTo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].quickTo(element, "scale", {
                                                duration: 0.35,
                                                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$motion$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["MOTION"].ease
                                            });
                                            const enter = {
                                                "MotionProvider.useEffect.enter": ()=>{
                                                    moveY(isDesktop ? -4 : -2);
                                                    scaleTo(isDesktop ? 1.02 : 1.01);
                                                }
                                            }["MotionProvider.useEffect.enter"];
                                            const leave = {
                                                "MotionProvider.useEffect.leave": ()=>{
                                                    moveY(0);
                                                    scaleTo(1);
                                                }
                                            }["MotionProvider.useEffect.leave"];
                                            element.addEventListener("mouseenter", enter);
                                            element.addEventListener("mouseleave", leave);
                                            cleanups.push({
                                                "MotionProvider.useEffect": ()=>{
                                                    element.removeEventListener("mouseenter", enter);
                                                    element.removeEventListener("mouseleave", leave);
                                                }
                                            }["MotionProvider.useEffect"]);
                                        }
                                    }["MotionProvider.useEffect"]);
                                    // 5. Desktop-only ambient parallax, scrubbed to scroll position.
                                    if (isDesktop) {
                                        q("[data-motion-parallax]").forEach({
                                            "MotionProvider.useEffect": (element)=>{
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].fromTo(element, {
                                                    yPercent: 0
                                                }, {
                                                    yPercent: -8,
                                                    ease: "none",
                                                    scrollTrigger: {
                                                        trigger: element.parentElement || element,
                                                        start: "top bottom",
                                                        end: "bottom top",
                                                        scrub: true
                                                    }
                                                });
                                            }
                                        }["MotionProvider.useEffect"]);
                                    }
                                }
                            }["MotionProvider.useEffect"]);
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                            return ({
                                "MotionProvider.useEffect": ()=>{
                                    cleanups.forEach({
                                        "MotionProvider.useEffect": (cleanup)=>cleanup()
                                    }["MotionProvider.useEffect"]);
                                    mm.revert();
                                }
                            })["MotionProvider.useEffect"];
                        }
                    }["MotionProvider.useEffect"], scope);
                }
            }["MotionProvider.useEffect"]);
            return ({
                "MotionProvider.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    context?.revert();
                }
            })["MotionProvider.useEffect"];
        }
    }["MotionProvider.useEffect"], [
        pathname
    ]);
    // `display: contents` keeps the provider transparent to the body flex shell.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: scope,
        className: "contents",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/MotionProvider.tsx",
        lineNumber: 184,
        columnNumber: 10
    }, this);
}
_s(MotionProvider, "PNxZEx/Z4xyG59zcOU5ahHAf1+E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = MotionProvider;
var _c;
__turbopack_context__.k.register(_c, "MotionProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AuthContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Navbar() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { totalItems, setIsCartOpen } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { user, isAuthenticated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Focused flows use their own Stitch-style headers on mobile, and auth
    // screens are standalone in the design. Keep the storefront shell everywhere
    // else so navigation and cart access stay available.
    const authOnlyRoutes = [
        "/account/login",
        "/account/register",
        "/account/reset-password"
    ];
    const pageHeaderRoutes = [
        "/account",
        "/account/orders",
        "/cart",
        "/checkout",
        "/order-success"
    ];
    const isAuthOnly = authOnlyRoutes.includes(pathname);
    const hasPageHeader = pageHeaderRoutes.includes(pathname);
    if (isAuthOnly) return null;
    const navLinks = [
        {
            label: "Home",
            href: "/"
        },
        {
            label: "Power Stations",
            href: "/power-stations"
        },
        {
            label: "Find Your Power Station",
            href: "/calculator",
            isSpecial: true
        },
        {
            label: "About Us",
            href: "/about-us"
        },
        {
            label: "Contact",
            href: "/contact"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        "data-motion-nav": true,
        className: `fixed top-0 left-0 right-0 z-50 wq-glass bg-[#f9faf7]/90 border-b border-[#17191b]/5 shadow-[0_1px_8px_rgba(0,0,0,0.03)] ${hasPageHeader ? "hidden lg:block" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-20 max-w-[1360px] mx-auto wq-gutter flex items-center justify-between gap-2 sm:gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "flex min-w-0 items-center gap-2 sm:gap-3 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-11 w-11 rounded-xl overflow-hidden flex items-center justify-center bg-white p-1 shadow-sm transition-transform duration-300 group-hover:scale-105 border border-[#c5c6ca]/30",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    alt: "WATTQILA Logo",
                                    className: "h-full w-full object-contain",
                                    src: "/images/brand/wattqila-logo-512.png"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xl tracking-tight font-extrabold text-[#191c1b] uppercase leading-none font-sans",
                                        children: "WATTQILA"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 65,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden min-[420px]:block text-[10px] tracking-widest text-[#4d6700] font-semibold uppercase mt-0.5",
                                        children: "POWER WITHOUT GUESSWORK"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden lg:flex items-center gap-1 xl:gap-2",
                        children: navLinks.map((link)=>{
                            const isActive = pathname === link.href;
                            if (link.isSpecial) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: link.href,
                                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#bcf511]/25 hover:bg-[#bcf511] text-[#151f00] text-sm font-semibold transition-all duration-200 border border-[#bcf511]/40",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-[#4d6700] animate-pulse"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Navbar.tsx",
                                            lineNumber: 86,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: link.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Navbar.tsx",
                                            lineNumber: 87,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, link.href, true, {
                                    fileName: "[project]/src/components/Navbar.tsx",
                                    lineNumber: 81,
                                    columnNumber: 17
                                }, this);
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: link.href,
                                className: `relative px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? "text-[#191c1b] font-bold bg-[#edeeeb]" : "text-[#44474a] hover:text-[#191c1b] hover:bg-[#f3f4f1] font-medium"}`,
                                children: link.label
                            }, link.href, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 93,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex shrink-0 items-center gap-1 sm:gap-3",
                        children: [
                            isAuthenticated && user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: user.role === "admin" ? "/admin/dashboard" : "/account",
                                className: "flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f3f4f1] hover:bg-[#e7e8e6] text-xs font-bold text-[#191c1b] transition-all",
                                title: "My Account",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-6 h-6 rounded-full bg-[#17191b] text-white flex items-center justify-center text-[10px]",
                                        children: user.name ? user.name[0].toUpperCase() : "U"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 117,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden md:inline max-w-[80px] truncate",
                                        children: user.name.split(" ")[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 120,
                                        columnNumber: 15
                                    }, this),
                                    user.role === "admin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline text-[9px] bg-[#bcf511]/40 text-[#151f00] px-1.5 py-0.5 rounded font-extrabold uppercase",
                                        children: "Admin"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 124,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/account/login",
                                className: "hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#44474a] hover:text-[#191c1b] px-3 py-2 rounded-lg hover:bg-[#f3f4f1] transition-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "material-symbols-outlined text-[18px]",
                                        children: "account_circle"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Sign In"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 137,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/power-stations",
                                className: "hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#bcf511] hover:bg-[#b9f208] text-[#151f00] text-xs font-bold tracking-wide transition-all shadow-[0_4px_16px_rgba(188,245,17,0.35)] hover:-translate-y-0.5",
                                children: "Shop Now"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setIsCartOpen(true),
                                "aria-label": "Shopping Cart",
                                className: "relative w-11 h-11 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center cursor-pointer shadow-sm transition-transform hover:scale-105 active:scale-95 shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "material-symbols-outlined text-[20px]",
                                        children: "shopping_bag"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    totalItems > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 bg-[#bcf511] text-[#151f00] text-xs font-black rounded-full flex items-center justify-center shadow",
                                        children: totalItems
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.tsx",
                                        lineNumber: 159,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setMobileMenuOpen(!mobileMenuOpen),
                                className: "lg:hidden w-11 h-11 rounded-lg bg-[#edeeeb] text-[#191c1b] flex items-center justify-center shrink-0",
                                "aria-label": "Toggle navigation menu",
                                "aria-expanded": mobileMenuOpen,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "material-symbols-outlined text-[24px]",
                                    children: mobileMenuOpen ? "close" : "menu"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.tsx",
                                    lineNumber: 173,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-menu-down lg:hidden bg-[#f9faf7] border-b border-[#c5c6ca]/30 px-6 py-5 shadow-lg space-y-1",
                children: [
                    navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: link.href,
                            onClick: ()=>setMobileMenuOpen(false),
                            className: `flex items-center min-h-11 px-3 rounded-lg text-base transition-colors ${pathname === link.href ? "text-[#191c1b] font-bold bg-[#edeeeb]" : "text-[#44474a] font-medium hover:bg-[#f3f4f1]"}`,
                            children: link.label
                        }, link.href, false, {
                            fileName: "[project]/src/components/Navbar.tsx",
                            lineNumber: 184,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-3 mt-2 border-t border-[#c5c6ca]/20 space-y-2",
                        children: [
                            isAuthenticated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: user?.role === "admin" ? "/admin/dashboard" : "/account",
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "w-full inline-flex items-center justify-center min-h-11 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] font-bold text-sm",
                                children: user?.role === "admin" ? "Admin Console" : "My Account Dashboard"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 200,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/account/login",
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "w-full inline-flex items-center justify-center min-h-11 py-2.5 rounded-lg bg-[#f3f4f1] text-[#191c1b] font-bold text-sm",
                                children: "Sign In / Register"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 208,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/power-stations",
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "w-full inline-flex items-center justify-center min-h-11 py-3 rounded-lg bg-[#bcf511] text-[#151f00] font-bold text-sm shadow-md",
                                children: "Explore Power Stations"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.tsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 198,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 182,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Navbar.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(Navbar, "nZlu3IJGY4MdCeYZYzJKF2fkKSs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/react.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthStateProvider({ children }) {
    _s();
    const { data: session, status, update } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const user = session?.user?.id ? session.user : null;
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthStateProvider.useCallback[login]": async (email, password)=>{
            try {
                const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signIn"])("credentials", {
                    email,
                    password,
                    redirect: false
                });
                if (!result || result.error) {
                    return {
                        success: false,
                        error: "Invalid email or password"
                    };
                }
                const refreshed = await update();
                const signedInUser = refreshed?.user?.id ? refreshed.user : undefined;
                return signedInUser ? {
                    success: true,
                    user: signedInUser
                } : {
                    success: false,
                    error: "Could not restore your session. Please try again."
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }
    }["AuthStateProvider.useCallback[login]"], [
        update
    ]);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthStateProvider.useCallback[register]": async (name, email, phone, password)=>{
            try {
                const response = await fetch("/api/account/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "same-origin",
                    body: JSON.stringify({
                        name,
                        email,
                        phone,
                        password
                    })
                });
                const data = await response.json();
                if (!response.ok || !data.success) {
                    return {
                        success: false,
                        error: data.error || "Registration failed"
                    };
                }
                // Auth.js Credentials deliberately does not persist user records; the
                // existing account store owns registration while Auth.js owns sign-in.
                const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signIn"])("credentials", {
                    email,
                    password,
                    redirect: false
                });
                if (!result || result.error) {
                    return {
                        success: false,
                        error: "Account created. Please sign in with your new account."
                    };
                }
                const refreshed = await update();
                const registeredUser = refreshed?.user?.id ? refreshed.user : undefined;
                return registeredUser ? {
                    success: true,
                    user: registeredUser
                } : {
                    success: false,
                    error: "Account created. Please sign in with your new account."
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }
    }["AuthStateProvider.useCallback[register]"], [
        update
    ]);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthStateProvider.useCallback[logout]": async ()=>{
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])({
                redirect: false
            });
        }
    }["AuthStateProvider.useCallback[logout]"], []);
    const updateProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthStateProvider.useCallback[updateProfile]": async (updates)=>{
            if (!user) return false;
            try {
                const response = await fetch("/api/account", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "same-origin",
                    body: JSON.stringify({
                        id: user.id,
                        updates
                    })
                });
                const data = await response.json();
                if (!response.ok || !data.success) return false;
                await update();
                return true;
            } catch  {
                return false;
            }
        }
    }["AuthStateProvider.useCallback[updateProfile]"], [
        update,
        user
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isLoading: status === "loading",
            login,
            register,
            logout,
            updateProfile,
            isAuthenticated: !!user,
            isAdmin: user?.role === "admin"
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AuthContext.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
_s(AuthStateProvider, "dyZtvfE9Yb8dKIOZSwEvXZKcst0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"]
    ];
});
_c = AuthStateProvider;
function AuthProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthStateProvider, {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/context/AuthContext.tsx",
            lineNumber: 116,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/context/AuthContext.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_c1 = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c, _c1;
__turbopack_context__.k.register(_c, "AuthStateProvider");
__turbopack_context__.k.register(_c1, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/CartContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "PROMO_RATE",
    ()=>PROMO_RATE,
    "VALID_PROMO_CODE",
    ()=>VALID_PROMO_CODE,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
/** Keep these in sync with the order API's validation limits. */ const MAX_LINE_ITEMS = 20;
const MAX_QUANTITY = 10;
const EMPTY_STATE = {
    items: [],
    promoCode: null,
    isLoaded: false
};
let state = EMPTY_STATE;
const listeners = new Set();
function emit(next) {
    state = next;
    listeners.forEach((listener)=>listener());
}
function subscribe(listener) {
    listeners.add(listener);
    return ()=>{
        listeners.delete(listener);
    };
}
function getSnapshot() {
    return state;
}
function getServerSnapshot() {
    return EMPTY_STATE;
}
let initialised = false;
async function initCart() {
    if (initialised) return;
    initialised = true;
    try {
        const savedItems = localStorage.getItem("wattqila_cart");
        const savedPromo = localStorage.getItem("wattqila_promo");
        const parsed = savedItems ? JSON.parse(savedItems) : [];
        const rawItems = Array.isArray(parsed) ? parsed : [];
        // Keep saved items available while the current catalog is fetched. This
        // also lets add-to-cart actions during startup survive the refresh below.
        emit({
            items: rawItems.slice(0, MAX_LINE_ITEMS),
            promoCode: savedPromo || null,
            isLoaded: false
        });
        // Rebuild from the repository-backed catalog so admin edits and deletions
        // are reflected immediately and stale prices never reach checkout.
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("Could not refresh the product catalog");
        const data = await response.json();
        const products = Array.isArray(data.products) ? data.products : [];
        const items = state.items.map((raw)=>{
            const product = products.find((p)=>p.id === raw?.product?.id);
            if (!product) return null;
            const quantity = Math.min(MAX_QUANTITY, Math.max(1, Math.floor(Number(raw.quantity) || 1)));
            const tier = product.expandable && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALID_EXPANSION_TIERS"].includes(raw.expansionTier ?? 0) ? raw.expansionTier ?? 0 : 0;
            return {
                product,
                quantity,
                expansionTier: tier
            };
        }).filter((item)=>item !== null).slice(0, MAX_LINE_ITEMS);
        emit({
            items,
            promoCode: state.promoCode,
            isLoaded: true
        });
    } catch  {
        emit({
            ...state,
            isLoaded: true
        });
    }
}
const VALID_PROMO_CODE = "WATTQILA10";
const PROMO_RATE = 0.1;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function CartProvider({ children }) {
    _s();
    const cart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, getSnapshot, getServerSnapshot);
    const { items, promoCode, isLoaded } = cart;
    const [isCartOpen, setIsCartOpen] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            initCart();
        }
    }["CartProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            if (!isLoaded) return;
            try {
                localStorage.setItem("wattqila_cart", JSON.stringify(items));
                if (promoCode) localStorage.setItem("wattqila_promo", promoCode);
                else localStorage.removeItem("wattqila_promo");
            } catch  {
            /* storage unavailable — keep in-memory state */ }
        }
    }["CartProvider.useEffect"], [
        items,
        promoCode,
        isLoaded
    ]);
    const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[addToCart]": (product, quantity = 1, expansionTier = 0)=>{
            const amount = Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
            if (state.items.length >= MAX_LINE_ITEMS && !state.items.some({
                "CartProvider.useCallback[addToCart]": (i)=>i.product.id === product.id && i.expansionTier === expansionTier
            }["CartProvider.useCallback[addToCart]"])) {
                return;
            }
            emit({
                ...state,
                items: ({
                    "CartProvider.useCallback[addToCart]": ()=>{
                        const existing = state.items.find({
                            "CartProvider.useCallback[addToCart].existing": (i)=>i.product.id === product.id && i.expansionTier === expansionTier
                        }["CartProvider.useCallback[addToCart].existing"]);
                        if (existing) {
                            return state.items.map({
                                "CartProvider.useCallback[addToCart]": (i)=>i.product.id === product.id && i.expansionTier === expansionTier ? {
                                        ...i,
                                        quantity: Math.min(MAX_QUANTITY, i.quantity + amount)
                                    } : i
                            }["CartProvider.useCallback[addToCart]"]);
                        }
                        return [
                            ...state.items,
                            {
                                product,
                                quantity: amount,
                                expansionTier
                            }
                        ];
                    }
                })["CartProvider.useCallback[addToCart]"]()
            });
            setIsCartOpen(true);
        }
    }["CartProvider.useCallback[addToCart]"], []);
    const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[removeFromCart]": (productId, expansionTier)=>{
            emit({
                ...state,
                items: state.items.filter({
                    "CartProvider.useCallback[removeFromCart]": (i)=>i.product.id !== productId || expansionTier !== undefined && i.expansionTier !== expansionTier
                }["CartProvider.useCallback[removeFromCart]"])
            });
        }
    }["CartProvider.useCallback[removeFromCart]"], []);
    const updateQuantity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[updateQuantity]": (productId, quantity, expansionTier)=>{
            const matches = {
                "CartProvider.useCallback[updateQuantity].matches": (i)=>i.product.id === productId && (expansionTier === undefined || i.expansionTier === expansionTier)
            }["CartProvider.useCallback[updateQuantity].matches"];
            if (quantity <= 0) {
                emit({
                    ...state,
                    items: state.items.filter({
                        "CartProvider.useCallback[updateQuantity]": (i)=>!matches(i)
                    }["CartProvider.useCallback[updateQuantity]"])
                });
                return;
            }
            const capped = Math.min(MAX_QUANTITY, Math.floor(quantity));
            emit({
                ...state,
                items: state.items.map({
                    "CartProvider.useCallback[updateQuantity]": (i)=>matches(i) ? {
                            ...i,
                            quantity: capped
                        } : i
                }["CartProvider.useCallback[updateQuantity]"])
            });
        }
    }["CartProvider.useCallback[updateQuantity]"], []);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[clearCart]": ()=>{
            emit({
                ...state,
                items: [],
                promoCode: null
            });
        }
    }["CartProvider.useCallback[clearCart]"], []);
    const applyPromo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[applyPromo]": (code)=>{
            if (code.trim().toUpperCase() !== VALID_PROMO_CODE) return false;
            emit({
                ...state,
                promoCode: VALID_PROMO_CODE
            });
            return true;
        }
    }["CartProvider.useCallback[applyPromo]"], []);
    const clearPromo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CartProvider.useCallback[clearPromo]": ()=>{
            emit({
                ...state,
                promoCode: null
            });
        }
    }["CartProvider.useCallback[clearPromo]"], []);
    const subtotal = items.reduce((sum, item)=>{
        const unitPrice = item.product.price + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["expansionPrice"])(item.expansionTier ?? 0);
        return sum + unitPrice * item.quantity;
    }, 0);
    const discount = promoCode ? Math.round(subtotal * PROMO_RATE) : 0;
    const total = subtotal - discount;
    const totalItems = items.reduce((sum, item)=>sum + item.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            items,
            isLoaded,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            promoCode,
            applyPromo,
            clearPromo,
            subtotal,
            discount,
            total,
            totalItems,
            isCartOpen,
            setIsCartOpen
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartContext.tsx",
        lineNumber: 226,
        columnNumber: 5
    }, this);
}
_s(CartProvider, "fLsv8WRV2Apv7uT+tEwc8NQeoWs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = CartProvider;
function useCart() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
_s1(useCart, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/products.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "EXPANSION_PACK_PRICE",
    ()=>EXPANSION_PACK_PRICE,
    "EXPANSION_PACK_WH",
    ()=>EXPANSION_PACK_WH,
    "PRODUCTS",
    ()=>PRODUCTS,
    "VALID_EXPANSION_TIERS",
    ()=>VALID_EXPANSION_TIERS,
    "expansionCapacity",
    ()=>expansionCapacity,
    "expansionPrice",
    ()=>expansionPrice,
    "getProductById",
    ()=>getProductById,
    "getProductBySlug",
    ()=>getProductBySlug
]);
const EXPANSION_PACK_WH = 2048;
const EXPANSION_PACK_PRICE = 210000;
const VALID_EXPANSION_TIERS = [
    0,
    1,
    3
];
function expansionPrice(tier = 0) {
    return tier * EXPANSION_PACK_PRICE;
}
function expansionCapacity(tier = 0) {
    return tier * EXPANSION_PACK_WH;
}
const PRODUCTS = [
    {
        id: "river-3",
        slug: "ecoflow-river-3-300w",
        name: "EcoFlow RIVER 3 (300W)",
        series: "RIVER Series",
        tagline: "Ultra-compact portable power station for laptops, Wi-Fi routers, field creators, and outdoor mobility.",
        badge: "Compact Mobility",
        price: 55999,
        formattedPrice: "PKR 55,999",
        capacityWh: 245,
        acContinuousW: 300,
        surgeW: 600,
        batteryChemistry: "LiFePO4 (Lithium Iron Phosphate)",
        cycleLife: "3,000+ cycles to 80%+ capacity",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 3.55,
        dimensions: "25.5 x 21.2 x 11.3 cm",
        portsCount: 6,
        portsBreakdown: {
            ac: "1x Pure Sine Wave Universal Outlet (230V / 50Hz)",
            usbC: "1x 100W USB-C PD Fast Charge",
            usbA: "2x 12W USB-A Outlets",
            dcCar: "1x 12.6V / 10A Car Cigarette Lighter Socket"
        },
        rechargeTimes: {
            wallAc: "1.0 Hour (0 to 100% via X-Stream AC input)",
            solarMppt: "2.6 Hours (110W Max Solar Input)",
            car12V: "3.2 Hours via 12V Car Port"
        },
        image: "/images/products/river-3-300w/optimized/main.webp",
        heroImage: "/images/products/river-3-300w/optimized/front.webp",
        features: [
            "Ultra-compact form factor weighing only 3.55 kg for portable grab-and-go energy",
            "100W USB-C Power Delivery port for full-speed laptop & MacBook charging",
            "X-Stream fast AC charging charges from 0% to 100% in exactly 60 minutes",
            "Long-lasting EV-grade LiFePO4 cells with 3,000+ cycles (10 years daily use)",
            "<10ms seamless UPS mode prevents desktop computers and Wi-Fi routers from restarting during power cuts"
        ],
        recommendedUse: [
            "Wi-Fi Routers & Fibre ONTs",
            "MacBook / Office Laptops & Phones",
            "Table Fans & LED Room Lighting",
            "Outdoor Photography & Camping"
        ],
        appliancesRuntime: [
            {
                name: "Wi-Fi Router + Fiber ONT (15W)",
                watts: 15,
                hours: "~15 Hours"
            },
            {
                name: "Office Laptop (65W)",
                watts: 65,
                hours: "~3.5 Recharges"
            },
            {
                name: "DC Inverter Fan (35W)",
                watts: 35,
                hours: "~6.5 Hours"
            },
            {
                name: "LED Room Lights (20W)",
                watts: 20,
                hours: "~11 Hours"
            },
            {
                name: "Smartphone (15W)",
                watts: 15,
                hours: "~16 Recharges"
            }
        ],
        expandable: false
    },
    {
        id: "river-3-max-plus",
        slug: "ecoflow-river-3-max-plus",
        name: "EcoFlow RIVER 3 Max Plus",
        series: "RIVER Series",
        tagline: "Modular stacked power system: 858Wh capacity for extended home office and CPAP medical backup.",
        badge: "Modular Expandable",
        price: 119399,
        formattedPrice: "PKR 119,399",
        capacityWh: 858,
        acContinuousW: 600,
        surgeW: 1200,
        batteryChemistry: "LiFePO4 (Lithium Iron Phosphate)",
        cycleLife: "3,000+ cycles to 80%+ capacity",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 8.8,
        dimensions: "25.5 x 21.2 x 23.5 cm",
        portsCount: 8,
        portsBreakdown: {
            ac: "3x Pure Sine Wave Universal Outlets (230V / 50Hz)",
            usbC: "1x 140W USB-C PD + 1x 100W USB-C",
            usbA: "2x 12W USB-A Outlets",
            dcCar: "1x 12.6V / 10A Car Outlet"
        },
        rechargeTimes: {
            wallAc: "1.2 Hours (0 to 100% AC Fast Recharge)",
            solarMppt: "4.5 Hours (220W Solar Input)",
            car12V: "8.5 Hours via Car Adapter"
        },
        image: "/images/products/river-3-max-plus/optimized/main.webp",
        heroImage: "/images/products/river-3-max-plus/optimized/main.webp",
        features: [
            "Modular dual-tier stacked design (RIVER 3 Plus docked with EB600 pack)",
            "High 858Wh capacity provides overnight runtime for critical electronics",
            "Triple Pure Sine Wave AC outlets running multiple workstations simultaneously",
            "High-speed 140W USB-C PD 3.1 port powers top-tier workstation laptops",
            "Whisper-quiet thermal management ensures silent bedroom and desk operation"
        ],
        recommendedUse: [
            "Overnight Medical Equipment & CPAP",
            "Multi-Monitor Home Office Setup",
            "Inverter Room Fans & Ambient Lights",
            "Field Videography & Drone Recharging"
        ],
        appliancesRuntime: [
            {
                name: "Medical CPAP Machine (40W)",
                watts: 40,
                hours: "~18 Hours"
            },
            {
                name: "Dual-Screen Office Setup (120W)",
                watts: 120,
                hours: "~6.5 Hours"
            },
            {
                name: "DC Inverter Fan (35W)",
                watts: 35,
                hours: "~22 Hours"
            },
            {
                name: "Wi-Fi Router + Fiber ONT (15W)",
                watts: 15,
                hours: "~50 Hours"
            },
            {
                name: "Laptop Recharges (65W)",
                watts: 65,
                hours: "~12 Recharges"
            }
        ],
        expandable: true,
        maxExpandableWh: 858
    },
    {
        id: "delta-3-classic",
        slug: "ecoflow-delta-3-classic",
        name: "EcoFlow DELTA 3 Classic",
        series: "DELTA 3 Series",
        tagline: "High-durability 1800W daily load-shedding backup with 4,000 cycle EV-grade LFP battery.",
        badge: "Value Home Backup",
        price: 154999,
        formattedPrice: "PKR 154,999",
        capacityWh: 1024,
        acContinuousW: 1800,
        surgeW: 2400,
        batteryChemistry: "LiFePO4 (EV Grade)",
        cycleLife: "4,000 cycles to 80%+ capacity (10+ years daily use)",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 12.0,
        dimensions: "40.0 x 21.1 x 28.1 cm",
        portsCount: 11,
        portsBreakdown: {
            ac: "4x Universal Pure Sine Wave Outlets (230V / 50Hz)",
            usbC: "2x 100W Power Delivery Fast Charge",
            usbA: "2x 18W Quick Charge 3.0",
            dcCar: "1x 12.6V / 10A Car Outlet"
        },
        rechargeTimes: {
            wallAc: "56 Minutes (0 to 80% via 1500W AC input)",
            solarMppt: "2.3 Hours (500W MPPT Solar Input)",
            car12V: "9.5 Hours via Car Outlet"
        },
        image: "/images/products/delta-3-classic/optimized/main.webp",
        heroImage: "/images/products/delta-3-classic/optimized/front.webp",
        features: [
            "1800W continuous output (2400W X-Boost) runs inverter refrigerators and heavy home appliances",
            "4,000 battery cycles to 80%+ capacity delivers more than a decade of daily load-shedding cycles",
            "0% to 80% AC fast wall recharge in just 56 minutes",
            "Quad universal AC outlets accommodate Pakistan 2-pin and 3-pin plugs without adaptors",
            "Zero-downtime <10ms UPS transfer ensures desktop PCs and internet never drop connection"
        ],
        recommendedUse: [
            "Inverter Refrigerators & Deep Freezers",
            "Ceiling Fans, TV & Home Lighting",
            "Desktop Gaming PC & Workstations",
            "Kitchen Blenders & Microwave Ovens"
        ],
        appliancesRuntime: [
            {
                name: "Inverter Refrigerator (120W avg)",
                watts: 120,
                hours: "~7-8 Hours"
            },
            {
                name: "Ceiling Fan + 2x LED Lights (55W)",
                watts: 55,
                hours: "~16 Hours"
            },
            {
                name: "Desktop PC + Monitor (150W)",
                watts: 150,
                hours: "~6 Hours"
            },
            {
                name: "55\" 4K Smart TV (100W)",
                watts: 100,
                hours: "~9 Hours"
            },
            {
                name: "Microwave Oven (800W)",
                watts: 800,
                hours: "~1.1 Hours"
            }
        ],
        expandable: false
    },
    {
        id: "delta-3-1800w",
        slug: "ecoflow-delta-3-1800w",
        name: "EcoFlow DELTA 3 (1800W)",
        series: "DELTA 3 Series",
        tagline: "Nationwide bestseller: powers inverter refrigerators, ceiling fans, computers, and home essentials.",
        badge: "Nationwide Bestseller",
        price: 169999,
        formattedPrice: "PKR 169,999",
        capacityWh: 1024,
        acContinuousW: 1800,
        surgeW: 2200,
        batteryChemistry: "LiFePO4 (EV Grade)",
        cycleLife: "4,000 cycles to 80%+ capacity",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 12.5,
        dimensions: "40.0 x 21.1 x 28.1 cm",
        portsCount: 13,
        portsBreakdown: {
            ac: "4x Universal Pure Sine Wave Outlets (230V / 50Hz)",
            usbC: "2x 100W USB-C PD Outlets",
            usbA: "2x 18W Fast USB-A Outlets",
            dcCar: "1x 12.6V / 10A Car Socket",
            special: "1x Smart Extra Battery Expansion Port"
        },
        rechargeTimes: {
            wallAc: "56 Minutes (0 to 80% Fast Recharge)",
            solarMppt: "2.3 Hours (500W Solar Input)",
            car12V: "9.5 Hours via 12V Car Port"
        },
        image: "/images/products/delta-3-1800w/optimized/main.webp",
        heroImage: "/images/products/delta-3-1800w/optimized/front.webp",
        features: [
            "Pure Sine Wave inverter safely runs sensitive compressor refrigerators and electronics",
            "High surge capability handles initial appliance startup spikes effortlessly",
            "Seamless UPS mode keeps desktop PCs, NAS servers, and medical equipment online during load-shedding",
            "500W MPPT Solar input for rapid off-grid recharging on sunny or hazy afternoons",
            "Expandable capacity with DELTA 3 Extra Battery to double backup time to 2,048Wh"
        ],
        recommendedUse: [
            "Apartment & Home Load Shedding Backup",
            "Inverter Refrigerators & Deep Freezers",
            "Multiple Ceiling Fans & Room Lighting",
            "Workstation & High-End Creator Desktops"
        ],
        appliancesRuntime: [
            {
                name: "Inverter Refrigerator (120W avg)",
                watts: 120,
                hours: "~7-8 Hours"
            },
            {
                name: "2x Inverter Ceiling Fans (70W)",
                watts: 70,
                hours: "~13 Hours"
            },
            {
                name: "Office Desktop PC + Monitor (150W)",
                watts: 150,
                hours: "~6 Hours"
            },
            {
                name: "Wi-Fi Router + Fiber ONT (15W)",
                watts: 15,
                hours: "~60 Hours"
            },
            {
                name: "55\" LED TV (100W)",
                watts: 100,
                hours: "~9 Hours"
            }
        ],
        expandable: true,
        maxExpandableWh: 2048
    },
    {
        id: "delta-3-air-2000",
        slug: "ecoflow-delta-3-air-2000",
        name: "EcoFlow DELTA 3 Air 2000",
        series: "DELTA Air Series",
        tagline: "Slimline vertical tower design: massive 1,920Wh capacity for long-duration apartment outages.",
        badge: "High Capacity Tower",
        price: 204999,
        formattedPrice: "PKR 204,999",
        capacityWh: 1920,
        acContinuousW: 1000,
        surgeW: 1500,
        batteryChemistry: "LiFePO4 (Automotive Grade)",
        cycleLife: "3,500+ cycles to 80%+ capacity",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 16.5,
        dimensions: "23.0 x 25.0 x 48.0 cm",
        portsCount: 8,
        portsBreakdown: {
            ac: "2x Pure Sine Wave Outlets (230V / 50Hz)",
            usbC: "2x 65W USB-C Ports",
            usbA: "2x 18W USB-A Ports",
            dcCar: "1x 12V / 10A Port"
        },
        rechargeTimes: {
            wallAc: "1.8 Hours (0 to 100% AC Charge)",
            solarMppt: "2.2 Hours (1000W PV Input)",
            car12V: "15 Hours via Car Port"
        },
        image: "/images/products/delta-3-2000-air/optimized/main.webp",
        heroImage: "/images/products/delta-3-2000-air/optimized/variant-1000-air.webp",
        features: [
            "Space-saving vertical tower footprint fits seamlessly beside study desks and in modern apartments",
            "Huge 1,920Wh capacity provides over 24 hours of continuous fan and lighting operation",
            "High 1000W MPPT Solar input for ultra-fast green energy recharge in just 2.2 hours",
            "Operates under 30dB with whisper-quiet internal air-cooling architecture",
            "2-Year official local manufacturer warranty coverage included"
        ],
        recommendedUse: [
            "Extended Load-Shedding Durations (12-24 Hours)",
            "High-Density City Apartments & Flats",
            "Home Office & Small Business Continuous Work",
            "Nighttime Bedroom Cooling & CPAP"
        ],
        appliancesRuntime: [
            {
                name: "2x Ceiling Fans + 4x LED Lights (90W)",
                watts: 90,
                hours: "~19 Hours"
            },
            {
                name: "Inverter Refrigerator (120W avg)",
                watts: 120,
                hours: "~14 Hours"
            },
            {
                name: "MacBook Pro + Wi-Fi Router (80W)",
                watts: 80,
                hours: "~21 Hours"
            },
            {
                name: "CPAP Machine (40W)",
                watts: 40,
                hours: "~40 Hours"
            },
            {
                name: "50\" Smart TV (85W)",
                watts: 85,
                hours: "~20 Hours"
            }
        ],
        expandable: false
    },
    {
        id: "delta-3-max",
        slug: "ecoflow-delta-3-max",
        name: "EcoFlow DELTA 3 Max",
        series: "DELTA Max Series",
        tagline: "High-power 2,400W station for kitchen heavy loads, water pumps, power tools, and multi-room backup.",
        badge: "Heavy-Duty Home Backup",
        price: 249999,
        formattedPrice: "PKR 249,999",
        capacityWh: 2048,
        acContinuousW: 2400,
        surgeW: 3400,
        batteryChemistry: "LiFePO4 (EV Grade)",
        cycleLife: "4,000 cycles to 80%+ capacity",
        upsLatency: "<10ms Zero-Downtime UPS",
        weightKg: 22.0,
        dimensions: "49.7 x 24.2 x 30.5 cm",
        portsCount: 13,
        portsBreakdown: {
            ac: "4x Universal Pure Sine Wave Outlets (230V / 50Hz)",
            usbC: "2x 100W USB-C PD Ports",
            usbA: "2x 18W Fast USB-A + 2x 12W USB-A",
            dcCar: "1x 12.6V / 10A Car Outlet",
            special: "Dual Smart Extra Battery Ports (Expandable to 10kWh)"
        },
        rechargeTimes: {
            wallAc: "1.4 Hours (0 to 100% via 2000W AC input)",
            solarMppt: "2.8 Hours (1000W Dual Solar Arrays)",
            car12V: "16 Hours via Car Adapter"
        },
        image: "/images/products/delta-3-max/optimized/main.webp",
        heroImage: "/images/products/delta-3-max/optimized/lifestyle-kitchen.webp",
        features: [
            "Robust 2,400W continuous output (3,400W X-Boost) runs microwave ovens, electric kettles, and water pumps",
            "Huge 2,048Wh base capacity, expandable up to 10,240Wh with stacked smart extra batteries",
            "Dual 1000W solar charging inputs allow rapid solar charging even on overcast days",
            "Automotive EV-grade LiFePO4 chemistry with 4,000 cycles to 80%+ capacity (10+ year lifespan)",
            "Instantaneous <10ms UPS switchover guarantees seamless server, workstation, and appliance operation"
        ],
        recommendedUse: [
            "Whole Apartment & Full Living Room Backup",
            "Kitchen Heavy Loads (Microwave, Air Fryer, Refrigerator)",
            "Water Pumps (0.5 HP) & Power Tools",
            "Executive Workstations & Medical Equipment"
        ],
        appliancesRuntime: [
            {
                name: "Inverter Refrigerator (120W avg)",
                watts: 120,
                hours: "~15 Hours"
            },
            {
                name: "3x Inverter Fans + 6x LED Bulbs (150W)",
                watts: 150,
                hours: "~12 Hours"
            },
            {
                name: "0.5 HP Water Pump (375W)",
                watts: 375,
                hours: "~5 Hours"
            },
            {
                name: "Microwave Oven (1000W)",
                watts: 1000,
                hours: "~1.8 Hours"
            },
            {
                name: "Gaming PC Rig (300W)",
                watts: 300,
                hours: "~6 Hours"
            }
        ],
        expandable: true,
        maxExpandableWh: 10240
    },
    {
        id: "delta-3-ultra",
        slug: "ecoflow-delta-3-ultra",
        name: "EcoFlow DELTA 3 Ultra",
        series: "DELTA Ultra Series",
        tagline: "Elite whole-home mobile station: 3,600W output (7,200W surge) to run 1.5-ton inverter ACs and heavy equipment.",
        badge: "Flagship Whole-Home & AC",
        price: 399999,
        formattedPrice: "PKR 399,999",
        capacityWh: 3072,
        acContinuousW: 3600,
        surgeW: 7200,
        batteryChemistry: "LiFePO4 (Automotive Grade)",
        cycleLife: "4,000 cycles to 80%+ capacity",
        upsLatency: "<10ms Seamless UPS",
        weightKg: 38.0,
        dimensions: "63.5 x 28.5 x 41.5 cm",
        portsCount: 14,
        portsBreakdown: {
            ac: "4x Universal AC Outlets + 1x 30A High-Amp RV Port (230V / 50Hz)",
            usbC: "2x 100W Fast USB-C Ports",
            usbA: "2x 18W QC 3.0 Ports",
            dcCar: "1x 12.6V / 10A Port + Anderson 12V 30A",
            special: "Integrated Luggage Pull-Handle & Heavy-Duty Wheels"
        },
        rechargeTimes: {
            wallAc: "1.6 Hours (0 to 100% via Fast AC Input)",
            solarMppt: "3.8 Hours (800W Solar Input)",
            car12V: "22 Hours via Car Adapter"
        },
        image: "/images/products/delta-3-ultra/optimized/main.webp",
        heroImage: "/images/products/delta-3-ultra/optimized/front.webp",
        features: [
            "Massive 3,600W continuous output with 7,200W surge runs 1.5-ton inverter air conditioners and deep freezers",
            "High-capacity 3,072Wh battery provides full-night comfort during severe power outages",
            "Equipped with built-in rolling wheels and extendable luggage-style pull handle for effortless portability",
            "Dedicated 30A high-amp output port for direct home sub-panel and caravan connectivity",
            "EV-grade LiFePO4 battery pack with comprehensive multi-layer thermal and voltage BMS protection"
        ],
        recommendedUse: [
            "1.5-Ton Inverter Air Conditioners",
            "Complete House Sub-Panel Tie-In",
            "Commercial Workplaces & Medical Clinics",
            "Submersible Water Pumps (1 HP) & Heavy Tools"
        ],
        appliancesRuntime: [
            {
                name: "1.0 Ton Inverter AC in Eco Mode (750W)",
                watts: 750,
                hours: "~3.8 Hours"
            },
            {
                name: "Inverter Refrigerator + Fans + Lights (250W)",
                watts: 250,
                hours: "~11 Hours"
            },
            {
                name: "1.0 HP Water Pump (750W)",
                watts: 750,
                hours: "~3.8 Hours"
            },
            {
                name: "Commercial Espresso Machine (1400W)",
                watts: 1400,
                hours: "~2.0 Hours"
            },
            {
                name: "Whole-House Essential Baseline (400W)",
                watts: 400,
                hours: "~7 Hours"
            }
        ],
        expandable: true,
        maxExpandableWh: 12288
    }
];
const CATEGORIES = [
    {
        id: "all",
        name: "All Stations"
    },
    {
        id: "river",
        name: "RIVER Series (Compact Mobility)"
    },
    {
        id: "delta-classic",
        name: "DELTA 3 Series (Home Backup)"
    },
    {
        id: "delta-max",
        name: "DELTA Max & Air (High Capacity)"
    },
    {
        id: "delta-ultra",
        name: "DELTA Ultra (Whole Home & AC)"
    }
];
function getProductBySlug(slug) {
    return PRODUCTS.find((p)=>p.slug === slug || p.id === slug);
}
function getProductById(id) {
    return PRODUCTS.find((p)=>p.id === id);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/motion.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOTION",
    ()=>MOTION
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
"use client";
;
;
;
// Register once on the client. These plugins touch `window` at import time in
// some environments, so the registration is deliberately guarded.
if ("TURBOPACK compile-time truthy", 1) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"], __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]);
}
const MOTION = {
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.08
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_108ox0z7fc0ay._.js.map