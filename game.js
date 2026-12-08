/* ============================================================
   真理与价值 · 三关实验室
   所有题目与解析严格依据教材第二章第二节框架，不含课外观点。
   ============================================================ */

'use strict';

/* -------------------- 题库 -------------------- */

// 第一关：真伪鉴定所 —— 判断命题属于 真理 / 谬误 / 需实践检验
const LEVEL1 = [
  {
    q: '真理是人们对客观事物及其规律的正确反映。',
    options: ['真理', '谬误', '需实践检验'],
    answer: 0,
    exp: '这是真理的定义。真理的内容是客观的，形式是主观的；真理所反映的是不依赖于人和人类的客观事物及其规律。'
  },
  {
    q: '真理的内容是客观的，而真理作为认识采取概念、判断、推理等主观形式来表达。',
    options: ['真理', '谬误', '需实践检验'],
    answer: 0,
    exp: '真理的内容与检验标准——社会实践都是客观的；但真理作为认识，必须通过概念、判断、推理等主观形式来表达，二者不能混淆。'
  },
  {
    q: '“有用即真理”，只要能满足主体需要，就是真理。',
    options: ['真理', '谬误', '需实践检验'],
    answer: 1,
    exp: '“有用即真理”是实用主义真理观，把是否满足主体需要当作真理标准。它混淆了真理的有用性与真理性，否认真理的客观性，属于主观唯心主义真理观。'
  },
  {
    q: '在同一条件下，对同一事物的正确认识可以有多个真理。',
    options: ['真理', '谬误', '需实践检验'],
    answer: 1,
    exp: '真理具有客观性，不依赖于任何主体而存在。在同一条件下，对同一事物的正确认识只有一个真理，真理不因主体不同而改变。'
  },
  {
    q: '任何真理都包含不依赖于人和人类的客观内容，同时又只是对客观世界一定程度、一定层次的正确反映。',
    options: ['真理', '谬误', '需实践检验'],
    answer: 0,
    exp: '任何真理都是绝对性和相对性的统一。绝对性寓于相对性之中，相对性包含绝对性；真理是由相对走向绝对的永无止境的发展过程。'
  },
  {
    q: '科研团队提出“青蒿提取物对疟疾有效”，在这一判断尚未经过临床验证时，它属于？',
    options: ['真理', '谬误', '需实践检验'],
    answer: 2,
    exp: '实践是检验真理的唯一标准。一个认识在未经实践检验之前，不能判定其是否具有真理性；只有实践才能把主观认识同客观结果相比较。'
  }
];

// 第二关：检验之道 —— 选择检验认识的根本途径
const LEVEL2 = [
  {
    q: '要检验“某种药物对疟疾是否有效”这一认识，最根本的途径是？',
    options: ['权威专家的论断', '严密的逻辑推理', '多数人的共识', '科学实验与社会实践'],
    answer: 3,
    exp: '实践具有直接现实性，是主观见之于客观的物质活动，能够把认识同客观现实联系起来加以对照。因此实践是检验真理的唯一标准。'
  },
  {
    q: '关于逻辑证明在检验真理中的地位，下列说法正确的是？',
    options: [
      '逻辑证明可以代替实践成为检验真理的标准',
      '逻辑证明是实践标准的重要补充，其前提、规则和结论都来源于实践',
      '逻辑证明与实践标准是并列的两种独立标准',
      '逻辑证明一经成立就不再需要接受实践检验'
    ],
    answer: 1,
    exp: '逻辑证明是运用已知的正确判断，通过逻辑推理证明另一判断正确性的思维形式。它是实践标准的重要补充，但不是独立标准，其前提、规则、结论都来源于实践并要接受实践检验。'
  },
  {
    q: '实践标准的确定性（绝对性）指的是？',
    options: [
      '任何历史条件下的实践都能证实一切认识',
      '实践是检验真理的唯一标准，此外再无别的标准',
      '经过实践检验的认识永远不再需要深化',
      '实践标准不受社会历史条件制约'
    ],
    answer: 1,
    exp: '实践标准的确定性在于：实践是检验真理的唯一标准，此外再无别的标准；凡是经过实践检验证明的认识，都具有客观真理性，具有不可动摇的确定性。'
  },
  {
    q: '实践标准的不确定性（相对性）意味着？',
    options: [
      '实践实际上不再是检验真理的标准',
      '真理没有客观的判断标准',
      '一定历史条件下的实践具有局限性，检验认识是一个反复的过程',
      '多数人认可的认识就是真理'
    ],
    answer: 2,
    exp: '实践是历史的、具体的，一定历史条件下的实践具有局限性，不能完全证实或驳倒一切认识；实践检验认识是一个反复的过程，原有认识需要随实践发展而不断深化。'
  },
  {
    q: '对实践标准确定性与不确定性关系的正确理解是？',
    options: [
      '二者相互矛盾，只能坚持其中一方',
      '二者辩证统一，既要坚持标准的客观性，又要看到检验的历史过程性',
      '不确定性最终会取消确定性',
      '确定性意味着一次检验即可终结认识'
    ],
    answer: 1,
    exp: '实践标准是确定性和不确定性的统一。既要坚持实践作为检验真理标准的客观性与唯一性，又要看到实践检验的历史过程性，随着实践发展不断深化认识。'
  }
];

