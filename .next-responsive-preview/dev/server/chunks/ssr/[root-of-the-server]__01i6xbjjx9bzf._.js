module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/app/about-us/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>AboutUsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const card = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";
const featuredSlugs = [
    "ecoflow-river-3-max-plus",
    "ecoflow-delta-3-1800w",
    "ecoflow-delta-3-ultra"
];
async function AboutUsPage() {
    const products = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listProducts"])();
    const featured = featuredSlugs.map((slug)=>products.find((product)=>product.slug === slug)).filter((product)=>Boolean(product));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "w-full bg-[#f9faf7] pb-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "w-full border-b border-[#c5c6ca]/20 bg-[#f3f4f1]/60",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile py-3 md:px-margin",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Breadcrumb",
                        className: "flex items-center gap-2 text-[13px] text-[#6b6e70]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "inline-flex items-center gap-1 hover:text-[#191c1b]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "material-symbols-outlined wq-compact text-[16px]",
                                        children: "home"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 27,
                                        columnNumber: 15
                                    }, this),
                                    "Home"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "material-symbols-outlined wq-compact text-[14px]",
                                children: "chevron_right"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold text-[#191c1b]",
                                children: "About Us"
                            }, void 0, false, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/about-us/page.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f9faf7]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile py-space-xl md:px-margin",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `${eyebrow} inline-flex items-center gap-2 rounded-full bg-[#edeeeb] px-3 py-1 text-[#4d6700]`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-1.5 w-1.5 rounded-full bg-[#a4d700]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 42,
                                                columnNumber: 17
                                            }, this),
                                            "About WATTQILA"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 41,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "mt-space-md text-[40px] font-bold leading-[48px] tracking-[-0.025em] text-[#000000] md:text-[64px] md:leading-[72px] md:tracking-[-0.03em]",
                                        children: "Reliable Backup Power for Your Home and Work."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 45,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-space-md max-w-2xl text-[15px] leading-6 text-[#44474a] md:text-[18px] md:leading-7",
                                        children: "WATTQILA was born out of a single engineering commitment: to free homes, offices, and creators from noisy, smoke-spewing petrol generators with architectural clean energy storage engineered for high-demand environments."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 48,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-space-lg flex flex-wrap gap-space-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/power-stations",
                                                className: "inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#b9f208] hover:text-[#151f00]",
                                                children: [
                                                    "Explore Power Stations",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "material-symbols-outlined wq-compact text-[18px]",
                                                        children: "arrow_forward"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                        lineNumber: 57,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 52,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/contact",
                                                className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#c5c6ca]/50 bg-white px-space-lg py-2.5 text-[14px] font-semibold text-[#191c1b] transition-colors hover:bg-[#f3f4f1]",
                                                children: "Talk to an Advisor"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 59,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 40,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `${card} relative overflow-hidden p-space-lg`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-space-md flex items-center justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `${eyebrow} text-[#4d6700]`,
                                                    children: "Power Architecture"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 71,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "material-symbols-outlined rounded-full bg-[#b9f208]/25 p-2 text-[20px] text-[#4d6700]",
                                                    children: "bolt"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 72,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 70,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]",
                                            children: "Built for Reliable Everyday Power"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 76,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-space-lg grid grid-cols-1 gap-space-sm sm:grid-cols-3",
                                            children: [
                                                {
                                                    icon: "volume_off",
                                                    label: "Pure Sine",
                                                    copy: "Safe for sensitive electronics"
                                                },
                                                {
                                                    icon: "battery_full",
                                                    label: "3,500+ Cycles",
                                                    copy: "Designed for daily use"
                                                },
                                                {
                                                    icon: "energy_savings_leaf",
                                                    label: "Quiet & Clean",
                                                    copy: "Zero petrol fumes or noise"
                                                }
                                            ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-lg bg-[#f3f4f1] p-space-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "material-symbols-outlined mb-2 text-[20px] text-[#4d6700]",
                                                            children: item.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 86,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[13px] font-semibold text-[#191c1b]",
                                                            children: item.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 89,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-0.5 text-[11px] leading-4 text-[#6b6e70]",
                                                            children: item.copy
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 90,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, item.label, true, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 85,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 79,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 69,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/about-us/page.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f3f4f1] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-space-xl lg:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `${eyebrow} text-[#4d6700]`,
                                        children: "Why Choose Battery Storage"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 105,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]",
                                        children: "Simple, Clean Power When the Grid Fails"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-space-md text-[15px] leading-6 text-[#44474a]",
                                        children: "Backup power should not be noisy, complicated, or harmful to your health. Traditional fuel generators require continuous petrol trips, produce dangerous toxic fumes, and need regular mechanical maintenance."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-space-sm text-[15px] leading-6 text-[#44474a]",
                                        children: "WATTQILA gives you silent, maintenance-free battery power that switches on in milliseconds when electricity cuts out. Keep your home running normally, preserve refrigerated food, and continue working without interruptions."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 112,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-space-lg grid grid-cols-2 gap-space-sm",
                                        children: [
                                            {
                                                value: "3,500+",
                                                label: "Charge Cycles"
                                            },
                                            {
                                                value: "<10ms",
                                                label: "UPS Transfer"
                                            }
                                        ].map((stat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 rounded-xl border border-[#c5c6ca]/30 bg-white p-space-md",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "max-w-full whitespace-nowrap text-[clamp(1.25rem,7vw,2.25rem)] font-bold leading-tight tracking-[-0.04em] text-[#191c1b]",
                                                        children: stat.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                        lineNumber: 121,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: `${eyebrow} mt-1 text-[#4d6700]`,
                                                        children: stat.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                        lineNumber: 122,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, stat.label, true, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 120,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 104,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `${card} h-full`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[22px] font-semibold leading-[30px] text-[#191c1b]",
                                            children: "Old Generators vs. WATTQILA Battery Stations"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-space-lg rounded-lg border border-[#c5c6ca]/30",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "px-3 pt-3 text-xs text-[#6b6e70] sm:hidden",
                                                    children: "Swipe horizontally to compare all three columns."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    role: "region",
                                                    "aria-label": "Generator and WATTQILA comparison",
                                                    tabIndex: 0,
                                                    className: "overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4d6700]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "min-w-[560px] lg:min-w-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-3 bg-[#edeeeb] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "p-space-sm",
                                                                        children: "Factor"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                                        lineNumber: 144,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "p-space-sm",
                                                                        children: "Petrol Generator"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                                        lineNumber: 145,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-[#b9f208]/20 p-space-sm text-[#151f00]",
                                                                        children: "WATTQILA"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                                        lineNumber: 146,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                                lineNumber: 143,
                                                                columnNumber: 23
                                                            }, this),
                                                            [
                                                                {
                                                                    icon: "volume_up",
                                                                    factor: "Sound",
                                                                    old: "Loud engine noise",
                                                                    now: "Whisper-quiet and silent"
                                                                },
                                                                {
                                                                    icon: "local_gas_station",
                                                                    factor: "Fuel",
                                                                    old: "Needs petrol or diesel",
                                                                    now: "Recharges from wall or solar"
                                                                },
                                                                {
                                                                    icon: "play_arrow",
                                                                    factor: "Starting",
                                                                    old: "Pull cord and delay",
                                                                    now: "Instant switchover"
                                                                },
                                                                {
                                                                    icon: "home_health",
                                                                    factor: "Indoor Safety",
                                                                    old: "Fumes and carbon monoxide",
                                                                    now: "Safe to run indoors"
                                                                }
                                                            ].map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "grid grid-cols-3 border-t border-[#c5c6ca]/20 text-[13px]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex items-center gap-2 p-space-sm font-semibold text-[#191c1b]",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "material-symbols-outlined wq-compact text-[18px] text-[#4d6700]",
                                                                                    children: row.icon
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                                                    lineNumber: 156,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                row.factor
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                                            lineNumber: 155,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "p-space-sm text-[#93000a]",
                                                                            children: row.old
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                                            lineNumber: 159,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-[#f3f4f1] p-space-sm font-semibold text-[#151f00]",
                                                                            children: row.now
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                                            lineNumber: 160,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, row.factor, true, {
                                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                                    lineNumber: 154,
                                                                    columnNumber: 25
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/about-us/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 132,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/about-us/page.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f9faf7] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-space-md md:grid-cols-2",
                        children: [
                            {
                                icon: "target",
                                eyebrow: "Our Goal",
                                title: "Our Mission",
                                copy: "To give households, studios, and businesses dependable backup power that is simple to understand, safe to run indoors, and built to last.",
                                link: "Built to highest safety standards"
                            },
                            {
                                icon: "visibility",
                                eyebrow: "Looking Ahead",
                                title: "Our Vision",
                                copy: "A future where power cuts do not interrupt your daily routine. Clean, quiet energy stored and ready whenever you need it.",
                                link: "Reliable daily independence"
                            }
                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: card,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "material-symbols-outlined text-[24px] text-[#4d6700]",
                                        children: item.icon
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 193,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `${eyebrow} mt-space-md text-[#6b6e70]`,
                                        children: item.eyebrow
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 194,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "mt-1 text-[28px] font-semibold leading-9 tracking-[-0.015em] text-[#191c1b]",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-space-sm text-[15px] leading-6 text-[#44474a]",
                                        children: item.copy
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-space-md inline-flex items-center gap-1 text-[13px] font-semibold text-[#4d6700]",
                                        children: [
                                            item.link,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "material-symbols-outlined wq-compact text-[16px]",
                                                children: "arrow_forward"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/about-us/page.tsx",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.title, true, {
                                fileName: "[project]/src/app/about-us/page.tsx",
                                lineNumber: 192,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/about-us/page.tsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 174,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f3f4f1] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `${eyebrow} text-[#4d6700]`,
                            children: "Real-World Applications"
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 210,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "mt-space-xs max-w-3xl text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]",
                            children: "Designed for How You Actually Live and Work"
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]",
                            children: "Practical battery solutions built for daily blackout protection, clean solar replenishment, and fieldwork."
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 214,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-motion-stagger": true,
                            className: "mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3",
                            children: [
                                {
                                    icon: "home_work",
                                    title: "Domestic Power",
                                    tag: "Home Backup",
                                    copy: "Keep refrigerators, ceiling fans, Wi-Fi routers, and emergency lights running during load-shedding without interruptions."
                                },
                                {
                                    icon: "solar_power",
                                    title: "Solar Replenishment",
                                    tag: "Solar Charging",
                                    copy: "Recharge your power station using sunlight during extended daytime outages without reliance on the electrical grid."
                                },
                                {
                                    icon: "laptop_chromebook",
                                    title: "Remote Operation",
                                    tag: "Work and Travel",
                                    copy: "Keep laptops, monitors, cameras, and gear powered at remote work sites or on the road with high-wattage charging ports."
                                }
                            ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: `${card} overflow-hidden`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex aspect-[4/3] items-center justify-center rounded-lg bg-[#edeeeb]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "material-symbols-outlined text-[56px] text-[#4d6700]",
                                                children: item.icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 225,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-space-md",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: `${eyebrow} text-[#4d6700]`,
                                                    children: item.tag
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 228,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "mt-1 text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]",
                                                    children: item.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 229,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-space-sm text-[13px] leading-5 text-[#44474a]",
                                                    children: item.copy
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 230,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 227,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, item.title, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 209,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f9faf7] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `${eyebrow} text-[#4d6700]`,
                                    children: "What We Stand For"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 242,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]",
                                    children: "Our Core Values"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 243,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mx-auto mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]",
                                    children: "The principles that guide how we engineer and support every WATTQILA power unit."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 246,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 241,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-motion-stagger": true,
                            className: "mt-space-xl grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4",
                            children: [
                                {
                                    icon: "shield",
                                    title: "Reliable Construction",
                                    copy: "Built strictly around long-life Grade-A LiFePO4 cells rated for over 3,500 daily charges before reaching 80% capacity."
                                },
                                {
                                    icon: "precision_manufacturing",
                                    title: "Sensible Engineering",
                                    copy: "Practical utility over gimmicks. High-surge inverters handle refrigerator compressor startup spikes with ease."
                                },
                                {
                                    icon: "support_agent",
                                    title: "Honest Sizing Advice",
                                    copy: "Accurate appliance calculations ensure you never overpay for unneeded capacity or choose an undersized station."
                                },
                                {
                                    icon: "fact_check",
                                    title: "Clear Specifications",
                                    copy: "Honest watt-hour capacities, transparent warranty terms, and local customer support across Pakistan."
                                }
                            ].map((value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: card,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mb-space-md flex h-11 w-11 items-center justify-center rounded-lg bg-[#17191b] text-[#bcf511]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "material-symbols-outlined text-[22px]",
                                                children: value.icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 259,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 258,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]",
                                            children: value.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 261,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-space-sm text-[13px] leading-5 text-[#44474a]",
                                            children: value.copy
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 262,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, value.title, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 257,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 250,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 240,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#e7e8e6] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col justify-between gap-space-md md:flex-row md:items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `${eyebrow} text-[#4d6700]`,
                                            children: "Station Sizing Guide"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 274,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]",
                                            children: "How to Choose the Right Size"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 275,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-space-sm max-w-2xl text-[15px] leading-6 text-[#44474a]",
                                            children: "Follow our simple 3-step guide to find the perfect backup power station for your appliances and daily blackout schedule."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 278,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 273,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/calculator",
                                    className: "inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-[#17191b] px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-[#b9f208] hover:text-[#151f00]",
                                    children: [
                                        "Find My Power Station",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined wq-compact text-[18px]",
                                            children: "arrow_forward"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 287,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 282,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 272,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3",
                            children: [
                                {
                                    step: "01",
                                    title: "List Your Devices",
                                    copy: "Note the wattages on items you need to run simultaneously, then add their watts together."
                                },
                                {
                                    step: "02",
                                    title: "Count Your Outage Hours",
                                    copy: "Multiply total watts by expected outage hours to calculate your minimum watt-hour requirement."
                                },
                                {
                                    step: "03",
                                    title: "Pick Your Station",
                                    copy: "Select a power station with the capacity to match your needs with confidence and ease of use."
                                }
                            ].map((step)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-xl border border-[#c5c6ca]/30 bg-[#f9faf7] p-space-lg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[36px] font-bold leading-10 tracking-[-0.02em] text-[#4d6700]",
                                            children: step.step
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 297,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-space-sm text-[22px] font-semibold leading-[30px] text-[#191c1b]",
                                            children: step.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 298,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-space-sm text-[13px] leading-5 text-[#44474a]",
                                            children: step.copy
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 299,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, step.step, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 296,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 290,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 271,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f9faf7] py-space-xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] px-margin-mobile md:px-margin",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col justify-between gap-space-md md:flex-row md:items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `${eyebrow} text-[#4d6700]`,
                                            children: "Hardware Portfolio"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 311,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] text-[#191c1b] md:text-[44px] md:leading-[52px]",
                                            children: "Explore the WATTQILA Lineup"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 312,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 310,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/power-stations",
                                    className: "inline-flex min-h-11 items-center gap-2 self-start text-[14px] font-semibold text-[#4d6700] hover:underline",
                                    children: [
                                        "Explore All Power Stations",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined wq-compact text-[18px]",
                                            children: "arrow_forward"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 321,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 316,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 309,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-motion-stagger": true,
                            className: "mt-space-xl grid grid-cols-1 gap-space-md md:grid-cols-3",
                            children: featured.map((product, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: `${card} flex flex-col`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-space-md flex items-center justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `${eyebrow} rounded-full bg-[#f3f4f1] px-2.5 py-1 text-[#6b6e70]`,
                                                    children: index === 0 ? "Compact" : index === 1 ? "Most Versatile" : "Flagship"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 328,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[13px] font-semibold text-[#191c1b]",
                                                    children: product.formattedPrice
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 331,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 327,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex aspect-[4/3] items-center justify-center rounded-lg bg-[#f3f4f1] p-space-md",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: product.image,
                                                alt: product.name,
                                                className: "max-h-full max-w-full object-contain"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/about-us/page.tsx",
                                                lineNumber: 334,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 333,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "mt-space-md text-[22px] font-semibold leading-[30px] tracking-[-0.01em] text-[#191c1b]",
                                            children: product.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-[13px] leading-5 text-[#44474a]",
                                            children: product.tagline
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 339,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                            className: "mt-space-md grid grid-cols-2 gap-space-sm border-t border-[#c5c6ca]/30 pt-space-md text-[12px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            className: "text-[#6b6e70]",
                                                            children: "Capacity"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 342,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            className: "font-semibold text-[#191c1b]",
                                                            children: [
                                                                product.capacityWh,
                                                                " Wh"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 343,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                            className: "text-[#6b6e70]",
                                                            children: "AC Inverter"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 346,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                            className: "font-semibold text-[#191c1b]",
                                                            children: [
                                                                product.acContinuousW,
                                                                "W Pure Sine"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/about-us/page.tsx",
                                                            lineNumber: 347,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 345,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 340,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/power-stations/${product.slug}`,
                                            className: "mt-space-md inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#edeeeb] px-space-md py-2 text-[13px] font-semibold text-[#191c1b] hover:bg-[#b9f208] hover:text-[#151f00]",
                                            children: [
                                                "View Specifications",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "material-symbols-outlined wq-compact text-[16px]",
                                                    children: "arrow_forward"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 355,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, product.id, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 326,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 324,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 308,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 307,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-motion-reveal": true,
                className: "w-full bg-[#f9faf7] px-margin-mobile pb-space-xl md:px-margin",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-[1360px] rounded-xl bg-[#17191b] p-space-lg text-white shadow-xl md:p-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `${eyebrow} text-[#bcf511]`,
                                            children: "Customer Support"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 368,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-space-xs text-[32px] font-semibold leading-10 tracking-[-0.02em] md:text-[44px] md:leading-[52px]",
                                            children: "Need Help Sizing Your Setup?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 369,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-space-sm max-w-xl text-[15px] leading-6 text-[#d9dad7]",
                                            children: "Talk to our team to find the exact power station for your household needs."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 372,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 367,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-space-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/contact",
                                            className: "inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#b9f208] px-space-lg py-2.5 text-[14px] font-semibold text-[#151f00]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "material-symbols-outlined wq-compact text-[18px]",
                                                    children: "chat"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 381,
                                                    columnNumber: 17
                                                }, this),
                                                "Talk to an Advisor"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 377,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/calculator",
                                            className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-space-lg py-2.5 text-[14px] font-semibold text-white hover:bg-white/10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "material-symbols-outlined wq-compact text-[18px]",
                                                    children: "calculate"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/about-us/page.tsx",
                                                    lineNumber: 388,
                                                    columnNumber: 17
                                                }, this),
                                                "Calculate My Power"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 384,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 376,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 366,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-space-lg flex flex-wrap gap-x-space-lg gap-y-space-xs border-t border-white/10 pt-space-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d9dad7]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined wq-compact text-[16px] text-[#bcf511]",
                                            children: "verified"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 394,
                                            columnNumber: 64
                                        }, this),
                                        " Official Warranty"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 394,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined wq-compact text-[16px] text-[#bcf511]",
                                            children: "local_shipping"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 395,
                                            columnNumber: 64
                                        }, this),
                                        " Doorstep Delivery Across Pakistan"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 395,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "material-symbols-outlined wq-compact text-[16px] text-[#bcf511]",
                                            children: "shield"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/about-us/page.tsx",
                                            lineNumber: 396,
                                            columnNumber: 64
                                        }, this),
                                        " Local Support"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/about-us/page.tsx",
                                    lineNumber: 396,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/about-us/page.tsx",
                            lineNumber: 393,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/about-us/page.tsx",
                    lineNumber: 365,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/about-us/page.tsx",
                lineNumber: 364,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/about-us/page.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/app/about-us/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/about-us/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),
"[project]/src/data/products.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/catalog.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "createProduct",
    ()=>createProduct,
    "deleteProduct",
    ()=>deleteProduct,
    "formatPrice",
    ()=>formatPrice,
    "getProductById",
    ()=>getProductById,
    "getProductBySlug",
    ()=>getProductBySlug,
    "getProductRecordById",
    ()=>getProductRecordById,
    "getProductRecordBySlug",
    ()=>getProductRecordBySlug,
    "getProductRecords",
    ()=>getProductRecords,
    "listAllProducts",
    ()=>listAllProducts,
    "listProducts",
    ()=>listProducts,
    "peekProductsFile",
    ()=>peekProductsFile,
    "seedProducts",
    ()=>seedProducts,
    "toProduct",
    ()=>toProduct,
    "toRecord",
    ()=>toRecord,
    "updateProduct",
    ()=>updateProduct
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/jsonStore.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/postgres.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
/**
 * Product catalogue repository.
 *
 * The storefront and the admin master both read from `data/products.json`.
 * On first use the file is seeded from the curated static catalogue so no
 * existing product data is lost. The database phase only needs to replace the
 * file access below; all callers keep the same API.
 */ const PRODUCTS_FILE = "products.json";
function formatPrice(price) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatPKR"])(price);
}
function toRecord(product) {
    return {
        ...product,
        images: [
            product.image,
            product.heroImage
        ].filter(Boolean),
        warranty: "Official Hardware Warranty",
        companyName: product.name.startsWith("EcoFlow") ? "EcoFlow" : "WATTQILA",
        productType: product.series,
        productName: product.name,
        continuousOutput: product.acContinuousW,
        surgeCapacity: product.surgeW,
        totalOutlets: product.portsCount,
        unitWeight: product.weightKg,
        description: product.tagline,
        status: "Published",
        updatedAt: new Date(0).toISOString()
    };
}
function toProduct(record) {
    const images = record.images?.length ? record.images : [
        record.image
    ];
    return {
        ...record,
        name: record.productName || record.name,
        series: record.productType || record.series,
        tagline: record.description || record.tagline,
        image: images[0] || record.image,
        heroImage: images[1] || record.heroImage,
        price: Number(record.price) || 0,
        formattedPrice: formatPrice(Number(record.price) || 0),
        capacityWh: Number(record.capacityWh) || 0,
        acContinuousW: Number(record.continuousOutput) || 0,
        surgeW: Number(record.surgeCapacity) || 0,
        weightKg: Number(record.unitWeight) || 0,
        portsCount: Number(record.totalOutlets) || 0
    };
}
function isProductRecord(value) {
    return Boolean(value && typeof value === "object" && typeof value.id === "string" && typeof value.productName === "string");
}
async function getProductRecords() {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        let result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])("SELECT data FROM products ORDER BY updated_at DESC");
        if (result.rows.length === 0) {
            // Bootstrap only the curated static catalogue. Runtime JSON records are
            // imported explicitly with `npm run db:import-json` to avoid importing QA data by accident.
            for (const product of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].map(toRecord)){
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])(`INSERT INTO products (id,slug,product_name,status,price,updated_at,data)
           VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb) ON CONFLICT DO NOTHING`, [
                    product.id,
                    product.slug,
                    product.productName,
                    product.status,
                    product.price,
                    product.updatedAt,
                    JSON.stringify(product)
                ]);
            }
            result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])("SELECT data FROM products ORDER BY updated_at DESC");
        }
        return result.rows.map(({ data })=>data);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    // Read first: prerendering many pages concurrently must not rewrite the
    // catalogue file on every read. Only an empty/missing file triggers a seed.
    const stored = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["readJson"])(PRODUCTS_FILE, []);
    const valid = stored.filter(isProductRecord);
    if (valid.length > 0) return valid;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mutateJson"])(PRODUCTS_FILE, [], (current)=>{
        const existing = current.filter(isProductRecord);
        return existing.length > 0 ? existing : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].map(toRecord);
    });
}
async function listProducts() {
    const records = await getProductRecords();
    return records.filter((record)=>record.status === "Published");
}
async function listAllProducts() {
    return getProductRecords();
}
async function getProductRecordById(id) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])("SELECT data FROM products WHERE id=$1 LIMIT 1", [
            id
        ]);
        return result.rows[0]?.data ?? null;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    const records = await getProductRecords();
    return records.find((record)=>record.id === id) ?? null;
}
async function getProductById(id) {
    const record = await getProductRecordById(id);
    return record ? toProduct(record) : null;
}
async function getProductRecordBySlug(slug) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])("SELECT data FROM products WHERE slug=$1 OR id=$1 LIMIT 1", [
            slug
        ]);
        return result.rows[0]?.data ?? null;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    const records = await getProductRecords();
    return records.find((item)=>item.slug === slug || item.id === slug) ?? null;
}
async function getProductBySlug(slug) {
    const record = await getProductRecordBySlug(slug);
    return record?.status === "Published" ? toProduct(record) : null;
}
function applyInput(input, existing, id) {
    const images = input.images.filter(Boolean);
    const base = existing ?? toRecord(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"][0]);
    const now = new Date().toISOString();
    return {
        ...base,
        id: existing?.id ?? id ?? `prd_${Date.now().toString(36)}`,
        productName: input.productName,
        name: input.productName,
        slug: input.slug,
        price: Number(input.price) || 0,
        formattedPrice: formatPrice(Number(input.price) || 0),
        description: input.description,
        tagline: input.tagline || input.description,
        images,
        image: images[0] || base.image,
        heroImage: images[1] || base.heroImage,
        warranty: input.warranty,
        companyName: input.companyName,
        productType: input.productType,
        series: input.productType,
        continuousOutput: Number(input.continuousOutput) || 0,
        surgeCapacity: Number(input.surgeCapacity) || 0,
        totalOutlets: Number(input.totalOutlets) || 0,
        unitWeight: Number(input.unitWeight) || 0,
        capacityWh: Number(input.capacityWh) || 0,
        acContinuousW: Number(input.continuousOutput) || 0,
        surgeW: Number(input.surgeCapacity) || 0,
        weightKg: Number(input.unitWeight) || 0,
        portsCount: Number(input.totalOutlets) || 0,
        badge: input.badge ?? base.badge,
        batteryChemistry: input.batteryChemistry ?? base.batteryChemistry,
        cycleLife: input.cycleLife ?? base.cycleLife,
        upsLatency: input.upsLatency ?? base.upsLatency,
        dimensions: input.dimensions ?? base.dimensions,
        expandable: input.expandable ?? base.expandable,
        maxExpandableWh: input.maxExpandableWh ?? base.maxExpandableWh,
        features: input.features ?? base.features,
        recommendedUse: input.recommendedUse ?? base.recommendedUse,
        status: input.status ?? existing?.status ?? "Pending",
        updatedAt: now
    };
}
function slugOrNameConflict(records, input) {
    return records.some((record)=>record.slug === input.slug || record.id === input.slug || record.productName.toLowerCase() === input.productName.toLowerCase());
}
async function createProduct(input) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        const current = await getProductRecords();
        if (slugOrNameConflict(current, input)) return {
            record: null,
            conflict: true
        };
        const record = applyInput(input, undefined, `prd_${Date.now().toString(36)}`);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])(`INSERT INTO products (id,slug,product_name,status,price,updated_at,data) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb)`, [
                record.id,
                record.slug,
                record.productName,
                record.status,
                record.price,
                record.updatedAt,
                JSON.stringify(record)
            ]);
            return {
                record,
                conflict: false
            };
        } catch (error) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniqueViolation"])(error)) return {
                record: null,
                conflict: true
            };
            throw error;
        }
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    const current = await getProductRecords();
    if (slugOrNameConflict(current, input)) return {
        record: null,
        conflict: true
    };
    const records = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mutateJson"])(PRODUCTS_FILE, [], (items)=>{
        const safeItems = items.length ? items : current;
        const record = applyInput(input, undefined, `prd_${Date.now().toString(36)}`);
        return [
            ...safeItems,
            record
        ];
    });
    return {
        record: records.find((record)=>record.slug === input.slug) ?? null,
        conflict: false
    };
}
async function updateProduct(id, input) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        const records = await getProductRecords();
        const existing = records.find((record)=>record.id === id);
        if (!existing) return {
            record: null,
            conflict: false
        };
        const conflict = records.some((record)=>record.id !== id && (record.slug === (input.slug ?? existing.slug) || record.productName.toLowerCase() === (input.productName ?? existing.productName).toLowerCase()));
        if (conflict) return {
            record: null,
            conflict: true
        };
        const merged = {
            productName: input.productName ?? existing.productName,
            slug: input.slug ?? existing.slug,
            price: input.price ?? existing.price,
            description: input.description ?? existing.description,
            images: input.images ?? existing.images,
            warranty: input.warranty ?? existing.warranty,
            companyName: input.companyName ?? existing.companyName,
            productType: input.productType ?? existing.productType,
            continuousOutput: input.continuousOutput ?? existing.continuousOutput,
            surgeCapacity: input.surgeCapacity ?? existing.surgeCapacity,
            totalOutlets: input.totalOutlets ?? existing.totalOutlets,
            unitWeight: input.unitWeight ?? existing.unitWeight,
            capacityWh: input.capacityWh ?? existing.capacityWh,
            badge: input.badge ?? existing.badge,
            batteryChemistry: input.batteryChemistry ?? existing.batteryChemistry,
            cycleLife: input.cycleLife ?? existing.cycleLife,
            upsLatency: input.upsLatency ?? existing.upsLatency,
            dimensions: input.dimensions ?? existing.dimensions,
            expandable: input.expandable ?? existing.expandable,
            maxExpandableWh: input.maxExpandableWh ?? existing.maxExpandableWh,
            tagline: input.tagline ?? existing.tagline,
            features: input.features ?? existing.features,
            recommendedUse: input.recommendedUse ?? existing.recommendedUse,
            status: input.status ?? existing.status
        };
        const record = applyInput(merged, existing, id);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])(`UPDATE products SET slug=$2,product_name=$3,status=$4,price=$5,updated_at=$6,data=$7::jsonb WHERE id=$1`, [
                id,
                record.slug,
                record.productName,
                record.status,
                record.price,
                record.updatedAt,
                JSON.stringify(record)
            ]);
            return {
                record,
                conflict: false
            };
        } catch (error) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUniqueViolation"])(error)) return {
                record: null,
                conflict: true
            };
            throw error;
        }
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    const records = await getProductRecords();
    const existing = records.find((record)=>record.id === id);
    if (!existing) return {
        record: null,
        conflict: false
    };
    const conflict = records.some((record)=>record.id !== id && (record.slug === (input.slug ?? existing.slug) || record.productName.toLowerCase() === (input.productName ?? existing.productName).toLowerCase()));
    if (conflict) return {
        record: null,
        conflict: true
    };
    const merged = {
        productName: input.productName ?? existing.productName,
        slug: input.slug ?? existing.slug,
        price: input.price ?? existing.price,
        description: input.description ?? existing.description,
        images: input.images ?? existing.images,
        warranty: input.warranty ?? existing.warranty,
        companyName: input.companyName ?? existing.companyName,
        productType: input.productType ?? existing.productType,
        continuousOutput: input.continuousOutput ?? existing.continuousOutput,
        surgeCapacity: input.surgeCapacity ?? existing.surgeCapacity,
        totalOutlets: input.totalOutlets ?? existing.totalOutlets,
        unitWeight: input.unitWeight ?? existing.unitWeight,
        capacityWh: input.capacityWh ?? existing.capacityWh,
        badge: input.badge ?? existing.badge,
        batteryChemistry: input.batteryChemistry ?? existing.batteryChemistry,
        cycleLife: input.cycleLife ?? existing.cycleLife,
        upsLatency: input.upsLatency ?? existing.upsLatency,
        dimensions: input.dimensions ?? existing.dimensions,
        expandable: input.expandable ?? existing.expandable,
        maxExpandableWh: input.maxExpandableWh ?? existing.maxExpandableWh,
        tagline: input.tagline ?? existing.tagline,
        features: input.features ?? existing.features,
        recommendedUse: input.recommendedUse ?? existing.recommendedUse,
        status: input.status ?? existing.status
    };
    const updated = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mutateJson"])(PRODUCTS_FILE, [], (current)=>current.map((record)=>record.id === id ? applyInput(merged, record, id) : record));
    return {
        record: updated.find((record)=>record.id === id) ?? null,
        conflict: false
    };
}
async function deleteProduct(id) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPostgresConfigured"])()) {
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["query"])("DELETE FROM products WHERE id=$1", [
            id
        ]);
        return (result.rowCount || 0) > 0;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$postgres$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isProductionRuntime"])()) throw new Error("DATABASE_URL is required in production.");
    const current = await getProductRecords();
    if (!current.some((record)=>record.id === id)) return false;
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mutateJson"])(PRODUCTS_FILE, [], (items)=>items.filter((record)=>record.id !== id));
    return true;
}
async function seedProducts() {
    const records = await getProductRecords();
    return records.length;
}
async function peekProductsFile() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jsonStore$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["readJson"])(PRODUCTS_FILE, []);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/format.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Client-safe price formatting shared by storefront, admin and WhatsApp copy. */ __turbopack_context__.s([
    "formatPKR",
    ()=>formatPKR
]);
function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-PK")}`;
}
}),
"[project]/src/lib/jsonStore.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mutateJson",
    ()=>mutateJson,
    "readJson",
    ()=>readJson,
    "writeJson",
    ()=>writeJson
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
;
/**
 * Tiny atomic JSON store used by the backend repository layer.
 *
 * Every mutation for a given file is serialized in-process, written to a
 * temporary file, then renamed into place. This prevents partial writes and
 * lost updates when two admin actions land at the same time. The database
 * phase can replace this module without changing any repository callers.
 */ const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const queues = new Map();
