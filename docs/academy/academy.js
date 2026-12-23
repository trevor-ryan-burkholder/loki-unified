'use strict';
(function () {
  const data = window.LokiAcademyData;
  const C = window.LokiCommands;
  const { lessons, registry, exam, briefs, TENETS, PASS_SCORE } = data;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }

  let completed = read('loki-academy-completed', []);
  if (!Array.isArray(completed)) completed = [];
  completed = [...new Set(completed.filter(id => lessons.some(l => l.id === id)))];
  let current = 0;
  let examScore = read('loki-academy-exam', null);
  if (typeof examScore !== 'number') examScore = null;
  let certName = read('loki-academy-name', 'Operator');
  if (typeof certName !== 'string' || !certName.trim()) certName = 'Operator';

  function showTab(tab) {
    document.querySelectorAll('.page').forEach(e => e.classList.toggle('hide', e.id !== tab));
    document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-current', b.dataset.tab === tab ? 'page' : 'false'));
    if (tab === 'certificate') renderCertificate();
  }
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => showTab(b.dataset.tab));

  function updateProgress() {
    $('progressLabel').textContent = `${completed.length} of ${lessons.length} courses completed` + (examScore !== null ? ` · last assessment ${examScore}/${exam.length}` : '');
    $('bar').style.width = 100 * completed.length / lessons.length + '%';
    const bar = document.querySelector('[role=progressbar]');
    bar.setAttribute('aria-valuenow', completed.length);
    bar.setAttribute('aria-valuemax', lessons.length);
    $('courses').innerHTML = lessons.map((l, i) => `<button data-lesson="${i}" class="${i === current ? 'active' : ''}" ${i === current ? 'aria-current="true"' : ''}><small class="${completed.includes(l.id) ? 'done' : ''}">${completed.includes(l.id) ? '✓ ' : ''}LOKI ${l.id} · ${l.time} min</small>${esc(l.title)}</button>`).join('');
    $('courses').querySelectorAll('button').forEach(b => b.onclick = () => renderLesson(+b.dataset.lesson));
  }

  function renderLesson(i) {
    current = i;
    const l = lessons[i];
    updateProgress();
    const checks = l.checks || [];
    $('lesson').innerHTML = `<div class="eyebrow">LOKI ${l.id} / ${l.time} minutes</div>
      <h2>${esc(l.title)}</h2>
      <p class="muted">${esc(l.subtitle)}</p>
      <h3>Learning objectives</h3>
      <ul>${l.goals.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${l.sections.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}
      <div class="callout"><strong>Practical lab</strong><p>${esc(l.lab)}</p><code>${esc(l.command)}</code>
        <div class="actions"><button id="tryCommand" class="secondary">Open in training terminal</button></div>
      </div>
      <p class="muted"><small>Source: ${esc(l.source)}</small></p>
      <div class="quiz"><div class="eyebrow">Knowledge checks</div>
        ${checks.map((q, qi) => `<div class="check-block" data-check="${qi}"><h3>${esc(q.question)}</h3><div class="options">${q.options.map((o, j) => `<button data-check="${qi}" data-answer="${j}">${esc(o)}</button>`).join('')}</div><p class="feedback" id="feedback-${qi}" role="status"></p></div>`).join('')}
        <p class="feedback" id="feedback" role="status">${completed.includes(l.id) ? 'Previously completed. Practice again anytime.' : 'Answer every knowledge check correctly to complete this course.'}</p>
        <div class="actions"><button id="next" class="primary" ${completed.includes(l.id) ? '' : 'disabled'}>${i === lessons.length - 1 ? 'Open capstone workbook' : 'Next course'}</button></div>
      </div>`;
    $('tryCommand').onclick = () => practice(l.command);
    const solved = new Set(completed.includes(l.id) ? checks.map((_, qi) => qi) : []);
    $('lesson').querySelectorAll('[data-answer]').forEach(b => b.onclick = () => {
      const qi = +b.dataset.check;
      const q = checks[qi];
      const correct = +b.dataset.answer === q.answer;
      $('lesson').querySelectorAll(`[data-check="${qi}"][data-answer]`).forEach(x => x.classList.remove('correct', 'incorrect'));
      b.classList.add(correct ? 'correct' : 'incorrect');
      $('feedback-' + qi).textContent = correct ? 'Correct. ' + q.why : 'Not quite. Revisit the lesson and try again.';
      if (correct) solved.add(qi);
      if (solved.size === checks.length) {
        if (!completed.includes(l.id)) completed.push(l.id);
        const stored = write('loki-academy-completed', completed);
        $('feedback').textContent = stored ? 'Course completed.' : 'Course completed for this session because browser storage is unavailable.';
        updateProgress();
        $('next').disabled = false;
      }
    });
    $('next').onclick = () => { if (i === lessons.length - 1) showTab('workbook'); else renderLesson(i + 1); };
  }

  function practice(cmd) {
    showTab('terminal');
    $('commandInput').value = cmd;
    $('commandInput').focus();
  }

  function simulate(raw) {
    if (C && C.simulate) return C.simulate(raw);
    return 'TRAINING • Command simulator unavailable.';
  }

  $('terminalForm').onsubmit = e => {
    e.preventDefault();
    const cmd = $('commandInput').value;
    if (!cmd.trim()) return;
    $('terminalLog').textContent += '\n\n> ' + cmd + '\n' + simulate(cmd);
    $('terminalLog').scrollTop = $('terminalLog').scrollHeight;
    $('commandInput').value = '';
  };
  $('clearTerminal').onclick = () => { $('terminalLog').textContent = 'TRAINING TERMINAL • Ready.'; };
  (C?.SAMPLES || ['SING', 'FORGE: Sample project', 'COUNCIL: public demo', 'TENET: CORE', 'RAINBOW: ALL', 'CAST: Observatory']).forEach(cmd => {
    const b = document.createElement('button');
    b.textContent = cmd;
    b.onclick = () => practice(cmd);
    $('samples').append(b);
  });

  function renderCommands() {
    const q = $('search').value.toLowerCase();
    $('commandRows').innerHTML = Object.entries(registry).filter(([n, s]) => JSON.stringify([n, s]).toLowerCase().includes(q)).map(([n, s]) => `<tr><td><code>${esc(n)}</code></td><td>${esc(s.argument || 'alias')}</td><td>${esc(s.execution || 'alias')}</td><td>${esc(s.description)}</td><td><button data-command="${esc(n)}">Try</button></td></tr>`).join('');
    $('commandRows').querySelectorAll('button').forEach(b => b.onclick = () => practice(b.dataset.command + (registry[b.dataset.command].argument === 'required' ? ': ' : '')));
  }
  $('search').oninput = renderCommands;

  const fieldDefs = [
    ['objective', 'Project objective and audience'],
    ['criteria', 'Acceptance criteria'],
    ['routing', 'Chosen systems and commands'],
    ['evidence', 'Sources, implementation and test evidence'],
    ['limits', 'Limitations, risks and unresolved issues'],
    ['agency', 'How the project preserves agency, consent and exits'],
    ['reflection', 'Reflection and next steps']
  ];
  let notes = read('loki-academy-notes', {});
  if (!notes || typeof notes !== 'object' || Array.isArray(notes)) notes = {};
  $('fields').innerHTML = fieldDefs.map(([k, v]) => `<label for="note-${k}">${v}</label><textarea id="note-${k}"></textarea>`).join('');
  for (const [k] of fieldDefs) {
    const el = $('note-' + k);
    el.value = typeof notes[k] === 'string' ? notes[k] : '';
    el.oninput = () => {
      notes[k] = el.value;
      $('storageStatus').textContent = write('loki-academy-notes', notes) ? 'Saved locally in this browser.' : 'Browser storage unavailable; export before closing.';
    };
  }
  $('exportNotes').onclick = () => {
    const text = '# LOKI Academy | Capstone workbook\n\nCompleted courses: ' + completed.join(', ') + '\n\n' + fieldDefs.map(([k, v]) => '## ' + v + '\n\n' + ($('note-' + k).value || '(not recorded)')).join('\n\n');
    download('LOKI_Academy_Workbook.md', text, 'text/markdown');
  };
  $('resetNotes').onclick = () => {
    if (!confirm('Clear the workbook notes on this device?')) return;
    notes = {};
    const saved = write('loki-academy-notes', notes);
    fieldDefs.forEach(([k]) => $('note-' + k).value = '');
    $('storageStatus').textContent = saved ? 'Workbook cleared.' : 'Cleared in this session; browser storage could not be updated.';
  };
  $('resetProgress').onclick = () => {
    if (!confirm('Reset course completion on this device?')) return;
    completed = [];
    const saved = write('loki-academy-completed', completed);
    renderLesson(0);
    $('storageStatus').textContent = saved ? 'Course progress reset.' : 'Reset in this session; browser storage could not be updated.';
  };

  $('begin').onclick = () => { showTab('learn'); renderLesson(0); };
  $('quickPractice').onclick = () => practice('SING');
  $('startTenets').innerHTML = TENETS.map(t => `<li>${esc(t)}</li>`).join('');
  $('briefs').innerHTML = briefs.map(([title, body]) => `<article><h3>${esc(title)}</h3><pre>${esc(body)}</pre></article>`).join('');

  $('examQuestions').innerHTML = exam.map(([question, opts], i) => `<fieldset><legend>${i + 1}. ${esc(question)}</legend>${opts.map((o, j) => `<label style="font-weight:400;display:flex;align-items:center;gap:.6rem"><input style="width:auto" type="radio" name="q${i}" value="${j}" required>${esc(o)}</label>`).join('')}<p id="examFeedback${i}" class="muted"></p></fieldset>`).join('');

  function setCertEnabled(on) {
    $('printCert').disabled = !on;
    $('downloadCert').disabled = !on;
    $('exportCompletion').disabled = !on;
  }

  function gradeExam(form) {
    const dataForm = new FormData(form);
    examScore = 0;
    const review = [];
    exam.forEach(([q, opts, answer, why], i) => {
      const chosen = Number(dataForm.get('q' + i));
      const correct = chosen === answer;
      if (correct) examScore++;
      $('examFeedback' + i).textContent = correct ? 'Correct. ' + why : 'Review: ' + opts[answer] + ' — ' + why;
      review.push(`<article><strong>${i + 1}. ${esc(q)}</strong><p>${correct ? 'Correct.' : 'Incorrect.'} Your answer: ${esc(opts[chosen] || 'none')}. Expected: ${esc(opts[answer])}. ${esc(why)}</p></article>`);
    });
    write('loki-academy-exam', examScore);
    const passed = examScore >= PASS_SCORE;
    $('examResult').textContent = `${examScore}/${exam.length} • ${passed ? 'Assessment passed.' : 'Review the feedback and try again.'}`;
    $('examReview').innerHTML = review.join('');
    setCertEnabled(passed);
    updateProgress();
    if (passed) renderCertificate();
  }

  $('examForm').onsubmit = e => { e.preventDefault(); gradeExam(e.target); };
  $('examForm').onchange = () => {
    $('examResult').textContent = 'Answers changed. Submit to grade again.';
    exam.forEach((_, i) => $('examFeedback' + i).textContent = '');
  };
  $('resetExam').onclick = () => {
    $('examForm').reset();
    $('examResult').textContent = '';
    $('examReview').innerHTML = '';
    exam.forEach((_, i) => $('examFeedback' + i).textContent = '');
  };

  function certificateHtml() {
    const name = ($('certName').value || certName || 'Operator').trim() || 'Operator';
    const date = new Date().toISOString().slice(0, 10);
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>LOKI Academy certificate</title>
      <style>body{font-family:Georgia,serif;max-width:800px;margin:3rem auto;padding:2rem;border:8px solid #9d125f;color:#1a1020}h1{letter-spacing:.12em} .close{color:#9d125f;font-weight:700}</style></head>
      <body><p>LOKI UNIVERSITY · PUBLIC LEARNING EDITION · v10.6</p>
      <h1>Certificate of completion</h1>
      <p>This records that <strong>${esc(name)}</strong> completed the public LOKI v10.6 Academy study path.</p>
      <p>Date: ${esc(date)}<br>Courses completed: ${completed.length}/${lessons.length}<br>Assessment: ${examScore}/${exam.length}</p>
      <p>Independent study record only. Not accredited, identity-verified, or proof of professional competence.</p>
      <p class="close">Agency intact. Exits open. ∞</p></body></html>`;
  }

  function renderCertificate() {
    const passed = examScore !== null && examScore >= PASS_SCORE;
    setCertEnabled(passed);
    if (!passed) {
      $('certificateCard').innerHTML = '<p class="muted">Pass the assessment to generate the certificate.</p>';
      return;
    }
    const name = ($('certName').value || certName || 'Operator').trim() || 'Operator';
    $('certificateCard').innerHTML = `<p>LOKI UNIVERSITY · v10.6</p><h2>Certificate of completion</h2>
      <p>This records that <strong>${esc(name)}</strong> completed the public LOKI v10.6 Academy study path.</p>
      <p>Date: ${esc(new Date().toISOString().slice(0, 10))}<br>Courses completed: ${completed.length}/${lessons.length}<br>Assessment: ${examScore}/${exam.length}</p>
      <p class="muted">Independent study record only. Not accredited, identity-verified, or proof of professional competence.</p>
      <p class="close">Agency intact. Exits open. ∞</p>`;
  }

  $('certName').value = certName;
  $('certName').oninput = () => {
    certName = $('certName').value.trim() || 'Operator';
    write('loki-academy-name', certName);
    renderCertificate();
  };
  $('printCert').onclick = () => { showTab('certificate'); window.print(); };
  $('downloadCert').onclick = () => download('LOKI_Academy_Certificate.html', certificateHtml(), 'text/html');
  $('exportCompletion').onclick = () => {
    if (examScore === null || examScore < PASS_SCORE) return;
    const text = `# LOKI Academy | Self-reported learning record\n\nDate: ${new Date().toISOString().slice(0, 10)}\nEdition: LOKI v10.6\nLessons completed: ${completed.length}/${lessons.length}\nAssessment: ${examScore}/${exam.length}\n\nIndependent study record only. Not accredited, identity-verified, or proof of professional competence.\n`;
    download('LOKI_Learning_Record.md', text, 'text/markdown');
  };

  function download(name, text, type) {
    const u = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = u;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }

  renderLesson(0);
  renderCommands();
  if (examScore !== null) {
    $('examResult').textContent = `Last recorded score: ${examScore}/${exam.length}. Retake to refresh review feedback.`;
    setCertEnabled(examScore >= PASS_SCORE);
  }
  renderCertificate();
})();
