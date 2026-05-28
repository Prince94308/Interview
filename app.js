/* ===== JAVA MASTER HANDBOOK — APP LOGIC ===== */

(function () {
    'use strict';

    // ---- State ----
    let currentTopic = 'all';
    let currentLevel = 'All';
    let searchQuery = '';
    let allQuestions = [];

    // ---- Collect questions from all data parts ----
    function collectAllQuestions() {
        const parts = [
            typeof DATA_PART_1 !== 'undefined' ? DATA_PART_1 : [],
            typeof DATA_PART_2 !== 'undefined' ? DATA_PART_2 : [],
            typeof DATA_PART_3 !== 'undefined' ? DATA_PART_3 : [],
            typeof DATA_PART_4 !== 'undefined' ? DATA_PART_4 : [],
            typeof DATA_PART_5 !== 'undefined' ? DATA_PART_5 : [],
            typeof DATA_PART_6 !== 'undefined' ? DATA_PART_6 : [],
            typeof DATA_PART_7 !== 'undefined' ? DATA_PART_7 : [],
            typeof DATA_PART_8 !== 'undefined' ? DATA_PART_8 : [],
            typeof DATA_PART_9 !== 'undefined' ? DATA_PART_9 : [],
        ];
        allQuestions = parts.flat();
        // Assign sequential IDs
        allQuestions.forEach((q, i) => q._idx = i + 1);
    }

    // ---- Render sidebar ----
    function renderTopics() {
        const list = document.getElementById('topic-list');
        list.innerHTML = '';
        TOPICS.forEach(t => {
            const count = t.id === 'all'
                ? allQuestions.length
                : allQuestions.filter(q => q.topic === t.id).length;
            const li = document.createElement('li');
            li.innerHTML = `
                <button class="topic-btn ${t.id === currentTopic ? 'active' : ''}" data-topic="${t.id}">
                    <span class="topic-icon">${t.icon}</span>
                    <span>${t.name}</span>
                    <span class="topic-count">${count}</span>
                </button>`;
            list.appendChild(li);
        });
    }

    // ---- Filter logic ----
    function getFilteredQuestions() {
        return allQuestions.filter(q => {
            const matchTopic = currentTopic === 'all' || q.topic === currentTopic;
            const matchLevel = currentLevel === 'All' || q.level === currentLevel;
            const matchSearch = !searchQuery ||
                q.question.toLowerCase().includes(searchQuery) ||
                q.answer.toLowerCase().includes(searchQuery) ||
                (q.code && q.code.toLowerCase().includes(searchQuery));
            return matchTopic && matchLevel && matchSearch;
        });
    }

    // ---- Simple Java syntax highlighter ----
    function highlightJava(code) {
        // Escape HTML first
        let s = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        // Comments (single line)
        s = s.replace(/(\/\/.*)/g, '<span class="cmt">$1</span>');
        // Multi-line comments
        s = s.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="cmt">$1</span>');
        // Strings
        s = s.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="str">$1</span>');
        // Annotations
        s = s.replace(/(@\w+)/g, '<span class="ann">$1</span>');
        // Keywords
        const kws = ['abstract','assert','boolean','break','byte','case','catch','char','class','const','continue','default','do','double','else','enum','extends','final','finally','float','for','goto','if','implements','import','instanceof','int','interface','long','native','new','package','private','protected','public','return','short','static','strictfp','super','switch','synchronized','this','throw','throws','transient','try','void','volatile','while','var','record','sealed','permits','yield'];
        const kwRe = new RegExp('\\b(' + kws.join('|') + ')\\b', 'g');
        s = s.replace(kwRe, '<span class="kw">$1</span>');
        // Common types
        s = s.replace(/\b(String|Integer|Boolean|Long|Double|Float|Character|Byte|Short|Object|List|ArrayList|LinkedList|HashMap|TreeMap|HashSet|TreeSet|Map|Set|Iterator|Optional|Stream|Comparable|Comparator|Collection|Collections|Arrays|Thread|Runnable|Exception|Throwable|RuntimeException|System|Math|Scanner|File|FileReader|BufferedReader|FileWriter|PrintWriter|Connection|Statement|PreparedStatement|ResultSet|Serializable|Callable|Future|ExecutorService|Executors)\b/g, '<span class="type">$1</span>');
        // Numbers
        s = s.replace(/\b(\d+\.?\d*[fFdDlL]?)\b/g, '<span class="num">$1</span>');
        // Method calls
        s = s.replace(/\.(\w+)\s*\(/g, '.<span class="fn">$1</span>(');

        return s;
    }

    // ---- Build code block HTML ----
    function codeBlockHTML(code) {
        if (!code) return '';
        return `
        <div class="code-block">
            <div class="code-header">
                <span class="code-lang">Java</span>
                <div class="code-dots"><span></span><span></span><span></span></div>
            </div>
            <pre><code>${highlightJava(code)}</code></pre>
        </div>`;
    }

    // ---- Render questions ----
    function renderQuestions() {
        const container = document.getElementById('questions-container');
        const filtered = getFilteredQuestions();

        // Stats bar
        const totalBasic = filtered.filter(q => q.level === 'Basic').length;
        const totalMedium = filtered.filter(q => q.level === 'Medium').length;
        const totalAdvanced = filtered.filter(q => q.level === 'Advanced').length;

        let html = `
        <div class="stats-bar">
            <div class="stat-card total"><span class="stat-number">${filtered.length}</span><span class="stat-label">Total</span></div>
            <div class="stat-card basic"><span class="stat-number">${totalBasic}</span><span class="stat-label">Basic</span></div>
            <div class="stat-card medium"><span class="stat-number">${totalMedium}</span><span class="stat-label">Medium</span></div>
            <div class="stat-card advanced"><span class="stat-number">${totalAdvanced}</span><span class="stat-label">Advanced</span></div>
        </div>`;

        if (filtered.length === 0) {
            html += `
            <div class="empty-state">
                <div class="emoji">🔍</div>
                <h3>No questions found</h3>
                <p>Try adjusting your search or filters</p>
            </div>`;
            container.innerHTML = html;
            return;
        }

        // Group by topic if viewing all
        if (currentTopic === 'all') {
            const topicOrder = TOPICS.filter(t => t.id !== 'all');
            topicOrder.forEach(t => {
                const tqs = filtered.filter(q => q.topic === t.id);
                if (tqs.length === 0) return;
                html += `
                <div class="topic-section-header">
                    <span class="topic-section-icon">${t.icon}</span>
                    <div class="topic-section-info">
                        <h2>${t.name}</h2>
                        <p>${tqs.length} question${tqs.length > 1 ? 's' : ''} • ${t.description}</p>
                    </div>
                </div>`;
                tqs.forEach((q, i) => { html += questionCardHTML(q, i); });
            });
        } else {
            const topicMeta = TOPICS.find(t => t.id === currentTopic);
            if (topicMeta) {
                html += `
                <div class="topic-section-header">
                    <span class="topic-section-icon">${topicMeta.icon}</span>
                    <div class="topic-section-info">
                        <h2>${topicMeta.name}</h2>
                        <p>${filtered.length} question${filtered.length > 1 ? 's' : ''} • ${topicMeta.description}</p>
                    </div>
                </div>`;
            }
            filtered.forEach((q, i) => { html += questionCardHTML(q, i); });
        }

        container.innerHTML = html;

        // Stagger animation
        container.querySelectorAll('.question-card').forEach((card, i) => {
            card.style.animationDelay = `${Math.min(i * 0.04, 1.5)}s`;
        });
    }

    function questionCardHTML(q, i) {
        const levelClass = 'badge-' + q.level.toLowerCase();
        const typeLabel = q.type || 'Theory';
        return `
        <div class="question-card" id="qcard-${q._idx}">
            <div class="question-header" onclick="toggleCard(${q._idx})">
                <span class="q-number">Q${q._idx}</span>
                <span class="q-text">${escHTML(q.question)}</span>
                <div class="q-badges">
                    <span class="badge ${levelClass}">${q.level}</span>
                    <span class="badge badge-type">${typeLabel}</span>
                </div>
                <span class="q-toggle">▼</span>
            </div>
            <div class="answer-area">
                <div class="answer-content">
                    <span class="answer-label">💡 Answer</span>
                    <div class="answer-text">${formatAnswer(q.answer)}</div>
                    ${q.realWorld ? `
                    <div class="real-world">
                        <div class="real-world-title">🌍 Real-World Example</div>
                        <p>${escHTML(q.realWorld)}</p>
                    </div>` : ''}
                    ${codeBlockHTML(q.code)}
                </div>
            </div>
        </div>`;
    }

    function escHTML(s) {
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

    function formatAnswer(text) {
        // Bold text between **
        let s = escHTML(text);
        s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Line breaks
        s = s.replace(/\n/g, '<br>');
        return s;
    }

    // ---- Toggle accordion ----
    window.toggleCard = function (idx) {
        const card = document.getElementById('qcard-' + idx);
        if (card) card.classList.toggle('open');
    };

    // ---- Event listeners ----
    function bindEvents() {
        // Topic clicks
        document.getElementById('topic-list').addEventListener('click', e => {
            const btn = e.target.closest('.topic-btn');
            if (!btn) return;
            currentTopic = btn.dataset.topic;
            renderTopics();
            renderQuestions();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentLevel = btn.dataset.level;
                renderQuestions();
            });
        });

        // Search
        let debounce;
        document.getElementById('search-bar').addEventListener('input', e => {
            clearTimeout(debounce);
            debounce = setTimeout(() => {
                searchQuery = e.target.value.toLowerCase().trim();
                renderQuestions();
            }, 250);
        });
    }

    // ---- INIT ----
    function init() {
        collectAllQuestions();
        renderTopics();
        renderQuestions();
        bindEvents();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
