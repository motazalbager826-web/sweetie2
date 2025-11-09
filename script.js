// script.js - تفاعلات الصفحة الثابتة
document.addEventListener('DOMContentLoaded', ()=>{
    // Service select toggle (services page uses #serviceSelect on dynamic version)
    const svc = document.getElementById('serviceSelect');
    if(svc){
      svc.addEventListener('change', ()=> {
        const id = svc.value;
        document.querySelectorAll('.form-section').forEach(s => s.style.display='none');
        const el = document.getElementById(id);
        if(el) el.style.display = 'block';
      });
    }
  
    // show success if body has data-success
    const msg = document.body.getAttribute('data-success');
    if(msg) showSuccess(msg);
  });
  
  function validateForm(formId){
    const form = document.getElementById(formId);
    if(!form) return true;
    let ok = true;
    form.querySelectorAll('[required]').forEach(inp=>{
      if(!inp.value || inp.value.trim()===''){ inp.style.border='2px solid #ff6b6b'; ok=false;}
      else inp.style.border='1px solid #e3e7ea';
    });
    if(!ok){ alert('الرجاء ملء جميع الحقول المطلوبة'); return false; }
    return true;
  }
  
  function confirmSubmit(msg='هل تريد المتابعة؟'){ return confirm(msg); }
  
  function showSuccess(msg){
    const box=document.createElement('div'); box.className='popup-success'; box.textContent=msg;
    document.body.appendChild(box);
    setTimeout(()=>{ box.style.opacity='0'; setTimeout(()=>box.remove(),600); },2200);
  }
  