// 第三关步骤一：价值的基本特性配对
const LEVEL3_MATCH = [
  {
    q: '“同一客体对不同主体的价值不同，价值关系以主体为中心。”体现的是价值的哪一特性？',
    options: ['主体性', '客观性', '多维性', '社会历史性'],
    answer: 0,
    exp: '主体性：价值是相对于主体而言的，同一客体对不同主体价值不同，价值关系以主体为中心。'
  },
  {
    q: '“价值关系的成立依赖于客体属性与主体需要的客观存在。”体现的是价值的哪一特性？',
    options: ['主体性', '客观性', '多维性', '社会历史性'],
    answer: 1,
    exp: '客观性：价值关系的成立依赖于客体属性与主体需要的客观存在，价值判断有其客观依据。'
  },
  {
    q: '“同一客体对主体的价值是多方面的，主体需要是多层次的。”体现的是价值的哪一特性？',
    options: ['主体性', '客观性', '多维性', '社会历史性'],
    answer: 2,
    exp: '多维性：同一客体对主体的价值是多方面的，主体需要是多层次的。'
  },
  {
    q: '“价值关系受社会历史条件制约，随社会实践发展而变化。”体现的是价值的哪一特性？',
    options: ['主体性', '客观性', '多维性', '社会历史性'],
    answer: 3,
    exp: '社会历史性：价值关系受社会历史条件制约，随社会实践发展而变化。'
  }
];

// 第三关步骤二：天平砝码
const TRUTH_CHIPS = ['从中医典籍出发', '反复科学实验', '发现有效成分与作用机制', '尊重客观规律'];
const VALUE_CHIPS = ['以救治疟疾患者为目的', '维护人民健康', '转化为惠及人类的药物', '满足主体需要'];

// 第三关步骤三：案例终题
const LEVEL3_CASE = {
  q: '屠呦呦团队遵循客观规律、反复实验发现青蒿素，又以救治患者、维护人民健康为目的推广使用。这一案例最集中地体现了？',
  options: [
    '真理尺度与价值尺度在实践中具体的、历史的统一',
    '只要后果有用，认识就是真理',
    '逻辑证明可以替代实践标准',
    '价值评价完全由主体主观任意决定'
  ],
  answer: 0,
  exp: '任何成功的实践都是真理尺度和价值尺度的统一。价值以真理为前提，真理离不开价值的主体意义；二者的统一是具体的、历史的，要以实践来验证。青蒿素的发现与推广正是科学求真与为民造福相结合的典范。'
};

const CASE_TEXT = '屠呦呦团队从中医典籍出发，经过反复科学实验，发现青蒿素抗疟的有效成分与作用机制，尊重客观规律、追求科学真理——这是<b>真理尺度</b>；他们以救治疟疾患者、维护人民健康为目的，把科学发现转化为惠及人类的药物——这是<b>价值尺度</b>。青蒿素的发现与推广，体现二者在实践中的具体、历史的统一。';

const LEVEL_SCORE = { 1: 30, 2: 30, 3: 40 };
const LEVEL_NAME = { 1: '第一关 真伪鉴定所', 2: '第二关 检验之道', 3: '第三关 价值天平' };
const LEVEL_CLEAR_DESC = {
  1: '你已经能够辨认真理与谬误，理解真理的客观性及绝对性与相对性的统一。',
  2: '你把握了实践作为检验真理唯一标准的地位，也理解了确定性与不确定性的统一。',
  3: '你理解了价值的特性与评价，并让真理尺度与价值尺度在实践中有机统一。'
};

/* -------------------- 状态 -------------------- */

