(() => {
  'use strict';
  const root = document.getElementById('videoCenter');
  const language = document.getElementById('language');
  if (!root) return;

  const activityCopy = {
    sv: { title: 'Riktig instruktionsfilm från Arbetsförmedlingen', note: 'Se myndighetens film om hur du fyller i och skickar aktivitetsrapporten. Filmen är på svenska. Baghera One skickar inte in rapporten åt dig.', source: 'Källa: Arbetsförmedlingen', link: 'Öppna instruktionen hos Arbetsförmedlingen' },
    en: { title: 'Official instruction video from Arbetsförmedlingen', note: 'Watch the agency’s video about completing and submitting an activity report. The video is in Swedish. Baghera One does not submit the report for you.', source: 'Source: Arbetsförmedlingen', link: 'Open the instructions on Arbetsförmedlingen' },
    fa: { title: 'ویدیوی آموزشی رسمی اداره کاریابی سوئد', note: 'ویدیوی رسمی درباره تکمیل و ارسال گزارش فعالیت را ببینید. ویدیو به زبان سوئدی است. Baghera One گزارش را به جای شما ارسال نمی‌کند.', source: 'منبع: Arbetsförmedlingen', link: 'باز کردن راهنما در سایت اداره کاریابی' },
    ar: { title: 'فيديو إرشادي رسمي من Arbetsförmedlingen', note: 'شاهد الفيديو الرسمي حول تعبئة تقرير النشاط وإرساله. الفيديو باللغة السويدية. لا يرسل Baghera One التقرير نيابةً عنك.', source: 'المصدر: Arbetsförmedlingen', link: 'افتح التعليمات على موقع Arbetsförmedlingen' },
    so: { title: 'Muuqaal rasmi ah oo ka socda Arbetsförmedlingen', note: 'Daawo muuqaalka rasmiga ah ee ku saabsan buuxinta iyo dirista warbixinta hawlaha. Muuqaalku waa af Iswiidhish. Baghera One adiga kuuma diro warbixinta.', source: 'Isha: Arbetsförmedlingen', link: 'Ka fur tilmaamaha Arbetsförmedlingen' },
    tr: { title: 'Arbetsförmedlingen’den resmî eğitim videosu', note: 'Faaliyet raporunu doldurma ve gönderme hakkındaki resmî videoyu izleyin. Video İsveççedir. Baghera One raporu sizin adınıza göndermez.', source: 'Kaynak: Arbetsförmedlingen', link: 'Arbetsförmedlingen’deki talimatları aç' }
  };

  if (!root.querySelector('#officialActivityVideo')) {
    const section = document.createElement('section');
    section.id = 'officialActivityVideo';
    section.style.cssText = 'margin-top:24px;padding:20px;border:1px solid var(--bo-border,#e7e1f1);border-radius:16px;background:var(--bo-card,#fff)';
    const heading = document.createElement('h3');
    const note = document.createElement('p');
    const frame = document.createElement('div');
    frame.style.cssText = 'position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:12px;background:#17151d';
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/UOF7zoYWQwY';
    iframe.title = 'Arbetsförmedlingen: Så här fyller du i din aktivitetsrapport';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
    frame.append(iframe);
    const source = document.createElement('p');
    source.style.cssText = 'font-size:.9rem;color:var(--bo-muted,#6f6881)';
    const link = document.createElement('a');
    link.href = 'https://arbetsformedlingen.se/aktivitetsrapportering';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.fontWeight = '700';
    section.append(heading, note, frame, source, link);
    root.append(section);
    section._renderActivity = () => {
      const t = activityCopy[language?.value] || activityCopy.sv;
      heading.textContent = t.title;
      note.textContent = t.note;
      source.textContent = t.source;
      link.textContent = t.link;
    };
    section._renderActivity();
  }

  if (!root.querySelector('#officialFkVideoLibrary')) {
    const libraryCopy = {
      sv: { title: 'Officiella guider från Försäkringskassan', intro: 'Här samlar vi myndighetens egna guider och information. Välj det ämne som passar din situation.', source: 'Källa: Försäkringskassan', open: 'Öppna officiell guide' },
      en: { title: 'Official guides from Försäkringskassan', intro: 'Find the agency’s own guides and information. Choose the topic that matches your situation.', source: 'Source: Försäkringskassan', open: 'Open official guide' },
      fa: { title: 'راهنماهای رسمی Försäkringskassan', intro: 'راهنماها و اطلاعات رسمی این سازمان را اینجا پیدا کنید. موضوع مناسب شرایط خود را انتخاب کنید.', source: 'منبع: Försäkringskassan', open: 'باز کردن راهنمای رسمی' },
      ar: { title: 'أدلة رسمية من Försäkringskassan', intro: 'ستجد هنا الأدلة والمعلومات الرسمية للجهة. اختر الموضوع المناسب لحالتك.', source: 'المصدر: Försäkringskassan', open: 'افتح الدليل الرسمي' },
      so: { title: 'Hagayaal rasmi ah oo ka socda Försäkringskassan', intro: 'Halkan ka hel hagayaasha iyo macluumaadka rasmiga ah. Dooro mawduuca ku habboon xaaladdaada.', source: 'Isha: Försäkringskassan', open: 'Fur hagaha rasmiga ah' },
      tr: { title: 'Försäkringskassan’dan resmî rehberler', intro: 'Kurumun kendi rehberlerini ve bilgilerini burada bulabilirsiniz. Durumunuza uygun konuyu seçin.', source: 'Kaynak: Försäkringskassan', open: 'Resmî rehberi aç' }
    };
    const guides = [
      { title: 'Aktivitetsstöd och utvecklingsersättning', desc: 'Så ansöker du, när du ska skicka in ansökan och vad som gäller vid frånvaro.', url: 'https://www.forsakringskassan.se/privatperson/arbetssokande/aktivitetsstod-eller-utvecklingsersattning-nar-du-deltar-i-arbetsformedlingens-program' },
      { title: 'Föräldrapenning och VAB när du är arbetssökande', desc: 'Information om föräldrapenning, VAB och vad du behöver tänka på.', url: 'https://www.forsakringskassan.se/privatperson/arbetssokande/om-du-ar-arbetssokande-och-har-barn' },
      { title: 'Bostadsbidrag för unga', desc: 'Läs om villkor och hur du ansöker om bostadsbidrag.', url: 'https://www.forsakringskassan.se/privatperson/arbetssokande/bostadsbidrag/bostadsbidrag-till-unga-under-29-ar' },
      { title: 'Sjukpenninggrundande inkomst (SGI)', desc: 'Förstå vad SGI betyder och varför den kan vara viktig när du är arbetssökande.', url: 'https://www.forsakringskassan.se/privatperson/sjukpenninggrundande-inkomst-sgi' }
    ];
    const section = document.createElement('section');
    section.id = 'officialFkVideoLibrary';
    section.style.cssText = 'margin-top:24px;padding:20px;border:1px solid var(--bo-border,#e7e1f1);border-radius:16px;background:var(--bo-card,#fff)';
    const heading = document.createElement('h3');
    const intro = document.createElement('p');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;margin-top:16px';
    guides.forEach(guide => {
      const card = document.createElement('article');
      card.style.cssText = 'padding:16px;border:1px solid var(--bo-border,#e7e1f1);border-radius:12px;background:var(--bo-surface,#fff)';
      const title = document.createElement('h4');
      title.textContent = guide.title;
      title.style.marginTop = '0';
      const desc = document.createElement('p');
      desc.textContent = guide.desc;
      const link = document.createElement('a');
      link.href = guide.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.cssText = 'font-weight:700;display:inline-block;margin-top:6px';
      card.append(title, desc, link);
      grid.append(card);
      card._openLink = link;
    });
    const source = document.createElement('p');
    source.style.cssText = 'font-size:.9rem;color:var(--bo-muted,#6f6881);margin-top:16px';
    section.append(heading, intro, grid, source);
    root.append(section);
    section._renderLibrary = () => {
      const t = libraryCopy[language?.value] || libraryCopy.sv;
      heading.textContent = t.title;
      intro.textContent = t.intro;
      source.textContent = t.source;
      Array.from(grid.children).forEach(card => { card._openLink.textContent = t.open; });
    };
    section._renderLibrary();
  }

  if (!root.querySelector('#activitySupportHowTo')) {
    const guideCopy = {
      sv: { title: 'Steg för steg: ansök om aktivitetsstöd', intro: 'Du ansöker hos Försäkringskassan i efterskott, efter den månad du deltagit i programmet.', steps: ['Kontrollera att du har ett aktuellt beslut om program hos Arbetsförmedlingen.', 'Samla uppgifter om vilka dagar du deltog och eventuell frånvaro under månaden.', 'Logga in på Försäkringskassans Mina sidor och öppna e-tjänsten för ersättning vid program hos Arbetsförmedlingen.', 'Fyll i en ansökan för månaden. Redovisa deltagande och frånvaro korrekt. Skicka inte flera ansökningar för samma period.', 'Skicka helst in ansökan mellan den 1:a och 7:e i månaden efter programperioden för utbetalning samma månad.', 'Följ ärendet på Mina sidor. Utbetalning sker vanligtvis den 26:e om ansökan kommit in i tid.'], checklist: 'Checklista innan du skickar', warning: 'Viktigt: Om ansökan kommer in efter sista dagen i månaden efter den månad du söker för kan du riskera att bli utan ersättning. Vid sjukdom ska du anmäla dig till Arbetsförmedlingen första sjukdagen. Kontakta Arbetsförmedlingen om frågor gäller programmet eller frånvaro.', official: 'Läs Försäkringskassans fullständiga information', apply: 'Öppna e-tjänsten för ansökan', done: 'Jag har gjort detta' },
      en: { title: 'Step by step: apply for activity support', intro: 'You apply to Försäkringskassan after the month in which you took part in the programme.', steps: ['Check that you have a current programme decision from the Swedish Public Employment Service.', 'Gather the dates you attended and any absences during the month.', 'Sign in to Försäkringskassan’s Mina sidor and open the application service for programme compensation.', 'Submit one application for the month. Report attendance and absence accurately.', 'Apply preferably between the 1st and 7th of the following month to receive payment that same month.', 'Follow your case on Mina sidor. Payment is usually made on the 26th if the application is submitted on time.'], checklist: 'Before you submit', warning: 'Important: If the application arrives after the last day of the month following the period, you may lose the right to compensation. If you become ill, notify the Public Employment Service on your first sick day.', official: 'Read the full official information', apply: 'Open the application service', done: 'I have done this' },
      fa: { title: 'راهنمای مرحله‌به‌مرحله: درخواست کمک‌هزینه فعالیت', intro: 'پس از پایان ماهی که در برنامه شرکت کرده‌اید، از Försäkringskassan درخواست می‌دهید.', steps: ['بررسی کنید که تصمیم معتبر شرکت در برنامه از اداره کاریابی دارید.', 'روزهای حضور و هرگونه غیبت در آن ماه را یادداشت کنید.', 'وارد Mina sidor در Försäkringskassan شوید و فرم درخواست را باز کنید.', 'برای هر ماه فقط یک درخواست ارسال کنید و حضور و غیبت را درست وارد کنید.', 'بهتر است درخواست را از روز اول تا هفتم ماه بعد ارسال کنید تا همان ماه پرداخت شود.', 'وضعیت پرونده را در Mina sidor پیگیری کنید. پرداخت معمولاً روز ۲۶ انجام می‌شود.'], checklist: 'پیش از ارسال بررسی کنید', warning: 'مهم: ارسال پس از آخرین روز ماه بعد ممکن است باعث از دست دادن کمک‌هزینه شود. در صورت بیماری، روز اول بیماری به اداره کاریابی اطلاع دهید.', official: 'مطالعه اطلاعات کامل رسمی', apply: 'باز کردن فرم درخواست', done: 'انجام شد' },
      ar: { title: 'خطوة بخطوة: التقديم على دعم النشاط', intro: 'تقدّم الطلب إلى Försäkringskassan بعد انتهاء الشهر الذي شاركت فيه في البرنامج.', steps: ['تأكد من وجود قرار ساري لمشاركتك في برنامج لدى مكتب العمل.', 'جهّز أيام المشاركة وأي أيام غياب خلال الشهر.', 'سجّل الدخول إلى Mina sidor وافتح خدمة طلب التعويض عن البرنامج.', 'قدّم طلباً واحداً عن الشهر، واذكر الحضور والغياب بدقة.', 'يُفضّل التقديم بين اليوم الأول والسابع من الشهر التالي للحصول على الدفع في الشهر نفسه.', 'تابع طلبك عبر Mina sidor. عادةً يتم الدفع في اليوم 26 إذا قُدّم الطلب في الوقت المحدد.'], checklist: 'قائمة التحقق قبل الإرسال', warning: 'مهم: قد يؤدي تقديم الطلب بعد آخر يوم من الشهر التالي إلى فقدان الحق في التعويض. عند المرض، أبلغ مكتب العمل في أول يوم مرض.', official: 'اقرأ المعلومات الرسمية كاملة', apply: 'افتح خدمة تقديم الطلب', done: 'تم' },
      so: { title: 'Tallaabo tallaabo: codso taageerada hawsha', intro: 'Waxaad Försäkringskassan ka codsanaysaa lacagta ka dib bisha aad barnaamijka ka qayb qaadatay.', steps: ['Hubi inaad haysato go’aan barnaamij oo shaqaynaya oo ka yimid Arbetsförmedlingen.', 'Diyaari maalmaha aad ka qaybgashay iyo maqnaansho kasta.', 'Gal Mina sidor ee Försäkringskassan oo fur adeegga codsiga.', 'Bishaas hal codsi oo keliya dir, si sax ahna u qor ka qaybgalka iyo maqnaanshaha.', 'Waxaa fiican inaad codsato inta u dhexaysa 1-da iyo 7-da bisha xigta si lacagtu isla bishaas u timaaddo.', 'La soco codsiga Mina sidor. Lacagtu badanaa waxay timaaddaa 26-ka haddii waqtiga lagu codsado.'], checklist: 'Hubi ka hor dirista', warning: 'Muhiim: Haddii codsigu yimaado ka dib maalinta ugu dambaysa ee bisha xigta, waxaad waayi kartaa xaqa lacagta. Haddii aad xanuunsato, Arbetsförmedlingen ogeysii maalinta koowaad.', official: 'Akhri macluumaadka rasmiga ah', apply: 'Fur adeegga codsiga', done: 'Waan sameeyay' },
      tr: { title: 'Adım adım: faaliyet desteğine başvuru', intro: 'Programa katıldığınız ay bittikten sonra Försäkringskassan’a başvurursunuz.', steps: ['Arbetsförmedlingen’den geçerli bir program kararınız olduğunu kontrol edin.', 'Ay boyunca katıldığınız günleri ve varsa devamsızlıkları not edin.', 'Försäkringskassan Mina sidor’a giriş yapıp başvuru hizmetini açın.', 'Ay için yalnızca bir başvuru gönderin; katılım ve devamsızlığı doğru bildirin.', 'Ödemenin aynı ay yapılması için tercihen sonraki ayın 1’i ile 7’si arasında başvurun.', 'Başvurunuzu Mina sidor’dan takip edin. Zamanında başvurulursa ödeme genellikle ayın 26’sında yapılır.'], checklist: 'Göndermeden önce kontrol edin', warning: 'Önemli: Başvuru, takip eden ayın son gününden sonra ulaşırsa ödeme hakkınızı kaybedebilirsiniz. Hastalanırsanız ilk hastalık gününde Arbetsförmedlingen’e bildirin.', official: 'Resmî bilgilerin tamamını okuyun', apply: 'Başvuru hizmetini aç', done: 'Tamamlandı' }
    };
    const steps = [
      'Kontrollera att du har ett aktuellt beslut om program hos Arbetsförmedlingen.',
      'Samla uppgifter om vilka dagar du deltog och eventuell frånvaro under månaden.',
      'Logga in på Försäkringskassans Mina sidor och öppna e-tjänsten för ersättning vid program hos Arbetsförmedlingen.',
      'Fyll i en ansökan för månaden. Redovisa deltagande och frånvaro korrekt. Skicka inte flera ansökningar för samma period.',
      'Skicka helst in ansökan mellan den 1:a och 7:e i månaden efter programperioden för utbetalning samma månad.',
      'Följ ärendet på Mina sidor. Utbetalning sker vanligtvis den 26:e om ansökan kommit in i tid.'
    ];
    const section = document.createElement('section');
    section.id = 'activitySupportHowTo';
    section.style.cssText = 'margin-top:24px;padding:20px;border:1px solid var(--bo-border,#e7e1f1);border-radius:16px;background:var(--bo-card,#fff)';
    const heading = document.createElement('h3');
    const intro = document.createElement('p');
    const list = document.createElement('ol');
    list.style.cssText = 'padding-left:22px;display:grid;gap:12px';
    const items = steps.map(() => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.style.cssText = 'display:flex;gap:10px;align-items:flex-start;cursor:pointer';
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.style.cssText = 'margin-top:4px;flex:0 0 auto';
      const text = document.createElement('span');
      label.append(check, text);
      li.append(label);
      list.append(li);
      return { check, text };
    });
    const checklistTitle = document.createElement('h4');
    const warning = document.createElement('p');
    warning.style.cssText = 'padding:12px;border-left:4px solid #d69a32;background:var(--bo-surface,#fff);border-radius:8px';
    const links = document.createElement('div');
    links.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;margin-top:14px';
    const official = document.createElement('a');
    official.href = 'https://www.forsakringskassan.se/privatperson/arbetssokande/aktivitetsstod-eller-utvecklingsersattning-nar-du-deltar-i-arbetsformedlingens-program';
    official.target = '_blank'; official.rel = 'noopener noreferrer';
    const apply = document.createElement('a');
    apply.href = 'https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/e-tjanster-blanketter-och-berakningsverktyg';
    apply.target = '_blank'; apply.rel = 'noopener noreferrer';
    official.style.fontWeight = '700'; apply.style.fontWeight = '700';
    links.append(official, apply);
    section.append(heading, intro, list, checklistTitle, warning, links);
    root.append(section);
    section._renderHowTo = () => {
      const t = guideCopy[language?.value] || guideCopy.sv;
      heading.textContent = t.title; intro.textContent = t.intro;
      items.forEach((item, i) => { item.text.textContent = t.steps[i]; });
      checklistTitle.textContent = t.checklist;
      warning.textContent = t.warning;
      official.textContent = t.official; apply.textContent = t.apply;
    };
    section._renderHowTo();
  }

  if (!root._officialGuideLanguageHandler) {
    root._officialGuideLanguageHandler = true;
    language?.addEventListener('change', () => {
      root.querySelector('#officialActivityVideo')?._renderActivity?.();
      root.querySelector('#officialFkVideoLibrary')?._renderLibrary?.();
      root.querySelector('#activitySupportHowTo')?._renderHowTo?.();
    });
  }
})();
