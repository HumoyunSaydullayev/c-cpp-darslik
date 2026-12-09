/**
 * TAHRIRLANADIGAN VA IŞGA TUŞADIGAN KOD OYNALARI (Python darsligidagi kabi)
 *  - Har bir misol kodi joyida tahrirlanadi (sintaksis rangi saqlanadi)
 *  - ▶ Işga tuşiriş: kod bepul onlayn GCC'da kompilyatsiya qilinib bajariladi (compiler.js)
 *  - Kiritiş (stdin) maydoni: kodda scanf / cin / getline bölsa avtomatik çiqadi
 *  - Ctrl + Enter — işga tuşiriş, Tab — 4 ta probel
 *  - "Kod maydoni" (#/kod): istalgan C yoki C++ kodini yozib sinab köriş oynasi
 */
(function () {
    "use strict";

    var INPUT_RE = /\bscanf\s*\(|\bcin\s*>>|\bgetline\s*\(|\bgetchar\s*\(|\bfgets\s*\(|\bcin\.get\s*\(/;

    function L() {
        var lang = (typeof currentLang !== "undefined" && currentLang) || "uz";
        var D = {
            uz: { run: "▶ Işga tuşiriş", running: "⏳ Bajarilmoqda…", reset: "↺ Tiklaş", expected: "Kutilgan natija", tryIt: "▶ tugmasini bosib özingiz tekşiring",
                  result: "Natija", ok: "✓ Bajarildi", compileErr: "✕ Kompilyatsiya xatosi", runtimeErr: "⚠ Dastur xato bilan tugadi", timeout: "⏱ Vaqt tugadi",
                  noOutput: "(dastur heç narsa çiqarmadi)", offline: "Kompilyator bilan boğlanib bölmadi. Internetni tekşirib, qaytadan bosing.",
                  timeoutMsg: "Dastur 20 soniyada tugamadi — ehtimol çeksiz sikl yoki kiritiş kutilmoqda.",
                  stdin: "KIRITIŞ (stdin) — dastur öqiydigan qiymatlar, probel yoki yangi qator bilan", exit: "Çiqiş kodi", warn: "Kompilyator ogohlantirişi",
                  pgTitle: "🧪 Kod maydoni — C / C++ ni sinab köring", pgHint: "Istalgan kodni yozing va ▶ Işga tuşiriş tugmasini bosing (Ctrl + Enter). Kod bepul onlayn GCC kompilyatorida bajariladi, internet kerak.",
                  close: "✕ Yopiş", btn: "🧪 Kod maydoni", via: "orqali" }
        };
        return D[lang] || D.uz;
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function highlight(code, lang) {
        if (window.hljs) {
            try { return hljs.highlight(code, { language: lang === "cpp" ? "cpp" : "c", ignoreIllegals: true }).value; } catch (e) { /* oddiy matn */ }
        }
        return esc(code);
    }

    // ---------- Tahrirlaş yadrosi: rangli <pre> ustida şaffof <textarea> ----------
    function mountEditor(host, code, lang, codeId, onRun) {
        host.innerHTML =
            '<div class="ce-code">' +
                '<pre class="ce-pre" aria-hidden="true"><code class="hljs ' + (lang === "cpp" ? "language-cpp" : "language-c") + '"' + (codeId ? ' id="' + codeId + '"' : "") + '></code></pre>' +
                '<textarea class="ce-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="' + (lang === "cpp" ? "C++" : "C") + ' kodi"></textarea>' +
            '</div>';
        var codeEl = host.querySelector("code");
        var ta = host.querySelector("textarea");
        ta.value = code;

        function refresh() {
            codeEl.innerHTML = highlight(ta.value, lang) + "\n";
            var rows = ta.value.split("\n");
            var longest = rows.reduce(function (a, l) { return Math.max(a, l.length); }, 0);
            ta.style.minWidth = (longest + 4) + "ch";
            host.dispatchEvent(new CustomEvent("ce-change"));
        }
        function insert(txt) { ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, "end"); refresh(); }

        ta.addEventListener("input", refresh);
        ta.addEventListener("keydown", function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun && onRun(); return; }
            if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); insert("    "); return; }
            if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
                var before = ta.value.slice(0, ta.selectionStart);
                var line = before.slice(before.lastIndexOf("\n") + 1);
                var indent = (line.match(/^[ \t]*/) || [""])[0];
                if (/\{\s*$/.test(line)) indent += "    ";
                e.preventDefault(); insert("\n" + indent); return;
            }
            if (e.key === "}") {
                var b = ta.value.slice(0, ta.selectionStart);
                var ln = b.slice(b.lastIndexOf("\n") + 1);
                if (/^ {4,}$/.test(ln) && ta.selectionStart === ta.selectionEnd) {
                    e.preventDefault();
                    ta.setRangeText("}", ta.selectionStart - 4, ta.selectionStart, "end");
                    refresh();
                }
            }
        });
        refresh();
        return {
            getCode: function () { return ta.value; },
            setCode: function (v) { ta.value = v; refresh(); },
            textarea: ta
        };
    }

    // ---------- Natijani çiqariş ----------
    function showResult(contentEl, headLabelEl, badgeEl, r, t) {
        var html = "";
        var badge = "", cls = "";
        if (r.offline) {
            html = '<span class="ce-err">' + esc(t.offline) + "</span>";
            cls = "err";
            badge = "✕";
        } else if (r.compileError) {
            html = '<span class="ce-err">' + esc(r.compileError) + "</span>";
            badge = t.compileErr; cls = "err";
        } else {
            html = r.stdout ? esc(r.stdout) : '<span class="ce-muted">' + esc(t.noOutput) + "</span>";
            if (r.timedOut) {
                html += '\n<span class="ce-err">' + esc(t.timeoutMsg) + "</span>";
                badge = t.timeout; cls = "err";
            } else if (r.stderr || (r.exitCode && r.exitCode !== 0)) {
                if (r.stderr) html += '\n<span class="ce-err">' + esc(r.stderr) + "</span>";
                if (r.exitCode) html += '\n<span class="ce-muted">' + esc(t.exit) + ": " + r.exitCode + "</span>";
                badge = r.exitCode ? t.runtimeErr : t.ok; cls = r.exitCode ? "err" : "ok";
            } else {
                badge = t.ok + " · " + (r.ms / 1000).toFixed(1) + " s"; cls = "ok";
            }
            if (r.warnings && /warning:/.test(r.warnings)) {
                html += '\n<span class="ce-warn">' + esc(t.warn) + ":\n" + esc(r.warnings) + "</span>";
            }
        }
        contentEl.innerHTML = html;
        if (headLabelEl) {
            var uz = !(typeof currentLang !== "undefined" && (currentLang === "en" || currentLang === "ru"));
            headLabelEl.textContent = t.result + (r.service ? " · " + (uz ? r.service + " " + t.via : t.via + " " + r.service) + " (GCC 13)" : "");
        }
        if (badgeEl) { badgeEl.textContent = badge; badgeEl.className = "output-badge ce-badge " + cls; }
    }

    function makeStdinBox(t, value) {
        var box = document.createElement("div");
        box.className = "ce-stdin";
        box.innerHTML = '<label></label><textarea spellcheck="false" rows="2"></textarea>';
        box.querySelector("label").textContent = t.stdin;
        box.querySelector("textarea").value = value || "";
        return box;
    }

    // ---------- Misollardagi kod oynalarini kuçaytiriş ----------
    function enhanceBox(box, example) {
        if (box.dataset.ceReady) return;
        var body = box.querySelector(".code-editor-body");
        var oldCode = body && body.querySelector("pre code");
        if (!oldCode) return;
        box.dataset.ceReady = "1";
        var t = L();
        var lang = /language-cpp/.test(oldCode.className) ? "cpp" : "c";
        var original = oldCode.textContent;
        var codeId = oldCode.id;

        var outBox = box.nextElementSibling && box.nextElementSibling.classList.contains("output-box") ? box.nextElementSibling : null;
        var outContent = outBox && outBox.querySelector(".output-content");
        var outHead = outBox && outBox.querySelector(".output-header span:first-child");
        var outBadge = outBox && outBox.querySelector(".output-badge");
        var expectedHtml = outContent ? outContent.innerHTML : "";
        function showExpected() {
            if (!outBox) return;
            outContent.innerHTML = expectedHtml;
            if (outHead) outHead.textContent = t.expected;
            if (outBadge) { outBadge.textContent = t.tryIt; outBadge.className = "output-badge ce-badge idle"; }
        }
        showExpected();

        var stdinBox = makeStdinBox(t, example && example.stdin);
        box.parentNode.insertBefore(stdinBox, outBox || box.nextSibling);

        var ed = mountEditor(body, original, lang, codeId, run);
        body.classList.add("ce-body");
        function syncStdin() { stdinBox.hidden = !INPUT_RE.test(ed.getCode()); }
        body.addEventListener("ce-change", syncStdin);
        syncStdin();

        var actions = box.querySelector(".code-editor-actions");
        var resetBtn = document.createElement("button");
        resetBtn.type = "button"; resetBtn.className = "btn-editor ce-reset"; resetBtn.textContent = t.reset;
        resetBtn.title = "Asl kodni qaytariş";
        resetBtn.addEventListener("click", function () { ed.setCode(original); showExpected(); });
        var runBtn = document.createElement("button");
        runBtn.type = "button"; runBtn.className = "btn-editor ce-run"; runBtn.textContent = t.run;
        runBtn.title = "Ctrl + Enter";
        runBtn.addEventListener("click", run);
        actions.appendChild(resetBtn);
        actions.appendChild(runBtn);

        function run() {
            if (runBtn.disabled || !window.CRunner) return;
            runBtn.disabled = true; runBtn.textContent = t.running;
            if (outBox) {
                outContent.innerHTML = '<span class="ce-muted">' + esc(t.running.replace("⏳ ", "")) + "</span>";
                if (outBadge) { outBadge.textContent = "…"; outBadge.className = "output-badge ce-badge idle"; }
            }
            CRunner.run(lang, ed.getCode(), stdinBox.hidden ? "" : stdinBox.querySelector("textarea").value).then(function (r) {
                runBtn.disabled = false; runBtn.textContent = t.run;
                if (outBox) showResult(outContent, outHead, outBadge, r, t);
            });
        }
    }

    window.enhanceRunners = function (container, sub) {
        var cards = container.querySelectorAll(".example-card");
        Array.prototype.forEach.call(cards, function (card, i) {
            var ex = sub && sub.examples ? sub.examples[i] : null;
            card.querySelectorAll(".code-editor-box").forEach(function (box) { enhanceBox(box, ex); });
        });
    };

    // ---------- Kod maydoni (playground) ----------
    var PG_SAMPLES = {
        c: '#include <stdio.h>\n\nint main() {\n    int n;\n    printf("Son kiriting: ");\n    scanf("%d", &n);\n    for (int i = 1; i <= n; i++) {\n        printf("%d ", i * i);\n    }\n    printf("\\n");\n    return 0;\n}\n',
        cpp: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ism;\n    cout << "Ismingiz: ";\n    cin >> ism;\n    cout << "Salom, " << ism << "!" << endl;\n    return 0;\n}\n'
    };
    var PG_KEY = "prog_playground_v1";
    var pg = null;

    function loadPg() { try { return JSON.parse(localStorage.getItem(PG_KEY)) || {}; } catch (e) { return {}; } }
    function savePg(d) { try { localStorage.setItem(PG_KEY, JSON.stringify(d)); } catch (e) { /* saqlanmasa ham işlaydi */ } }

    function buildPlayground() {
        var t = L();
        var saved = loadPg();
        var lang = saved.lang === "cpp" ? "cpp" : "c";
        var ov = document.createElement("div");
        ov.className = "pg-overlay";
        ov.hidden = true;
        ov.innerHTML =
            '<div class="pg-box" role="dialog" aria-modal="true">' +
              '<div class="pg-head"><h3 class="pg-title"></h3><button type="button" class="btn-editor pg-close"></button></div>' +
              '<p class="pg-hint"></p>' +
              '<div class="code-editor-box pg-editor">' +
                '<div class="code-editor-header">' +
                  '<div class="code-editor-title pg-langs">' +
                    '<button type="button" class="pg-lang" data-l="c"><span class="lang-badge c-badge">C</span> C99</button>' +
                    '<button type="button" class="pg-lang" data-l="cpp"><span class="lang-badge cpp-badge">C++</span> C++20</button>' +
                  '</div>' +
                  '<div class="code-editor-actions"></div>' +
                '</div>' +
                '<div class="code-editor-body"></div>' +
              '</div>' +
              '<div class="output-box"><div class="output-header"><span></span><span class="output-badge"></span></div><div class="output-content"></div></div>' +
            '</div>';
        document.body.appendChild(ov);

        ov.querySelector(".pg-title").textContent = t.pgTitle;
        ov.querySelector(".pg-hint").textContent = t.pgHint;
        ov.querySelector(".pg-close").textContent = t.close;
        var body = ov.querySelector(".code-editor-body");
        body.classList.add("ce-body");
        var outBox = ov.querySelector(".output-box");
        var outContent = outBox.querySelector(".output-content");
        var outHead = outBox.querySelector(".output-header span:first-child");
        var outBadge = outBox.querySelector(".output-badge");
        outHead.textContent = t.result;
        outBadge.textContent = t.tryIt; outBadge.className = "output-badge ce-badge idle";

        var PG_STDIN = { c: "5", cpp: "Aziza" };
        saved.stdinBy = saved.stdinBy || {};
        var stdinBox = makeStdinBox(t, saved.stdinBy[lang] != null ? saved.stdinBy[lang] : PG_STDIN[lang]);
        ov.querySelector(".pg-box").insertBefore(stdinBox, outBox);

        var ed;
        function mount() {
            var code = (saved.code && saved.code[lang]) || PG_SAMPLES[lang];
            stdinBox.querySelector("textarea").value = saved.stdinBy[lang] != null ? saved.stdinBy[lang] : PG_STDIN[lang];
            ed = null;
            ed = mountEditor(body, code, lang, null, run);
            ov.querySelectorAll(".pg-lang").forEach(function (b) { b.classList.toggle("active", b.dataset.l === lang); });
            syncStdin();
        }
        function persist() {
            saved.lang = lang;
            saved.code = saved.code || {};
            saved.code[lang] = ed.getCode();
            saved.stdinBy[lang] = stdinBox.querySelector("textarea").value;
            savePg(saved);
        }
        function syncStdin() { stdinBox.hidden = !INPUT_RE.test(ed.getCode()); }
        body.addEventListener("ce-change", function () { if (!ed) return; syncStdin(); persist(); });
        stdinBox.querySelector("textarea").addEventListener("input", persist);

        ov.querySelectorAll(".pg-lang").forEach(function (b) {
            b.addEventListener("click", function () { if (b.dataset.l === lang) return; persist(); lang = b.dataset.l; mount(); persist(); });
        });

        var actions = ov.querySelector(".code-editor-actions");
        var resetBtn = document.createElement("button");
        resetBtn.type = "button"; resetBtn.className = "btn-editor"; resetBtn.textContent = t.reset;
        resetBtn.addEventListener("click", function () { ed.setCode(PG_SAMPLES[lang]); persist(); });
        var runBtn = document.createElement("button");
        runBtn.type = "button"; runBtn.className = "btn-editor ce-run"; runBtn.textContent = t.run; runBtn.title = "Ctrl + Enter";
        runBtn.addEventListener("click", run);
        actions.appendChild(resetBtn); actions.appendChild(runBtn);

        function run() {
            if (runBtn.disabled) return;
            runBtn.disabled = true; runBtn.textContent = t.running;
            outContent.innerHTML = '<span class="ce-muted">…</span>';
            outBadge.textContent = "…"; outBadge.className = "output-badge ce-badge idle";
            CRunner.run(lang, ed.getCode(), stdinBox.hidden ? "" : stdinBox.querySelector("textarea").value).then(function (r) {
                runBtn.disabled = false; runBtn.textContent = t.run;
                showResult(outContent, outHead, outBadge, r, t);
            });
        }

        function close() {
            if (location.hash !== "#/kod") { hide(); return; }
            if (pgPushed) { pgPushed = false; history.back(); return; }
            // tögridan-tögri #/kod havolasi bilan kirilgan bölsa — joriy darsga qaytamiz
            hide();
            var sub = (typeof currentSubtopicId !== "undefined" && currentSubtopicId) ? currentSubtopicId : "sub_1_1";
            history.replaceState(null, "", "#/" + sub.replace(/^sub_/, "").replace(/_/g, "-"));
        }
        function hide() { ov.hidden = true; document.body.classList.remove("pg-open"); }
        ov.querySelector(".pg-close").addEventListener("click", close);
        ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ov.hidden) close(); });

        mount();
        return {
            show: function () { ov.hidden = false; document.body.classList.add("pg-open"); setTimeout(function () { ed.textarea.focus(); }, 50); },
            hide: hide
        };
    }

    var pgPushed = false;
    window.openPlayground = function () {
        if (location.hash !== "#/kod") { pgPushed = true; location.hash = "#/kod"; return; }
        if (!pg) pg = buildPlayground();
        pg.show();
    };
    window.closePlayground = function () { if (pg) pg.hide(); };
})();