const state = {
  level: 1,
  qIndex: 0,
  levelScore: 0,
  totalScore: 0,
  reviews: [],
  step: 1,
  balanceTruth: [],
  balanceValue: [],
  balanceDone: false
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* -------------------- 基础工具 -------------------- */

function showScreen(id) {
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function updateDots() {
  $$('.dot').forEach(dot => {
    const n = Number(dot.dataset.level);
    dot.classList.toggle('active', n === state.level);
    dot.classList.toggle('done', n < state.level);
  });
  $('#score-value').textContent = state.totalScore + state.levelScore;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function addReview(q, correct, userText, correctText, exp) {
  state.reviews.push({ level: state.level, q, correct, userText, correctText, exp });
}

/* -------------------- 首页 -------------------- */

function refreshHome() {
  const unlocked = Number(localStorage.getItem('tv_unlocked') || 1);
  const btn = $('#btn-continue');
  if (!btn) return;
  if (unlocked > 1 && unlocked <= 3) {
    btn.hidden = false;
    $('#continue-level').textContent = unlocked;
  } else {
    btn.hidden = true;
  }
}

$('#brand-home').addEventListener('click', () => { showScreen('screen-home'); refreshHome(); });
$('#brand-home').addEventListener('keydown', e => { if (e.key === 'Enter') { showScreen('screen-home'); refreshHome(); } });
$('#btn-start').addEventListener('click', () => startGame());
if ($('#btn-continue')) {
  $('#btn-continue').addEventListener('click', () => startLevel(Number(localStorage.getItem('tv_unlocked') || 1)));
}
$('#btn-replay').addEventListener('click', () => startGame());
$('#btn-review').addEventListener('click', () => {
  const box = $('#result-detail');
  box.hidden = !box.hidden;
  $('#btn-review').textContent = box.hidden ? '查看答题回顾' : '收起答题回顾';
});
$('#btn-back-home').addEventListener('click', () => {
  $('#level-overlay').hidden = true;
  showScreen('screen-home');
  refreshHome();
});
$('#btn-next-level').addEventListener('click', () => {
  $('#level-overlay').hidden = true;
  startLevel(state.level + 1);
});

function startGame() {
  state.totalScore = 0;
  state.levelScore = 0;
  state.reviews = [];
  startLevel(1);
}

function startLevel(n) {
  if (n > 3) { showResult(); return; }
  state.level = n;
  state.qIndex = 0;
  state.levelScore = 0;
  state.step = 1;
  state.balanceTruth = [];
  state.balanceValue = [];
  state.balanceDone = false;
  ['#l1-quiz', '#l2-quiz', '#l3-quiz'].forEach(sel => { $(sel).innerHTML = ''; });
  updateDots();
  showScreen(`screen-l${n}`);
  renderQuestion();
}

/* -------------------- 通用题目渲染 -------------------- */

function currentQuestion() {
  if (state.level === 1) return LEVEL1[state.qIndex];
  if (state.level === 2) return LEVEL2[state.qIndex];
  if (state.level === 3) {
    if (state.step === 1) return LEVEL3_MATCH[state.qIndex];
    if (state.step === 3) return LEVEL3_CASE;
  }
  return null;
}

function questionCount() {
  if (state.level === 1) return LEVEL1.length;
  if (state.level === 2) return LEVEL2.length;
  if (state.level === 3 && state.step === 1) return LEVEL3_MATCH.length;
  if (state.level === 3 && state.step === 3) return 1;
  return 1;
}

function pointsPerQuestion() {
  if (state.level === 1) return 5;
  if (state.level === 2) return 6;
  if (state.level === 3 && state.step === 1) return 5;
  return 10;
}

function renderQuestion() {
  if (state.level === 3 && state.step === 2) { renderBalance(); return; }
  const q = currentQuestion();
  if (!q) return;
  const total = questionCount();
  const host = $(`#l${state.level}-quiz`);
  const tag = state.level === 3 && state.step === 3 ? '终局案例 · 青蒿素' : `第 ${state.qIndex + 1} / ${total} 题`;
  const progress = Math.round((state.qIndex / total) * 100);
  const tabs = state.level === 3 ? stepTabsHtml() : '';

  const caseBox = state.level === 3 && state.step === 3
    ? `<div class="case-box"><h4>课堂案例 · 屠呦呦与青蒿素</h4><p>${CASE_TEXT}</p></div>` : '';

  host.innerHTML = `
    ${tabs}
    ${caseBox}
    <div class="quiz-topbar">
      <div class="quiz-progress-label">${escapeHtml(tag)}　·　已得 <b>${state.levelScore}</b> 分</div>
      <div class="progress-track"><i style="width:${progress}%"></i></div>
    </div>
    <div class="quiz-card">
      <span class="q-tag">${state.level === 1 ? '真伪鉴定' : state.level === 2 ? '实践检验' : '价值判断'}</span>
      <h2 class="q-title">${escapeHtml(q.q)}</h2>
      <div class="options">
        ${q.options.map((o, i) => `
          <button class="option" data-index="${i}">
            <span class="option-key">${String.fromCharCode(65 + i)}</span>
            <span>${escapeHtml(o)}</span>
          </button>`).join('')}
      </div>
      <div class="feedback-slot"></div>
    </div>`;

  host.querySelectorAll('.option').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.index)));
  });
}

