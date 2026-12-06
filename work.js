/* =========================================================================
   ملف الشغل / Work items
   -------------------------------------------------------------------------
   كل حاجة في قسم "مختارات" بتتكتب هنا. عشان تضيف شغل حقيقي:
   1) حطّ الملف في assets/work/ (صورة .jpg/.webp أو فيديو .mp4)
   2) زوّد عنصر جديد في اللستة تحت بنفس الشكل
   3) image أو video بياخدوا الأولوية على art
   To add real work: drop the file in assets/work/, then add an item below.
   `image` or `video` overrides the built-in `art` placeholder.
   ========================================================================= */

window.WORK_ITEMS = [
  {
    art: 'identity',
    image: '',
    video: '',
    href: '',
    chip: '#C80000',
    tag: { ar: 'هوية بصرية', en: 'Visual identity' },
    title: { ar: 'هوية AB', en: 'The AB identity' },
    desc: {
      ar: 'اللوجو، الأحمر، ونظام الخطوط اللي شايفه على الموقع ده. الهوية كلها من الصفر.',
      en: 'The logo, the red, and the type system you are looking at right now. Built from scratch.'
    }
  },
  {
    art: 'video',
    image: '',
    video: '',
    href: '',
    chip: '00:38',
    tag: { ar: 'فيديو', en: 'Video' },
    title: { ar: 'ريل تعريفي', en: 'Intro reel' },
    desc: {
      ar: 'فيديو تعريفي قصير، عربي وإنجليزي، بكابشن وكروت متحركة ومونتاج على الإيقاع.',
      en: 'A short intro video, Arabic and English, with captions, animated cards and a cut on the beat.'
    }
  },
  {
    art: 'web',
    image: '',
    video: '',
    href: '',
    chip: '',
    tag: { ar: 'ويب', en: 'Web' },
    title: { ar: 'أداة تفاعلية', en: 'Interactive tool' },
    desc: {
      ar: 'موقع فيه حاسبة BMI لكل الأعمار، مبنية من الصفر على معادلات CDC.',
      en: 'A site with a BMI calculator for every age, built from scratch on the CDC equations.'
    }
  },
  {
    art: 'script',
    image: '',
    video: '',
    href: '',
    chip: { ar: 'هوك + سكريبت', en: 'Hook + script' },
    tag: { ar: 'سكريبت', en: 'Script' },
    title: { ar: 'إعلان خدمات', en: 'Services ad' },
    desc: {
      ar: 'سكريبت وإعلان فيديو من الفكرة للهوك للمونتاج النهائي.',
      en: 'Script and video ad, from the idea to the hook to the final cut.'
    }
  }
];
