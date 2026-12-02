(() => {
'use strict';
const $=id=>document.getElementById(id);
const language=$('language');
const words={
sv:['Mitt konto','Logga in','Skapa konto','Glömt lösenord','Logga ut','E-post','Lösenord (minst 12 tecken vid registrering)','Spara planen på mitt konto','Mina kontoplaner','Uppdatera listan','Radera','Bekräfta radering?','Kontrollera din e-post.','Åtgärden misslyckades. Kontrollera uppgifterna och försök igen.','Sparad på kontot.','Inga kontoplaner ännu.','Spara nytt lösenord','Lösenordet har ändrats.','Logga in för att spara på kontot.','Planer på kontot sparas online. Undvik känsliga personuppgifter. Lokala planer överförs inte automatiskt.','Stäng'],
en:['My account','Sign in','Create account','Forgot password','Sign out','Email','Password (at least 12 characters for registration)','Save plan to my account','My account plans','Refresh list','Delete','Confirm deletion?','Check your email.','Action failed. Check your details and try again.','Saved to your account.','No account plans yet.','Save new password','Password changed.','Sign in to save to your account.','Account plans are stored online. Avoid sensitive personal information. Local plans are not transferred automatically.','Close'],
fa:['حساب من','ورود','ایجاد حساب','فراموشی رمز عبور','خروج','ایمیل','رمز عبور (حداقل ۱۲ نویسه برای ثبت‌نام)','ذخیره برنامه در حساب','برنامه‌های حساب من','به‌روزرسانی فهرست','حذف','حذف شود؟','ایمیل خود را بررسی کنید.','عملیات ناموفق بود. دوباره تلاش کنید.','در حساب ذخیره شد.','هنوز برنامه‌ای در حساب نیست.','ذخیره رمز جدید','رمز تغییر کرد.','برای ذخیره در حساب وارد شوید.','برنامه‌های حساب آنلاین ذخیره می‌شوند. اطلاعات حساس وارد نکنید. برنامه‌های محلی خودکار منتقل نمی‌شوند.','بستن'],
ar:['حسابي','تسجيل الدخول','إنشاء حساب','نسيت كلمة المرور','تسجيل الخروج','البريد الإلكتروني','كلمة المرور (١٢ حرفاً على الأقل للتسجيل)','حفظ الخطة في حسابي','خطط حسابي','تحديث القائمة','حذف','تأكيد الحذف؟','تحقق من بريدك الإلكتروني.','تعذّر الإجراء. تحقق من البيانات وحاول مجدداً.','تم الحفظ في الحساب.','لا توجد خطط في الحساب بعد.','حفظ كلمة المرور الجديدة','تم تغيير كلمة المرور.','سجل الدخول للحفظ في حسابك.','تُحفظ خطط الحساب على الإنترنت. تجنب البيانات الحساسة. لا تُنقل الخطط المحلية تلقائياً.','إغلاق'],
so:['Akoonkayga','Gal','Samee akoon','Illowday furaha sirta','Ka bax','Iimayl','Furaha sirta (ugu yaraan 12 xaraf markaad isdiiwaangelinayso)','Qorshaha ku kaydi akoonkayga','Qorshayaasha akoonkayga','Cusboonaysii liiska','Tirtir','Ma xaqiijinaysaa tirtirka?','Hubi iimaylkaaga.','Hawshu way fashilantay. Mar kale isku day.','Akoonka ayaa lagu kaydiyey.','Weli qorshe akoon kuma jiro.','Kaydi furaha cusub','Furaha waa la beddelay.','Gal si aad akoonka ugu kaydiso.','Qorshayaasha akoonka internetka ayaa lagu kaydiyaa. Ka fogow xog xasaasi ah. Qorshayaasha qalabka si toos ah looma wareejiyo.','Xir'],
tr:['Hesabım','Giriş yap','Hesap oluştur','Şifremi unuttum','Çıkış yap','E-posta','Şifre (kayıt için en az 12 karakter)','Planı hesabıma kaydet','Hesabımdaki planlar','Listeyi yenile','Sil','Silmek istediğinize emin misiniz?','E-postanızı kontrol edin.','İşlem başarısız. Bilgilerinizi kontrol edip tekrar deneyin.','Hesaba kaydedildi.','Henüz hesap planı yok.','Yeni şifreyi kaydet','Şifre değiştirildi.','Hesaba kaydetmek için giriş yapın.','Hesap planları çevrimiçi saklanır. Hassas kişisel bilgilerden kaçının. Yerel planlar otomatik aktarılmaz.','Kapat']
};
const w=i=>(words[language.value]||words.sv)[i];
const el=(tag,parent,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(parent)parent.append(n);return n};
const labels=[];
function label(n,i){labels.push([n,i]);n.textContent=w(i);return n}
function btn(parent,i,fn){const b=label(el('button',parent),i);b.type='button';b.addEventListener('click',fn);return b}
const toggle=btn(document.querySelector('header'),0,()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden){heading.focus();if(user&&!recovery)refresh()}});
toggle.className='secondary';
toggle.setAttribute('aria-controls','accountBeta');const panel=el('section');panel.className='panel';panel.id='accountBeta';panel.hidden=true;panel.style.cssText='max-width:1060px;margin:18px auto;padding:24px';document.querySelector('header').after(panel);
const heading=label(el('h2',panel),0);heading.tabIndex=-1;
btn(panel,20,()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus()}).className='secondary';
label(el('p',panel),19);
const msg=el('p',panel);msg.setAttribute('role','status');
const form=el('form',panel);
const emailLabel=el('label',form);label(el('span',emailLabel),5);const email=el('input',emailLabel);email.type='email';email.autocomplete='email';email.required=true;
const passLabel=el('label',form);label(el('span',passLabel),6);const pass=el('input',passLabel);pass.type='password';pass.autocomplete='current-password';pass.required=true;
for(const input of [email,pass])input.style.cssText='display:block;width:100%;max-width:440px;padding:12px;border:1px solid #879f90;border-radius:9px;margin:8px 0 16px;font:inherit';
const controls=el('div',form);controls.className='actions';
const login=btn(controls,1,()=>{});login.type='submit';form.onsubmit=e=>{e.preventDefault();auth(recovery?'change':'login')};
const signup=btn(controls,2,()=>auth('signup'));
const forgot=btn(controls,3,()=>auth('reset'));forgot.className='secondary';
const change=btn(controls,16,()=>auth('change'));
const account=el('div',panel);const identity=el('p',account);
btn(account,4,()=>auth('logout'));
label(el('h3',account),8);btn(account,9,()=>refresh());
const list=el('div',account);
const cloud=btn($('savePlan').parentElement,7,()=>save());
cloud.className='secondary';const cloudStatus=el('p',$('savePlan').parentElement);cloudStatus.setAttribute('role','status');
const endpoint='https://owuhvthdmqhucwingexh.supabase.co';
const key='sb_publishable_lhyMo7AZzT2AiFGoJGUYIA_Y8rjF1_l';
let client,user=null,recovery=false,busy=false,epoch=0;
const redirect=window.location.origin+'/';
const say=(i,target=msg)=>{target.textContent=w(i)};
function state(){toggle.setAttribute('aria-expanded',String(!panel.hidden));form.hidden=!!user&&!recovery;account.hidden=!user||recovery;emailLabel.hidden=recovery;email.required=!recovery;login.hidden=recovery;signup.hidden=recovery;forgot.hidden=recovery;change.hidden=!recovery;pass.autocomplete=recovery?'new-password':'current-password';identity.textContent=user?.email||'';if(!user||recovery){list.replaceChildren();cloudStatus.textContent=''} }
function accept(session){const next=session?.user||null;if(user?.id!==next?.id){if(typeof customBox!=='undefined'){customBox.hidden=true;customBox.replaceChildren()}epoch++;list.replaceChildren();cloudStatus.textContent='';pass.value=''}user=next;state()}
async function auth(mode){if(!client||busy)return; if(mode==='reset'&&!email.reportValidity())return;if(['login','signup'].includes(mode)&&(!email.reportValidity()||!pass.reportValidity()))return;if(['signup','change'].includes(mode)&&pass.value.length<12){say(13);pass.focus();return}busy=true;msg.textContent='';try{let response;switch(mode){case 'login':response=await client.auth.signInWithPassword({email:email.value.trim(),password:pass.value});break;case 'signup':response=await client.auth.signUp({email:email.value.trim(),password:pass.value,options:{emailRedirectTo:redirect}});break;case 'reset':response=await client.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:redirect});break;case 'change':response=await client.auth.updateUser({password:pass.value});break;case 'logout':response=await client.auth.signOut();break}if(response.error)throw response.error;pass.value='';if(mode==='logout'){recovery=false;accept(null);email.value='';msg.textContent=''}else if(mode==='change'){recovery=false;state();say(17);refresh()}else if(mode==='reset'||mode==='signup'&&!response.data.session){say(12)}else{accept(response.data.session);refresh()}}catch{say(13)}finally{busy=false}}
async function refresh(){if(!client||!user||recovery)return;const owner=user.id,version=++epoch;list.replaceChildren();try{const {data,error}=await client.from('action_plans').select('id,title,content,created_at').eq('user_id',owner).order('created_at',{ascending:false}).limit(100);if(error)throw error;if(version!==epoch||user?.id!==owner||recovery)return;if(!data.length)el('p',list,w(15));for(const plan of data){const details=el('details',list);details.style.margin='12px 0';el('summary',details,plan.title);const pre=el('pre',details,typeof plan.content?.text==='string'?plan.content.text:'');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font:inherit';accountChecklist(details,plan,owner);const print=el('button',details,pword(3));print.type='button';print.className='secondary';print.onclick=()=>printAccountPlan(plan);btn(details,10,async()=>{if(user?.id!==owner||!confirm(w(11)))return;try{const result=await client.from('action_plans').delete().eq('id',plan.id).eq('user_id',owner);if(result.error)throw result.error;if(user?.id===owner)refresh()}catch{if(user?.id===owner)say(13)}})}}catch{if(version===epoch&&user?.id===owner)say(13)}}

const planUI={
sv:['Min handlingsplan','Skapa handlingsplan för jobbsökning','Visa mina kontoplaner','Skriv ut / spara PDF','Sparar ändring…','Ändringen sparades inte.','Sparat','Skapa en plan med guiden och välj sedan Spara planen på mitt konto.'],
en:['My action plan','Create job search plan','View my account plans','Print / save PDF','Saving…','Change was not saved.','Saved','Create a plan using the guide, then choose Save plan to my account.'],
fa:['برنامه عملی من','ایجاد برنامه کاریابی','نمایش برنامه‌های حساب','چاپ / ذخیره PDF','در حال ذخیره…','تغییر ذخیره نشد.','ذخیره شد','با راهنما برنامه بسازید و سپس در حساب ذخیره کنید.'],
ar:['خطة العمل الخاصة بي','إنشاء خطة البحث عن عمل','عرض خطط حسابي','طباعة / حفظ PDF','جارٍ الحفظ…','لم يُحفظ التغيير.','تم الحفظ','أنشئ خطة بالدليل ثم احفظها في حسابك.'],
so:['Qorshe hawleedkayga','Samee qorshaha shaqo raadinta','Eeg qorshayaasha akoonka','Daabac / kaydi PDF','Waa la kaydinayaa…','Beddelka lama kaydin.','Waa la kaydiyey','Samee qorshe adigoo adeegsanaya hagaha, kadib ku kaydi akoonka.'],
tr:['Eylem planım','İş arama planı oluştur','Hesap planlarımı göster','Yazdır / PDF kaydet','Kaydediliyor…','Değişiklik kaydedilmedi.','Kaydedildi','Rehberle plan oluşturun, ardından hesabınıza kaydedin.']
};
const pword=i=>(planUI[language.value]||planUI.sv)[i];
const planSection=$('savedPlans');
const intro=el('div');planSection.prepend(intro);
const introText=el('p',intro);
const createPlan=el('button',intro);createPlan.type='button';
createPlan.onclick=()=>{const guideNav=$('navV24')?.querySelectorAll('button')[7];if(guideNav)guideNav.click();startGuide(0)};
const sampleData={
sv:['Färdig exempelplan','Min handlingsplan – jobbsökning','Mål: hitta ett arbete inom 90 dagar.','Uppdatera mitt CV.','Förbered ett personligt brev.','Sök lämpliga jobb enligt min individuella planering.','Kontakta arbetsgivare varje vecka.','Öva inför anställningsintervjuer.','Registrera sökta jobb.','Följ upp planen varje vecka.'],
en:['Ready-made example plan','My job search action plan','Goal: find work within 90 days.','Update my CV.','Prepare a cover letter.','Apply for suitable jobs according to my individual plan.','Contact employers weekly.','Practise interviews.','Record applications.','Review progress weekly.'],
fa:['برنامه نمونه آماده','برنامه کاریابی من','هدف: یافتن کار در ۹۰ روز.','رزومه را به‌روز کنم.','نامه درخواست آماده کنم.','طبق برنامه فردی درخواست کار بدهم.','هر هفته با کارفرمایان تماس بگیرم.','برای مصاحبه تمرین کنم.','درخواست‌ها را ثبت کنم.','هر هفته پیشرفت را بررسی کنم.'],
ar:['خطة نموذجية جاهزة','خطة البحث عن عمل','الهدف: إيجاد عمل خلال 90 يوماً.','تحديث السيرة الذاتية.','إعداد خطاب تقديم.','التقدم لوظائف مناسبة وفق خطتي الفردية.','التواصل مع أصحاب العمل أسبوعياً.','التدرب على المقابلات.','تسجيل الطلبات.','مراجعة التقدم أسبوعياً.'],
so:['Qorshe tusaale diyaar ah','Qorshaha shaqo raadintayda','Yool: shaqo hel 90 maalmood gudahood.','Cusboonaysii CV-ga.','Diyaari warqad codsi.','Codso shaqooyin ku habboon qorshahaaga.','La xiriir loo shaqeeyayaasha toddobaad kasta.','Ku tababar wareysiyada.','Diiwaangeli codsiyada.','Dib u eeg horumarka toddobaad kasta.'],
tr:['Hazır örnek plan','İş arama eylem planım','Hedef: 90 gün içinde iş bulmak.','CV güncelle.','Ön yazı hazırla.','Bireysel planına uygun işlere başvur.','Her hafta işverenlerle iletişim kur.','Mülakatlara hazırlan.','Başvuruları kaydet.','Her hafta ilerlemeyi değerlendir.']
};
const sampleWords=()=>sampleData[language.value]||sampleData.sv;
const example=el('button',intro);example.type='button';example.className='secondary';
const preview=el('section',intro);preview.hidden=true;
const sampleStatus=el('p',intro);sampleStatus.setAttribute('role','status');
function renderSample(){preview.replaceChildren();const t=sampleWords();el('h3',preview,t[1]);el('p',preview,t[2]);const ul=el('ol',preview);t.slice(3).forEach(x=>el('li',ul,x));const b=el('button',preview,w(7));b.type='button';b.onclick=async()=>{if(!client||!user||recovery){viewCloud.click();return}const owner=user.id;b.disabled=true;sampleStatus.textContent=pword(4);try{const {error}=await client.from('action_plans').insert({user_id:owner,title:t[1],category:'0',language:language.value,content:{text:t[2],steps:t.slice(3),completedSteps:[]}});if(error)throw error;if(user?.id===owner){sampleStatus.textContent=w(14);viewCloud.click()}}catch{if(user?.id===owner)sampleStatus.textContent=w(13)}finally{b.disabled=false}}}
example.onclick=()=>{preview.hidden=!preview.hidden;if(!preview.hidden)renderSample()};
language.addEventListener('change',()=>{example.textContent=sampleWords()[0];if(!preview.hidden)renderSample()});example.textContent=sampleWords()[0];
const viewCloud=el('button',intro);viewCloud.type='button';viewCloud.className='secondary';
viewCloud.onclick=()=>{panel.hidden=false;state();if(user&&!recovery)refresh();else say(18);panel.scrollIntoView({block:'start'});heading.focus()};
function planMenu(){const label=$('navV24')?.querySelectorAll('button')[6]?.children[1];if(label)label.textContent=pword(0);introText.textContent=pword(7);createPlan.textContent=pword(1);viewCloud.textContent=pword(2)}
language.addEventListener('change',planMenu);planMenu();
function printAccountPlan(plan){const root=el('section');root.className='account-print-plan';el('h1',root,plan.title);el('p',root,plan.content?.text||'').style.whiteSpace='pre-wrap';if(plan.content?.goal)el('p',root,ew(0)+': '+plan.content.goal);if(plan.content?.followup)el('p',root,ew(7)+': '+plan.content.followup);const done=new Set(plan.content?.completedSteps||[]);(Array.isArray(plan.content?.steps)?plan.content.steps:[]).forEach((step,i)=>el('p',root,(done.has(i)?'☑ ':'☐ ')+step+(plan.content?.deadlines?.[i]?' · '+plan.content.deadlines[i]:'')));const style=el('style');style.textContent='@media print{body > :not(.account-print-plan){display:none!important}.account-print-plan{display:block!important;white-space:normal;color:black;background:white}} @media screen{.account-print-plan{display:none}}';document.head.append(style);document.body.append(root);try{window.print()}finally{root.remove();style.remove()}}
const editWords={
sv:['Eget mål','Aktivitet','Deadline','Lägg till aktivitet','Spara ändringar','Genomfört','Veckans aktiviteter','Uppföljning / nästa steg','Skapa egen plan','Ta bort aktivitet','Inga aktiviteter denna vecka','Planens namn'],
en:['Personal goal','Activity','Deadline','Add activity','Save changes','Completed','This week’s activities','Review / next steps','Create personal plan','Remove activity','No activities this week','Plan name'],
fa:['هدف شخصی','فعالیت','مهلت','افزودن فعالیت','ذخیره تغییرات','انجام شده','فعالیت‌های هفته','پیگیری / گام بعد','ایجاد برنامه شخصی','حذف فعالیت','این هفته فعالیتی نیست','نام برنامه'],
ar:['هدف شخصي','نشاط','موعد نهائي','إضافة نشاط','حفظ التغييرات','مكتمل','أنشطة الأسبوع','متابعة / الخطوات التالية','إنشاء خطة شخصية','حذف نشاط','لا أنشطة هذا الأسبوع','اسم الخطة'],
so:['Yool gaar ah','Hawl','Waqtiga kama dambaysta','Ku dar hawl','Kaydi beddelka','Dhammaystiran','Hawlaha toddobaadkan','Dabagal / tallaabada xigta','Samee qorshe gaar ah','Tirtir hawsha','Hawl ma jirto toddobaadkan','Magaca qorshaha'],
tr:['Kişisel hedef','Faaliyet','Son tarih','Faaliyet ekle','Değişiklikleri kaydet','Tamamlandı','Bu haftanın faaliyetleri','Takip / sonraki adımlar','Kişisel plan oluştur','Faaliyeti sil','Bu hafta faaliyet yok','Plan adı']
};
const ew=i=>(editWords[language.value]||editWords.sv)[i];
const custom=el('button',intro);custom.type='button';custom.textContent=ew(8);const customBox=el('div',intro);customBox.hidden=true;
custom.onclick=()=>{customBox.hidden=!customBox.hidden;if(!customBox.hidden){customBox.replaceChildren();planEditor(customBox,null,user?.id)}};
language.addEventListener('change',()=>{custom.textContent=ew(8);customBox.hidden=true;customBox.replaceChildren()});
function planEditor(box,plan,owner){
 const original=plan?.content||{}, steps=Array.isArray(original.steps)?original.steps:[], done=new Set(Array.isArray(original.completedSteps)?original.completedSteps:[]);
 let rows=steps.filter(x=>typeof x==='string').map((text,i)=>({text,date:original.deadlines?.[i]||'',done:done.has(i)}));
 const form=el('form',box);const field=(parent,caption,type,value,max)=>{const label=el('label',parent,caption);const input=el(type==='textarea'?'textarea':'input',label);if(type!=='textarea')input.type=type;input.value=value||'';if(max)input.maxLength=max;input.style.cssText='display:block;width:100%;margin:6px 0 12px';return input};
 const title=field(form,ew(11),'text',plan?.title||'',160);title.required=true;
 const goal=field(form,ew(0),'textarea',original.goal||'',1000);
 const progress=el('progress',form);progress.max=100;progress.style.width='100%';progress.setAttribute('aria-label',ew(5));const amount=el('p',form);
 const week=el('p',form);const weekList=el('ul',form);const rowsBox=el('div',form);
 function dateKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 function summarize(){const n=rows.filter(x=>x.done).length;progress.value=rows.length?Math.round(n/rows.length*100):0;amount.textContent=n+' / '+rows.length+' · '+progress.value+' %';const start=new Date();start.setDate(start.getDate()-(start.getDay()+6)%7);const end=new Date(start);end.setDate(end.getDate()+6);week.textContent=ew(6)+' ('+dateKey(start)+' – '+dateKey(end)+')';weekList.replaceChildren();const due=rows.filter(x=>x.date>=dateKey(start)&&x.date<=dateKey(end));if(!due.length)el('li',weekList,ew(10));else due.forEach(x=>el('li',weekList,(x.done?'☑ ':'☐ ')+x.date+' · '+x.text))}
 function renderRows(){rowsBox.replaceChildren();rows.forEach((row,i)=>{const item=el('div',rowsBox);item.style.cssText='border:1px solid #829f8c;border-radius:10px;padding:12px;margin:10px 0';const input=field(item,ew(1),'text',row.text,300);input.required=true;input.oninput=()=>{row.text=input.value;summarize()};const date=field(item,ew(2),'date',row.date);date.onchange=()=>{row.date=date.value;summarize()};const label=el('label',item);const check=el('input',label);check.type='checkbox';check.checked=row.done;el('span',label,' '+ew(5));check.onchange=()=>{row.done=check.checked;summarize()};const remove=el('button',item,ew(9));remove.type='button';remove.className='secondary';remove.onclick=()=>{rows.splice(i,1);renderRows()}});summarize()}
 const add=el('button',form,ew(3));add.type='button';add.className='secondary';add.onclick=()=>{if(rows.length>=50)return;rows.push({text:'',date:'',done:false});renderRows();rowsBox.lastElementChild?.querySelector('input')?.focus()};
 const follow=field(form,ew(7),'textarea',original.followup||'',2000);
 const save=el('button',form,ew(4));save.type='submit';const status=el('p',form);status.setAttribute('role','status');
 form.onsubmit=async e=>{e.preventDefault();if(!client||!user||recovery){viewCloud.click();return}if(plan&&user.id!==owner)return;const uid=user.id;if(!title.value.trim()||rows.some(x=>!x.text.trim()))return;const content={...original,goal:goal.value.trim(),steps:rows.map(x=>x.text.trim()),deadlines:rows.map(x=>x.date),completedSteps:rows.flatMap((x,i)=>x.done?[i]:[]),followup:follow.value.trim()};if(!plan)content.text='';const payload={title:title.value.trim(),content};save.disabled=true;const controls=Array.from(form.elements);controls.forEach(x=>x.disabled=true);status.textContent=pword(4);try{const result=plan?await client.from('action_plans').update(payload).eq('id',plan.id).eq('user_id',uid).select('id'):await client.from('action_plans').insert({...payload,user_id:uid,category:'0',language:language.value}).select('id');if(result.error||result.data?.length!==1)throw Error('Save failed');if(user?.id===uid){status.textContent=pword(6);if(plan){plan.title=payload.title;plan.content=content;const summary=box.parentElement.querySelector('summary');if(summary)summary.textContent=plan.title}else{customBox.hidden=true;customBox.replaceChildren();viewCloud.click()}}}catch{status.textContent=pword(5)}finally{controls.forEach(x=>x.disabled=false)}};
 renderRows()
}
function accountChecklist(details,plan,owner){const box=el('div',details);planEditor(box,plan,owner)}
let saving=false;
async function save(){if(!client||!user||recovery){panel.hidden=false;toggle.setAttribute('aria-expanded','true');say(18);panel.scrollIntoView({block:'start'});return}if(saving||typeof lastPlan!=='string'||!lastPlan)return;const owner=user.id;saving=true;cloud.disabled=true;cloudStatus.textContent='';try{const {error}=await client.from('action_plans').insert({user_id:owner,title:$('summary').textContent,category:String(active),language:language.value,content:{text:lastPlan,steps:lastPlanSteps,completedSteps:[]}});if(error)throw error;if(user?.id===owner){say(14,cloudStatus);if(!panel.hidden)refresh()}}catch{if(user?.id===owner)say(13,cloudStatus)}finally{saving=false;cloud.disabled=false}}
language.addEventListener('change',()=>{for(let j=labels.length-1;j>=0;j--){const [n,i]=labels[j];if(n.isConnected)n.textContent=w(i);else labels.splice(j,1);}msg.textContent='';cloudStatus.textContent='';if(user&&!panel.hidden)refresh()});
state();
try{if(!window.supabase?.createClient)throw Error('Unavailable');client=window.supabase.createClient(endpoint,key);client.auth.onAuthStateChange((event,session)=>{if(event==='PASSWORD_RECOVERY'){recovery=true;panel.hidden=false}if(event==='SIGNED_OUT')recovery=false;accept(session);if(user&&!recovery&&!panel.hidden)setTimeout(refresh,0)}); }catch{say(13);form.hidden=true;cloud.disabled=true}
})();