function handleAnswer(index) {
  const q = currentQuestion();
  const host = $(`#l${state.level}-quiz`);
  if (!q || host.querySelector('.feedback')) return;
  const correct = index === q.answer;
  const pts = pointsPerQuestion();
  if (correct) state.levelScore += pts;

  const slot = host.querySelector('.feedback-slot');
  slot.innerHTML = `
    <div class="feedback ${correct ? 'ok' : 'no'}">
      <div class="feedback-head"><span class="feedback-icon">${correct ? '✓' : '✕'}</span>${correct ? `判断正确　+${pts} 分` : '判断有误　看看教材依据'}</div>
      <p>${escapeHtml(q.exp)}</p>
      <div class="feedback-footer"><button class="btn-next">${isLastQuestion() ? '完成本关' : '下一题 →'}</button></div>
    </div>`;

  host.querySelectorAll('.option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === index && !correct) btn.classList.add('wrong');
  });

  addReview(q.q, correct, q.options[index], q.options[q.answer], q.exp);
  updateDots();
  host.querySelector('.btn-next').addEventListener('click', advance);
}

function isLastQuestion() {
  const total = questionCount();
  if (state.level === 3 && state.step === 1) return state.qIndex === total - 1;
  if (state.level === 3 && state.step === 3) return true;
  return state.qIndex === total - 1;
}

function advance() {
  if (state.level === 3 && state.step === 1) {
    if (state.qIndex < LEVEL3_MATCH.length - 1) { state.qIndex++; renderQuestion(); }
    else { state.step = 2; renderBalance(); }
    return;
  }
  if (state.level === 3 && state.step === 3) { finishLevel(); return; }
  if (state.qIndex < questionCount() - 1) { state.qIndex++; renderQuestion(); }
  else finishLevel();
}

/* -------------------- 第三关：天平与步骤条 -------------------- */

function renderBalance() {
  const host = $('#l3-quiz');
  host.innerHTML = `
    ${stepTabsHtml()}
    <div class="balance-board">
      <h3>把砝码放到天平两端</h3>
      <p>点击下方砝码，分别归入“真理尺度”与“价值尺度”。两端各有至少 2 枚且数量相等时，天平达成平衡。</p>
      <div class="chip-pool" id="chip-pool">
        ${TRUTH_CHIPS.map((c, i) => `<button class="chip truth-chip" data-side="truth" data-i="${i}">${escapeHtml(c)}</button>`).join('')}
        ${VALUE_CHIPS.map((c, i) => `<button class="chip value-chip" data-side="value" data-i="${i}">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="scale-area">
        <div class="scale-beam" id="scale-beam"><div class="scale-pivot"></div></div>
        <div class="pans">
          <div class="pan truth" id="pan-truth">
            <div class="pan-head"><i></i>真理尺度 · 求真</div>
            <div class="pan-items" id="items-truth"></div>
            <div class="pan-count" id="count-truth">已放置 0 枚</div>
          </div>
          <div class="pan value" id="pan-value">
            <div class="pan-head"><i></i>价值尺度 · 求善求美</div>
            <div class="pan-items" id="items-value"></div>
            <div class="pan-count" id="count-value">已放置 0 枚</div>
          </div>
        </div>
      </div>
      <div class="scale-status" id="scale-status">等待放入砝码……</div>
      <div class="feedback-slot" id="balance-slot"></div>
      <div style="margin-top:20px"><button class="btn-next" id="btn-calibrate">校准天平</button></div>
    </div>`;

  host.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => placeChip(chip.dataset.side, Number(chip.dataset.i), chip));
  });
  $('#btn-calibrate').addEventListener('click', checkBalance);
}

function stepTabsHtml() {
  return `
    <div class="step-tabs">
      <span class="step-tab ${state.step === 1 ? 'active' : 'done'}">① 价值特性配对</span>
      <span class="step-tab ${state.step === 2 ? 'active' : state.step > 2 ? 'done' : ''}">② 平衡真理与价值</span>
      <span class="step-tab ${state.step === 3 ? 'active' : ''}">③ 青蒿素案例</span>
    </div>`;
}

function placeChip(side, i, chip) {
  if (state.balanceDone) return;
  const list = side === 'truth' ? state.balanceTruth : state.balanceValue;
  if (list.includes(i)) return;
  list.push(i);
  chip.classList.add('used');
  const item = document.createElement('span');
  item.className = 'pan-item';
  item.textContent = side === 'truth' ? TRUTH_CHIPS[i] : VALUE_CHIPS[i];
  $(`#items-${side}`).appendChild(item);
  updateBalanceView();
}

