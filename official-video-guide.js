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
      sv: { title: 'Filmer från Försäkringskassan', intro: 'Här hittar du filmer som Försäkringskassan själv publicerar. Välj ämnet som passar din situation. Filmerna öppnas på myndighetens webbplats.', source: 'Officiella filmer och information från Försäkringskassan', open: 'Se filmen och läs mer', duration: 'Längd' },
      en: { title: 'Videos from Försäkringskassan', intro: 'These videos are published by the Swedish Social Insurance Agency. Choose the topic that matches your situation. Videos open on the agency’s website.', source: 'Official videos and information from Försäkringskassan', open: 'Watch the video and read more', duration: 'Length' },
      fa: { title: 'ویدیوهای اداره بیمه اجتماعی سوئد', intro: 'این ویدیوها توسط Försäkringskassan منتشر شده‌اند. موضوع مناسب شرایط خود را انتخاب کنید. ویدیوها در وب‌سایت رسمی باز می‌شوند.', source: 'ویدیوها و اطلاعات رسمی Försäkringskassan', open: 'تماشای ویدیو و اطلاعات بیشتر', duration: 'مدت' },
      ar: { title: 'مقاطع فيديو من Försäkringskassan', intro: 'تنشر Försäkringskassan هذه المقاطع الرسمية. اختر الموضوع الذي يناسب وضعك. ستُفتح المقاطع على موقع الجهة الرسمي.', source: 'مقاطع ومعلومات رسمية من Försäkringskassan', open: 'شاهد الفيديو واقرأ المزيد', duration: 'المدة' },
      so: { title: 'Fiidiyowyada Försäkringskassan', intro: 'Fiidiyowyadan waxaa si rasmi ah u daabacday Försäkringskassan. Dooro mawduuca ku habboon xaaladdaada. Fiidiyowyadu waxay ka furmayaan bogga hay’adda.', source: 'Fiidiyowyo iyo macluumaad rasmi ah oo ka socda Försäkringskassan', open: 'Daawo fiidiyowga oo akhri faahfaahinta', duration: 'Muddada' },
      tr: { title: 'Försäkringskassan videoları', intro: 'Bu videolar İsveç Sosyal Sigorta Kurumu tarafından yayımlanmıştır. Durumunuza uygun konuyu seçin. Videolar kurumun resmî internet sitesinde açılır.', source: 'Försäkringskassan’dan resmî videolar ve bilgiler', open: 'Videoyu izle ve daha fazlasını oku', duration: 'Süre' }
    };
    const videos = [
      { title: 'Föräldrapenning och VAB för arbetssökande', duration: '3 min', url: 'https://www.forsakringskassan.se/privatperson/arbetssokande/om-du-ar-arbetssokande-och-har-barn', desc: 'Föräldrapenning, VAB och hur du skyddar din SGI när du är arbetssökande.' },
      { title: 'Bostadsbidrag till unga (under 29 år)', duration: '15 min', url: 'https://www.forsakringskassan.se/privatperson/arbetssokande/bostadsbidrag/bostadsbidrag-till-unga-under-29-ar', desc: 'Information om vem som kan ha rätt till bostadsbidrag och hur det fungerar.' },
      { title: 'Om du behöver betala tillbaka bostadsbidrag', duration: '2 min', url: 'https://www.forsakringskassan.se/privatperson/familj-och-barn/bostadsbidrag-for-barnfamiljer/betala-tillbaka-bostadsbidrag', desc: 'Vad du behöver göra om du får ett beslut om återbetalning.' }
    ];
    const section = document.createElement('section');
    section.id = 'officialFkVideoLibrary';
    section.style.cssText = 'margin-top:24px;padding:20px;border:1px solid var(--bo-border,#e7e1f1);border-radius:16px;background:var(--bo-card,#fff)';
    const heading = document.createElement('h3');
    const intro = document.createElement('p');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;margin-top:16px';
    videos.forEach(video => {
      const card = document.createElement('article');
      card.style.cssText = 'padding:16px;border:1px solid var(--bo-border,#e7e1f1);border-radius:12px;background:var(--bo-surface,#fff)';
      const title = document.createElement('h4');
      title.textContent = video.title;
      title.style.marginTop = '0';
      const desc = document.createElement('p');
      desc.textContent = video.desc;
      const duration = document.createElement('p');
      duration.textContent = '▶ ' + video.duration;
      duration.style.cssText = 'font-size:.9rem;color:var(--bo-muted,#6f6881)';
      const link = document.createElement('a');
      link.href = video.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.cssText = 'font-weight:700;display:inline-block;margin-top:6px';
      card.append(title, desc, duration, link);
      grid.append(card);
      card._openLink = link;
    });
    const source = document.createElement('p');
    source.style.cssText = 'font-size:.9rem;color:var(--bo-muted,#6f6881);margin-top:16px';
    const channel = document.createElement('a');
    channel.href = 'https://www.youtube.com/@Försäkringskassan';
    channel.target = '_blank';
    channel.rel = 'noopener noreferrer';
    channel.textContent = 'Försäkringskassans officiella YouTube-kanal';
    channel.style.fontWeight = '700';
    section.append(heading, intro, grid, source, channel);
    root.append(section);
    section._renderLibrary = () => {
      const t = libraryCopy[language?.value] || libraryCopy.sv;
      heading.textContent = t.title;
      intro.textContent = t.intro;
      source.textContent = t.source;
      Array.from(grid.children).forEach(card => {
        card._openLink.textContent = t.open;
      });
    };
    section._renderLibrary();
  }

  if (!root._officialGuideLanguageHandler) {
    root._officialGuideLanguageHandler = true;
    language?.addEventListener('change', () => {
      root.querySelector('#officialActivityVideo')?._renderActivity?.();
      root.querySelector('#officialFkVideoLibrary')?._renderLibrary?.();
    });
  }
})();
