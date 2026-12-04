# Discrete Mathematics — Interactive Course Hub (Chapters 1–6)

A dark-mode, multi-page interactive study platform and problem-solving workbench covering all six chapters of **Discrete Mathematics** (Dalian Polytechnic University). Built with semantic HTML5, modern CSS3, and vanilla JavaScript, it combines structured lecture notes, worked proofs, collapsible exercise solutions, and five real-time mathematical verification sandboxes.

---

## ✨ Key Features

- **Complete 6-Chapter Curriculum (25 Sections):** Structured definitions, theorems, truth tables, Hasse/Venn/digraph SVG diagrams, and step-by-step formal proofs.
- **Practice Mode (Solution Toggle):** Blur and reveal exercise answers individually or across an entire chapter with one click for active exam self-testing.
- **Live Keyword Filtering:** Instant client-side search bar on every page to filter definitions, laws, examples, and exercises.
- **5 Interactive Mathematical Sandboxes:**
  1. **Propositional WFF & Truth Table Generator (Ch. 1):** Tokenizes and parses custom formulas (`!`, `&`, `|`, `^`, `->`, `<->`), builds full truth tables, and classifies Tautologies, Contradictions, and Contingencies.
  2. **Quantifier & Finite-Domain Evaluator (Ch. 2):** Evaluates single (`∀x`, `∃x`) and nested (`∀x∀y`, `∀x∃y`, `∃x∀y`, `∃x∃y`) predicates over custom finite domains with truth matrices.
  3. **Set Operations & Inclusion-Exclusion Calculator (Ch. 3):** Computes `∪`, `∩`, `-`, `⊕`, complements, power set cardinalities, and 3-set disjoint Venn regions.
  4. **Relation Properties & Warshall Closure Analyzer (Ch. 4):** Checks Reflexive, Irreflexive, Symmetric, Antisymmetric, Asymmetric, and Transitive properties, identifies Equivalence Relations and Posets, and computes `r(R)`, `s(R)`, and `t(R)` via Warshall's algorithm.
  5. **Graph, Walk Matrix & Euler Trail Analyzer (Ch. 5):** Verifies connectivity and the Handshaking Theorem (`∑ d(v) = 2m`), generates adjacency matrices `A` and `A²`, and constructs Euler circuits/paths using Hierholzer's algorithm.
  6. **Modular Ring & Field `⟨ℤₙ, ⊕, ⊗⟩` Analyzer (Ch. 6):** Generates modular addition and multiplication Cayley tables, finds additive/multiplicative inverses, and tests field axioms for `2 ≤ n ≤ 12`.
- **Responsive Dark UI:** High-contrast dark theme with acid-lime (`#B2FF00`) and cyan (`#00FFF1`) accents, `Poppins` & `JetBrains Mono` typography, and mobile drawer navigation.

---

## 📚 Course Syllabus Covered

| Chapter | Title | Sections & Core Topics | Interactive Lab |
| :--- | :--- | :--- | :--- |
| **01** | **Propositional Logic** | Propositions, connectives, WFF precedence, equivalences, normal forms, rules of inference | Truth Table & WFF Classifier |
| **02** | **Predicate Logic** | Propositional functions, quantifiers, scope & binding, nested quantifiers, UI/UG/EI/EG proofs | Finite-Domain Quantifier Evaluator |
| **03** | **Set Theory** | Set representations, subsets, power sets, set identities, membership tables, Inclusion-Exclusion | Set & 3-Set Venn Solver |
| **04** | **Relations** | Cartesian products, zero-one matrices, digraphs, relation properties, Warshall's algorithm, equivalence partitions, Hasse diagrams | Relation & Warshall Closure Analyzer |
| **05** | **Graphs** | Graph models, Handshaking Theorem, adjacency & incidence matrices, walks via `Aᵏ`, Euler & Hamilton paths | Graph Degree & Euler Analyzer |
| **06** | **Algebra Structures** | Binary operations, Cayley tables, semigroups, groups, rings, fields, Boolean algebras | Modular `⟨ℤₙ, ⊕, ⊗⟩` Analyzer |

---

## 🛠️ Tech Stack & Language Breakdown

![HTML5](https://img.shields.io/badge/HTML5-86.7%25-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-6.7%25-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-6.6%25-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

- **HTML5 (`~86.7%`):** Multi-page semantic architecture, inline SVG diagrams, and chapter-specific interactive labs.
- **CSS3 (`~6.7%`):** Custom CSS variables, CSS Grid/Flexbox layouts, responsive breakpoints, and solution blur transitions.
- **JavaScript (`~6.6%`):** Recursive-descent propositional logic parser, matrix/graph algorithms, DOM filtering, and `localStorage` state persistence.

---

### 👤 Author

**Mohamed Kammou (MRX)**
- **GitHub:** [@mrx12dev](https://github.com/mrx12dev)
- **LinkedIn:** [Mohamed Kammou](https://www.linkedin.com/in/mohamedkammou/)
- **Email:** [mrxmk700@gmail.com](mailto:mrxmk700@gmail.com)

## 📁 Project Structure

```text
discrete-mathematics/
├── index.html          # Main Course Hub & Chapter Overview (Ch. 1–6)
├── chapter1.html       # Chapter 1: Propositional Logic + Truth Table Lab
├── chapter2.html       # Chapter 2: Predicate Logic + Quantifier Evaluator
├── chapter3.html       # Chapter 3: Set Theory + Set & Inclusion-Exclusion Calculator
├── chapter4.html       # Chapter 4: Relations + Warshall Closure Analyzer
├── chapter5.html       # Chapter 5: Graphs + Euler & Adjacency Matrix Analyzer
├── chapter6.html       # Chapter 6: Algebra Structures + Modular ℤₙ Analyzer
├── style.css           # Shared dark-mode theme, layout, tables, and responsive styles
├── script.js           # Shared navigation, search filter, Practice Mode, & Ch. 1–2 engines
└── README.md           # Project documentation