function updateBalanceView() {
  const t = state.balanceTruth.length;
  const v = state.balanceValue.length;
  $(`#count-truth`).textContent = `已放置 ${t} 枚`;
  $(`#count-value`).textContent = `已放置 ${v} 枚`;
  const tilt = Math.max(-9, Math.min(9, (v - t) * 2.5));
  $('#scale-beam').style.setProperty('--tilt', `${tilt}deg`);
  const status = $('#scale-status');
  if (t === 0 && v === 0) status.textContent = '等待放入砝码……';
  else if (t === v && t >= 2) { status.textContent = '两端平衡：真理尺度与价值尺度相互联系、不可分割。'; status.classList.add('success'); }
  else { status.textContent = `尚未平衡：真理尺度 ${t} 枚 / 价值尺度 ${v} 枚`; status.classList.remove('success'); }
}

function checkBalance() {
  if (state.balanceDone) return;
  const t = state.balanceTruth.length;
  const v = state.balanceValue.length;
  if (t === v && t >= 2) {
    state.balanceDone = true;
    state.levelScore += 10;
    $('#balance-slot').innerHTML = `
      <div class="feedback ok" style="margin-top:18px">
        <div class="feedback-head"><span class="feedback-icon">✓</span>天平校准成功　+10 分</div>
        <p>任何成功的实践都是真理尺度和价值尺度的统一。价值以真理为前提，真理离不开价值的主体意义。二者的统一是具体的、历史的，要以实践来验证。</p>
      </div>`;
    addReview('平衡真理尺度与价值尺度', true, '两端各放置砝码，达成平衡', '真理尺度与价值尺度辩证统一', '二者相互联系、不可分割；价值以真理为前提，真理离不开价值的主体意义，统一是具体的、历史的，以实践验证。');
    updateDots();
    $('#btn-calibrate').textContent = '进入案例 →';
    $('#btn-calibrate').removeEventListener('click', checkBalance);
    $('#btn-calibrate').addEventListener('click', () => { state.step = 3; state.qIndex = 0; renderQuestion(); });
  } else {
    $('#balance-slot').innerHTML = `
      <div class="feedback no" style="margin-top:18px">
        <div class="feedback-head"><span class="feedback-icon">✕</span>天平尚未平衡</div>
        <p>请在两端各放入至少 2 枚且数量相等的砝码。真理尺度要求遵循客观规律，价值尺度要求满足主体需要，二者相互联系、不可分割。</p>
      </div>`;
  }
}

/* -------------------- 关卡结算 -------------------- */

function finishLevel() {
  const next = state.level + 1;
  state.totalScore += state.levelScore;
  if (next <= 3) localStorage.setItem('tv_unlocked', String(next));
  else localStorage.setItem('tv_unlocked', '1');

  const best = Number(localStorage.getItem('tv_best') || 0);
  if (state.totalScore > best) localStorage.setItem('tv_best', String(state.totalScore));

  if (next > 3) { showResult(); return; }

  $('#overlay-kicker').textContent = `LEVEL 0${state.level} CLEAR`;
  $('#overlay-title').textContent = LEVEL_NAME[state.level].split(' ')[1] + ' 通过';
  $('#overlay-desc').textContent = LEVEL_CLEAR_DESC[state.level];
  $('#overlay-score').textContent = state.levelScore;
  $('#overlay-total').textContent = LEVEL_SCORE[state.level];
  $('#btn-next-level').innerHTML = `进入第 ${next} 关 <span aria-hidden="true">→</span>`;
  $('#level-overlay').hidden = false;
}

/* -------------------- 最终结算 -------------------- */

function showResult() {
  const score = state.totalScore;
  let title, quote;
  if (score >= 90) {
    title = '辩证智者';
    quote = '你不仅辨明了真理的客观与绝对相对，也懂得用实践去检验、用价值去衡量。真理尺度与价值尺度，在你手中真正统一。';
  } else if (score >= 75) {
    title = '实践能手';
    quote = '你已经能够坚持实践是检验真理的唯一标准，并把握价值的尺度。再回望一次确定性与不确定性的统一，会更从容。';
  } else if (score >= 60) {
    title = '真理探索者';
    quote = '你走进了真理与价值的实验室。回到教材，再看看“有用即真理”为何错误、实践标准为何既是确定的又是不确定的。';
  } else {
    title = '再出发的探索者';
    quote = '思辨之旅才刚刚开始。建议按顺序回看四部分内容：真理的客观性、实践标准、价值与价值评价、两个尺度的辩证统一。';
  }
  $('#result-title').textContent = title;
  $('#result-score').textContent = score;
  $('#result-quote').textContent = quote;
  $('#result-detail').hidden = true;
  $('#btn-review').textContent = '查看答题回顾';
  renderReviewList();
  showScreen('screen-result');
  updateDots();
}

