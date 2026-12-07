/* =========================================================================
   ملف الشغل / Work items
   -------------------------------------------------------------------------
   كل حاجة في قسم "مختارات" بتتكتب هنا. عشان تضيف شغل حقيقي:
   1) حطّ الصورة في assets/work/ (مقاس 1600x1100 أو قريب منه، .webp)
   2) زوّد عنصر جديد في أول اللستة بنفس الشكل اللي تحت
   To add a piece: drop the image in assets/work/ and add one object at the
   top of the list below.

   شكل العنصر / one entry:
   {
     art:   'identity' | 'video' | 'web' | 'script'   // رسم بديل لو مفيش صورة
     image: 'assets/work/file.webp',                  // صورة الشغل (سيبها '' لو في فيديو)
     video: '',                                       // 'assets/work/clip.mp4' بدل الصورة
     href:  '',                                       // لينك الشغل، أو '' لو مفيش
     chip:  'Post' أو { ar: 'بوست', en: 'Post' },      // الشيب الصغير على الصورة
     skill: '',                                       // 'ai-ugc' يضيف شارة مهارة تحت الصورة
     cat:   'social' | 'video' | 'design' | 'presentation' | 'strategy',
     notes: { objective: '', concept: '', execution: '', deliverables: '' }, // اختياري: بيظهر في صفحة الشغل
     tag:   { ar: '...', en: '...' },
     title: { ar: '...', en: '...' },
     desc:  { ar: '...', en: '...' }
   }
   ========================================================================= */

