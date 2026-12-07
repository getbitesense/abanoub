/* =========================================================================
   دراسات الحالة / Case studies
   -------------------------------------------------------------------------
   كل دراسة بتتكتب هنا. القسم مش بيظهر على الموقع غير لما تكون فيه دراسة
   واحدة على الأقل published: true ومكتوبة بمحتوى حقيقي.
   A case study shows on the site only when it is published: true and has
   real content. Nothing is written for him: the slots stay empty until he
   supplies the material. Never add results, numbers or clients that are not
   backed by something he can show.

   شكل الدراسة / one case:
   {
     id:    'dr-marina',
     published: false,                    // true يخليها تظهر
     client: 'Dr. Marina',                // الاسم زي ما هو
     kind:   { ar: 'شغل مع عميل', en: 'Client work' },
     summary:{ ar: '', en: '' },          // سطر واحد: المشروع كان إيه
     cover:  'assets/work/file.webp',     // صورة الغلاف (اختياري)
     overview:   { ar: '', en: '' },
     challenge:  { ar: '', en: '' },
     research:   { ar: '', en: '' },      // بحث وإنسايتس
     strategy:   { ar: '', en: '' },      // الاستراتيجية الإبداعية
     execution:  { ar: '', en: '' },
     deliverables: { ar: '', en: '' },
     results:    { ar: '', en: '' },      // بس لو فيه دليل. سيبها فاضية لو مفيش
     proof:  ''                           // لينك أو ملف بيثبت النتايج
   }
   ========================================================================= */

window.CASES = [
  {
    id: 'dr-marina',
    published: false,
    client: 'Dr. Marina',
    kind: { ar: 'شغل مع عميل', en: 'Client work' },
    summary: { ar: '', en: '' },
    cover: '',
    overview: { ar: '', en: '' },
    challenge: { ar: '', en: '' },
    research: { ar: '', en: '' },
    strategy: { ar: '', en: '' },
    execution: { ar: '', en: '' },
    deliverables: { ar: '', en: '' },
    results: { ar: '', en: '' },
    proof: ''
  },
  {
    id: 'techcave',
    published: false,
    client: 'TechCave',
    kind: { ar: 'كونسبت واستراتيجية', en: 'Concept and strategy' },
    summary: { ar: '', en: '' },
    cover: '',
    overview: { ar: '', en: '' },
    challenge: { ar: '', en: '' },
    research: { ar: '', en: '' },
    strategy: { ar: '', en: '' },
    execution: { ar: '', en: '' },
    deliverables: { ar: '', en: '' },
    results: { ar: '', en: '' },
    proof: ''
  },
  {
    id: 'nojomna',
    published: false,
    client: 'Nojomna',
    kind: { ar: 'شغل مع عميل', en: 'Client work' },
    summary: { ar: '', en: '' },
    cover: '',
    overview: { ar: '', en: '' },
    challenge: { ar: '', en: '' },
    research: { ar: '', en: '' },
    strategy: { ar: '', en: '' },
    execution: { ar: '', en: '' },
    deliverables: { ar: '', en: '' },
    results: { ar: '', en: '' },
    proof: ''
  },
  {
    id: 'presentations',
    published: false,
    client: 'Corporate presentations',
    kind: { ar: 'شغل مع عملاء', en: 'Client work' },
    summary: { ar: '', en: '' },
    cover: '',
    overview: { ar: '', en: '' },
    challenge: { ar: '', en: '' },
    research: { ar: '', en: '' },
    strategy: { ar: '', en: '' },
    execution: { ar: '', en: '' },
    deliverables: { ar: '', en: '' },
    results: { ar: '', en: '' },
    proof: ''
  }
];