function renderReviewList() {
  $('#review-list').innerHTML = state.reviews.map((r, i) => `
    <div class="review-item ${r.correct ? '' : 'miss'}">
      <div class="review-mark">${r.correct ? '✓' : '✕'}</div>
      <div>
        <div class="review-q">${i + 1}. 【${LEVEL_NAME[r.level]}】${escapeHtml(r.q)}</div>
        <div class="review-a">你的选择：<b>${escapeHtml(r.userText)}</b>　·　正确答案：<b>${escapeHtml(r.correctText)}</b><br>${escapeHtml(r.exp)}</div>
      </div>
    </div>`).join('');
}

/* ============================================================
   课堂插曲：60 秒真理快闪
   ============================================================ */

const FLASH_BANK = [
  { t: '真理的内容是客观的，形式是主观的。', a: true,  e: '内容客观、形式主观，二者不能混淆。' },
  { t: '“有用即真理”是正确的真理观。', a: false, e: '这是实用主义真理观，否认真理的客观性。' },
  { t: '实践是检验真理的唯一标准。', a: true, e: '实践具有直接现实性，能把认识同客观现实对照。' },
  { t: '逻辑证明可以代替实践标准。', a: false, e: '逻辑证明只是实践标准的重要补充，不是独立标准。' },
  { t: '任何真理都是绝对性和相对性的统一。', a: true, e: '真理是由相对走向绝对的永无止境的发展过程。' },
  { t: '同一条件下，对同一事物可以有多个真理。', a: false, e: '真理具有客观性，同一条件下只有一个真理。' },
  { t: '价值是客体对主体的意义。', a: true, e: '即客体能够满足主体需要的效益关系。' },
  { t: '价值评价完全由主体主观任意决定。', a: false, e: '正确的价值评价有其客观标准，并非主观任意。' },
  { t: '实践标准是确定性与不确定性的统一。', a: true, e: '既要坚持标准的客观性，也要看到检验的历史过程性。' },
  { t: '真理尺度与价值尺度在实践中相互割裂。', a: false, e: '二者相互联系、不可分割，成功实践是二者的统一。' },
  { t: '社会主义核心价值观个人层面包括爱国、敬业、诚信、友善。', a: true, e: '这是个人层面的价值准则。' },
  { t: '价值只具有主体性，不具有客观性。', a: false, e: '价值同时具有主体性、客观性、多维性和社会历史性。' }
];

const flash = {
  active: false, order: [], idx: 0, score: 0, combo: 0, best: 0,
  correct: 0, time: 60, timer: null, locked: true
};

let audioCtx = null;
function ensureAudio() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch (e) { /* 不支持音频时静默降级 */ }
}
function tone(freq, dur, type) {
  if (!audioCtx) return;
  try {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.16, audioCtx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur + 0.02);
  } catch (e) { /* 静默降级 */ }
}
function sfxOk() { tone(660, .12); setTimeout(() => tone(880, .16), 90); }
function sfxNo() { tone(180, .22, 'sawtooth'); }

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startFlash() {
  ensureAudio();
  flash.active = true;
  flash.order = shuffle(FLASH_BANK.map((_, i) => i)).slice(0, 10);
  flash.idx = 0; flash.score = 0; flash.combo = 0; flash.best = 0;
  flash.correct = 0; flash.time = 60; flash.locked = true;
  clearInterval(flash.timer);

  $('#flash-time').textContent = '60';
  $('#flash-combo').textContent = '0';
  $('#flash-score').textContent = '0';
  $('#flash-timer-bar').style.width = '100%';
  $('#flash-center').hidden = false;
  $('#flash-game').hidden = true;
  $('#flash-feedback').hidden = true;
  $('#score-value').textContent = '0';
  showScreen('screen-flash');

  let n = 3;
  $('#flash-count').textContent = n;
  $('#flash-hint').textContent = '准备开始，盯紧屏幕';
  tone(520, .1);
  const iv = setInterval(() => {
    if (!flash.active) { clearInterval(iv); return; }
    n--;
    if (n > 0) {
      $('#flash-count').textContent = n;
      $('#flash-count').style.animation = 'none';
      void $('#flash-count').offsetWidth;
      $('#flash-count').style.animation = '';
      tone(520 + n * 80, .1);
    } else {
      clearInterval(iv);
      $('#flash-count').textContent = 'GO!';
      tone(880, .2);
      setTimeout(beginFlashRound, 480);
    }
  }, 700);
}

function beginFlashRound() {
  if (!flash.active) return;
  $('#flash-center').hidden = true;
  $('#flash-game').hidden = false;
  flash.timer = setInterval(tickFlash, 1000);
  showFlashQuestion();
}

function showFlashQuestion() {
  if (!flash.active) return;
  flash.locked = false;
  const item = FLASH_BANK[flash.order[flash.idx]];
  $('#flash-qtag').textContent = `快闪判断 · 第 ${flash.idx + 1} / 10 题`;
  $('#flash-question').textContent = item.t;
  $('#flash-feedback').hidden = true;
  $$('.flash-btn').forEach(b => { b.classList.remove('picked', 'locked'); b.disabled = false; });
}

