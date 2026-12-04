document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. MOBILE SIDEBAR & ACTIVE PAGE SYNC
     ========================================================= */
  const sidebar = document.getElementById("sidebar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const currentPage = document.body.dataset.page || "index";

  document.querySelectorAll(".chapter-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === currentPage);
  });

  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  /* =========================================================
     2. STUDY PROGRESS TRACKER (Synced via localStorage)
     ========================================================= */
  const STORAGE_KEY = "dm_completed_chapters";
  const defaultCompleted = ["1", "2"];

  function getCompletedChapters() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : defaultCompleted;
    } catch {
      return defaultCompleted;
    }
  }

  function saveCompletedChapters(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function refreshProgressUI() {
    const completed = getCompletedChapters();
    const total = 6;

    for (let ch = 1; ch <= total; ch++) {
      const id = String(ch);
      const isDone = completed.includes(id);
      const dot = document.querySelector(`[data-dot="${id}"]`);
      if (dot) {
        dot.classList.toggle("ready", isDone);
        dot.classList.toggle("pending", !isDone);
      }

      const btn = document.querySelector(`[data-complete-btn="${id}"]`);
      const badge = document.querySelector(`[data-status-badge="${id}"]`);
      const card = document.querySelector(`[data-chapter-card="${id}"]`);

      if (btn) {
        btn.classList.toggle("completed", isDone);
        btn.textContent = isDone ? "✓ Completed" : "Mark Done";
      }
      if (badge) {
        badge.className = `badge ${isDone ? "true" : "neutral"}`;
        badge.textContent = isDone ? "Completed" : "Upcoming";
      }
      if (card) {
        card.classList.toggle("ready-card", isDone);
      }
    }

    const progressLabel = document.getElementById("progressLabel");
    const progressFill = document.getElementById("progressFill");
    if (progressLabel && progressFill) {
      progressLabel.textContent = `${completed.length} / ${total} Completed`;
      progressFill.style.width = `${(completed.length / total) * 100}%`;
    }
  }

  document.querySelectorAll("[data-complete-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.completeBtn;
      const list = getCompletedChapters();
      const idx = list.indexOf(id);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(id);
      }
      saveCompletedChapters(list);
      refreshProgressUI();
    });
  });

  refreshProgressUI();

  /* =========================================================
     3. PRACTICE MODE / EXERCISE SOLUTION TOGGLES
     ========================================================= */
  let practiceModeHidden = false;
  const toggleAnswersBtn = document.getElementById("toggleAnswersBtn");
  const revealBtns = document.querySelectorAll(".reveal-btn");

  revealBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".exercise-card");
      const body = card.querySelector(".solution-body");
      const isHidden = body.classList.toggle("hidden-solution");
      btn.textContent = isHidden ? "Show Answer" : "Hide Answer";
    });
  });

  if (toggleAnswersBtn) {
    toggleAnswersBtn.addEventListener("click", () => {
      practiceModeHidden = !practiceModeHidden;
      document.querySelectorAll(".exercise-card").forEach((card) => {
        const body = card.querySelector(".solution-body");
        const btn = card.querySelector(".reveal-btn");
        body.classList.toggle("hidden-solution", practiceModeHidden);
        if (btn) btn.textContent = practiceModeHidden ? "Show Answer" : "Hide Answer";
      });
      toggleAnswersBtn.textContent = practiceModeHidden
        ? "Reveal All Solutions"
        : "Practice Mode: Hide Solutions";
    });
  }

  /* =========================================================
     4. LIVE KEYWORD FILTER
     ========================================================= */
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchableItems = document.querySelectorAll(".searchable-item");

  function filterContent() {
    if (!searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    if (clearSearchBtn) {
      clearSearchBtn.style.display = query ? "inline-block" : "none";
    }
    searchableItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.classList.toggle("hidden-by-search", query !== "" && !text.includes(query));
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterContent);
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      filterContent();
    });
  }

  /* =========================================================
     5. CHAPTER 1: TRUTH TABLE GENERATOR
     ========================================================= */
  const wffInput = document.getElementById("wffInput");
  const generateTtBtn = document.getElementById("generateTtBtn");
  const sandboxStatus = document.getElementById("sandboxStatus");
  const sandboxOutput = document.getElementById("sandboxOutput");
  const presetChips = document.querySelectorAll(".chip");

  if (wffInput && generateTtBtn && sandboxStatus && sandboxOutput) {
    function tokenize(expr) {
      const tokens = [];
      let i = 0;
      while (i < expr.length) {
        const ch = expr[i];
        if (/\s/.test(ch)) {
          i++;
          continue;
        }
        if (expr.slice(i, i + 3) === "<->") {
          tokens.push({ type: "IFF", value: "↔" });
          i += 3;
        } else if (expr.slice(i, i + 2) === "->") {
          tokens.push({ type: "IMP", value: "→" });
          i += 2;
        } else if (ch === "(" || ch === ")") {
          tokens.push({ type: ch, value: ch });
          i++;
        } else if (ch === "!" || ch === "~" || ch === "¬") {
          tokens.push({ type: "NOT", value: "¬" });
          i++;
        } else if (ch === "&" || ch === "∧") {
          tokens.push({ type: "AND", value: "∧" });
          i++;
        } else if (ch === "|" || ch === "∨") {
          tokens.push({ type: "OR", value: "∨" });
          i++;
        } else if (ch === "^" || ch === "⊕") {
          tokens.push({ type: "XOR", value: "⊕" });
          i++;
        } else if (/[a-zA-Z]/.test(ch)) {
          if (ch === "T" || ch === "F") {
            tokens.push({ type: "CONST", value: ch === "T" ? 1 : 0 });
          } else {
            tokens.push({ type: "VAR", value: ch });
          }
          i++;
        } else {
          throw new Error(`Unexpected symbol "${ch}"`);
        }
      }
      return tokens;
    }

    function parseWff(tokens) {
      let pos = 0;
      const peek = () => tokens[pos];
      const consume = () => tokens[pos++];

      function parseIff() {
        let left = parseImp();
        while (peek() && peek().type === "IFF") {
          consume();
          const right = parseImp();
          left = { op: "IFF", left, right };
        }
        return left;
      }

      function parseImp() {
        let left = parseOr();
        if (peek() && peek().type === "IMP") {
          consume();
          const right = parseImp();
          return { op: "IMP", left, right };
        }
        return left;
      }

      function parseOr() {
        let left = parseXor();
        while (peek() && peek().type === "OR") {
          consume();
          const right = parseXor();
          left = { op: "OR", left, right };
        }
        return left;
      }

      function parseXor() {
        let left = parseAnd();
        while (peek() && peek().type === "XOR") {
          consume();
          const right = parseAnd();
          left = { op: "XOR", left, right };
        }
        return left;
      }

      function parseAnd() {
        let left = parseNot();
        while (peek() && peek().type === "AND") {
          consume();
          const right = parseNot();
          left = { op: "AND", left, right };
        }
        return left;
      }

      function parseNot() {
        if (peek() && peek().type === "NOT") {
          consume();
          return { op: "NOT", expr: parseNot() };
        }
        return parsePrimary();
      }

      function parsePrimary() {
        const tok = peek();
        if (!tok) throw new Error("Unexpected end of formula.");
        if (tok.type === "VAR") {
          consume();
          return { op: "VAR", name: tok.value };
        }
        if (tok.type === "CONST") {
          consume();
          return { op: "CONST", val: tok.value };
        }
        if (tok.type === "(") {
          consume();
          const inner = parseIff();
          if (!peek() || peek().type !== ")") {
            throw new Error("Missing closing parenthesis ')'");
          }
          consume();
          return inner;
        }
        throw new Error(`Invalid token "${tok.value}"`);
      }

      const ast = parseIff();
      if (pos < tokens.length) {
        throw new Error(`Unexpected trailing token "${tokens[pos].value}"`);
      }
      return ast;
    }

    function evalAst(node, env) {
      switch (node.op) {
        case "VAR":
          return env[node.name];
        case "CONST":
          return node.val;
        case "NOT":
          return evalAst(node.expr, env) ? 0 : 1;
        case "AND":
          return evalAst(node.left, env) && evalAst(node.right, env) ? 1 : 0;
        case "OR":
          return evalAst(node.left, env) || evalAst(node.right, env) ? 1 : 0;
        case "XOR":
          return evalAst(node.left, env) !== evalAst(node.right, env) ? 1 : 0;
        case "IMP":
          return !evalAst(node.left, env) || evalAst(node.right, env) ? 1 : 0;
        case "IFF":
          return evalAst(node.left, env) === evalAst(node.right, env) ? 1 : 0;
        default:
          return 0;
      }
    }

    function extractVars(node, set = new Set()) {
      if (!node) return set;
      if (node.op === "VAR") set.add(node.name);
      if (node.expr) extractVars(node.expr, set);
      if (node.left) extractVars(node.left, set);
      if (node.right) extractVars(node.right, set);
      return set;
    }

    function renderTruthTable() {
      const raw = wffInput.value.trim();
      if (!raw) return;

      try {
        const tokens = tokenize(raw);
        const ast = parseWff(tokens);
        const vars = Array.from(extractVars(ast)).sort();

        if (vars.length > 6) {
          throw new Error("Please use at most 6 distinct variables.");
        }

        const rowCount = 1 << vars.length;
        const results = [];
        let html = `<table class="mini-tt"><thead><tr>`;
        vars.forEach((v) => {
          html += `<th>${v}</th>`;
        });
        html += `<th>${raw}</th></tr></thead><tbody>`;

        for (let mask = 0; mask < rowCount; mask++) {
          const env = {};
          html += `<tr>`;
          vars.forEach((v, idx) => {
            const bit = (mask >> (vars.length - 1 - idx)) & 1;
            env[v] = bit;
            html += `<td>${bit}</td>`;
          });
          const out = evalAst(ast, env);
          results.push(out);
          html += `<td class="${out ? "t-val" : "f-val"}">${out}</td></tr>`;
        }

        html += `</tbody></table>`;
        sandboxOutput.innerHTML = html;

        const allTrue = results.every((r) => r === 1);
        const allFalse = results.every((r) => r === 0);
        if (allTrue) {
          sandboxStatus.innerHTML = `<span class="badge true">Tautology</span> &nbsp;Satisfiable — True across all ${rowCount} assignments.`;
        } else if (allFalse) {
          sandboxStatus.innerHTML = `<span class="badge false">Contradiction</span> &nbsp;Unsatisfiable — False across all ${rowCount} assignments.`;
        } else {
          const trueCount = results.filter((r) => r === 1).length;
          sandboxStatus.innerHTML = `<span class="badge neutral">Contingency</span> &nbsp;Satisfiable — True in ${trueCount} of ${rowCount} assignments.`;
        }
      } catch (err) {
        sandboxStatus.innerHTML = `<span class="badge false">Syntax Error</span> &nbsp;${err.message}`;
        sandboxOutput.innerHTML = "";
      }
    }

    generateTtBtn.addEventListener("click", renderTruthTable);
    wffInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") renderTruthTable();
    });

    presetChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        wffInput.value = chip.dataset.formula;
        renderTruthTable();
      });
    });

    renderTruthTable();
  }

  /* =========================================================
     6. CHAPTER 2: QUANTIFIER & FINITE-DOMAIN EVALUATOR
     ========================================================= */
  const domainInput = document.getElementById("domainInput");
  const quantifierMode = document.getElementById("quantifierMode");
  const predicateInput = document.getElementById("predicateInput");
  const evalQuantBtn = document.getElementById("evalQuantBtn");
  const quantOutput = document.getElementById("quantOutput");
  const qChips = document.querySelectorAll(".q-chip");

  if (domainInput && quantifierMode && predicateInput && evalQuantBtn && quantOutput) {
    function evaluateQuantifiers() {
      try {
        const domain = domainInput.value
          .split(",")
          .map((s) => Number(s.trim()))
          .filter((n) => !Number.isNaN(n));

        if (domain.length === 0 || domain.length > 10) {
          throw new Error("Enter 1 to 10 comma-separated numbers for domain U.");
        }

        const mode = quantifierMode.value;
        const expr = predicateInput.value.trim();
        if (!expr) throw new Error("Enter a valid predicate condition.");

        if (mode === "single") {
          const fn = new Function("x", `return Boolean(${expr});`);
          const vals = domain.map((x) => ({ x, res: fn(x) }));
          const allTrue = vals.every((v) => v.res);
          const someTrue = vals.some((v) => v.res);

          let html = `
            <table>
              <thead><tr><th>Quantified Statement</th><th>Result</th><th>Expanded Finite Form</th></tr></thead>
              <tbody>
                <tr>
                  <td><code>∀x P(x)</code></td>
                  <td><span class="badge ${allTrue ? "true" : "false"}">${allTrue ? "True" : "False"}</span></td>
                  <td>${vals.map((v) => `P(${v.x})=${v.res ? "T" : "F"}`).join(" ∧ ")}</td>
                </tr>
                <tr>
                  <td><code>∃x P(x)</code></td>
                  <td><span class="badge ${someTrue ? "true" : "false"}">${someTrue ? "True" : "False"}</span></td>
                  <td>${vals.map((v) => `P(${v.x})=${v.res ? "T" : "F"}`).join(" ∨ ")}</td>
                </tr>
              </tbody>
            </table>`;
          quantOutput.innerHTML = html;
        } else {
          const fn = new Function("x", "y", `return Boolean(${expr});`);
          const matrix = domain.map((x) => domain.map((y) => fn(x, y)));

          const allAll = matrix.every((row) => row.every(Boolean));
          const allSome = matrix.every((row) => row.some(Boolean));
          const someAll = matrix.some((row) => row.every(Boolean));
          const someSome = matrix.some((row) => row.some(Boolean));

          let html = `
            <table>
              <thead><tr><th>Nested Quantifier</th><th>Truth Value</th></tr></thead>
              <tbody>
                <tr><td><code>∀x ∀y P(x, y)</code></td><td><span class="badge ${allAll ? "true" : "false"}">${allAll ? "True" : "False"}</span></td></tr>
                <tr><td><code>∀x ∃y P(x, y)</code></td><td><span class="badge ${allSome ? "true" : "false"}">${allSome ? "True" : "False"}</span></td></tr>
                <tr><td><code>∃x ∀y P(x, y)</code></td><td><span class="badge ${someAll ? "true" : "false"}">${someAll ? "True" : "False"}</span></td></tr>
                <tr><td><code>∃x ∃y P(x, y)</code></td><td><span class="badge ${someSome ? "true" : "false"}">${someSome ? "True" : "False"}</span></td></tr>
              </tbody>
            </table>
            <table class="mini-tt" style="margin-top: 0.85rem;">
              <thead><tr><th>x \\ y</th>${domain.map((y) => `<th>${y}</th>`).join("")}</tr></thead>
              <tbody>
                ${domain
                  .map(
                    (x, i) =>
                      `<tr><th>${x}</th>${matrix[i]
                        .map((val) => `<td class="${val ? "t-val" : "f-val"}">${val ? "1" : "0"}</td>`)
                        .join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>`;
          quantOutput.innerHTML = html;
        }
      } catch (err) {
        quantOutput.innerHTML = `<p class="sandbox-status"><span class="badge false">Error</span> &nbsp;${err.message}</p>`;
      }
    }

    evalQuantBtn.addEventListener("click", evaluateQuantifiers);
    qChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        quantifierMode.value = chip.dataset.mode;
        domainInput.value = chip.dataset.domain;
        predicateInput.value = chip.dataset.pred;
        evaluateQuantifiers();
      });
    });

    evaluateQuantifiers();
  }
});