'use strict';
(() => {
  const club = window.SELECTED_CLUB;
  if (!club) return;
  const $ = id => document.getElementById(id);
  const form = $('member-form'), editor = $('member-editor'), success = $('member-success');
  const key = `yh-members-v2:2026-2027:${club.id}`;
  const fields = [['fullName','Họ và tên'],['className','Lớp'],['birthDate','Ngày sinh'],['email','Email'],['generation','Thế hệ thành viên'],['term','Nhiệm kỳ hoạt động'],['role','Chức vụ trong CLB'],['position','Vị trí trong CLB'],['duties','Nhiệm vụ được phân công'],['status','Trạng thái tham gia hoạt động']];
  const roles = ['Chủ tịch','Phó chủ tịch','Trưởng ban','Phó ban','Thành viên'];
  const statuses = ['Đang hoạt động','Dừng hoạt động'];
  const panels = [...document.querySelectorAll('[data-member-panel]')];
  let step = 0;

  function node(tag, text, cls) { const el = document.createElement(tag); if (text !== undefined) el.textContent = text; if (cls) el.className = cls; return el; }
  function displayDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split('-').reverse().join('/') : String(s || ''); }
  function today() {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  $('member-birth').max=today();
  function readForm() {
    const fd=new FormData(form); return Object.fromEntries(fields.map(([name])=>[name,String(fd.get(name)||'').trim()]));
  }
  function resetErrors() { $('member-error').textContent=''; for(const el of form.querySelectorAll('input,textarea,select')) el.setCustomValidity(''); }
  function validatePanel(i) {
    resetErrors();
    const controls = [...panels[i].querySelectorAll('input,textarea,select')];
    for (const el of controls) {
      if (el.type !== 'radio' && !el.value.trim()) el.setCustomValidity('Vui lòng điền trường thông tin này.');
      if (el.name==='role' && !roles.includes(el.value)) el.setCustomValidity('Vui lòng chọn một chức vụ trong danh sách.');
      if (el.name==='generation' && el.value && (!Number.isInteger(Number(el.value)) || Number(el.value)<1 || Number(el.value)>999)) el.setCustomValidity('Vui lòng nhập số nguyên từ 1 đến 999.');
      if (el.name==='birthDate' && el.value>today()) el.setCustomValidity('Ngày sinh không được nằm trong tương lai.');
      if (!el.checkValidity()) { if(step!==i) showStep(i); $('member-error').textContent='Vui lòng kiểm tra và điền đầy đủ thông tin ở bước này.'; el.reportValidity(); el.focus(); return false; }
    }
    return true;
  }
  function renderReview() {
    const data=readForm(), target=$('member-review'); target.replaceChildren();
    for (const [key,label] of fields) {const row=node('div',undefined,'review-row'); const v=key==='birthDate'?displayDate(data[key]):key==='generation'?`Gen ${data[key]}`:data[key]; row.append(node('dt',label),node('dd',v));target.append(row);}
  }
  function showStep(i, scroll=true) {
    step=i; resetErrors(); panels.forEach((p,j)=>p.hidden=i!==j);
    document.querySelectorAll('[data-member-step]').forEach((el,j)=>{el.classList.toggle('active',j===i);el.classList.toggle('done',j<i);if(j===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    const percent=(i+1)*25; $('member-step-label').textContent=`Bước ${i+1}/4`; $('member-progress-label').textContent=`${percent}%`; $('member-progress').setAttribute('aria-valuenow',percent);$('member-progress-bar').style.width=`${percent}%`;
    $('member-back').textContent=i===0?'← Về câu lạc bộ':'← Quay lại';$('member-next').hidden=i===3;$('member-save').hidden=i!==3;
    if(i===3)renderReview(); if(scroll)editor.scrollIntoView({block:'start',behavior:'auto'});
  }
  function openEditor(scroll=true) {
    form.reset(); success.hidden=true; editor.hidden=false; showStep(0,scroll);
  }
  $('member-next').addEventListener('click',()=>{if(validatePanel(step))showStep(step+1);});
  $('member-back').addEventListener('click',()=>{if(step>0)showStep(step-1);else if(!Object.values(readForm()).some(Boolean) || confirm('Quay lại câu lạc bộ? Thông tin chưa lưu sẽ bị mất.'))location.href=clubURL('club.html',club);});
  let sending=false, finished=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(sending||finished)return; if(step!==3){if(validatePanel(step))showStep(step+1);return;}
    for(let i=0;i<3;i++)if(!validatePanel(i))return;
    const data=readForm(); data.generation=String(Number(data.generation));
    if(!roles.includes(data.role) || !statuses.includes(data.status)){showStep(2);return;}
    sending=true;const controls=[...form.querySelectorAll('button,input,select,textarea')].filter(el=>!el.disabled);controls.forEach(el=>el.disabled=true);$('member-save').textContent='Đang gửi…';$('member-error').textContent='';
    try { await sendToSheet('member',club.id,data); finished=true; form.reset();$('member-review').replaceChildren();editor.hidden=true;success.hidden=false;success.scrollIntoView({block:'start'});success.focus({preventScroll:true}); }
    catch(err) { $('member-error').textContent=err.message||'Không thể gửi hồ sơ.'; }
    finally {sending=false;controls.forEach(el=>el.disabled=false);$('member-save').textContent='Gửi thông tin';}

  });
  openEditor(false);
})();
