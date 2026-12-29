(() => {
  'use strict';
  const root = document.getElementById('videoCenter');
  const language = document.getElementById('language');
  if (!root || root.querySelector('#officialActivityVideo')) return;

  const copy = {
    sv: { title: 'Riktig instruktionsfilm från Arbetsförmedlingen', note: 'Se myndighetens film om hur du fyller i och skickar aktivitetsrapporten. Filmen är på svenska. Baghera One skickar inte in rapporten åt dig.', source: 'Källa: Arbetsförmedlingen', link: 'Öppna filmen hos Arbetsförmedlingen' },
    en: { title: 'Official instruction video from Arbetsförmedlingen', note: 'Watch the agency’s video about completing and submitting an activity report. The video is in Swedish. Baghera One does not submit the report for you.', source: 'Source: Arbetsförmedlingen', link: 'Open the video on Arbetsförmedlingen' },
    fa: { title: 'ویدیوی آموزشی رسمی اداره کاریابی سوئد', note: 'ویدیوی رسمی درباره تکمیل و ارسال گزارش فعالیت را ببینید. ویدیو به زبان سوئدی است. Baghera One گزارش را به جای شما ارسال نمی‌کند.', source: 'منبع: Arbetsförmedlingen', link: 'باز کردن ویدیو در سایت اداره کاریابی' },
    ar: { title: 'فيديو إرشادي رسمي من Arbetsförmedlingen', note: 'شاهد فيديو الجهة الرسمية حول تعبئة تقرير النشاط وإرساله. الفيديو باللغة السويدية. لا يرسل Baghera One التقرير نيابةً عنك.', source: 'المصدر: Arbetsförmedlingen', link: 'افتح الفيديو على موقع Arbetsförmedlingen' },
    so: { title: 'Muuqaal rasmi ah oo ka socda Arbetsförmedlingen', note: 'Daawo muuqaalka rasmiga ah ee ku saabsan buuxinta iyo dirista warbixinta hawlaha. Muuqaalku waa af Iswiidhish. Baghera One adiga kuuma diro warbixinta.', source: 'Isha: Arbetsförmedlingen', link: 'Ka fur muuqaalka Arbetsförmedlingen' },
    tr: { title: 'Arbetsförmedlingen’den resmî eğitim videosu', note: 'Faaliyet raporunu doldurma ve gönderme hakkındaki resmî videoyu izleyin. Video İsveççedir. Baghera One raporu sizin adınıza göndermez.', source: 'Kaynak: Arbetsförmedlingen', link: 'Videoyu Arbetsförmedlingen’de aç' }
  };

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

  function render() {
    const t = copy[language?.value] || copy.sv;
    heading.textContent = t.title;
    note.textContent = t.note;
    source.textContent = t.source;
    link.textContent = t.link;
  }
  language?.addEventListener('change', render);
  render();
})();