function answerFlash(ans, btn) {
  if (!flash.active || flash.locked) return;
  flash.locked = true;
  const item = FLASH_BANK[flash.order[flash.idx]];
  const ok = (ans === item.a);
  $$('.flash-btn').forEach(b => { b.classList.add('locked'); b.disabled = true; });
  btn.classList.add('picked');

  let gain = 0;
  if (ok) {
    flash.correct++;
    flash.combo++;
    flash.best = Math.max(flash.best, flash.combo);
    gain = 10 + Math.min(flash.combo - 1, 3) * 5;
    sfxOk();
  } else {
    flash.combo = 0;
    sfxNo();
  }
  flash.score += gain;
  $('#flash-score').textContent = flash.score;
  $('#flash-combo').textContent = flash.combo;
  $('#score-value').textContent = flash.score;

  const fb = $('#flash-feedback');
  fb.hidden = false;
  fb.className = 'flash-feedback ' + (ok ? 'ok' : 'no');
  fb.innerHTML = `<b>${ok ? '✓ 正确 +' + gain : '✕ 错误'}</b>${escapeHtml(item.e)}`;

  setTimeout(() => {
    if (!flash.active) return;
    flash.idx++;
    if (flash.idx >= 10 || flash.time <= 0) endFlash();
    else showFlashQuestion();
  }, ok ? 650 : 1300);
}

function tickFlash() {
  if (!flash.active) return;
  flash.time--;
  $('#flash-time').textContent = Math.max(0, flash.time);
  $('#flash-timer-bar').style.width = (Math.max(0, flash.time) / 60 * 100) + '%';
  if (flash.time <= 0) endFlash();
}

function endFlash() {
  if (!flash.active) return;
  flash.active = false;
  clearInterval(flash.timer);
  $$('.flash-btn').forEach(b => { b.disabled = true; b.classList.add('locked'); });

  const acc = Math.round(flash.correct / 10 * 100);
  let title, desc;
  if (acc >= 90) { title = '真理快闪王'; desc = '反应快、判断准——真理的客观性与实践标准，你已经拿捏住了。'; }
  else if (acc >= 70) { title = '真理观察员'; desc = '节奏不错。再来一轮，把“有用即真理”这类陷阱题稳稳避开。'; }
  else if (acc >= 50) { title = '进步中的探索者'; desc = '快慢不重要，关键是记住：实践才是检验真理的唯一标准。'; }
  else { title = '再来一次吧'; desc = '建议回到 PPT 的四部分框架，再挑战一次 60 秒。'; }

  $('#flash-result-title').textContent = title;
  $('#flash-result-desc').textContent = desc;
  $('#flash-final-score').textContent = flash.score;
  $('#flash-final-correct').textContent = flash.correct;
  $('#flash-final-combo').textContent = 'x' + flash.best;
  $('#flash-final-acc').textContent = acc + '%';

  const best = Number(localStorage.getItem('tv_flash_best') || 0);
  if (flash.score > best) localStorage.setItem('tv_flash_best', String(flash.score));
  showScreen('screen-flash-result');
}

/* ============================================================
   课堂插曲：真理天平 · 情境摆放（非答题）
   ============================================================ */

const BALANCE_CARDS = [
  { id: 'c1', t: '查阅中医典籍', side: 'truth' },
  { id: 'c2', t: '反复科学实验', side: 'truth' },
  { id: 'c3', t: '发现有效成分与作用机制', side: 'truth' },
  { id: 'c4', t: '尊重客观规律', side: 'truth' },
  { id: 'c5', t: '以救治疟疾患者为目的', side: 'value' },
  { id: 'c6', t: '维护人民健康', side: 'value' },
  { id: 'c7', t: '转化为惠及人类的药物', side: 'value' },
  { id: 'c8', t: '满足主体需要', side: 'value' }
];

const bal = { placed: {}, selected: null, done: false, demo: null };

function startBalance() {
  bal.placed = {};
  bal.selected = null;
  bal.done = false;
  clearInterval(bal.demo);
  $('#bal-success').hidden = true;
  $('#bal-items-truth').innerHTML = '';
  $('#bal-items-value').innerHTML = '';
  $('#bal-count').textContent = '0';
  $('#bal-beam').style.setProperty('--tilt', '0deg');
  $('#bal-status').textContent = '天平等待你的第一张卡片……';
  $('#bal-status').classList.remove('success');
  showScreen('screen-balance');
  renderBalStage();
}

