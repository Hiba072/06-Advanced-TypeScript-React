# Day 01 • Trainer walkthrough

Use these notes to prepare your own explanation. Student review is pending.

## What are we assessing?

نقيس الانتقال من JavaScript إلى Strict TypeScript مع Git واختبارات فعلية. اخترنا NexaOps لأن الطلب يجمع بيانات متداخلة وحسابات يمكن التحقق منها يدوياً. المطلوب اليوم البحث والتصفية والحساب وفحص المدخلات. لا توجد واجهة أو قاعدة بيانات.

## Read the files in execution order

1. **baseline/data/orders.js** defines two fictional orders. **baseline/src/orders.js** يحسب مباشرة، و **demo.js** يعرض النتيجة لكل حالة. النص "2" أصبح رقماً تلقائياً، والكمية المفقودة أعطت NaN، والوصول إلى null سبّب استثناء.
2. **Technical-Assessment/examples/price.js and price.ts** compare dynamic and typed parameters. **exercises/contracts.ts** يحتوي أخطاء مقصودة يفحصها المترجم فقط. لا تشغّله كبرنامج.
3. **src/domain/order.ts** defines Customer, Product, Order and OrderItem. كل Order يحمل customerId ومصفوفة items. كل عنصر يشير إلى منتج ويحفظ الكمية والسعر وقت الطلب.
4. **src/data/catalog.ts** provides known IDs. **src/data/payloads.ts** يضع البيانات السليمة والخاطئة معاً لاختبار استمرار التنفيذ.
5. **src/validation/order.ts** checks parseOrder, parseItem and calendarDate. افحص كيف يتأكد من التاريخ بإعادة تحويله إلى نص، حتى لا يصبح يوم غير موجود من الشهر التالي مقبولاً.
6. **src/services/orders.ts** contains byCustomer, byStatus, itemTotal, total and summary. راجع safeCents عند الضرب والجمع. السنتات أعداد صحيحة فلا نحتاج إلى التقريب.
7. **src/index.ts** routes each result to output. **tests/orders.test.js** يقارن النتائج مع الأساس، ويتحقق من الحالات الفارغة والحقول المفقودة والأرقام غير الآمنة واستقلال النسخة الجديدة عن المدخل.

## Trace one order aloud

تبدأ O1 كقيمة unknown. يتحقق parseOrder من شكل الكائن ومعرّف C1 والحالة pending والتاريخ. يقرأ parseItem السطرين ويتأكد من وجود P1 وP2 ومن صحة الأرقام. يبني كائناً جديداً ويتحقق من المجموع قبل إرجاع ok بقيمة true. يحسب total قيمة السطرين 2 × 125 + 2 × 350 = 950 سنتاً. يعرض البرنامج الطلب ويحفظه في الذاكرة للتقرير. عند تمرير "2" بدلاً من 2 يرجع الخطأ items[0].quantity ولا يضاف الطلب. يستمر البرنامج حتى O2 الملغى. يظهر في العدد دون إضافة 250 سنتاً.

## Likely questions

- **Why strict?** يكشف المترجم معاملات بلا نوع مستنتج واستعمال null دون فحص. يضيف noUncheckedIndexedAccess احتمال غياب العنصر الأول. الأنواع تختفي عند التشغيل، لذلك نحتاج runtime validation.
- **any vs unknown?** يسمح any بالوصول دون دليل. يفرض unknown إثبات النوع أولاً. يسمى تضييق الاحتمالات عبر typeof أو دالة مثل statusValue باسم narrowing.
- **interface vs type?** تصف interface شكل كائن مثل Order. يستطيع type أيضاً تسمية اتحاد مثل OrderStatus الذي يسمح بأربع قيم محددة.
- **What is a discriminated union?** في Result<Order> يحدد ok الفرع. عند النجاح يمكن قراءة data وعند الفشل يمكن قراءة error. يتحقق never من عدم نسيان فرع جديد.
- **Why check overflow?** قد يكون كل رقم آمناً بمفرده ويتجاوز حاصل الضرب الحد الآمن. نرفض الطلب، وعند تجاوز مجموع التقرير الحد نعرض تعذر الحساب.
- **What remains risky?** لا يثبت فحص السعر أنه السعر الصحيح تجارياً. لا يوجد منع لتكرار الطلب أو حجز للمخزون.
- **What do the commands prove?** يفحص type-check الأنواع دون إخراج ملفات، ويفحص lint أنماط الكود، وتشغّل tests أمثلة فعلية، وينتج build ملفات JavaScript.
- **Why a feature branch and PR?** يعزل الفرع التغييرات ويتيح طلب الدمج مراجعة الفرق والأدلة قبل الموافقة. كتب Codex الكود والاختبارات والوثائق وشغّل الأوامر. مسؤولية الفهم والمراجعة تبقى على الطالب.

## Personal review and demo

Run baseline → assessment → type-check → lint → test → build → demo. Predict O1 and O2 first. Explain the rejected line and the empty completed filter. Review every file with `git diff main...HEAD`, especially parseOrder, safeCents, summary, the compile-only exercises and overflow tests. Personalize the exit ticket before requesting publication.
