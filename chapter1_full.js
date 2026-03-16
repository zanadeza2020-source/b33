/**
 * MedTerm – Chapter 1 Full Data
 * مصدر: كتاب Human Anatomy and Physiology – د. لؤي محمد ناصر
 * الفصل الأول: مقدمة في علم التشريح والفسيولوجيا
 */

const CHAPTER1_FULL = {
  id: 1,
  title: "مقدمة في علم التشريح والفسيولوجيا",
  titleEn: "Introduction to Human Anatomy and Physiology",
  icon: "🔬",
  pages: "1 – 10",
  color: "#2a6f97",
  colorLight: "rgba(42,111,151,0.12)",
  description: "مستويات التنظيم الهيكلي، الوضع التشريحي، المصطلحات الاتجاهية، مناطق الجسم، المستويات التشريحية، تجاويف الجسم، التوازن الداخلي",
  author: "د. لؤي محمد ناصر",

  // ============ TERMS WITH PRONUNCIATION ============
  terms: [
    { en: "Anatomy", ar: "علم التشريح", pronunciation: "أناتومي", def: "علم دراسة بنية أعضاء الجسم وعلاقاتها ببعضها" },
    { en: "Physiology", ar: "علم الفسيولوجيا (وظائف الأعضاء)", pronunciation: "فيزيولوجي", def: "علم دراسة وظائف أجزاء الجسم وكيفية عملها" },
    { en: "Gross Anatomy", ar: "التشريح العياني", pronunciation: "غروس أناتومي", def: "دراسة بنية الجسم بالعين المجردة دون مجهر" },
    { en: "Histology", ar: "علم الأنسجة (التشريح المجهري)", pronunciation: "هيستولوجي", def: "دراسة الأنسجة باستخدام المجهر" },
    { en: "Cell", ar: "الخلية", pronunciation: "سيل", def: "أصغر وحدة مستقلة في الحياة" },
    { en: "Tissue", ar: "النسيج", pronunciation: "تيشو", def: "مجموعة من الخلايا المتشابهة تؤدي وظيفة محددة" },
    { en: "Organ", ar: "العضو", pronunciation: "أورغان", def: "مجموعة من نوعين أو أكثر من الأنسجة تعمل معاً لأداء وظيفة" },
    { en: "System", ar: "الجهاز", pronunciation: "سيستم", def: "مجموعة من الأعضاء تعمل معاً لأداء وظيفة رئيسية" },
    { en: "Epithelial tissue", ar: "الأنسجة الطلائية", pronunciation: "إيبيثيليال تيشو", def: "تغطي السطح الخارجي للجسم وتبطّن الأعضاء الداخلية" },
    { en: "Connective tissue", ar: "الأنسجة الضامة", pronunciation: "كونكتيف تيشو", def: "تربط وتدعم معظم أجزاء الجسم" },
    { en: "Muscle tissue", ar: "نسيج عضلي", pronunciation: "ماسل تيشو", def: "ينتج الحركة من خلال قدرته على الانقباض" },
    { en: "Nerve tissue", ar: "نسيج عصبي", pronunciation: "نيرف تيشو", def: "يستجيب للمحفزات وينقل النبضات العصبية" },
    { en: "Superior (Cranial)", ar: "علوي (قحفي)", pronunciation: "سوبيريور", def: "باتجاه الرأس / أعلى الجسم" },
    { en: "Inferior (Caudal)", ar: "سفلي (ذيلي)", pronunciation: "إنفيريور", def: "بعيداً عن الرأس / أسفل الجسم" },
    { en: "Anterior (Ventral)", ar: "أمامي (بطني)", pronunciation: "أنتيريور", def: "باتجاه مقدمة الجسم" },
    { en: "Posterior (Dorsal)", ar: "خلفي (ظهري)", pronunciation: "بوستيريور", def: "باتجاه خلف الجسم" },
    { en: "Medial", ar: "وسطي", pronunciation: "ميديال", def: "باتجاه خط منتصف الجسم" },
    { en: "Lateral", ar: "جانبي", pronunciation: "لاتيرال", def: "بعيداً عن خط منتصف الجسم" },
    { en: "Proximal", ar: "قريب (أقرب للجذع)", pronunciation: "بروكسيمال", def: "أقرب إلى نقطة الأصل أو اتصال الطرف بالجذع" },
    { en: "Distal", ar: "بعيد (أبعد عن الجذع)", pronunciation: "ديستال", def: "أبعد عن نقطة الأصل" },
    { en: "Superficial (External)", ar: "سطحي (خارجي)", pronunciation: "سوبرفيشال", def: "باتجاه سطح الجسم أو عليه" },
    { en: "Deep (Internal)", ar: "عميق (داخلي)", pronunciation: "ديب", def: "بعيداً عن سطح الجسم" },
    { en: "Sagittal plane", ar: "المستوى السهمي", pronunciation: "ساجيتال بلين", def: "يقسم الجسم إلى نصفين أيمن وأيسر" },
    { en: "Frontal (Coronal) plane", ar: "المستوى الأمامي (التاجي)", pronunciation: "فرونتال بلين", def: "يقسم الجسم إلى قسمين أمامي وخلفي" },
    { en: "Transverse plane", ar: "المستوى العرضي", pronunciation: "ترانسفيرس بلين", def: "يقسم الجسم إلى قسمين علوي وسفلي" },
    { en: "Homeostasis", ar: "التوازن الداخلي (الاتزان)", pronunciation: "هوميوستاسيس", def: "الحفاظ على بيئة داخلية مستقرة ومتوازنة" },
    { en: "Receptor", ar: "المستقبل", pronunciation: "ريسيبتور", def: "يستقبل المعلومات عن التغيرات في البيئة" },
    { en: "Effector", ar: "المؤثر", pronunciation: "إيفكتور", def: "يستجيب لأوامر مركز التحكم" },
    { en: "Negative feedback", ar: "التغذية الراجعة السلبية", pronunciation: "نيغاتيف فيدباك", def: "تعيد المتغير إلى نطاقه الطبيعي (الأكثر شيوعاً)" },
    { en: "Positive feedback", ar: "التغذية الراجعة الإيجابية", pronunciation: "بوزيتيف فيدباك", def: "تعزز التغيير وتزيد منه (مثال: الولادة)" },
    { en: "Thoracic cavity", ar: "التجويف الصدري", pronunciation: "ثوراسيك كافيتي", def: "يحتوي على القلب والرئتين، محمي بالقفص الصدري" },
    { en: "Abdomino-pelvic cavity", ar: "التجويف البطني الحوضي", pronunciation: "أبدومينو-بيلفيك كافيتي", def: "يمتد من الحجاب الحاجز إلى أسفل الحوض" },
    { en: "Mediastinum", ar: "المنصف", pronunciation: "ميدياستينوم", def: "المنطقة الوسطى في التجويف الصدري بين الرئتين" },
    { en: "Pleural cavity", ar: "التجويف الجنبي", pronunciation: "بلورال كافيتي", def: "يحيط بكل رئة، غشاؤه المصلي هو الجنبة" },
  ],

  // ============ SECTIONS (each section = a topic with full content) ============
  sections: [
    {
      id: "intro",
      title: "تعريف علم التشريح والفسيولوجيا",
      titleEn: "Anatomy & Physiology Definitions",
      icon: "📖",
      content: [
        {
          type: "definition",
          term: "علم التشريح (Anatomy)",
          text: "هو العلم الذي يدرس بنية أعضاء الجسم البشري والعلاقات فيما بينها.",
          textEn: "Anatomy is the science of body structures and the relationships among them."
        },
        {
          type: "definition",
          term: "علم الفسيولوجيا (Physiology)",
          text: "هو العلم الذي يدرس وظائف أجزاء الجسم وكيف تعمل.",
          textEn: "Physiology is the science of body function — how the body parts work."
        },
        {
          type: "subheading",
          text: "فروع علم التشريح"
        },
        {
          type: "point",
          term: "التشريح العياني (Gross Anatomy)",
          text: "يدرس بنية الجسم بالعين المجردة دون الحاجة لمجهر.",
          textEn: "Studies body structure without a microscope."
        },
        {
          type: "point",
          term: "التشريح المجهري / علم الأنسجة (Histology)",
          text: "يتطلب استخدام المجهر لدراسة الأنسجة التي تشكّل أعضاء الجسم.",
          textEn: "Requires the use of microscope to study tissues that form the various organs of the body."
        }
      ]
    },
    {
      id: "organization",
      title: "مستويات التنظيم الهيكلي للجسم",
      titleEn: "Levels of Structural Organization",
      icon: "🧬",
      content: [
        {
          type: "intro",
          text: "جسم الإنسان مبني من مستويات متدرجة تبدأ من الأصغر وتنتهي بالكائن الحي الكامل:",
          textEn: "The human body has different structural levels of organization, starting with atoms molecules and compounds and increasing in size and complexity."
        },
        {
          type: "level",
          num: "1",
          term: "الذرات والجزيئات والمركبات (Atoms → Molecules → Compounds)",
          text: "أبسط مستوى. أكثر العناصر شيوعاً في الكائنات الحية: الكربون، الهيدروجين، الأكسجين، النيتروجين، الفوسفور، والكبريت.",
          textEn: "At its simplest level, the body is composed of atoms. Most common elements: carbon, hydrogen, oxygen, nitrogen, phosphorus and sulfur."
        },
        {
          type: "level",
          num: "2",
          term: "الخلية (Cell)",
          text: "أصغر وحدة مستقلة في الحياة. وظائف الخلية الأساسية: النمو، الاستقلاب، الاستثارة، التكاثر.",
          textEn: "The smallest independent units of life. Basic functions: growth, metabolism, irritability and reproduction."
        },
        {
          type: "level",
          num: "3",
          term: "النسيج (Tissue)",
          text: "مجموعة من الخلايا المتشابهة تؤدي وظيفة محددة. تنقسم إلى 4 أنواع.",
          textEn: "Tissue is made up of many similar cells that perform a specific function."
        },
        {
          type: "level",
          num: "4",
          term: "العضو (Organ)",
          text: "تجميع متكامل من نوعين أو أكثر من الأنسجة تعمل معاً لأداء وظيفة محددة. مثال: المعدة مبنية من جميع أنواع الأنسجة.",
          textEn: "An integrated collection of two or more kinds of tissue that works together to perform specific function. Example: Stomach is made of all types of tissues."
        },
        {
          type: "level",
          num: "5",
          term: "الجهاز (System)",
          text: "مجموعة من الأعضاء تعمل معاً لأداء وظيفة رئيسية. مثال: الجهاز التنفسي يحتوي على عدة أعضاء.",
          textEn: "A group of organs that work together to perform major function. Example: Respiratory system contains several organs."
        },
        {
          type: "level",
          num: "6",
          term: "الكائن الحي (Organism)",
          text: "أعضاء الجسم المختلفة مجتمعةً تشكّل الكائن الحي الكامل.",
          textEn: "The various organs of the body form the entire organism."
        }
      ]
    },
    {
      id: "tissues",
      title: "أنواع الأنسجة الأربعة",
      titleEn: "The Four Types of Tissues",
      icon: "🧫",
      content: [
        {
          type: "tissue",
          num: "1",
          term: "الأنسجة الطلائية (Epithelial Tissue)",
          text: "توجد في الطبقة الخارجية للجلد، بطانة الأعضاء، الأوعية الدموية واللمفاوية، وتجاويف الجسم.",
          textEn: "Found in the outer layer of skin, lining of organs, blood and lymph vessels and body cavities."
        },
        {
          type: "tissue",
          num: "2",
          term: "الأنسجة الضامة (Connective Tissue)",
          text: "تربط وتدعم معظم أجزاء الجسم. تشكّل معظم الجلد والعظام والأوتار.",
          textEn: "Connects and supports most part of the body. They constitute most part of skin, bone and tendons."
        },
        {
          type: "tissue",
          num: "3",
          term: "النسيج العضلي (Muscle Tissue)",
          text: "ينتج الحركة من خلال قدرته على الانقباض. يشمل العضلات الهيكلية والملساء والقلبية.",
          textEn: "Produces movement through its ability to contract. Constitutes skeletal, smooth and cardiac muscles."
        },
        {
          type: "tissue",
          num: "4",
          term: "النسيج العصبي (Nerve Tissue)",
          text: "يوجد في الدماغ والنخاع الشوكي والأعصاب. يستجيب لأنواع مختلفة من المحفزات وينقل النبضات العصبية.",
          textEn: "Found in the brain, spinal cord and nerves. It responds to various types of stimuli and transmits nerve impulses."
        }
      ]
    },
    {
      id: "position",
      title: "الوضع التشريحي",
      titleEn: "Anatomical Position",
      icon: "🧍",
      content: [
        {
          type: "intro",
          text: "الوضع التشريحي هو نقطة البداية المقبولة عالمياً للإشارة إلى مواضع أجزاء الجسم.",
          textEn: "Anatomical positions are universally accepted as the starting points for positional references to the body."
        },
        {
          type: "description",
          text: "في الوضع التشريحي: الشخص واقف منتصباً مواجهاً للمراقب، القدمان متضامتان، والذراعان مدليتان على الجانبين مع اتجاه راحتَي اليدين للأمام.",
          textEn: "In anatomical position the subject is standing erect and facing the observer, the feet are together, and the arms are hanging at the sides with the palms facing forward."
        }
      ]
    },
    {
      id: "directions",
      title: "المصطلحات الاتجاهية التشريحية",
      titleEn: "Anatomical Directional Terms",
      icon: "🧭",
      content: [
        {
          type: "intro",
          text: "المصطلحات الاتجاهية هي كلمات تصف موضع جزء من الجسم بالنسبة لجزء آخر. كثير منها يأتي في أزواج متضادة.",
          textEn: "Directional terms describe the position of one body part relative to another. Several are grouped in pairs with opposite meanings."
        },
        {
          type: "direction_table",
          directions: [
            { term: "Superior (Cranial)", ar: "علوي", def: "باتجاه الرأس أو الجزء العلوي", example: "الرأس علوي بالنسبة للبطن", exampleEn: "The head is superior to the abdomen" },
            { term: "Inferior (Caudal)", ar: "سفلي", def: "بعيداً عن الرأس نحو الأسفل", example: "السرة سفلية بالنسبة للذقن", exampleEn: "The navel is inferior to the chin" },
            { term: "Anterior (Ventral)", ar: "أمامي (بطني)", def: "باتجاه أو في مقدمة الجسم", example: "عظمة القص أمامية بالنسبة للعمود الفقري", exampleEn: "The breastbone is anterior to the spine" },
            { term: "Posterior (Dorsal)", ar: "خلفي (ظهري)", def: "باتجاه أو في خلف الجسم", example: "القلب خلفي بالنسبة لعظمة القص", exampleEn: "The heart is posterior to the breastbone" },
            { term: "Medial", ar: "وسطي", def: "باتجاه خط منتصف الجسم", example: "القلب وسطي بالنسبة للذراع", exampleEn: "The heart is medial to the arm" },
            { term: "Lateral", ar: "جانبي", def: "بعيداً عن خط منتصف الجسم", example: "الذراعان جانبيتان بالنسبة للصدر", exampleEn: "The arms are lateral to the chest" },
            { term: "Intermediate", ar: "وسيط", def: "بين بنية أكثر وسطية وأخرى أكثر جانبية", example: "عظمة الترقوة وسيطة بين عظمة القص والكتف", exampleEn: "The collarbone is intermediate between the breastbone and shoulder" },
            { term: "Proximal", ar: "قريب", def: "أقرب إلى نقطة الأصل أو اتصال الطرف بالجذع", example: "الكوع قريب بالنسبة للرسغ", exampleEn: "The elbow is proximal to the wrist" },
            { term: "Distal", ar: "بعيد", def: "أبعد عن نقطة الأصل أو اتصال الطرف", example: "الركبة بعيدة بالنسبة للفخذ", exampleEn: "The knee is distal to the thigh" },
            { term: "Superficial (External)", ar: "سطحي (خارجي)", def: "باتجاه سطح الجسم أو عليه", example: "الجلد سطحي بالنسبة للعضلات الهيكلية", exampleEn: "The skin is superficial to the skeletal muscles" },
            { term: "Deep (Internal)", ar: "عميق (داخلي)", def: "بعيداً عن سطح الجسم، أكثر داخلية", example: "الرئتان عميقتان بالنسبة للجلد", exampleEn: "The lungs are deep to the skin" },
          ]
        }
      ]
    },
    {
      id: "regions",
      title: "مناطق الجسم",
      titleEn: "Body Regions",
      icon: "🗺️",
      content: [
        {
          type: "intro",
          text: "المناطق الرئيسية للجسم هي: الرأس، الرقبة، الجذع، الطرف العلوي، والطرف السفلي.",
          textEn: "The major body regions are: the head, neck, trunk, upper extremity, and lower extremity."
        },
        {
          type: "region",
          term: "الرأس (Head)",
          text: "يقسم إلى منطقة وجهية تشمل العينين والأنف والفم، ومنطقة قحفية تغطي الدماغ وتدعمه.",
          textEn: "Divided into a facial region (eyes, nose, mouth) and a cranial region which covers and supports the brain."
        },
        {
          type: "region",
          term: "الرقبة (Neck) – المنطقة العنقية",
          text: "تسمى المنطقة العنقية، تدعم الرأس وتسمح له بالحركة.",
          textEn: "Referred to as the cervical region, supports the head and permits it to move."
        },
        {
          type: "region",
          term: "الجذع (Trunk / Torso)",
          text: "الجزء الذي ترتبط به الرقبة والأطراف. يقسم إلى الصدر والبطن والحوض.",
          textEn: "The portion of the body to which the neck and upper and lower extremities attach. Divided into thorax, abdomen, and pelvis."
        },
        {
          type: "subregions",
          title: "مناطق الجذع التفصيلية:",
          items: [
            { term: "الصدر (Thorax / Thoracic region)", text: "يشار إليه عادةً بالقفص الصدري." },
            { term: "المنطقة الثديية (Mammary region)", text: "تحيط بالحلمة، وعند الإناث البالغات تكبر لتصبح الثدي." },
            { term: "المنطقة القصية (Sternal region)", text: "تقع بين المنطقتين الثديتين." },
            { term: "المنطقة الإبطية (Axillary region)", text: "تسمى الحفرة الإبطية، وهي منطقة الإبط." },
            { term: "المنطقة الفقرية (Vertebral region)", text: "تمتد على طول الظهر متبعةً العمود الفقري." },
            { term: "البطن (Abdomen)", text: "يقع تحت الصدر، مقسم إلى 9 مناطق أو 4 أرباع لوصف موضع الأعضاء الداخلية." },
          ]
        },
        {
          type: "abdominal_regions",
          title: "مناطق البطن التسع:",
          regions9: [
            "المراق الأيمن (Right Hypochondriac)",
            "المنطقة الشرسوفية (Epigastric)",
            "المراق الأيسر (Left Hypochondriac)",
            "القطن الأيمن (Right Lumbar)",
            "المنطقة السرية (Umbilical)",
            "القطن الأيسر (Left Lumbar)",
            "الحرقفي الأيمن (Right Iliac)",
            "المنطقة تحت المعدية (Hypogastric)",
            "الحرقفي الأيسر (Left Iliac)",
          ],
          quadrants4: [
            "الربع العلوي الأيمن (RUQ)",
            "الربع العلوي الأيسر (LUQ)",
            "الربع السفلي الأيمن (RLQ)",
            "الربع السفلي الأيسر (LLQ)",
          ]
        }
      ]
    },
    {
      id: "planes",
      title: "المستويات والمقاطع التشريحية",
      titleEn: "Body Planes and Sections",
      icon: "✂️",
      content: [
        {
          type: "intro",
          text: "المستويات التشريحية هي سطوح وهمية تقسّم الجسم إلى أقسام لوصف المواضع التشريحية بدقة.",
          textEn: "Body planes are imaginary surfaces or planes lines that divide the body into sections."
        },
        {
          type: "plane",
          term: "المستوى السهمي (Sagittal plane)",
          text: "يقسم الجسم إلى نصفين أيمن وأيسر. إذا قسمه من المنتصف تماماً يسمى المستوى السهمي المتوسط أو المستوى النصفي.",
          textEn: "Divides the body into right and left halves."
        },
        {
          type: "plane",
          term: "المستوى الأمامي / التاجي (Frontal / Coronal plane)",
          text: "يقسم الجسم إلى قسمين: أمامي (Anterior) وخلفي (Posterior).",
          textEn: "Divides the body into anterior and posterior sections."
        },
        {
          type: "plane",
          term: "المستوى العرضي (Transverse plane)",
          text: "يقسم الجسم أفقياً إلى قسمين: علوي وسفلي.",
          textEn: "Divides the body into upper and lower body section."
        },
        {
          type: "plane",
          term: "المستوى المائل (Oblique plane)",
          text: "يقسم الجسم بشكل مائل إلى قسمين علوي وسفلي.",
          textEn: "Divides the body obliquely into upper and lower section."
        }
      ]
    },
    {
      id: "cavities",
      title: "تجاويف الجسم",
      titleEn: "Body Cavities",
      icon: "🫀",
      content: [
        {
          type: "intro",
          text: "تجاويف الجسم تحتضن الأعضاء الداخلية (الأحشاء). التجويفان الرئيسيان هما: التجويف البطني الأمامي الأكبر، والتجويف الظهري الأصغر.",
          textEn: "The cavities of the body house the internal organs (viscera). The two main body cavities are the larger ventral cavity and the smaller dorsal cavity."
        },
        {
          type: "cavity",
          term: "التجويف البطني الأمامي (Ventral / Anterior Cavity)",
          text: "يتكون من: التجويف الصدري (علوي) والتجويف البطني الحوضي (سفلي).",
          textEn: "Constitutes the thoracic cavity (superior) and the abdomino-pelvic cavity (inferior)."
        },
        {
          type: "sub_cavity",
          term: "التجويف الصدري (Thoracic Cavity)",
          text: "يحتوي على القلب والرئتين. محمي بالقفص الصدري وعضلاته وعظمة القص من الأمام. يتكون من: التجويف الجنبي الأيمن والأيسر والمنصف.",
          textEn: "Houses lung and heart. Protected by the rib cage and the sternum anteriorly. Consists of the right and left pleural cavities and mediastinum."
        },
        {
          type: "sub_cavity",
          term: "المنصف (Mediastinum)",
          text: "المنطقة التشريحية في الجزء المركزي من التجويف الصدري بين الجدران الإنسية للتجاويف الجنبية. يحتوي على القلب والمريء والقصبة الهوائية وأوعية دموية كبيرة.",
          textEn: "Anatomic region in the central portion of the thoracic cavity between the medial walls of pleural cavities; contains the heart, thymus, esophagus, trachea, and several large blood vessels."
        },
        {
          type: "sub_cavity",
          term: "التجويف البطني الحوضي (Abdomino-pelvic Cavity)",
          text: "يمتد من الحجاب الحاجز إلى أسفل الحوض. ينقسم إلى تجويف بطني (علوي) وتجويف حوضي (سفلي).",
          textEn: "Extends from the diaphragm inferior to the floor of the pelvis."
        },
        {
          type: "organs_list",
          title: "الأعضاء في كل تجويف:",
          items: [
            { cavity: "البطن (Abdominal cavity)", organs: "المعدة، الأمعاء، الكبد، الطحال، المرارة" },
            { cavity: "الحوض (Pelvic cavity)", organs: "المثانة البولية، المستقيم، أجزاء من الأعضاء التناسلية" },
          ]
        },
        {
          type: "cavity",
          term: "التجويف الظهري (Dorsal Body Cavity)",
          text: "يتكون من: التجويف القحفي (يحتوي الدماغ) والقناة الفقرية (تحتوي النخاع الشوكي).",
          textEn: "Constitutes the cephalic cavity containing brain and the vertebral canal containing the spinal cord."
        }
      ]
    },
    {
      id: "homeostasis",
      title: "التوازن الداخلي (Homeostasis)",
      titleEn: "Homeostasis",
      icon: "⚖️",
      content: [
        {
          type: "intro",
          text: "التوازن الداخلي يعني الاستقرار، التوازن أو الاعتدال. الحفاظ على بيئة داخلية مستقرة يتطلب مراقبة وتعديلاً مستمرَّين مع تغيّر الظروف. هذا التعديل يسمى التنظيم التوازني.",
          textEn: "Homeostasis refers to stability, balance or equilibrium. Maintaining a stable internal environment requires constant monitoring and adjustments as conditions change."
        },
        {
          type: "subheading",
          text: "آلية التنظيم التوازني تشمل ثلاثة أجزاء:"
        },
        {
          type: "numbered",
          num: "1",
          term: "المستقبل (Receptor)",
          text: "يستقبل المعلومات عن تغير ما في البيئة.",
          textEn: "Receives information that something in the environment is changing."
        },
        {
          type: "numbered",
          num: "2",
          term: "مركز التحكم – مركز التكامل (Control / Integration Center)",
          text: "يستقبل المعلومات من المستقبل ويعالجها.",
          textEn: "Receives and processes information from the receptor."
        },
        {
          type: "numbered",
          num: "3",
          term: "المؤثِّر (Effector)",
          text: "يستجيب لأوامر مركز التحكم إما بمعارضة المحفز أو تعزيزه.",
          textEn: "Responds to the commands of the control center by either opposing or enhancing the stimulus."
        },
        {
          type: "subheading",
          text: "التغذية الراجعة الإيجابية والسلبية"
        },
        {
          type: "feedback",
          term: "التغذية الراجعة السلبية (Negative Feedback) – الأكثر شيوعاً",
          text: "تعيد المتغير إلى نطاقه الطبيعي. مثال: تنظيم درجة حرارة الجسم – عند ارتفاع الحرارة يتعرق الجسم لتبريدها.",
          textEn: "The most common type. It reverses the change and restores the variable to normal range. Example: body temperature regulation."
        },
        {
          type: "feedback",
          term: "التغذية الراجعة الإيجابية (Positive Feedback)",
          text: "تعزز التغيير وتزيد منه بدلاً من إيقافه. أقل شيوعاً. مثال: انقباضات الرحم أثناء الولادة – كلما زادت الانقباضات زاد الضغط على عنق الرحم وزادت الانقباضات أكثر.",
          textEn: "Enhances the change rather than stopping it. Less common. Example: uterine contractions during childbirth."
        }
      ]
    }
  ],

  // ============ AI EXPLANATIONS ============
  content: {
    doctor: `## شرح الدكتور – الفصل الأول
### مقدمة في علم التشريح والفسيولوجيا

**علم التشريح (Anatomy):** هو علم دراسة بنية الجسم وعلاقات أجزائه.
**علم الفسيولوجيا (Physiology):** هو علم دراسة وظائف أجزاء الجسم.

### فروع التشريح:
- **Gross Anatomy:** دراسة البنية بدون مجهر
- **Histology (التشريح المجهري):** يتطلب مجهراً لدراسة الأنسجة

### مستويات التنظيم (من الأصغر للأكبر):
ذرات ← جزيئات ← مركبات ← **خلايا** ← **أنسجة** ← **أعضاء** ← **أجهزة** ← **كائن حي**

### الأنسجة الأربعة:
1. **الطلائية (Epithelial):** تغطي وتبطّن
2. **الضامة (Connective):** تربط وتدعم
3. **العضلية (Muscle):** تنتج الحركة
4. **العصبية (Nerve):** تنقل النبضات

### المصطلحات الاتجاهية الأساسية:
- Superior/Inferior: علوي/سفلي
- Anterior/Posterior: أمامي/خلفي
- Medial/Lateral: وسطي/جانبي
- Proximal/Distal: قريب/بعيد
- Superficial/Deep: سطحي/عميق

### التوازن الداخلي (Homeostasis):
**التعريف:** الحفاظ على بيئة داخلية مستقرة.
**الآلية:** مستقبل ← مركز تحكم ← مؤثِّر ← تغذية راجعة
- **سلبية (Negative):** تعيد الوضع للطبيعي ✓ الأكثر شيوعاً
- **إيجابية (Positive):** تعزز التغيير (مثل الولادة)`,

    chatgpt: `## شرح ChatGPT – الفصل الأول
### المقدمة بطريقة مبسطة وممتعة!

🔬 **الفرق بين التشريح والفسيولوجيا:**
تخيّل سيارة:
- **التشريح** = معرفة أين كل قطعة (المحرك في الأمام، العجلات في الأسفل)
- **الفسيولوجيا** = معرفة كيف تعمل هذه القطع (كيف يحترق الوقود، كيف تدور العجلات)

🏗️ **مستويات بناء الجسم (تخيّلها كمبنى):**
- الطابوق = الذرات والجزيئات
- الغرفة = الخلية
- الطابق = النسيج
- الشقة = العضو
- البناء كله = الجهاز
- المدينة = الكائن الحي

🧭 **طريقة سهلة لحفظ الاتجاهات:**
- **فوق/تحت:** Superior رأس ↑ / Inferior قدم ↓
- **أمام/خلف:** Anterior بطن ↔ Posterior ظهر
- **داخل/خارج:** Medial ← وسط → Lateral

⚖️ **الـ Homeostasis بمثال عملي:**
درجة حرارة جسمك = 37°C دائماً!
- حر جداً → تتعرق → تبرد ✓ (تغذية سلبية)
- برد جداً → ترتجف → تدفأ ✓ (تغذية سلبية)
هذا هو التوازن الداخلي!`,

    gemini: `## شرح Gemini – الفصل الأول
### التحليل المنطقي والتفصيلي

**لماذا يدرس الممرض التشريح؟**
لأن كل إجراء تمريضي يعتمد على فهم بنية الجسم:
- حقنة في المكان الصحيح ✓
- قياس العلامات الحيوية بدقة ✓
- فهم أين يكون الألم ✓

**مستويات التنظيم – تحليل:**
| المستوى | مثال | الوظيفة |
|---|---|---|
| الخلية | خلية عضلية | أصغر وحدة حية |
| النسيج | نسيج عضلي | مجموعة خلايا مشابهة |
| العضو | القلب | عدة أنسجة تعمل معاً |
| الجهاز | الجهاز القلبي | عدة أعضاء لوظيفة واحدة |

**الاتجاهات التشريحية – منطق الأزواج:**
كل مصطلح له ضده:
Superior ↔ Inferior
Anterior ↔ Posterior
Medial ↔ Lateral
Proximal ↔ Distal
Superficial ↔ Deep

**تجاويف الجسم – جدول:**
| التجويف | ما يحتويه |
|---|---|
| القحفي | الدماغ |
| الفقري | النخاع الشوكي |
| الصدري | القلب + الرئتان |
| البطني | المعدة + الأمعاء + الكبد |
| الحوضي | المثانة + الرحم/البروستاتا |`,

    notebook: `## NotebookLM – الفصل الأول
### ملاحظات منظمة للمراجعة السريعة

📌 **التعاريف الأساسية:**
- Anatomy = بنية الجسم (Structure)
- Physiology = وظائف الجسم (Function)
- Histology = دراسة الأنسجة بالمجهر

📌 **تسلسل مستويات التنظيم:**
Atoms → Molecules → Cells → Tissues → Organs → Systems → Organism

📌 **الأنسجة الأربعة (اختصار CEMN):**
C = Connective (ضامة)
E = Epithelial (طلائية)
M = Muscle (عضلية)
N = Nerve (عصبية)

📌 **الاتجاهات التشريحية (11 مصطلح):**
1. Superior ↔ Inferior
2. Anterior ↔ Posterior
3. Medial ↔ Lateral
4. Proximal ↔ Distal
5. Superficial ↔ Deep
6. Intermediate (مستقل)

📌 **المستويات الأربعة:**
1. Sagittal → يمين/يسار
2. Frontal (Coronal) → أمام/خلف
3. Transverse → أعلى/أسفل
4. Oblique → مائل

📌 **Homeostasis:**
المكونات الثلاثة: Receptor → Control Center → Effector
النوعان: Negative (الأشيع) ↔ Positive (النادر)

📌 **تجاويف الجسم الرئيسية:**
Dorsal = Cranial + Vertebral
Ventral = Thoracic + Abdomino-pelvic`
  },

  // ============ CHAPTER IMAGES ============
  images: [
    {
      id: "img1",
      title: "مستويات التنظيم الهيكلي",
      titleEn: "Levels of Structural Organization",
      description: "تُظهر الصورة التدرج من المستوى الكيميائي (الذرات والجزيئات) إلى المستوى الخلوي ثم النسيجي فالعضوي فجهاز الأعضاء وأخيراً مستوى الكائن الحي.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Biological_levels_of_organization.jpg/600px-Biological_levels_of_organization.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Anatomy_levels.jpg/480px-Anatomy_levels.jpg",
      labels: ["الكيميائي", "الخلوي", "النسيجي", "العضوي", "جهاز الأعضاء", "الكائن الحي"],
      type: "diagram"
    },
    {
      id: "img2",
      title: "الوضع التشريحي",
      titleEn: "Anatomical Position",
      description: "الوضع التشريحي القياسي: الوقوف منتصباً مع مواجهة المراقب، القدمان متضامتان، الذراعان مدليتان، وراحتا اليدين نحو الأمام. هذا الوضع هو نقطة المرجع لجميع المصطلحات الاتجاهية.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Anatomical_Position.jpg/400px-Anatomical_Position.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Anatomical_terms_of_location.jpg/480px-Anatomical_terms_of_location.jpg",
      labels: ["أمامي (Anterior)", "خلفي (Posterior)", "راحة اليد للأمام"],
      type: "position"
    },
    {
      id: "img3",
      title: "المصطلحات الاتجاهية التشريحية",
      titleEn: "Anatomical Directional Terms",
      description: "جدول شامل يوضح المصطلحات الاتجاهية مع تعريف كل مصطلح ومثال على استخدامه. تُستخدم هذه المصطلحات لوصف موضع جزء من الجسم بالنسبة لجزء آخر.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Anatomical_Directions.jpg/480px-Anatomical_Directions.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Blausen_0019_AnatomicalDirectionalReferences.png/480px-Blausen_0019_AnatomicalDirectionalReferences.png",
      labels: ["Superior/علوي", "Inferior/سفلي", "Anterior/أمامي", "Posterior/خلفي", "Medial/وسطي", "Lateral/جانبي"],
      type: "directional"
    },
    {
      id: "img4",
      title: "مناطق جسم الإنسان",
      titleEn: "Body Regions",
      description: "توضح الصورة المناطق الرئيسية للجسم: الرأس (القحفي والوجهي)، الرقبة (العنقي)، الجذع (الصدري والبطني والحوضي)، والأطراف العلوية والسفلية.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Body_regions_-_posterior_view.jpg/400px-Body_regions_-_posterior_view.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Blausen_0019_AnatomicalRegions.png/480px-Blausen_0019_AnatomicalRegions.png",
      labels: ["الرأس (Head)", "الرقبة (Neck)", "الصدر (Thorax)", "البطن (Abdomen)", "الحوض (Pelvis)"],
      type: "regions"
    },
    {
      id: "img5",
      title: "مناطق وأرباع البطن",
      titleEn: "Abdominal Regions and Quadrants",
      description: "يُقسَّم البطن إلى 9 مناطق (اليمين → المراق الأيمن، الشرسوفي، المراق الأيسر؛ الوسط → القطن الأيمن، السري، القطن الأيسر؛ الأسفل → الحرقفي الأيمن، تحت المعدي، الحرقفي الأيسر) أو 4 أرباع لتحديد مواضع الأعضاء الداخلية.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Abdominal_Regions.jpg/450px-Abdominal_Regions.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Blausen_0002_AbdominalQuadrants.png/480px-Blausen_0002_AbdominalQuadrants.png",
      labels: ["9 مناطق", "4 أرباع", "RUQ", "LUQ", "RLQ", "LLQ"],
      type: "abdominal"
    },
    {
      id: "img6",
      title: "المستويات التشريحية",
      titleEn: "Body Planes and Sections",
      description: "المستوى السهمي يقسم الجسم يميناً وشمالاً. المستوى التاجي (الأمامي) يقسمه أمام وخلف. المستوى العرضي يقسمه أعلى وأسفل.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Human_anatomy_planes.jpg/450px-Human_anatomy_planes.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Blausen_0019_BodyPlanes.png/480px-Blausen_0019_BodyPlanes.png",
      labels: ["Sagittal/سهمي", "Frontal/أمامي", "Transverse/عرضي"],
      type: "planes"
    },
    {
      id: "img7",
      title: "تجاويف الجسم",
      titleEn: "Body Cavities",
      description: "التجاويف الظهرية تشمل: القحفي (الدماغ) والفقري (النخاع الشوكي). التجاويف البطنية الأمامية تشمل: الصدري (القلب والرئتان) والبطني الحوضي (أعضاء الهضم والبول والتناسل).",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Body_cavities.jpg/450px-Body_cavities.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Blausen_0094_BodyCavities.png/480px-Blausen_0094_BodyCavities.png",
      labels: ["قحفي (Cranial)", "فقري (Vertebral)", "صدري (Thoracic)", "بطني (Abdominal)", "حوضي (Pelvic)"],
      type: "cavities"
    },
    {
      id: "img8",
      title: "مخطط التوازن الداخلي",
      titleEn: "Homeostasis Diagram",
      description: "يُظهر المخطط آلية التغذية الراجعة: المحفز ← المستقبل ← مركز التكامل ← المؤثِّر ← الاستجابة. ثم التغذية الراجعة إلى المستقبل لإعادة التوازن.",
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Homeostasis_diagram.jpg/450px-Homeostasis_diagram.jpg",
      fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Blausen_0484_Homeostasis.png/480px-Blausen_0484_Homeostasis.png",
      labels: ["Receptor/مستقبل", "Control Center/مركز التحكم", "Effector/مؤثِّر", "Negative Feedback"],
      type: "homeostasis"
    }
  ],

  // ============ QUIZ ============
  quiz: [
    {
      q: "ما تعريف علم الفسيولوجيا (Physiology)؟",
      options: ["دراسة بنية أجزاء الجسم", "دراسة وظائف أجزاء الجسم وكيفية عملها", "دراسة الأنسجة بالمجهر", "دراسة الجسم بالعين المجردة"],
      correct: 1,
      explanation: "Physiology هو علم وظائف الأعضاء – كيف تعمل أجزاء الجسم. أما Anatomy فهو علم البنية."
    },
    {
      q: "ما الفرع الذي يدرس الأنسجة باستخدام المجهر؟",
      options: ["Gross Anatomy", "Histology", "Physiology", "Pathology"],
      correct: 1,
      explanation: "Histology أو التشريح المجهري يتطلب استخدام المجهر لدراسة الأنسجة."
    },
    {
      q: "ما الترتيب الصحيح لمستويات التنظيم من الأصغر للأكبر؟",
      options: ["نسيج ← خلية ← عضو ← جهاز", "خلية ← نسيج ← عضو ← جهاز", "عضو ← نسيج ← خلية ← جهاز", "جهاز ← عضو ← خلية ← نسيج"],
      correct: 1,
      explanation: "الترتيب الصحيح: ذرات ← جزيئات ← خلية ← نسيج ← عضو ← جهاز ← كائن حي"
    },
    {
      q: "في الوضع التشريحي، إلى أين تتجه راحتا اليدين؟",
      options: ["للخلف", "للأسفل", "للأمام", "للداخل"],
      correct: 2,
      explanation: "في الوضع التشريحي: الوقوف منتصباً، مواجهة المراقب، القدمان متضامتان، الذراعان جانبياً وراحتا اليدين للأمام."
    },
    {
      q: "ما معنى المصطلح 'Proximal'؟",
      options: ["بعيد عن الجذع", "أقرب لنقطة الأصل / اتصال الطرف بالجذع", "باتجاه سطح الجسم", "باتجاه خلف الجسم"],
      correct: 1,
      explanation: "Proximal = أقرب إلى نقطة الأصل. مثال: الكوع قريب (Proximal) بالنسبة للرسغ."
    },
    {
      q: "أي مستوى يقسم الجسم إلى نصفين أيمن وأيسر؟",
      options: ["Frontal plane", "Transverse plane", "Sagittal plane", "Oblique plane"],
      correct: 2,
      explanation: "المستوى السهمي (Sagittal plane) يقسم الجسم إلى يمين ويسار."
    },
    {
      q: "ما أنواع الأنسجة الأربعة؟",
      options: ["طلائي، عضلي، عظمي، عصبي", "طلائي، ضام، عضلي، عصبي", "دموي، عضلي، عظمي، طلائي", "ضام، دموي، طلائي، عصبي"],
      correct: 1,
      explanation: "الأنسجة الأربعة: طلائية (Epithelial)، ضامة (Connective)، عضلية (Muscle)، عصبية (Nerve)."
    },
    {
      q: "ما التجويف الذي يحتوي على القلب والرئتين؟",
      options: ["التجويف البطني", "التجويف القحفي", "التجويف الصدري", "التجويف الحوضي"],
      correct: 2,
      explanation: "التجويف الصدري (Thoracic Cavity) يحتوي على القلب والرئتين، محمي بالقفص الصدري."
    },
    {
      q: "ما المنطقة التشريحية التي تقع بين الرئتين؟",
      options: ["الجنبة (Pleura)", "المنصف (Mediastinum)", "التامور (Pericardium)", "الحجاب الحاجز"],
      correct: 1,
      explanation: "المنصف (Mediastinum) هو المنطقة الوسطى في الصدر بين الرئتين، يحتوي على القلب والمريء والقصبة الهوائية."
    },
    {
      q: "ما النوع الأكثر شيوعاً من التغذية الراجعة في جسم الإنسان؟",
      options: ["التغذية الراجعة الإيجابية", "التغذية الراجعة السلبية", "كلاهما بالتساوي", "لا يوجد تغذية راجعة"],
      correct: 1,
      explanation: "التغذية الراجعة السلبية (Negative Feedback) هي الأكثر شيوعاً وتعيد المتغير لنطاقه الطبيعي. مثال: تنظيم الحرارة وضغط الدم."
    },
    {
      q: "ما المصطلح الصحيح لوصف الكبد بالنسبة للجلد؟",
      options: ["Superficial", "Lateral", "Deep", "Distal"],
      correct: 2,
      explanation: "Deep (عميق) = بعيد عن سطح الجسم. الكبد عميق (Deep) بالنسبة للجلد."
    },
    {
      q: "كم منطقة يُقسَّم إليها البطن في التقسيم التفصيلي؟",
      options: ["4 أرباع", "9 مناطق", "6 مناطق", "12 منطقة"],
      correct: 1,
      explanation: "البطن يُقسَّم إلى 9 مناطق (للوصف التفصيلي) أو 4 أرباع (للوصف السريع)."
    }
  ]
};

// Update CHAPTERS array to use full chapter 1 data
if (typeof CHAPTERS !== 'undefined') {
  const idx = CHAPTERS.findIndex(c => c.id === 1);
  if (idx >= 0) {
    CHAPTERS[idx] = { ...CHAPTERS[idx], ...CHAPTER1_FULL };
  }
}
