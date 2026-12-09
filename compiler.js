/**
 * ONLAYN KOMPILYATOR (bepul xizmatlar orqali)
 *  1) Compiler Explorer (godbolt.org) — asosiy, tez (~1–2 soniya)
 *  2) Wandbox (wandbox.org) — zaxira, birinçisi işlamasa
 * Ikkalasi ham haqiqiy GCC: C99 va C++20.
 *
 * Foydalaniş:  CRunner.run("c" | "cpp", kod, kiritiş) -> Promise<natija>
 * natija = { ok, stdout, stderr, compileError, timedOut, exitCode, service, ms, offline }
 */
(function () {
    "use strict";

    var CFG = {
        c:   { gb: "cg134", gbArgs: "-std=c99 -O2 -lm", wb: "gcc-13.2.0-c", wbArgs: "-std=c99\n-O2\n-lm", file: "main.c" },
        cpp: { gb: "g134",  gbArgs: "-std=c++20 -O2",   wb: "gcc-13.2.0",   wbArgs: "-std=c++20\n-O2",   file: "main.cpp" }
    };
    var TIMEOUT_MS = 30000;

    function stripAnsi(s) { return String(s || "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, ""); }
    function lines(arr) { return (arr || []).map(function (x) { return x.text; }).join("\n"); }
    function tidy(s, file) {
        return stripAnsi(s).replace(/<source>/g, file).replace(/prog\.cc?/g, file).replace(/\n{3,}/g, "\n\n").trim();
    }

    function withTimeout(promise, ms) {
        return new Promise(function (resolve, reject) {
            var t = setTimeout(function () { reject(new Error("timeout")); }, ms);
            promise.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
        });
    }

    function viaGodbolt(lang, code, stdin) {
        var c = CFG[lang];
        return withTimeout(fetch("https://godbolt.org/api/compiler/" + c.gb + "/compile", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                source: code,
                options: {
                    userArguments: c.gbArgs,
                    executeParameters: { args: [], stdin: stdin || "" },
                    compilerOptions: { executorRequest: true },
                    filters: { execute: true },
                    tools: [], libraries: []
                },
                allowStoreCodeDebug: false
            })
        }), TIMEOUT_MS).then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
        }).then(function (j) {
            var build = j.buildResult || {};
            if (build.code && build.code !== 0) {
                return { ok: false, compileError: tidy(lines(build.stderr) || lines(build.stdout), c.file), stdout: "", stderr: "", service: "Compiler Explorer" };
            }
            var err = tidy(lines(j.stderr), c.file);
            return {
                ok: !j.timedOut && j.code === 0,
                stdout: lines(j.stdout),
                stderr: j.timedOut ? "" : err,
                timedOut: !!j.timedOut,
                exitCode: j.code,
                warnings: tidy(lines(build.stderr), c.file),
                service: "Compiler Explorer"
            };
        });
    }

    function viaWandbox(lang, code, stdin) {
        var c = CFG[lang];
        return withTimeout(fetch("https://wandbox.org/api/compile.json", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ compiler: c.wb, code: code, stdin: stdin || "", "compiler-option-raw": c.wbArgs })
        }), TIMEOUT_MS).then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
        }).then(function (j) {
            var status = parseInt(j.status, 10);
            if (/error:/.test(j.compiler_error || "") && !j.program_output && !j.program_error) {
                return { ok: false, compileError: tidy(j.compiler_error, c.file), stdout: "", stderr: "", service: "Wandbox" };
            }
            var timedOut = /Killed|SIGKILL|time ?out/i.test(j.signal || "");
            return {
                ok: status === 0 && !timedOut,
                stdout: j.program_output || "",
                stderr: tidy(j.program_error || "", c.file),
                timedOut: timedOut,
                exitCode: isNaN(status) ? null : status,
                warnings: tidy(j.compiler_error || "", c.file),
                service: "Wandbox"
            };
        });
    }

    function run(lang, code, stdin) {
        lang = lang === "cpp" ? "cpp" : "c";
        var started = (window.performance || Date).now();
        function done(r) { r.ms = Math.round((window.performance || Date).now() - started); return r; }
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
            return Promise.resolve(done({ ok: false, offline: true }));
        }
        return viaGodbolt(lang, code, stdin).then(done).catch(function () {
            return viaWandbox(lang, code, stdin).then(done).catch(function () {
                return done({ ok: false, offline: true });
            });
        });
    }

    window.CRunner = { run: run, config: CFG };
})();
