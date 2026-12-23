(function(){
var ENDPOINT='https://script.google.com/macros/s/AKfycbw6p1L3307AuqaKBqDsFW9oKMh5SJkkY-7XCtg0Romh1fLd3uhy8AsRG-wDE4GllUTJUg/exec';
function sourceFor(form){
 var p=location.pathname.toLowerCase(),h=location.hostname.toLowerCase();
 var company=form.querySelector('[name=company]');
 if(company&&company.value)return company.value+' (turbotechnikmt.com)';
 if(p.indexOf('smartcloud')>-1)return 'Smart Cloud (turbotechnikmt.com/smartcloud.html)';
 if(p.indexOf('turbotechnik')>-1)return 'TurboTechnik (turbotechnikmt.com/turbotechnik.html)';
 if(h.indexOf('ips-egy')>-1)return 'IPS (ips-egy.com)';
 return 'Group (turbotechnikmt.com)';
}
function field(form,names){for(var i=0;i<names.length;i++){var el=form.querySelector('[name="'+names[i]+'"]');if(el)return el;}return null;}
function addField(form,type,name,label,accept){
 var wrap=document.createElement('label');wrap.textContent=label+' ';
 var input=document.createElement('input');input.type=type;input.name=name;input.required=true;if(accept)input.accept=accept;
 wrap.appendChild(input);var btn=form.querySelector('button[type=submit],button');
 if(btn)form.insertBefore(wrap,btn);else form.appendChild(wrap);return input;
}
function enhance(form){
 if(form.dataset.careersEndpoint)return;
 if(!field(form,['cv','role','company','field','position']))return;
 form.dataset.careersEndpoint='1';
 var position=field(form,['position','role','field']);if(position)position.name='position';
 var message=field(form,['message','note']);if(message)message.name='message';
 if(!field(form,['email']))addField(form,'email','email','Email');
 if(!field(form,['cv']))addField(form,'file','cv','Attach your CV (PDF, DOC or DOCX, max 8 MB)','.pdf,.doc,.docx');
 var cv=field(form,['cv']);if(cv){cv.required=true;cv.accept='.pdf,.doc,.docx';}
 var status=document.createElement('p');status.setAttribute('role','status');status.className='careers-status';form.appendChild(status);
}
document.addEventListener('submit',function(ev){
 var form=ev.target;
 if(!form||!form.dataset||!form.dataset.careersEndpoint)return;
 ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
 var status=form.querySelector('.careers-status');
 var src=sourceFor(form);
 var data=new FormData(form);
 data.set('position','['+src+'] '+(data.get('position')||''));
 data.set('source',src);
 var extra='Source site: '+src;
 if(data.get('company'))extra+='\nCompany: '+data.get('company');
 if(data.get('phone'))extra+='\nPhone: '+data.get('phone');
 data.set('message',extra+'\n\n'+(data.get('message')||''));
 var btn=form.querySelector('button[type=submit],button');if(btn)btn.disabled=true;
 if(status)status.textContent='Sending your application...';
 fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:data}).then(function(){
  if(status)status.textContent='Thank you. Your application and CV have been sent to HR (hr@turbotechnikmt.com).';
  form.reset();
 }).catch(function(){
  if(status)status.textContent='Sending failed. Please email your CV to hr@turbotechnikmt.com.';
 }).finally(function(){if(btn)btn.disabled=false;});
},true);
function scan(){document.querySelectorAll('form').forEach(enhance);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
})();
