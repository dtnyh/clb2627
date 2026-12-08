"use strict";
window.sendToSheet = function(type, clubId, data, accessEmail='') {
  const url = window.CLUB_CONFIG.endpoint;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)) throw Error('Chưa cấu hình URL Web App /exec trong config.js.');
  const form = document.createElement('form'); form.method='POST'; form.action=url; form.hidden=true;
  const field=document.createElement('input'); field.type='hidden'; field.name='payload';
  field.value=JSON.stringify({type,clubId,data,accessEmail}); form.append(field); document.body.append(form); form.submit();
};
