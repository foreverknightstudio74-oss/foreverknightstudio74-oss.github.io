(function () {
  "use strict";
  const pairs = [
    ["عنّي | Forever Knight Studio","About | Forever Knight Studio"],
    ["الرئيسية ↗","Home ↗"],["أنا أحمد،","I'm Ahmed,"],["وده أسلوبي في الشغل.","and this is how I work."],
    ["أحمد أسامة أبو السعود، مؤسس Forever Knight Studio. بشتغل على بناء حضور رقمي واضح للمشروعات: تصميم، صفحات ويب، ومحتوى يتفهم من أول نظرة.","I'm Ahmed Osama, founder of Forever Knight Studio. I build clear digital presences for businesses through design, websites, and easy-to-understand content."],
    ["هدفي إن شكل المشروع يبقى مميز، وفي نفس الوقت الزائر يعرف يلاقي المعلومة أو الخطوة اللي محتاجها من غير لخبطة.","My goal is to make each project distinctive while helping visitors find the information or next step without friction."],
    ["شوف نماذج الشغل ↗","Explore selected work ↗"],["إيه اللي أركز عليه؟","What do I focus on?"],
    ["وضوح قبل الزخرفة","Clarity before decoration"],["أرتب الرسالة والتسلسل قبل ما أضيف التفاصيل البصرية.","I organize the message and content hierarchy before adding visual details."],
    ["كل شاشة محسوبة","Every screen matters"],["أراجع الاستخدام على الهاتف والكمبيوتر، مش صورة ثابتة فقط.","I review the experience on phones and desktops, not just as a static mockup."],
    ["تسليم مفهوم","A clear handoff"],["أسمي الملفات وأجمعها بطريقة تسهل استخدامها بعد انتهاء المشروع.","I name and organize files so they remain easy to use after delivery."],
    ["طريقة العمل","How it works"],["1 · نتفق على الطلب","1 · Define the brief"],["نوع الخدمة، الجمهور، المحتوى، والموعد المطلوب.","Service, audience, content, and target deadline."],
    ["2 · نثبت الاتجاه","2 · Set the direction"],["نحدد المرجع البصري والوظائف قبل إكمال التصميم.","We agree on the visual direction and functionality before finalizing the design."],
    ["3 · ننفذ ونراجع","3 · Build and review"],["أبني النسخة وأراجع التفاصيل ضمن نطاق التعديلات المتفق عليه.","I build the experience and review it within the agreed revision scope."],
    ["4 · أسلم الملفات","4 · Deliver the files"],["روابط وملفات مرتبة بالصيغة المطلوبة والمتفق عليها.","Organized links and files in the agreed formats."],
    ["بشفافية:","A note on transparency:"],["الأمثلة الظاهرة في المعرض دراسات عرض تجريبية من إعداد الاستوديو. لا أضيف أسماء عملاء أو تقييمات أو نتائج أداء إلا إذا كانت حقيقية ومسموحًا بعرضها.","The examples in this portfolio are studio-created demonstration concepts. Client names, testimonials, and performance results are shown only when they are real and approved for publication."],
    ["عندك فكرة عايز تحوّلها لشغل واضح؟","Have an idea you want to bring to life?"],["ابعت نبذة عن مشروعك ونحدد الخطوة المناسبة.","Share a short brief and we will outline the right next step."],["تواصل معايا ↗","Contact the studio ↗"],
    ["نماذج الأعمال | Forever Knight Studio","Selected Work | Forever Knight Studio"],["النماذج","Projects"],["طريقة العمل","Process"],["تواصل","Contact"],["الموقع الرئيسي ↗","Main website ↗"],
    ["نماذج كاملة وقابلة للتجربة","Complete, interactive concepts"],["الشكل الحلو","Good design"],["لازم","should"],["يشتغل كمان.","work beautifully, too."],
    ["متجر تجريبي بسلة، موقع مطعم بقائمة وحجز، وسيرة ذاتية كاملة جاهزة للطباعة. افتح كل تجربة وجرّبها بنفسك.","Explore a demo shop with a cart, a restaurant site with menu and booking flows, and a print-ready résumé. Open each concept and try it yourself."],
    ["استكشف المشاريع ↓","Explore projects ↓"],["ناقش مشروعك","Discuss your project"],["العلامات والأشخاص داخل النماذج افتراضيون ومن إعداد الاستوديو؛ لا ندّعي أنها مشاريع عملاء أو نتائج تجارية حقيقية.","Brands and people in these concepts are fictional and studio-created. They are not presented as client projects or real commercial results."],
    ["استكشف النماذج","Explore the concepts"],["ثلاث تجارب مختلفة.","Three different experiences."],["من تقديم المنتجات والطلب إلى عرض الخبرات الشخصية: كل نموذج له جمهور ووظيفة وهوية مستقلة.","From product discovery and ordering to presenting professional experience, each concept has its own audience, purpose, and identity."],
    ["متجر تجريبي","Demo store"],["نورة · متجر نباتات وهدايا","Noura · Plants & gifts shop"],["هوية هادئة، تصنيفات منتجات، وسلة مشتريات تفاعلية توضح رحلة العميل.","A calm identity, product categories, and an interactive cart that demonstrates the customer journey."],
    ["هوية","Identity"],["متجر","Store"],["سلة","Cart"],["افتح المتجر وجرب السلة ↗","Open the shop and try the cart ↗"],
    ["موقع مطعم تجريبي","Demo restaurant website"],["Golden Leaf · تجربة مطعم","Golden Leaf · Restaurant concept"],["صفحة مطعم متكاملة بقائمة قابلة للفرز، طلب تفاعلي، ونموذج حجز تجريبي.","A restaurant experience with filterable menus, an interactive order flow, and a demo booking form."],
    ["موقع كامل","Full website"],["منيو","Menu"],["حجز","Booking"],["افتح موقع المطعم ↗","Open restaurant concept ↗"],
    ["شخصية افتراضية","Fictional persona"],["سيرة ذاتية احترافية","Professional résumé"],["CV كامل من صفحة واحدة بتفاصيل توضيحية، ومهيأ للطباعة أو الحفظ PDF.","A one-page résumé concept with illustrative details, prepared for printing or saving as PDF."],
    ["صفحة واحدة","One page"],["طباعة PDF","Print to PDF"],["افتح السيرة الذاتية ↗","Open résumé ↗"],
    ["طريقة الشغل","Our process"],["من أول رسالة لحد التسليم.","From first message to final handoff."],["نحدد احتياجك ونطاق المشروع وموعده بوضوح قبل التنفيذ.","We define your needs, project scope, and timeline before work begins."],
    ["01 / فهم","01 / Discover"],["الجمهور والهدف","Audience & goal"],["مين عميلك؟ وإيه أهم خطوة عايزه يعملها؟","Who is your customer, and what is the most important action you want them to take?"],
    ["02 / بناء","02 / Build"],["الشكل والتجربة","Visuals & experience"],["نرتب المحتوى والهوية والوظائف في نموذج مناسب.","We organize the content, identity, and functionality into the right experience."],
    ["03 / تسليم","03 / Deliver"],["مراجعة وملفات","Review & files"],["تراجع النتيجة وتستلم الملفات أو رابط الموقع.","You review the result and receive the files or website link."],
    ["عندك مشروع حقيقي؟","Have a real project in mind?"],["ابعت تفاصيله ونبدأ بنطاق واضح.","Send the details and we will define a clear scope."],["نماذج تجريبية واضحة وصريحة","Clearly labelled demonstration concepts"],
    ["NOURA | متجر نباتات وهدايا","NOURA | Plants & Gifts"],["متجر تجريبي من Forever Knight Studio · أسعار ومنتجات افتراضية · لا يوجد دفع أو شحن حقيقي","Forever Knight Studio demo · Fictional products and prices · No real payment or shipping"],
    ["المتجر","Shop"],["حكاية نورة","Our story"],["معرض الأعمال","Portfolio"],["السلة","Cart"],["ج.م","EGP"],
    ["مساحة","A little"],["أهدى،","calmer"],["بيتك.","home."],["نباتات مختارة وأواني يدوية تضيف لمسة خضراء بسيطة للمكان. اتفرج على التشكيلة وجرب السلة.","Selected plants and handmade pots bring a simple touch of green to your space. Browse the collection and try the cart."],
    ["اكتشف التشكيلة ↓","Explore the collection ↓"],["طبيعة تدخل بيتك","Bring nature home"],["مختارات نورة","Noura's selection"],["تصفية وسلة تفاعلية — تجربة واجهة فقط","Filtering and interactive cart — interface demo only"],
    ["الكل","All"],["نباتات","Plants"],["أواني","Pots"],["هدايا","Gifts"],["مونستيرا صغيرة","Mini Monstera"],["نبتة داخلية · أصيص فخاري","Indoor plant · terracotta pot"],["480 ج.م","EGP 480"],["أضف للسلة +","Add to cart +"],
    ["وعاء ترابي","Earth-tone planter"],["قطعة سيراميك يدوية","Handmade ceramic piece"],["360 ج.م","EGP 360"],["زنبق السلام","Peace Lily"],["نبتة منزلية · عناية سهلة","Indoor plant · easy care"],["520 ج.م","EGP 520"],
    ["باقة موسمية","Seasonal bouquet"],["تنسيق موسمي · بطاقة إهداء","Seasonal arrangement · gift card"],["690 ج.م","EGP 690"],["نختار القليل","Choose a little"],["اللي يفرق.","that makes a difference."],
    ["نورة تصور لمتجر محلي يهتم بالنباتات المناسبة للمساحات اليومية والتفاصيل المصنوعة يدويًا. الصفحة تعرض تجربة تصفح واضحة وسلة سهلة.","Noura is a concept for a local shop focused on plants for everyday spaces and handmade details. This page demonstrates clear browsing and a simple cart."],
    ["الاسم والمنتجات والأسعار والتوفر هنا افتراضية بالكامل.","The name, products, prices, and availability shown here are entirely fictional."],["ارجع لمعرض الأعمال ↗","Back to portfolio ↗"],["NOURA · نموذج متجر تجريبي من Forever Knight Studio","NOURA · Demo shop by Forever Knight Studio"],
    ["سلتك","Your cart"],["الإجمالي","Total"],["لا يوجد مخزون أو دفع حقيقي. الطلبات لا تُرسل.","No real inventory or checkout. Orders are not submitted."],["متابعة الطلب التجريبي","Continue demo checkout"],["0 ج.م","EGP 0"],["حذف","Remove"],["السلة فاضية. أضف منتج للتجربة.","Your cart is empty. Add an item to try it."],
    ["CV نموذجي | Forever Knight Studio","CV Sample | Forever Knight Studio"],["← معرض الأعمال","← Portfolio"],["صمم CV خاص بي ↗","Create my CV ↗"],["نموذج عرض:","Portfolio sample:"],["هذه سيرة ذاتية تصميمية مكتملة لشخصية افتراضية. الاسم والخبرات والدراسة للتوضيح فقط، وليست بيانات شخص حقيقي.","This is a complete résumé design for a fictional persona. The name, experience, and education are illustrative and do not describe a real person."],["طباعة / حفظ PDF","Print / Save PDF"],["اطلب سيرتك ببياناتك","Order a résumé with your details"],
    ["نماذج تفاعلية | Forever Knight Studio","Interactive Demos | Forever Knight Studio"],["تواصل معانا","Contact us"],["معرض تجارب Forever Knight Studio","Forever Knight Studio Experience Gallery"],
    ["جرّب الفكرة","Try the idea"],["قبل ما تبدأ مشروعك.","before starting your project."],["نماذج توضيحية تفاعلية للإعلانات والسيرة الذاتية والمنيو وصفحات المواقع. غيّر المحتوى وشوف النتيجة فورًا.","Interactive demonstrations for ads, résumés, menus, and website pages. Edit the content and see the result instantly."],
    ["شوف النماذج ↓","Explore demos ↓"],["دي نماذج أصلية للتوضيح من الاستوديو، وليست أعمال عملاء أو مشاريع سابقة مدفوعة.","These are original studio demonstrations, not client work or paid project claims."],
    ["نماذج قابلة للتجربة","Try the demos"],["اختار نموذج، عدّل البيانات التجريبية، وجرّب الأدوات.","Choose a demo, edit the sample data, and try the tools."],
    ["١. إعلان سوشيال","1. Social media ad"],["تعديل مباشر وتحميل PNG","Live editing and PNG export"],["عنوان الإعلان","Ad headline"],["سطر توضيحي","Supporting line"],["خلّي فكرتك تبان","Make your idea stand out"],["تصميم يعبّر عن مشروعك","Design that speaks for your business"],["تحميل PNG","Download PNG"],
    ["٢. محرر سيرة ذاتية","2. Résumé builder"],["معاينة وطباعة / حفظ PDF","Preview and print / save PDF"],["الاسم","Name"],["المسمى","Job title"],["نبذة","Summary"],["اكتب نبذة قصيرة عن خبرتك ومهاراتك.","Write a short summary of your experience and skills."],["اسمك هنا","Your name here"],["مصمم جرافيك","Graphic designer"],["٣. منيو تفاعلي","3. Interactive menu"],["السلة والإجمالي يتحدثان تلقائيًا","Cart and total update automatically"],["برجر كلاسيك","Classic burger"],["لحم وجبنة وصوص البيت","Beef, cheese, and house sauce"],["١٨٠ ج.م","EGP 180"],["أضف","Add"],["بطاطس متبلة","Seasoned fries"],["خلطة التوابل","House seasoning"],["٦٠ ج.م","EGP 60"],["ليمون بالنعناع","Mint lemonade"],["تحضير طازج","Freshly prepared"],["٤٥ ج.م","EGP 45"],["عدد العناصر:","Items:"],["الإجمالي:","Total:"],
    ["٤. واجهة موقع","4. Website interface"],["عدّل النص وشوف المعاينة","Edit the text and preview"],["اسم المشروع","Project name"],["العنوان الرئيسي","Main headline"],["دار الورد · نموذج تجريبي","Dar Al Ward · Demo concept"],["تفاصيل صغيرة تفرّح قلبك","Little details that make you smile"],["هدايا مختارة بعناية وتغليف يليق بمناسبتك.","Thoughtfully selected gifts, wrapped for your occasion."],["اطلب تصميم موقعك ↗","Request a website ↗"],["عندك مشروع وعايز نموذج خاص؟","Have a project that needs a custom concept?"],["ابعت نوع الخدمة وفكرتك على البريد.","Send the service you need and your idea by email."],["FOREVER KNIGHT STUDIO · نماذج توضيحية","FOREVER KNIGHT STUDIO · Demonstration concepts"],
    ["دراسة موقع تجريبية · اسم المطعم والقائمة والأسعار افتراضية · لا يتم إرسال طلب أو حجز","Demo restaurant concept · Fictional restaurant, menu, and prices · No orders or bookings are submitted"],
    ["القائمة","Menu"],["حكاية المكان","Our story"],["الحجز","Reservations"],["الطلب","Order"],["موسم جديد.","A new season."],["مائدة تجمعنا.","A table brings us together."],
    ["مساحة هادئة للأطباق الموسمية واللقاءات الطويلة. تصفح القائمة وجرب خطوات الطلب والحجز في هذا النموذج.","A calm space for seasonal dishes and long conversations. Browse the menu and try the demo order and booking flows."],
    ["استكشف القائمة ↓","Explore the menu ↓"],["حجز تجريبي","Demo booking"],["من قائمة الموسم","From the seasonal menu"],["أطباق وأسعار افتراضية لأغراض عرض التصميم.","Fictional dishes and prices for design demonstration purposes."],
    ["مقبلات","Starters"],["رئيسي","Mains"],["حلويات","Desserts"],["سلطة التين والجرجير","Fig and rocket salad"],["جرجير، تين، جوز وصوص عسل.","Rocket, figs, walnuts, and honey dressing."],["185 ج.م","EGP 185"],["أضف للطلب +","Add to order +"],
    ["دجاج بالأعشاب","Herb-roasted chicken"],["دجاج مشوي وخضار موسمي.","Grilled chicken with seasonal vegetables."],["340 ج.م","EGP 340"],["ريزوتو الفطر","Mushroom risotto"],["أرز أربوريو، فطر وبارميزان.","Arborio rice, mushrooms, and parmesan."],["295 ج.م","EGP 295"],
    ["خبز الدار وزيت الزيتون","House bread and olive oil"],["خبز يومي وزيت زيتون وأعشاب.","Daily bread, olive oil, and herbs."],["120 ج.م","EGP 120"],["تارت الليمون","Lemon tart"],["كريمة ليمون وقاعدة زبدة.","Lemon cream with a buttery crust."],["155 ج.م","EGP 155"],["كيك الشوكولاتة","Chocolate cake"],["كاكاو داكن، كريمة خفيفة وتوت.","Dark cocoa, light cream, and berries."],["170 ج.م","EGP 170"],
    ["التفاصيل الصغيرة","The little details"],["هي الحكاية.","make the story."],["جولدن ليف تصور لمطعم موسمي يجمع بين مكونات بسيطة وتقديم هادئ. الصفحة تبيّن كيف تمتد الهوية من الصور والقائمة إلى الطلب والحجز.","Golden Leaf is a concept for a seasonal restaurant built around simple ingredients and thoughtful presentation. It shows how an identity can extend from imagery and menus to ordering and reservations."],
    ["اسم المطعم والأطباق والأسعار كلها افتراضية داخل دراسة العرض.","The restaurant name, dishes, and prices are fictional elements of this concept."],["رتب زيارتك.","Plan your visit."],["املأ النموذج لرؤية تأكيد تجريبي. لا تُحفظ البيانات ولا تُرسل لأي جهة.","Complete the form to see a demo confirmation. The information is not stored or sent anywhere."],
    ["عدد الضيوف","Number of guests"],["شخصان","Two guests"],["3 إلى 4","3 to 4"],["5 أو أكثر","5 or more"],["عرض تأكيد تجريبي","Show demo confirmation"],
    ["GOLDEN LEAF · نموذج موقع مطعم تجريبي من Forever Knight Studio ·","GOLDEN LEAF · Demo restaurant website by Forever Knight Studio ·"],["العودة للمعرض","Back to portfolio"],["طلبك التجريبي","Your demo order"],["0 ج.م","EGP 0"],["لا يتم إرسال الطلب؛ هذه تجربة للواجهة.","No order is submitted; this is an interface demonstration."],["لم تضف أطباقًا بعد.","You have not added any dishes yet."],
    ["الرئيسية","Home"],["النماذج التفاعلية","Interactive demos"],["اطلب شغلك","Request a project"],["تواصل معانا ↗","Contact us ↗"],
    ["معرض تجارب Forever Knight Studio","Forever Knight Studio Demo Gallery"],["دي صفحة فيها نماذج تفاعلية حقيقية: غيّر نص الإعلان وشوفه، جرّب محرر السيرة الذاتية، أضف عناصر للمنيو، وعدّل واجهة موقع تجريبي قدامك.","This page features interactive demonstrations: edit an ad headline, try the résumé builder, add menu items, and customize a website preview."],
    ["ابدأ التجربة ↓","Start exploring ↓"],["اطلب تصميم خاص","Request a custom design"],["كل اللي هنا تجارب أصلية من الاستوديو لتوضيح طريقة الشغل؛ مش مشاريع لعملاء أو ادعاء بأعمال بشرية سابقة.","Everything here is an original studio demonstration of the workflow, not client work or a claim of prior commercial projects."],
    ["نماذج تشتغل قدامك","Interactive work, live"],["اختار، جرّب، وشوف النتيجة.","Choose, try, and see the result."],["كل نموذج فيه عناصر قابلة للتعديل. دي عروض توضيحية قابلة للتخصيص حسب مشروعك.","Each concept includes editable elements and can be customized for your project."],
    ["١. تصميم إعلان سوشيال","1. Social ad design"],["تعديل مباشر + تحميل PNG","Live editing + PNG download"],["اكتب عنوانك واختار لون الهوية، وبعدها حمّل نسخة PNG تجريبية.","Enter a headline, choose a brand color, then download a sample PNG."],["خلّي فكرتك تبان.","Make your idea stand out."],["تحميل التصميم PNG","Download design PNG"],
    ["اكتب بيانات تجريبية وشوف شكل السيرة. زر الطباعة يفتحها كصفحة جاهزة للطباعة أو الحفظ PDF.","Enter sample details to preview the résumé. Print opens a print-ready page you can save as PDF."],
    ["المسمى الوظيفي","Job title"],["نبذة قصيرة","Short summary"],["أهتم ببناء تصاميم واضحة وتجارب رقمية سهلة الاستخدام.","I focus on clear design and easy-to-use digital experiences."],["أحمد أسامة","Ahmed Osama"],["مصمم جرافيك ومطور واجهات","Graphic designer & interface developer"],["الملف المهني · نبذة تعريفية","Professional profile · Summary"],["معاينة مباشرة","Live preview"],
    ["السلة شغالة","Cart is interactive"],["جرّب إضافة أصناف وشوف العدد والإجمالي يتغيروا.","Add items and watch the quantity and total update."],["لحم، جبنة، صوص البيت","Beef, cheese, house sauce"],["مقرمشة مع خلطة التوابل","Crispy with house seasoning"],["عناصر السلة:","Cart items:"],
    ["٤. واجهة موقع لمشروعك","4. Website concept for your business"],["النص يتغير فورًا","Text updates instantly"],["عدّل اسم المشروع والعرض، وشوف معاينة واجهة صفحة الهبوط.","Edit the project name and offer to preview a landing page."],["رسالتك الرئيسية","Your main message"],["عايز نموذج معمول على نشاطك؟","Want a concept tailored to your business?"],["ابعت نوع الخدمة وفكرتك، ونرتب لك نطاق واضح قبل ما نبدأ.","Tell us the service you need and your idea; we will define a clear scope before starting."],["راسل الاستوديو ↗","Contact the studio ↗"],["نماذج تجريبية تفاعلية","Interactive demo concepts"],["العودة للرئيسية ↗","Back to home ↗"],
    ["تصميم رقمي لهوية تستحق الظهور","Digital design with a distinct identity"],["من فكرة بسيطة","From a simple idea"],["إلى تجربة","to an experience"],["تتذكرها.","that lasts."],
    ["أنا أحمد أسامة أبو السعود، مؤسس Forever Knight Studio. أرتّب حضورك الرقمي بتصميم واضح وموقع عملي وتجربة سهلة من أول زيارة.","I'm Ahmed Osama, founder of Forever Knight Studio. I shape your digital presence with clear design, practical websites, and a thoughtful first-visit experience."],
    ["شوف الأعمال والتجارب ↗","Explore work & demos ↗"],["اعرف عنّي ↓","About me ↓"],["استكشف ↗","Explore ↗"],["أنا أحمد. أحب الشغل اللي له هدف.","I'm Ahmed. I believe good work has a purpose."],
    ["ببني Forever Knight Studio عشان أقدم تصميمات ومواقع تساعد أصحاب المشاريع يشرحوا شغلهم بشكل أفضل. اهتمامي مش بالواجهة بس؛ بهتم كمان بترتيب المحتوى، سهولة الاستخدام، والتفاصيل اللي تخلّي العميل يعرف يعمل إيه بعد ما يفتح الصفحة.","I built Forever Knight Studio to help businesses communicate their value through design and websites. I care about more than the interface: content structure, usability, and the details that make the next step obvious."],
    ["الاستوديو بيجمع بين التصميم الجرافيكي، بناء صفحات الويب، وتجهيز المواد الرقمية. النماذج في المعرض تجارب أصلية من إعداد الاستوديو، ومكتوب بوضوح لو كانت افتراضية.","The studio brings together graphic design, web development, and digital materials. Portfolio concepts are original studio demonstrations and are clearly labelled when fictional."],
    ["تصميم بهوية واضحة","Distinct visual identity"],["مواقع متجاوبة","Responsive websites"],["تجربة عملية","Practical user experience"],["تسليم منظم","Organized delivery"],["اقرأ قصتي وطريقة شغلي ↗","Read my story and process ↗"],
    ["خدمات تبدأ من احتياج مشروعك.","Services built around your needs."],["نتفق على المطلوب والملفات والموعد قبل البدء، وكل خدمة تتظبط على محتواك وهويتك.","We agree on deliverables, files, and timing before starting. Each service is tailored to your content and identity."],
    ["هوية وتصميم سوشيال","Brand identity & social design"],["اتجاه بصري متناسق، بوستات وإعلانات تشرح العرض وتوصل الرسالة بوضوح.","A consistent visual direction, posts, and ads that communicate your offer clearly."],
    ["مواقع وصفحات هبوط","Websites & landing pages"],["صفحة موبايل أولًا فيها محتوى مرتب وأزرار تواصل واضحة وسريعة.","Mobile-first pages with structured content and clear, accessible contact actions."],
    ["CV وقوائم ومنيو","CVs, menus & documents"],["مستندات منسقة وسهلة القراءة، للطباعة أو المشاركة كملف PDF.","Well-structured, readable documents prepared for print or PDF sharing."],
    ["واجهات وتجارب رقمية","Interfaces & digital experiences"],["نماذج فيها تصنيفات وسلة أو تفاعلات تساعد على شرح المنتج.","Interactive concepts with categories, carts, and product-focused flows."],
    ["محتوى وترتيب صفحات","Content & page structure"],["تنظيم المعلومات والعناوين قبل التصميم عشان الزائر يفهم الفكرة بسرعة.","Organizing information and headings before design so visitors understand the offer quickly."],
    ["تجهيز ملفات التسليم","Delivery-ready files"],["نسخ منظمة، صور بالمقاسات المطلوبة، وروابط يسهل استخدامها بعد التسليم.","Organized source files, correctly sized assets, and links that are easy to use after delivery."],
    ["نماذج مختلفة، مش قوالب مكررة.","Distinct concepts, not recycled templates."],["شوف الصورة الكبيرة، وبعدها افتح النماذج التفاعلية لتجربة التفاصيل.","See the overview, then open the interactive concepts to explore the details."],
    ["موقع مطعم · نموذج تجريبي","Restaurant website · Demo"],["منيو تفاعلي، طلب تجريبي، وحجز توضيحي.","Interactive menu, demo ordering, and a sample booking flow."],["متجر · نموذج تجريبي","Shop · Demo"],["منتجات وتصنيفات وسلة.","Products, categories, and cart."],["سيرة ذاتية · بيانات افتراضية","CV · Fictional details"],["نموذج كامل للطباعة.","A complete print-ready concept."],["شوف كل الأعمال والتجارب ↗","Explore all work & demos ↗"],
    ["طريقة شغل تعرف فيها كل خطوة.","A process where every step is clear."],["من أول رسالة لحد الملفات، التفاصيل والقرار واضحين للطرفين.","From the first message to final files, expectations and decisions stay clear for both sides."],
    ["01 — اسمع","01 — Listen"],["أفهم الهدف","Understand the goal"],["مين العميل؟ وإيه اللي محتاج يعرفه أو يعمله؟","Who is the customer, and what do they need to know or do?"],
    ["02 — أرتّب","02 — Plan"],["محتوى واتجاه","Content & direction"],["نحدد المحتوى والستايل والوظائف المناسبة قبل التنفيذ.","We define the content, style, and right functionality before building."],
    ["03 — أصمّم","03 — Design"],["بناء ومراجعة","Build & review"],["أجهز الشكل وأراجع وضوحه على الموبايل والكمبيوتر.","I build the design and review it on mobile and desktop."],
    ["04 — أسلّم","04 — Deliver"],["نسخة جاهزة","Ready-to-use delivery"],["تستلم الملفات والروابط المتفق عليها بشكل مرتب.","You receive the agreed files and links in an organized handoff."],
    ["أسئلة بتتكرر.","Frequently asked questions."],["تفاصيل مختصرة تساعدك تعرف تبدأ الطلب بإيه.","A few details to help you prepare your project inquiry."],
    ["إزاي أبدأ طلب؟","How do I start a project?"],["ابعت نوع الخدمة، وصف مختصر لمشروعك، والموعد المتوقع. بعدها نحدد النطاق والتكلفة قبل التنفيذ.","Send the service you need, a short project brief, and your target timeline. We will define scope and pricing before work begins."],
    ["هل النماذج في المعرض شغل عملاء؟","Are the portfolio concepts client projects?"],["المشروعات المعروضة هنا دراسات عرض تجريبية؛ أي مشروع حقيقي سيُذكر بوصفه الصحيح وبإذن صاحبه.","The projects shown here are demonstration concepts. Any real client work will be identified accurately and shown with the owner's permission."],
    ["هل الموقع يشتغل على الموبايل؟","Does the website work on mobile?"],["الصفحات مصممة لتتغير حسب عرض الشاشة، وتعمل من متصفح الهاتف والكمبيوتر.","Pages adapt to different screen sizes and work in mobile and desktop browsers."],
    ["هل أقدر أطلب تغيير بعد التسليم؟","Can I request changes after delivery?"],["نطاق المراجعات والتعديلات يتحدد من البداية مع كل طلب، عشان يبقى واضح قبل ما نبدأ.","The revision scope is agreed at the start of each project, so expectations are clear before work begins."],
    ["قولّي فكرتك وأنا أرتّبها معاك.","Tell me your idea and let's shape it."],["اكتب تفاصيل المشروع وهنرجع لك بنطاق واضح.","Share your project details and we will reply with a clear proposed scope."],
    ["ابدأ محادثة بالبريد ↗","Start an email ↗"],["بناء أفكار رقمية بتفاصيل واضحة.","Building digital ideas with clarity."],["الأعمال ↗","Portfolio ↗"],
    ["الاسم الكامل *","Full name *"],["الاسم","Name"],["اسمك","Your name"],["البريد الإلكتروني *","Email address *"],["اسم الشركة / البراند","Company / brand"],["اسم الشركة (اختياري)","Company name (optional)"],
    ["الخدمة المطلوبة *","Service required *"],["اختر الخدمة","Choose a service"],["الميزانية المتوقعة","Estimated budget"],["اختر نطاقًا تقريبيًا","Choose an approximate range"],["موعد التسليم","Target deadline"],["مثال: خلال 3 أسابيع","e.g. within 3 weeks"],["رابط موقعك أو حسابك","Website or social link"],
    ["وصف المشروع وما الذي تريد تحقيقه؟ *","Project brief and desired outcome *"],["اشرح فكرتك والجمهور المستهدف والنتيجة التي تتوقعها...","Describe your idea, target audience, and the result you want to achieve..."],
    ["أوافق على التواصل معي بخصوص هذا الطلب.","I agree to be contacted about this inquiry."],["إرسال طلب المشروع ↗","Send project inquiry ↗"],["جارٍ الإرسال…","Sending…"],["تم الإرسال ✓","Sent ✓"],
    ["تم استلام طلبك بنجاح. شكرًا لثقتك بنا!","Your inquiry was submitted successfully. Thank you for reaching out!"],["تعذر الإرسال الآن. حاول مرة أخرى.","We couldn't submit the form. Please try again."],["حدث خطأ في الاتصال. حاول مرة أخرى.","A connection error occurred. Please try again."],
    ["لن يتم تحصيل أي مبلغ من خلال هذا النموذج. إرسال الطلب لا يعني بدء التنفيذ أو الموافقة على عرض سعر.","No payment is collected through this form. Submitting an inquiry does not start work or confirm a quote."],
    ["احكي لنا عن مشروعك.","Tell us about your project."],["املأ التفاصيل الأساسية وسنراجع طلبك ونتواصل معك عبر البريد.","Share the key details. We will review your inquiry and reply by email."],
    ["ابدأ مشروعك ↗","Start a project ↗"],["ابدأ مشروعك","Start a project"],["طلب مشروع","Project inquiry"],["تواصل","Contact"],["تابعنا على إنستجرام","Follow us on Instagram"],
    ["Forever Knight Studio | أحمد أسامة","Forever Knight Studio | Ahmed Osama"],
    ["عنّي","About"],["الخدمات","Services"],["الأعمال","Portfolio"],["تواصل","Contact"],
    ["الأمثلة الظاهرة في المعرض دراسات عرض تجريبية من إعداد الاستوديو.","The portfolio examples are demonstration concepts created by the studio."],
    ["خدمات تبدأ من احتياج مشروعك.","Services shaped around your business needs."],
    ["اتجاه بصري متناسق، بوستات وإعلانات تشرح العرض وتوصل الرسالة بوضوح.","A consistent visual direction, posts, and ads that communicate your offer clearly."],
    ["صفحة موبايل أولًا فيها محتوى مرتب وأزرار تواصل واضحة وسريعة.","Mobile-first pages with structured content and clear contact actions."],
    ["مستندات منسقة وسهلة القراءة، للطباعة أو المشاركة كملف PDF.","Readable, well-structured documents prepared for print or PDF sharing."],
    ["نماذج فيها تصنيفات وسلة أو تفاعلات تساعد على شرح المنتج.","Interactive concepts with categories, carts, and product-focused experiences."],
    ["تنظيم المعلومات والعناوين قبل التصميم عشان الزائر يفهم الفكرة بسرعة.","Organizing information and headings so visitors understand your offer quickly."],
    ["نسخ منظمة، صور بالمقاسات المطلوبة، وروابط يسهل استخدامها بعد التسليم.","Organized source files, correctly sized assets, and easy-to-use delivery links."],
    ["نماذج مختلفة، مش قوالب مكررة.","Distinct concepts, not recycled templates."],
    ["شوف الصورة الكبيرة، وبعدها افتح النماذج التفاعلية لتجربة التفاصيل.","See the overview, then open the interactive concepts to explore the details."],
    ["موقع مطعم · نموذج تجريبي","Restaurant website · Demo"],["منيو تفاعلي، طلب تجريبي، وحجز توضيحي.","Interactive menu, demo ordering, and a sample booking flow."],
    ["متجر · نموذج تجريبي","Shop · Demo"],["منتجات وتصنيفات وسلة.","Products, categories, and cart."],
    ["سيرة ذاتية · بيانات افتراضية","CV · Fictional details"],["نموذج كامل للطباعة.","A complete print-ready concept."],
    ["شوف كل الأعمال والتجارب ↗","Explore all work & demos ↗"],["اطلب مشروعك ↗","Request a project ↗"],
    ["Forever Knight Studio | Ahmed Osama","Forever Knight Studio | Ahmed Osama"],
    ["عايز نموذج معمول على نشاطك؟","Want a concept tailored to your business?"],
    ["ابعت نوع الخدمة وفكرتك على البريد.","Email the service you need and your project idea."],
    ["اسم المطعم والأطباق والأسعار كلها افتراضية داخل دراسة العرض.","The restaurant name, dishes, and prices are fictional elements of this concept."],
    ["الاسم والمنتجات والأسعار والتوفر هنا افتراضية بالكامل.","The name, products, prices, and availability shown here are entirely fictional."],
    ["نموذج عرض:","Portfolio sample:"],["صمم CV خاص بي ↗","Create my CV ↗"],
    ["نماذج تجريبية تفاعلية","Interactive demo concepts"],["معرض تجارب Forever Knight Studio","Forever Knight Studio Demo Gallery"],
    ["متجر تجريبي بسلة، موقع مطعم بقائمة وحجز، وسيرة ذاتية كاملة جاهزة للطباعة. افتح كل تجربة وجرّبها بنفسك.","Explore a demo shop with a cart, a restaurant website with menu and booking flows, and a print-ready résumé."],
    ["جرّب الفكرة","Try the idea"],["قبل ما تبدأ مشروعك.","before starting your project."],
    ["نماذج توضيحية تفاعلية للإعلانات والسيرة الذاتية والمنيو وصفحات المواقع. غيّر المحتوى وشوف النتيجة فورًا.","Interactive demonstrations for ads, résumés, menus, and websites. Edit the content and see the result instantly."],
    ["شوف النماذج ↓","Explore demos ↓"],["دي نماذج أصلية للتوضيح من الاستوديو، وليست أعمال عملاء أو مشاريع سابقة مدفوعة.","These are original studio demonstrations, not client projects or paid-work claims."],
    ["نماذج قابلة للتجربة","Try the demos"],["اختار نموذج، عدّل البيانات التجريبية، وجرّب الأدوات.","Choose a demo, edit the sample data, and try the tools."],
    ["تعديل مباشر + تحميل PNG","Live editing + PNG download"],["عنوان الإعلان","Ad headline"],["سطر توضيحي","Supporting line"],
    ["خلّي فكرتك تبان.","Make your idea stand out."],["تصميم يعبّر عن مشروعك","Design that speaks for your business"],
    ["تحميل التصميم PNG","Download design PNG"],["معاينة مباشرة","Live preview"],["السلة شغالة","The cart is interactive"],
    ["جرّب إضافة أصناف وشوف العدد والإجمالي يتغيروا.","Add items and watch the quantity and total update."],
    ["النص يتغير فورًا","Text updates instantly"],["عدّل اسم المشروع والعرض، وشوف معاينة واجهة صفحة الهبوط.","Edit the project name and offer to preview the landing page."],
    ["الرئيسية","Home"],["النماذج التفاعلية","Interactive demos"],["اطلب شغلك","Request a project"],["تواصل معانا ↗","Contact us ↗"],
    ["كل اللي هنا تجارب أصلية من الاستوديو لتوضيح طريقة الشغل؛ مش مشاريع لعملاء أو ادعاء بأعمال بشرية سابقة.","Everything here is an original studio demonstration of the workflow, not client work or a claim of previous commercial projects."],
    ["نماذج تشتغل قدامك","Interactive work, live"],["اختار، جرّب، وشوف النتيجة.","Choose, try, and see the result."],
    ["كل نموذج فيه عناصر قابلة للتعديل. دي عروض توضيحية قابلة للتخصيص حسب مشروعك.","Each concept includes editable elements and can be customized for your project."],
    ["الاسم والمنتجات والأسعار والتوفر هنا افتراضية بالكامل.","The name, products, prices, and availability shown here are entirely fictional."],
    ["دراسة موقع تجريبية · اسم المطعم والقائمة والأسعار افتراضية · لا يتم إرسال طلب أو حجز","Demo restaurant concept · Fictional restaurant, menu, and prices · No orders or bookings are submitted"],
    ["القائمة","Menu"],["حكاية المكان","Our story"],["الطلب","Order"],["موسم جديد.","A new season."],["مائدة تجمعنا.","A table brings us together."],
    ["مساحة هادئة للأطباق الموسمية واللقاءات الطويلة. تصفح القائمة وجرب خطوات الطلب والحجز في هذا النموذج.","A calm place for seasonal dishes and long conversations. Browse the menu and try the demo ordering and booking flows."],
    ["استكشف القائمة ↓","Explore the menu ↓"],["من قائمة الموسم","From the seasonal menu"],["أطباق وأسعار افتراضية لأغراض عرض التصميم.","Fictional dishes and prices for design demonstration purposes."],
    ["مقبلات","Starters"],["رئيسي","Mains"],["حلويات","Desserts"],["سلطة التين والجرجير","Fig and rocket salad"],
    ["جرجير، تين، جوز وصوص عسل.","Rocket, figs, walnuts, and honey dressing."],["أضف للطلب +","Add to order +"],
    ["دجاج بالأعشاب","Herb-roasted chicken"],["دجاج مشوي وخضار موسمي.","Grilled chicken with seasonal vegetables."],
    ["ريزوتو الفطر","Mushroom risotto"],["أرز أربوريو، فطر وبارميزان.","Arborio rice, mushrooms, and parmesan."],
    ["خبز الدار وزيت الزيتون","House bread and olive oil"],["خبز يومي وزيت زيتون وأعشاب.","Daily bread, olive oil, and herbs."],
    ["تارت الليمون","Lemon tart"],["كريمة ليمون وقاعدة زبدة.","Lemon cream with a buttery crust."],
    ["كيك الشوكولاتة","Chocolate cake"],["كاكاو داكن، كريمة خفيفة وتوت.","Dark cocoa, light cream, and berries."],
    ["التفاصيل الصغيرة","The little details"],["هي الحكاية.","make the story."],
    ["جولدن ليف تصور لمطعم موسمي يجمع بين مكونات بسيطة وتقديم هادئ. الصفحة تبيّن كيف تمتد الهوية من الصور والقائمة إلى الطلب والحجز.","Golden Leaf is a concept for a seasonal restaurant built around simple ingredients and thoughtful presentation. It shows how identity extends from imagery and menus to ordering and reservations."],
    ["رتب زيارتك.","Plan your visit."],["املأ النموذج لرؤية تأكيد تجريبي. لا تُحفظ البيانات ولا تُرسل لأي جهة.","Complete the form to see a demo confirmation. Information is not stored or sent anywhere."],
    ["عدد الضيوف","Number of guests"],["شخصان","Two guests"],["3 إلى 4","3 to 4"],["5 أو أكثر","5 or more"],["عرض تأكيد تجريبي","Show demo confirmation"],
    ["العودة للمعرض","Back to portfolio"],["طلبك التجريبي","Your demo order"],["لا يتم إرسال الطلب؛ هذه تجربة للواجهة.","No order is submitted; this is an interface demonstration."],["لم تضف أطباقًا بعد.","You have not added any dishes yet."],
    ["زر الطباعة يفتحها كصفحة جاهزة للطباعة أو الحفظ PDF.","The print button opens a print-ready page that can be saved as PDF."],
    ["ج.م","EGP"],["الإجمالي","Total"],["احكي لنا عن مشروعك.","Tell us about your project."],
    ["Forever Knight Studio | أحمد أسامة","Forever Knight Studio | Ahmed Osama"],
    ["الشركة / البراند","Company / brand"],
    ["Brand Identity","هوية بصرية"],["Social Media Design","تصميم سوشيال ميديا"],["Website / Landing Page","موقع إلكتروني / صفحة هبوط"],["E-commerce","متجر إلكتروني"],["CV & Documents","سيرة ذاتية ومستندات"],["Custom Digital Project","مشروع رقمي مخصص"],
    ["Under $100","أقل من 100 دولار"],["$100–$300","100–300 دولار"],["$300–$700","300–700 دولار"],["$700+","أكثر من 700 دولار"],["Not sure yet","لم أحدد بعد"],
    ["السلة والحساب شغالين","Cart and totals update live"],
    ["عن أحمد أسامة أبو السعود ومبادئ العمل في Forever Knight Studio.","About Ahmed Osama and the working principles of Forever Knight Studio."],
    ["معرض تجريبي متكامل لمشاريع التصميم والتجارة الإلكترونية والسير الذاتية.","A portfolio of design, e-commerce, and résumé demonstrations."],
    ["نماذج تفاعلية وتجارب تصميم من Forever Knight Studio.","Interactive concepts and design experiences by Forever Knight Studio."],
    ["نماذج الأعمال | Forever Knight Studio","Selected Work | Forever Knight Studio"],
    ["نماذج تفاعلية | Forever Knight Studio","Interactive Demos | Forever Knight Studio"],
    ["CV نموذجي | Forever Knight Studio","CV Sample | Forever Knight Studio"],
    ["NOURA | متجر نباتات وهدايا","NOURA | Plants & Gifts"],
    ["عن أحمد أسامة أبو السعود ومبادئ العمل في Forever Knight Studio.","About Ahmed Osama and the working principles of Forever Knight Studio."],
    ["Forever Knight Studio — digital design, brand identity and web experiences.","Forever Knight Studio — design, brand identity, and digital experiences for growing businesses."],
    ["Forever Knight Studio: تصميم هويات ومواقع وتجارب رقمية من أحمد أسامة أبو السعود.","Forever Knight Studio: Brand identities, websites, and digital experiences by Ahmed Osama."],
    ["تجارب تصميم رقمية من Forever Knight Studio.","Digital design experiences by Forever Knight Studio."],
    ["سيرة ذاتية تصميمية لشخصية افتراضية؛ المحتوى للتوضيح فقط.","A résumé design for a fictional persona; content is for demonstration only."],
    ["FOREVER KNIGHT STUDIO · نموذج مطعم تجريبي","FOREVER KNIGHT STUDIO · Restaurant demo"],
    ["نماذج تفاعلية للإعلانات والسير الذاتية والقوائم وصفحات المواقع من إعداد Forever Knight Studio.","Interactive demonstrations for ads, résumés, menus, and websites by Forever Knight Studio."],
    ["متجر تجريبي لنباتات وهدايا من Forever Knight Studio.","A demo plants and gifts shop by Forever Knight Studio."],
    ["دراسة تصميم تجريبية لموقع مطعم من Forever Knight Studio.","A restaurant website design concept by Forever Knight Studio."],
    ["نموذج سيرة ذاتية افتراضي من Forever Knight Studio.","A fictional résumé design sample by Forever Knight Studio."],
    ["البريد الإلكتروني ↗","Email us ↗"],["إنستجرام ↗","Instagram ↗"],["افتح صفحة التواصل ↗","Open contact page ↗"],["قولّي فكرتك وأنا أرتّبها معاك.","Tell me your idea and let's shape it."],["اكتب تفاصيل المشروع في صفحة التواصل المخصصة.","Share your project details on our dedicated contact page."],["البريد الإلكتروني","Email"],["تواصل معنا | Forever Knight Studio","Contact | Forever Knight Studio"],["أوافق على التواصل معي بخصوص هذا الطلب.","I agree to be contacted about this inquiry."],["الخدمة المطلوبة *","Service required *"],["اسم الشركة / البراند","Company / brand"],["اسمك","Your name"],["اختياري","Optional"],["مثال: خلال 3 أسابيع","e.g. within 3 weeks"],["اكتب الفكرة والجمهور المستهدف وأي تفاصيل مهمة...","Describe your idea, audience, and any important details..."],["احكي لنا عن المشروع والنتيجة التي تريدها *","Tell us about your project and desired outcome *"],["احكي لنا عن مشروعك.","Tell us about your project."],["املأ التفاصيل التالية وسنراجع طلبك ونتواصل معك عبر البريد الإلكتروني.","Share the details below. We will review your inquiry and reply by email."],["إرسال الطلب ↗","Send inquiry ↗"],["إرسال طلب المشروع ↗","Send project inquiry ↗"],["جارٍ الإرسال…","Sending…"],["تم الإرسال ✓","Sent ✓"],["تم استلام طلبك بنجاح. شكرًا لثقتك بنا!","Your inquiry was submitted successfully. Thank you for reaching out!"],["تعذر إرسال الطلب. حاول مرة أخرى.","Unable to submit. Please try again."],["خطأ في الاتصال. حاول مرة أخرى.","Connection error. Please try again."],["إرسال الطلب مجاني ولا يعني بدء التنفيذ أو الموافقة على عرض سعر.","Submitting is free and does not start work or confirm a quote."],["افتح صفحة التواصل ↗","Open contact page ↗"],
    ["من نحن | Forever Knight Studio","About | Forever Knight Studio"],["الصفحة الرئيسية","Home"],["اختر طريقة التواصل المناسبة ليك.","Choose the best way to contact the studio."],["قولّي فكرتك وأنا أرتّبها معاك.","Tell us about your project and let's shape it."],["اكتب تفاصيل المشروع في صفحة التواصل المخصصة.","Share your project details on our dedicated contact page."],["البريد الإلكتروني ↗","Email us ↗"],["إنستجرام ↗","Instagram ↗"],["البريد الإلكتروني","Email"],["تواصل معنا | Forever Knight Studio","Contact | Forever Knight Studio"],["موقع إلكتروني / صفحة هبوط","Website / Landing Page"],["هوية بصرية","Brand Identity"],["سيرة ذاتية ومستندات","CV & Documents"],["مشروع رقمي مخصص","Custom Digital Project"],["تصميم سوشيال ميديا","Social Media Design"],["متجر إلكتروني","E-commerce"],["أقل من 100 دولار","Under $100"],["100–300 دولار","$100–$300"],["300–700 دولار","$300–$700"],["أكثر من 700 دولار","$700+"],["لم أحدد بعد","Not sure yet"],
  ];
  const arToEn = Object.fromEntries(pairs);
  const enToAr = {};
  for (const [ar, en] of pairs) if (!(en in enToAr)) enToAr[en] = ar;
  const byLang = { en: arToEn, ar: enToAr };
  let lang = "ar";
  try { lang = localStorage.getItem("fks-language") || document.documentElement.lang || "ar"; } catch (_) {}
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  if (lang !== "en") lang = "ar";
  function translateValue(value, map) {
    if (!value) return value;
    const trimmed = value.trim();
    if (map[trimmed]) return value.replace(trimmed, map[trimmed]);
    return value;
  }
  function translateElementTree(root, map) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const original = originalTextNodes.get(node);
      node.nodeValue = translateValue(original, map);
    });
    root.querySelectorAll("*").forEach(el => {
      ["placeholder","title","aria-label","alt"].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        if (!originalAttributes.has(el)) originalAttributes.set(el, {});
        const values = originalAttributes.get(el);
        if (!(attr in values)) values[attr] = el.getAttribute(attr);
        el.setAttribute(attr, translateValue(values[attr], map));
      });
    });
    root.querySelectorAll("[data-fks-ar][data-fks-en]").forEach(el => {
      el.textContent = lang === "ar" ? el.getAttribute("data-fks-ar") : el.getAttribute("data-fks-en");
    });
  }
  function setLanguage(next) {
    lang = next;
    const map = byLang[lang];
    translateElementTree(document.body, map);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.style.fontFamily = lang === "ar" ? 'Tahoma,"Segoe UI",Arial,sans-serif' : 'Arial,"Segoe UI",sans-serif';
    const button = document.getElementById("fks-language-switch");
    if (button) {
      button.textContent = lang === "ar" ? "EN" : "عربي";
      button.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
      button.title = button.getAttribute("aria-label");
    }
    const hidden = document.getElementById("languageField");
    if (hidden) hidden.value = lang === "ar" ? "Arabic" : "English";
    try { localStorage.setItem("fks-language", lang); } catch (_) {}
    const titleMap = map;
    document.title = translateValue(document.title, titleMap);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = translateValue(description.content, titleMap);
    document.querySelectorAll(".fks-footer-actions a").forEach(el => {
      if (el.hasAttribute("data-fks-ar")) el.textContent = lang === "ar" ? el.getAttribute("data-fks-ar") : el.getAttribute("data-fks-en");
    });
  }
  const host = document.querySelector("header.nav, header.top, .nav, .top, header");
  if (host && !document.getElementById("fks-language-switch")) {
    const button = document.createElement("button");
    button.id = "fks-language-switch";
    button.type = "button";
    button.className = "fks-language-switch";
    button.style.cssText = "background:transparent;border:1px solid #d6b66f;color:inherit;padding:8px 12px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer;min-width:48px;flex-shrink:0";
    button.addEventListener("click", () => setLanguage(lang === "ar" ? "en" : "ar"));
    host.appendChild(button);
  }
  const observer = new MutationObserver(records => {
    const relevant = records.some(record => record.target.id !== "fks-language-switch" && !record.target.closest?.(".fks-language-switch"));
    if (relevant) translateElementTree(document.body, byLang[lang]);
  });
  observer.observe(document.body, {childList:true,subtree:true});
  setLanguage(lang);
})();