window.WORK_ITEMS = [
  {
    "group": "design",
    "art": "identity",
    "image": "",
    "anim": "email",
    "chip": {
      "ar": "موشن",
      "en": "Motion"
    },
    "tag": {
      "ar": "هوية شخصية",
      "en": "Personal identity"
    },
    "cat": "design",
    "title": {
      "ar": "إيميل متحرك — من الصورة للوجو",
      "en": "Animated email — photo to logo"
    },
    "desc": {
      "ar": "إيميل متحرك: صورتك الأول، وبعدها اللوجو، في حركة واحدة بتعيد نفسها كل ٦.٥ ثانية، معمولة بـ CSS على الموقع من غير أي ملف GIF. الحاجة اللي بتفضل في آخر كل إيميل بتبقى أول حاجة الناس تفتكرها.",
      "en": "An animated signature: your photo first, then the logo, in one motion that repeats every 6.5 seconds. Built in CSS on this site, with no GIF file. The thing that sits at the end of every email is often the thing people remember."
    }
  },
  {
    "group": "design",
    "art": "script",
    "image": "assets/work/noore-brand-concept.webp",
    "video": "",
    "href": "",
    "wide": true,
    "chip": {
      "ar": "كونسبت",
      "en": "Concept"
    },
    "cat": "strategy",
    "tag": {
      "ar": "بناء أفكار براند",
      "en": "Brand ideation"
    },
    "title": {
      "ar": "كونسبت براند - Noore",
      "en": "Brand concept - Noore"
    },
    "desc": {
      "ar": "بورد فكرة براند لماركة ملابس، تلات اتجاهات إبداعية جانب بعض: كل اتجاه بعنوانه، تلات فريمات ستوري بورد بالتوقيتات، وهوك وسطر طريقة تصوير وهدف، مع اسكتشات وماركات للوجو.",
      "en": "A brand idea board for a fashion label, three creative directions side by side: each with its own title, three storyboard frames with timecodes, a hook, a shooting approach and a goal, plus sketches and logo marks."
    },
    "board": {
      "note": {
        "ar": "بورد الهوية: اللوجو، الألوان، الخطوط، والتطبيقات. الألوان متاخدة بالعين من التصميم نفسه، والنسبة جنب كل لون هي مساحته في البورد، والخطوط معروضة زي ما هي مرسومة في الشغل مش بأسماء.",
        "en": "The identity board: logo, colour, type and applications. Colours are sampled directly from the artwork, each percentage is that colour's share of the board, and the typefaces are shown as rendered in the work rather than named."
      },
      "lockup": "assets/work/noore-board/lockup.webp",
      "lockupCap": { "ar": "اللوجو والتاجلاين", "en": "Logo lockup" },
      "latin": "assets/work/noore-board/type-latin.webp",
      "latinCap": { "ar": "الخط اللاتيني — زي ما هو في الشغل", "en": "Latin display — as rendered" },
      "arabic": "assets/work/noore-board/type-arabic.webp",
      "arabicCap": { "ar": "الخط العربي — زي ما هو في الشغل", "en": "Arabic — as rendered" },
      "paletteCap": { "ar": "الألوان — عينات من البورد", "en": "Colours — sampled from the board" },
      "palette": [
        { "hex": "#EBE2D6", "pct": "29%" },
        { "hex": "#090705", "pct": "26%" },
        { "hex": "#443222", "pct": "13%" },
        { "hex": "#6D5843", "pct": "9%" },
        { "hex": "#9A8268", "pct": "8%" },
        { "hex": "#D6BEA1", "pct": "7%" }
      ],
      "appsCap": { "ar": "التطبيقات — من الشغل الأصلي", "en": "Applications — from the original work" },
      "apps": [
        { "img": "assets/work/noore-board/dir-1.webp", "label": { "ar": "الاتجاه الأول", "en": "Direction 01" } },
        { "img": "assets/work/noore-board/dir-2.webp", "label": { "ar": "الاتجاه التاني", "en": "Direction 02" } },
        { "img": "assets/work/noore-board/dir-3.webp", "label": { "ar": "الاتجاه التالت", "en": "Direction 03" } }
      ]
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/pizza-offer-ad.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان بيتزا - اشتري واحدة وخد التانية",
      "en": "Pizza ad - buy one get one free"
    },
    "desc": {
      "ar": "إعلان عرض بيتزا على خلفية برتقالية دافئة: هيدلاين BUY 1 GET FREE PIZZA وتحته ENJOY، وبيتزا بيبروني على لوح خشب في النص. لوجو Pizza (Fresh and Tasty / Classic Recipes) فوق وفي الركن الشمال تحت، وشارة LIMITED OFFER بساعة في الركن اليمين تحت.",
      "en": "A pizza offer ad on a warm orange background: the BUY 1 GET FREE PIZZA headline with ENJOY under it, and a pepperoni pizza on a wooden board in the middle. The round Pizza logo (Fresh and Tasty / Classic Recipes) sits at the top and in the bottom-left corner, with a LIMITED OFFER badge and clock in the bottom-right."
    }
  },
  {
    "group": "design",
    "art": "identity",
    "image": "assets/work/tabba3-wordmark.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "شعار",
      "en": "Logo"
    },
    "cat": "design",
    "tag": {
      "ar": "هوية بصرية",
      "en": "Visual identity"
    },
    "title": {
      "ar": "TABBA3 - شعار طباعي",
      "en": "TABBA3 - typographic wordmark"
    },
    "desc": {
      "ar": "شعار حروفي لـ TABBA3 على قصاصات ورق ممزق: حروف نبيتي وذهبي، نقطة حبر أزرق جوه حرف الـ A، وختمين عربيين في الأركان، حواليهم أدوات طباعة: ماكينة حروف ومكبس ورق وعلبة حبر وقلم، وقطرات حبر نبيتي وذهبي وأزرق.",
      "en": "A typographic wordmark for TABBA3 built on torn paper strips: oxblood and gold letterforms, a blue ink blot inside the A, and two Arabic seals in the corners, surrounded by letterpress and typewriter props and oxblood, gold and blue ink drips."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/polyproject-services-ad.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان بولي بروجكت - قائمة الخدمات",
      "en": "PolyProject ad - services list"
    },
    "desc": {
      "ar": "إعلان أحمر وأبيض لبولي بروجكت: هيدلاين «محتاج شريك علشان مشروعك يكبر؟»، وتحته «بدل ما تروح لعشر مكاتب، احنا عندك كل حاجة تحت سقف واحد»، وقائمة خدمات (مواقع إلكترونية، كاميرات مراقبة، تقارير مالية وسنوية، إدارة رواتب الموظفين، شبكات وبرمجة)، وصورة فريق جوه شكل سداسي، واللينك polyproject-kw.com ورقم 95552902.",
      "en": "A red and white PolyProject ad: the headline \"محتاج شريك علشان مشروعك يكبر؟\" with a line about not needing ten offices because everything sits under one roof, a services list (websites, CCTV, financial and annual reports, payroll, networks and programming), a team photo inside a hexagon, plus polyproject-kw.com and 95552902."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/nancy-clinic-set.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "مجموعة",
      "en": "Set"
    },
    "cat": "social",
    "tag": {
      "ar": "تصاميم سوشيال",
      "en": "Social designs"
    },
    "title": {
      "ar": "عيادة نانسي - مجموعة تصاميم",
      "en": "Nancy Clinic - social design set"
    },
    "desc": {
      "ar": "مجموعة تصاميم لعيادة نانسي في تلات لوحات: لوحة تعريف بصورة الطبيبة وخلفية صفراء واسم العيادة ومواعيد العمل من ٩ ص إلى ٦ م من السبت إلى الأربعاء، لوحة تواصل بكارت مشمشي فيه الهاندل والإيميل والعنوان، ولوحة آراء عملاء بتقييمين وعلامة AB.",
      "en": "A three-panel social set for Nancy Clinic: an intro panel with the doctor photo, a yellow shape, the clinic name and hours (9 am to 6 pm, Saturday to Wednesday); a contact panel on a peach card with the handle, the email and the address; and a testimonials panel with two quotes and the AB mark."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/social-design-set-v2.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "مجموعة",
      "en": "Set"
    },
    "cat": "social",
    "tag": {
      "ar": "تصاميم سوشيال",
      "en": "Social designs"
    },
    "title": {
      "ar": "مجموعة تصاميم سوشيال",
      "en": "Social design set"
    },
    "desc": {
      "ar": "لوحة فيها تسع تصاميم سوشيال مع بعض: كارت مندوب عقاري، كارت عيادة أسنان بالمراجعات، إعلان دونتس، بوست نجومنا، عرض بيتزا ١+١، إعلان مجوهرات، إعلان تنظيف أسنان، صفحة كاروسيل تغذية، وكارت فيديو.",
      "en": "A board of nine social designs together: a real estate agent card, a dental clinic card with patient reviews, the donut ad, the Nojomna post, a pizza buy-one-get-one offer, the jewellery ad, the dental cleaning ad, a nutrition carousel page and a video card."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/dental-cleaning-ad.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان تنظيف أسنان",
      "en": "Dental cleaning ad"
    },
    "desc": {
      "ar": "إعلان تنظيف جير لمركز أسنان: تقسيم نص وصورة، الشمال فيه اللوجو والهيدلاين بتنظيف الجير بـ ١٥٠ جنية لحامل الإعلان، بادج كشف مجانًا، وبلوك CONTACT US برقم التليفون والموقع، واليمين كلوز-أب لمريض على الكرسي.",
      "en": "A dental cleaning ad: a split between type and picture, the left side carrying the centre logo and the headline offering cleaning for 150 EGP to the ad carrier, a free check-up badge and a CONTACT US block with phone and site, the right side a close-up of a patient in the chair."
    }
  },
  {
    "group": "design",
    "art": "web",
    "image": "assets/work/deck-nojomn.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "بريزنتيشن",
      "en": "Deck"
    },
    "cat": "presentation",
    "tag": {
      "ar": "تصميم بريزنتيشن",
      "en": "Presentation design"
    },
    "title": {
      "ar": "بريزنتيشن - خطة تسويق",
      "en": "Presentation - marketing plan"
    },
    "desc": {
      "ar": "بريزنتيشن خطة تسويق من ٩ سلايدات: غلاف أسود بهوية العلامة، أجندة، أهداف الحملة، خطة أسبوعية على ٤ أسابيع، مؤشرات أداء شهرية، وسلايد ختامي.",
      "en": "A nine-slide marketing plan deck: a black branded cover, agenda, campaign goals, a four-week weekly plan, monthly performance figures, and a closing slide."
    }
  },
  {
    "group": "design",
    "art": "web",
    "image": "assets/work/deck-content-ideas.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "بريزنتيشن",
      "en": "Deck"
    },
    "cat": "presentation",
    "tag": {
      "ar": "سلايدات محتوى",
      "en": "Content slides"
    },
    "title": {
      "ar": "بريزنتيشن - أفكار محتوى",
      "en": "Presentation - content ideas"
    },
    "desc": {
      "ar": "ديك من ١٠ سلايدات على شكل كاروسيل: كل صفحة فكرة محتوى صحّي (فيديوهات، أكل، هرمونات، قهوة، مناعة) بنفس الألوان والخطوط، وغلاف أزرق بعنوان VIDEOS FOR CONTENT.",
      "en": "A ten-page deck built as a carousel: one health content idea per page (videos, food, hormones, coffee, immunity) in one colour and type system, opening on a blue VIDEOS FOR CONTENT cover."
    }
  },
  {
    "group": "design",
    "art": "identity",
    "image": "assets/work/ghanem-logo-2.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "شعار",
      "en": "Logo"
    },
    "cat": "design",
    "tag": {
      "ar": "هوية بصرية",
      "en": "Brand identity"
    },
    "title": {
      "ar": "شعار مركز أسنان",
      "en": "Dental centre logo"
    },
    "desc": {
      "ar": "شعار لمركز أسنان: ضرس متحدد بخط أزرق، مع خط أخضر رفيع داخل الجذر وشرايط خضراء متدرجة على الجانب، والاسم Ghanem Dental Center بخط أزرق تحته، على خلفية رمادية فاتحة.",
      "en": "A dental centre logo: a tooth outlined in blue with a thin green line running into the root and tapered green bars on its side, the name Ghanem Dental Center set in blue beneath it on a light grey background."
    }
  },
  {
    "group": "design",
    "art": "identity",
    "image": "assets/work/funzy-logo-suite-2.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "شعار",
      "en": "Logo"
    },
    "cat": "design",
    "tag": {
      "ar": "هوية بصرية",
      "en": "Brand identity"
    },
    "title": {
      "ar": "شعار FUNZY - علامة أطفال",
      "en": "FUNZY logo - kids brand"
    },
    "desc": {
      "ar": "تلات نسخ من نفس الشعار لعلامة أطفال: كلمة FUNZY بحروف تلاتية الأبعاد كل حرف بلونه، وكل نسخة معاها شخصية كرتونية مختلفة (طفل ناطط على ترامبولين، طفل ماسك بالونات، وكائن صغير طاير بطيّارة ورقي)، ومونوجرام AB في دايرة سودا في الركن.",
      "en": "Three lockups of the same kids-brand mark: FUNZY in fat 3D letters, one colour per letter, each version with a different cartoon character (a kid bouncing on a trampoline, a kid holding balloons, a small creature flying a paper plane), with the AB monogram in a black circle in the corner."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/jew-bracelet-v3.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان مجوهرات - أسورة",
      "en": "Jewellery ad - bracelet"
    },
    "desc": {
      "ar": "بوست إعلان لمجوهرات: أسورة ذهب وردي متصوّرة جوّه فريم أبيض مدوّر، على خلفية رمادية دافية، مع هيدلاين NEW ARRIVAL وسطر WE HAVE SPECIAL THE LATEST MODELS.",
      "en": "A jewellery post: a rose-gold bracelet inside a rounded white frame on a warm grey background, with a NEW ARRIVAL headline and the line WE HAVE SPECIAL THE LATEST MODELS."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/jew-necklace-v3.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان مجوهرات - سلسلة",
      "en": "Jewellery ad - necklace"
    },
    "desc": {
      "ar": "بوست تاني من نفس الحملة: موديل ببروفايل لابسة سلسلة ذهب تقيلة جوّه فريم أبيض، بنفس معالجة الهيدلاين NEW ARRIVAL ونفس الخلفية الهادية.",
      "en": "A second post from the same campaign: a model in profile wearing a chunky gold necklace in a white frame, with the same NEW ARRIVAL treatment and the same quiet backdrop."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/bamboline-donuts-pink.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان دونتس - وردي",
      "en": "Donut ad - pink"
    },
    "desc": {
      "ar": "إعلان لدونتس على خلفية وردي بأشعة: أربع دونتس بالسبرينكلز، هيدلاين عربي كبير، وTRY OUR NEW ITEMS بخط الإيد، وكارت تواصل في الركن.",
      "en": "A donut ad on a pink sunburst: four sprinkled donuts, a big Arabic headline, hand-lettered TRY OUR NEW ITEMS, and a contact card in the corner."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/bamboline-donuts-globe.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان دونتس - كرة أرضية",
      "en": "Donut ad - globe"
    },
    "desc": {
      "ar": "بوست تاني لنفس البراند: دونتس شوكولاتة على ستاند نحاسي بشكل الكرة الأرضية، بخلفية بيج هادية، وكلام على شكل قوس حوالين الدونتس.",
      "en": "A second post for the same brand: a chocolate donut styled as a globe on a brass stand against a soft beige backdrop, with curved type wrapping around it."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/nojomna-post.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "بوست",
      "en": "Post"
    },
    "cat": "social",
    "tag": {
      "ar": "هوية وإعلان",
      "en": "Identity + ad"
    },
    "title": {
      "ar": "بوست نجومنا",
      "en": "Nojomna post"
    },
    "desc": {
      "ar": "بوست لمنظّم مناسبات: بالونات عليها علم السعودية، سكاي لاين أخضر، وتلات شخصيات بالزي السعودي رافعين سيوف ذهبية، مع هيدلاين Nojomna ونجومنا.",
      "en": "An event-organiser post: balloons carrying the Saudi flag, a green city skyline, and three figures in Saudi dress holding golden swords, with the Nojomna wordmark."
    }
  },
  {
    "group": "video",
    "art": "video",
    "image": "assets/work/video-content-design.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "تصميم محتوى",
      "en": "Content design"
    },
    "skill": "ai-ugc",
    "cat": "video",
    "tag": {
      "ar": "فيديو ومحتوى",
      "en": "Video + content"
    },
    "title": {
      "ar": "جرافيك فيديو ومحتوى",
      "en": "Video and content graphic"
    },
    "desc": {
      "ar": "جرافيك عن صناعة المحتوى: فريم REC، شريط فيلم بزرار تشغيل، كلابر بورد بـ LOADING، وموبايل عليه أيقونات إنستجرام وتيك توك وفيسبوك، وإيدين على لابتوب بأيقونات 3D.",
      "en": "A content-making graphic: a REC frame, a film strip with a play button, a clapperboard on LOADING, a phone with the Instagram, TikTok and Facebook icons, and hands on a laptop with 3D social icons."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/polyproject-ad.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "إعلان",
      "en": "Ad"
    },
    "cat": "social",
    "tag": {
      "ar": "إعلان سوشيال",
      "en": "Social ad"
    },
    "title": {
      "ar": "إعلان بولي بروجكت",
      "en": "PolyProject ad"
    },
    "desc": {
      "ar": "إعلان لخدمات تصميم المواقع: صورة مكتب ومونيتورز بمعالجة أحمر مزدوج، هيدلاين أبيض كبير، وزرار Call Now مع رقم الكويت. الكلام العربي في التصميم زي ما هو.",
      "en": "An advert for web design services: a desk-and-monitors photo in red duotone, a big white headline, and a Call Now button with the Kuwait number. The Arabic copy is kept as designed."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/christmas-post-white.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "بوست",
      "en": "Post"
    },
    "cat": "social",
    "tag": {
      "ar": "بوست سوشيال",
      "en": "Social post"
    },
    "title": {
      "ar": "بوست كريسماس، أبيض",
      "en": "Christmas post, white"
    },
    "desc": {
      "ar": "بوست لديكور كريسماس: السناومان المضاء، مونوجرام AB وراه، وهيدلاين بسيريف أحمر. تصميم البوست كامل.",
      "en": "A Christmas decor post: the lit snowman, the AB monogram behind it, and the headline in red serif. The whole post design."
    }
  },
  {
    "group": "social",
    "art": "identity",
    "image": "assets/work/christmas-post-gold.webp",
    "video": "",
    "href": "",
    "chip": {
      "ar": "قالب",
      "en": "Template"
    },
    "cat": "social",
    "tag": {
      "ar": "بوست سوشيال",
      "en": "Social post"
    },
    "title": {
      "ar": "بوست كريسماس، دهبي",
      "en": "Christmas post, gold"
    },
    "desc": {
      "ar": "نفس الفكرة في مشهد داخلي دهبي، مع بادج وزر فاضيين بيتغيروا لكل عميل. قالب بوست جاهز.",
      "en": "The same idea staged in a gold interior, with a blank badge and button that change per client. A reusable post template."
    }
  },
  {
    "group": "design",
    "art": "identity",
    "image": "assets/work/ab-identity-cover.webp",
    "video": "",
    "href": "",
    "chip": "#C80000",
    "cat": "design",
    "tag": {
      "ar": "هوية بصرية",
      "en": "Visual identity"
    },
    "title": {
      "ar": "هوية AB",
      "en": "The AB identity"
    },
    "desc": {
      "ar": "اللوجو، الأحمر، ونظام الخطوط اللي شايفه على الموقع ده. الهوية كلها من الصفر.",
      "en": "The logo, the red, and the type system you are looking at right now. Built from scratch."
    }
  },
  {
    "group": "web",
    "art": "web",
    "image": "assets/work/bitesense-site-cover.webp",
    "video": "",
    "href": "https://getbitesense.github.io/",
    "chip": {
      "ar": "موقع",
      "en": "Site"
    },
    "cat": "web",
    "tag": {
      "ar": "ويب",
      "en": "Web"
    },
    "title": {
      "ar": "موقع BiteSense",
      "en": "The BiteSense site"
    },
    "desc": {
      "ar": "موقع BiteSense: تتبع صيام مع حاسبة BMI.",
      "en": "The BiteSense site: a fasting tracker with a BMI calculator."
    }
  }
];
