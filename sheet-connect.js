"use strict";
window.sendToSheet = async function(type, clubId, data, accessEmail='') {
  const url = window.CLUB_CONFIG.endpoint;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)) throw Error('Chưa cấu hình URL Web App /exec trong config.js.');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),60000);
  let result;
  try {
    const response=await fetch(url,{method:'POST',body:new URLSearchParams({payload:JSON.stringify({type,clubId,data,accessEmail})}),credentials:'omit',redirect:'follow',signal:controller.signal});
    if(!response.ok) throw Error('HTTP '+response.status);
    result=await response.json();
    if(!result || typeof result.ok!=='boolean') throw Error('Phản hồi không hợp lệ');
  } catch(err) {
    throw Error('Chưa nhận được xác nhận lưu từ máy chủ. Không gửi lại ngay; hãy nhờ BCH kiểm tra Google Sheets trước.');
  } finally {clearTimeout(timer);}
  if(!result.ok) throw Error(typeof result.message==='string'?result.message:'Máy chủ từ chối hồ sơ.');
  return result;
};