function renderBalStage() {
  const tray = $('#bal-tray');
  tray.innerHTML = BALANCE_CARDS.filter(c => !bal.placed[c.id]).map(c => `
    <div class="bal-card" draggable="true" data-id="${c.id}" title="点选后放到天平一端">${escapeHtml(c.t)}</div>`).join('');

  tray.querySelectorAll('.bal-card').forEach(card => {
    if (bal.selected === card.dataset.id) card.classList.add('selected');
    card.addEventListener('click', () => {
      bal.selected = (bal.selected === card.dataset.id) ? null : card.dataset.id;
      renderBalStage();
    });
    card.addEventListener('dragstart', e => {
      bal.selected = card.dataset.id;
      try { e.dataTransfer.setData('text/plain', card.dataset.id); e.dataTransfer.effectAllowed = 'move'; } catch (err) {}
      card.classList.add('selected');
    });
  });

  ['truth', 'value'].forEach(side => {
    const host = $(`#bal-items-${side}`);
    host.innerHTML = '';
    BALANCE_CARDS.filter(c => bal.placed[c.id] === side).forEach(c => {
      const item = document.createElement('div');
      item.className = 'bal-item' + (bal.done && c.side !== side ? ' hint' : '');
      item.textContent = c.t;
      item.title = '点击取回';
      item.addEventListener('click', e => {
        e.stopPropagation();
        if (bal.done) return;
        delete bal.placed[c.id];
        renderBalStage();
        updateBalBeam();
      });
      host.appendChild(item);
    });
  });

  $$('.bal-pan').forEach(pan => {
    pan.classList.remove('over');
    pan.onclick = () => {
      if (!bal.selected || bal.done) return;
      placeBalCard(bal.selected, pan.dataset.side);
    };
    pan.ondragover = e => { e.preventDefault(); pan.classList.add('over'); };
    pan.ondragleave = () => pan.classList.remove('over');
    pan.ondrop = e => {
      e.preventDefault();
      pan.classList.remove('over');
      let id = null;
      try { id = e.dataTransfer.getData('text/plain'); } catch (err) {}
      if (!id) id = bal.selected;
      if (id) placeBalCard(id, pan.dataset.side);
    };
  });
}

function placeBalCard(id, side) {
  if (bal.done || !BALANCE_CARDS.some(c => c.id === id)) return;
  bal.placed[id] = side;
  bal.selected = null;
  renderBalStage();
  updateBalBeam();
}

function updateBalBeam() {
  const t = BALANCE_CARDS.filter(c => bal.placed[c.id] === 'truth').length;
  const v = BALANCE_CARDS.filter(c => bal.placed[c.id] === 'value').length;
  const total = t + v;
  $('#bal-count').textContent = total;
  $('#bal-beam').style.setProperty('--tilt', Math.max(-10, Math.min(10, (v - t) * 3)) + 'deg');

  const status = $('#bal-status');
  status.classList.remove('success');
  if (total === 0) {
    status.textContent = '天平等待你的第一张卡片……';
  } else if (total < 8) {
    status.textContent = t === v
      ? '两端暂时持平，继续放完剩下的卡片。'
      : `${t > v ? '真理尺度' : '价值尺度'}更重一些，再往另一侧放放看。`;
  } else {
    const allRight = BALANCE_CARDS.every(c => bal.placed[c.id] === c.side);
    if (allRight) {
      bal.done = true;
      status.textContent = '平衡达成 —— 求真与求善，在实践中有机统一。';
      status.classList.add('success');
      renderBalStage();
      setTimeout(() => { $('#bal-success').hidden = false; }, 420);
    } else {
      status.textContent = '8 张卡片都放好了，但天平还有点歪。点一下卡片取回，换个位置试试。';
      renderBalStage();
    }
  }
}

function resetBalance() {
  clearInterval(bal.demo);
  startBalance();
}

function demoBalance() {
  resetBalance();
  let i = 0;
  bal.demo = setInterval(() => {
    if (i >= BALANCE_CARDS.length) { clearInterval(bal.demo); return; }
    const c = BALANCE_CARDS[i++];
    bal.placed[c.id] = c.side;
    renderBalStage();
    updateBalBeam();
  }, 260);
}

/* -------------------- 初始化 -------------------- */

$('#btn-balance').addEventListener('click', startBalance);
$('#btn-balance-card').addEventListener('click', startBalance);
$('#btn-balance-again').addEventListener('click', startBalance);
$('#btn-balance-home').addEventListener('click', () => { showScreen('screen-home'); refreshHome(); });
$('#btn-balance-exit').addEventListener('click', () => { showScreen('screen-home'); refreshHome(); });
$('#btn-balance-reset').addEventListener('click', resetBalance);
$('#btn-balance-demo').addEventListener('click', demoBalance);
$('#btn-lab-card').addEventListener('click', () => startGame());
$('#btn-balance-full').addEventListener('click', () => {
  const el = document.documentElement;
  try {
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  } catch (e) { /* 浏览器不支持时忽略 */ }
});

refreshHome();
updateDots();