function resolveFile(file) {
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].isAbsolute(file)) return file;
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, file);
}
async function withLock(file, task) {
    const previous = queues.get(file) ?? Promise.resolve();
    let release;
    const gate = new Promise((resolve)=>{
        release = resolve;
    });
    // `tail` resolves only after this task releases its gate. The next writer
    // waits on that tail, so mutations run strictly one after another.
    const tail = previous.then(()=>gate);
    queues.set(file, tail);
    await previous;
    try {
        return await task();
    } finally{
        release();
        if (queues.get(file) === tail) queues.delete(file);
    }
}
async function readJson(file, fallback) {
    const target = resolveFile(file);
    try {
        const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].readFile(/*turbopackIgnore: true*/ target, "utf8");
        return JSON.parse(raw);
    } catch (error) {
        const code = error.code;
        if (code === "ENOENT" || error instanceof SyntaxError) return fallback;
        throw error;
    }
}
async function writeJson(file, value) {
    const target = resolveFile(file);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(target), {
        recursive: true
    });
    const temp = `${target}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
    const contents = `${JSON.stringify(value, null, 2)}\n`;
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(temp, contents, "utf8");
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].rename(temp, target);
    } catch  {
        // Windows refuses rename over an existing file that another worker just
        // created. Removing it first keeps the atomic swap behavior on that platform.
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].unlink(target);
        } catch  {
        /* target may not exist */ }
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].rename(temp, target);
        } catch  {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].copyFile(temp, target);
            await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].unlink(temp);
        }
    }
}
async function mutateJson(file, fallback, mutator) {
    return withLock(resolveFile(file), async ()=>{
        const current = await readJson(file, fallback);
        const next = await mutator(current);
        await writeJson(file, next);
        return next;
    });
}
}),
"[project]/src/lib/postgres.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "assertPersistenceConfigured",
    ()=>assertPersistenceConfigured,
    "getPool",
    ()=>getPool,
    "inTransaction",
    ()=>inTransaction,
    "isPostgresConfigured",
    ()=>isPostgresConfigured,
    "isProductionRuntime",
    ()=>isProductionRuntime,
    "isUniqueViolation",
    ()=>isUniqueViolation,
    "query",
    ()=>query
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function isPostgresConfigured() {
    return Boolean(process.env.DATABASE_URL?.trim());
}
function isProductionRuntime() {
    return ("TURBOPACK compile-time value", "development") === "production" && process.env.NEXT_PHASE !== "phase-production-build";
}
function assertPersistenceConfigured() {
    if (isProductionRuntime() && !isPostgresConfigured()) //TURBOPACK unreachable
    ;
}
function getPool() {
    const connectionString = process.env.DATABASE_URL?.trim();
    if (!connectionString) throw new Error("DATABASE_URL is not configured.");
    globalThis.wattqilaPgPool ??= new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
        connectionString,
        max: Number(process.env.PG_POOL_MAX || 5),
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
        application_name: "wattqila-nextjs"
    });
    return globalThis.wattqilaPgPool;
}
async function query(text, values = []) {
    return getPool().query(text, values);
}
async function inTransaction(operation) {
    const client = await getPool().connect();
    try {
        await client.query("BEGIN");
        const result = await operation(client);
        await client.query("COMMIT");
        return result;
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally{
        client.release();
    }
}
function isUniqueViolation(error) {
    return Boolean(error && typeof error === "object" && "code" in error && error.code === "23505");
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__01i6xbjjx9bzf._.js.map