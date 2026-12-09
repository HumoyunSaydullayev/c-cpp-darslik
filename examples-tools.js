/**
 * Misollar uçun qöşimça vositalar:
 *  1) "Örganildi" belgisi va progress (brauzerda saqlanadi)
 *  2) Kodni qadamma-qadam (satrma-satr) öqiş rejimi
 *  3) Misollar orasida tez ötiş tugmalari
 */
(function () {
    const KEY = "prog_learned_v1";

    function load() {
        try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
    }
    function save(data) {
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* xotira yopiq bölsa belgi saqlanmaydi */ }
    }

    // Satr turiga qarab umumiy izoh (tartib muhim: aniqroq qoidalar tepada)
    const RULES = [
        [/^\s*$/, "Böş satr — kodni öqilişi oson bölişi uçun."],
        [/^\s*(\/\/|\/\*|\*)/, "Izoh: kompilyator bu satrni bajarmaydi."],
        [/^\s*#include/, "Kutubxona (header) fayli ulanyapti."],
        [/^\s*using namespace/, "`std::` yozmaslik uçun standart nomlar fazosi ulanyapti."],
        [/\bint\s+main\s*\(/, "`main` — dastur bajarilişi şu yerdan boşlanadi."],
        [/^\s*(else\s+if)\b|\}\s*else\s+if\b/, "Oldingi şart yolğon bölsa, yangi şart tekşiriladi."],
        [/^\s*(\}\s*)?else\b/, "Oldingi şartlarning heç biri bajarilmasa işlaydigan qism."],
        [/^\s*if\s*\(/, "Şart tekşiriş: qavs içi rost bölsa, keyingi blok bajariladi."],
        [/^\s*for\s*\(/, "`for` sikli: boşlanğiç qiymat; davom etiş şarti; qadam."],
        [/^\s*(\}\s*)?while\s*\(/, "`while`: şart rost ekan, takrorlanadi."],
        [/^\s*do\b/, "`do-while`: tana kamida bir marta bajariladi."],
        [/^\s*switch\s*\(/, "`switch`: qiymatga mos `case` ga ötiladi."],
        [/^\s*(case\b|default\s*:)/, "`switch` tarmoği."],
        [/\bbreak\s*;/, "`break`: sikl yoki `switch` dan çiqiş."],
        [/\bcontinue\s*;/, "`continue`: joriy qadamni ötkazib, keyingisiga ötiş."],
        [/^\s*return\b/, "`return`: funksiya tugaydi va qiymat qaytadi."],
        [/\b(scanf)\s*\(|\bcin\s*>>/, "Klaviaturadan qiymat öqilyapti."],
        [/\b(printf|puts|putchar|snprintf)\s*\(|\bcout\b/, "Ekranga (yoki satrga) natija yozilyapti."],
        [/\b(malloc|new)\b/, "Dinamik xotira ajratilyapti."],
        [/\b(free|delete)\b/, "Ajratilgan xotira boşatilyapti."],
        [/^\s*(struct|class)\b/, "Yangi tuzilma (tip) e'lon qilinyapti."],
        [/^\s*(static\s+)?(const\s+)?(unsigned\s+|signed\s+)?(void|int|char|float|double|bool|long|short|string)[\w\s\*&]*\([^;]*\)\s*\{?\s*$/, "Funksiya sarlavhasi: qaytiş turi, nomi va parametrlari."],
        [/^\s*(const\s+)?(unsigned\s+|signed\s+)?(int|char|float|double|bool|long|short|string|auto|vector|bitset)\b/, "Özgaruvçi (yoki massiv) e'lon qilinyapti."],
        [/(\+\+|--)/, "Qiymat bittaga oşirilyapti yoki kamaytirilyapti."],
        [/[^=!<>]=[^=]|[+\-*\/%]=/, "Özgaruvçiga yangi qiymat beriliyapti."],
        [/^\s*[{}]\s*;?\s*$/, "Blok çegarasi."],
        [/\w+\s*\(.*\)\s*;/, "Funksiya çaqirilyapti."]
    ];

    function describe(line) {
        const rule = RULES.find(r => r[0].test(line));
        return rule ? rule[1] : "Oldingi amalning davomi.";
    }

    function buildStepper(box) {
        const codeEl = box.querySelector("pre code");
        const lines = codeEl.textContent.replace(/\n+$/, "").split("\n");

        const panel = document.createElement("div");
        panel.className = "stepper";
        panel.hidden = true;
        panel.innerHTML = `
            <div class="stepper-code"></div>
            <div class="stepper-note" aria-live="polite"></div>
            <div class="stepper-nav">
                <button type="button" class="btn-editor" data-d="-1">◀ Oldingi</button>
                <span class="stepper-count"></span>
                <button type="button" class="btn-editor" data-d="1">Keyingi ▶</button>
            </div>`;

        const list = panel.querySelector(".stepper-code");
        lines.forEach((text, i) => {
            const row = document.createElement("div");
            row.className = "stepper-line";
            row.textContent = text || " ";
            row.addEventListener("click", () => go(i));
            list.appendChild(row);
        });

        let pos = 0;
        function go(i) {
            pos = Math.max(0, Math.min(lines.length - 1, i));
            [...list.children].forEach((row, n) => row.classList.toggle("current", n === pos));
            const note = panel.querySelector(".stepper-note");
            note.textContent = "";
            describe(lines[pos]).split(/`/).forEach((part, n) => {
                const el = n % 2 ? document.createElement("code") : document.createTextNode("");
                el.textContent = part;
                note.appendChild(el);
            });
            panel.querySelector(".stepper-count").textContent = `${pos + 1} / ${lines.length}`;
            // faqat kod oynasi içida aylantiramiz, sahifa sakramasin
            const row = list.children[pos];
            if (row.offsetTop < list.scrollTop || row.offsetTop > list.scrollTop + list.clientHeight - 30) {
                list.scrollTop = row.offsetTop - list.clientHeight / 2;
            }
        }
        panel.querySelectorAll("[data-d]").forEach(b =>
            b.addEventListener("click", () => go(pos + Number(b.dataset.d))));

        box.appendChild(panel);

        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "btn-editor";
        toggle.textContent = "👣 Qadamma-qadam";
        toggle.setAttribute("aria-pressed", "false");
        toggle.addEventListener("click", () => {
            const on = panel.hidden;
            panel.hidden = !on;
            box.querySelector(".code-editor-body").style.display = on ? "none" : "";
            toggle.textContent = on ? "📄 Oddiy kod" : "👣 Qadamma-qadam";
            toggle.setAttribute("aria-pressed", String(on));
            if (on) go(pos);
        });
        box.querySelector(".code-editor-actions").prepend(toggle);
    }

    function totals(data) {
        let all = 0, done = 0;
        PROGRAMMING_COURSE.forEach(m => m.subtopics.forEach(s => (s.examples || []).forEach((e, i) => {
            all++;
            if (data[`${s.id}#${i}`]) done++;
        })));
        return { all, done };
    }

    window.enhanceExamples = function (container, sub) {
        const cards = [...container.querySelectorAll(".example-card")];
        if (!cards.length) return;

        const bar = document.createElement("div");
        bar.className = "learn-bar";
        bar.innerHTML = `
            <div class="learn-text"></div>
            <div class="learn-track"><div class="learn-fill"></div></div>
            <div class="learn-jump"></div>`;

        function refresh() {
            const data = load();
            const here = cards.filter((c, i) => data[`${sub.id}#${i}`]).length;
            const t = totals(data);
            bar.querySelector(".learn-text").textContent =
                `Bu mavzuda: ${here}/${cards.length} · Butun kursda: ${t.done}/${t.all} misol örganildi`;
            bar.querySelector(".learn-fill").style.width = `${(t.done / t.all) * 100}%`;
            [...bar.querySelector(".learn-jump").children].forEach((b, i) =>
                b.classList.toggle("done", !!data[`${sub.id}#${i}`]));
        }

        cards.forEach((card, i) => {
            const jump = document.createElement("button");
            jump.type = "button";
            jump.textContent = i + 1;
            jump.title = sub.examples[i].name;
            jump.addEventListener("click", () => card.scrollIntoView({ behavior: "smooth", block: "start" }));
            bar.querySelector(".learn-jump").appendChild(jump);

            card.querySelectorAll(".code-editor-box").forEach(buildStepper);

            const label = document.createElement("label");
            label.className = "learn-check";
            const check = document.createElement("input");
            check.type = "checkbox";
            check.checked = !!load()[`${sub.id}#${i}`];
            check.addEventListener("change", () => {
                const data = load();
                if (check.checked) data[`${sub.id}#${i}`] = 1;
                else delete data[`${sub.id}#${i}`];
                save(data);
                refresh();
            });
            label.append(check, " Bu misolni örgandim");
            card.appendChild(label);
        });

        container.prepend(bar);
        refresh();
    };
})();
