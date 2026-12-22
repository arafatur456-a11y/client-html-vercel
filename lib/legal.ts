import type { L } from "./data";

/**
 * Terms & Conditions, Reservation/Cancellation/Refund, Privacy and Cookie policies.
 * Arabic is the client's document ("وثيقة الشروط والأحكام وسياسة الخصوصية - وسم العقارية") word for word;
 * English is a faithful translation of it. Company contact details come from SITE in lib/data.ts.
 */

export type Block =
  | { p: L }
  | { list: L[]; title?: L }
  | { table: { head: L[]; rows: L[][] } };

export type Section = { h: L; body: Block[] };
export type Part = { id: string; title: L; intro?: L; sections: Section[] };
export type Doc = { title: L; lead: L; parts: Part[] };

export const LAST_UPDATED: L = { ar: "22 ديسمبر 2026", en: "22 December 2026" };

/* ------------------------------------------------------------------ terms */

const terms: Part = {
  id: "terms",
  title: { ar: "الشروط والأحكام", en: "Terms & Conditions" },
  sections: [
    {
      h: { ar: "المقدمة", en: "Introduction" },
      body: [
        {
          p: {
            ar: "مرحبًا بكم في الموقع الإلكتروني لوسم العقارية. يهدف الموقع إلى توفير تجربة رقمية متكاملة للعملاء تتيح لهم استعراض المشاريع العقارية والوحدات المتاحة، والاطلاع على المواصفات والأسعار وخطط السداد، وتسجيل الاهتمام، وحجز الوحدات، وإتمام عمليات دفع مبالغ الحجز إلكترونيًا.",
            en: "Welcome to the Wasm Real Estate website. The website aims to give customers a complete digital experience: browsing real estate projects and available units, reviewing specifications, prices and payment plans, registering interest, reserving units, and paying reservation amounts online.",
          },
        },
        {
          p: {
            ar: "يخضع استخدام الموقع والخدمات المقدمة من خلاله لهذه الشروط والأحكام والأنظمة واللوائح المعمول بها في المملكة العربية السعودية.",
            en: "Use of the website and the services provided through it is subject to these Terms & Conditions and to the laws and regulations in force in the Kingdom of Saudi Arabia.",
          },
        },
      ],
    },
    {
      h: { ar: "استخدام الموقع والأهلية القانونية", en: "Use of the website and legal capacity" },
      body: [
        { p: { ar: "يلتزم المستخدم بما يلي:", en: "The user agrees to:" } },
        {
          list: [
            { ar: "استخدام الموقع للأغراض المشروعة.", en: "Use the website for lawful purposes only." },
            { ar: "تقديم معلومات شخصية صحيحة ومحدثة.", en: "Provide accurate, up-to-date personal information." },
            { ar: "عدم انتحال شخصية الغير.", en: "Not impersonate anyone else." },
            { ar: "عدم إجراء حجوزات وهمية أو احتيالية.", en: "Not make fake or fraudulent reservations." },
            { ar: "عدم محاولة تعطيل الموقع أو الوصول غير المصرح به إلى أنظمته.", en: "Not attempt to disrupt the website or gain unauthorised access to its systems." },
            { ar: "توفر الأهلية القانونية اللازمة لإجراء الحجوزات والمعاملات العقارية.", en: "Have the legal capacity required to make reservations and real estate transactions." },
          ],
        },
      ],
    },
    {
      h: { ar: "التسجيل والحسابات الشخصية", en: "Registration and personal accounts" },
      body: [
        {
          p: {
            ar: "قد يتطلب الاستفادة من بعض الخدمات إنشاء حساب شخصي أو التحقق من رقم الجوال أو البريد الإلكتروني.",
            en: "Some services may require creating a personal account or verifying a mobile number or email address.",
          },
        },
        {
          p: {
            ar: "يتحمل المستخدم مسؤولية المحافظة على سرية بيانات الدخول إلى حسابه، وإبلاغ الشركة عند الاشتباه في أي استخدام غير مصرح به.",
            en: "The user is responsible for keeping their login details confidential and for notifying the company of any suspected unauthorised use.",
          },
        },
      ],
    },
    {
      h: { ar: "المشاريع والوحدات العقارية", en: "Projects and real estate units" },
      body: [
        { p: { ar: "يعرض الموقع المشاريع والوحدات العقارية التابعة لوسم العقارية، بما يشمل:", en: "The website presents Wasm Real Estate's projects and units, including:" } },
        {
          list: [
            { ar: "موقع المشروع.", en: "The project's location." },
            { ar: "مساحة الوحدة العقارية.", en: "The unit's area." },
            { ar: "عدد الغرف والمرافق.", en: "The number of rooms and facilities." },
            { ar: "المخططات الهندسية.", en: "Engineering plans." },
            { ar: "المواصفات والتشطيبات.", en: "Specifications and finishes." },
            { ar: "الأسعار وخطط السداد.", en: "Prices and payment plans." },
            { ar: "حالة توفر الوحدة.", en: "The unit's availability status." },
            { ar: "مواعيد التسليم للمشاريع تحت الإنشاء.", en: "Handover dates for projects under construction." },
            { ar: "التراخيص العقارية ذات الصلة.", en: "The relevant real estate licences." },
          ],
        },
      ],
    },
    {
      h: { ar: "حالة توفر الوحدات العقارية", en: "Unit availability status" },
      body: [
        { p: { ar: "يتم تصنيف الوحدات العقارية حسب حالتها في نظام الحجز الإلكتروني على النحو التالي:", en: "Units are classified by their status in the online reservation system as follows:" } },
        {
          table: {
            head: [
              { ar: "الحالة", en: "Arabic term" },
              { ar: "Status in English", en: "Status" },
              { ar: "الوصف والتصنيف النظامي", en: "Description" },
            ],
            rows: [
              [{ ar: "متاحة", en: "متاحة" }, { ar: "Available", en: "Available" }, { ar: "وحدة متوفرة ويمكن البدء بإجراءات حجزها.", en: "The unit is available and its reservation can begin." }],
              [{ ar: "قيد الحجز", en: "قيد الحجز" }, { ar: "Pending", en: "Pending" }, { ar: "وحدة يجري استكمال إجراءات حجزها أو التحقق من الدفع.", en: "The unit's reservation or payment verification is in progress." }],
              [{ ar: "محجوزة", en: "محجوزة" }, { ar: "Reserved", en: "Reserved" }, { ar: "وحدة تم تأكيد حجزها وفق الشروط المعتمدة.", en: "The unit's reservation has been confirmed under the approved terms." }],
              [{ ar: "مباعة", en: "مباعة" }, { ar: "Sold", en: "Sold" }, { ar: "وحدة تم التعاقد على بيعها ولم تعد متاحة للحجز.", en: "A sale contract has been signed and the unit is no longer available." }],
            ],
          },
        },
        {
          p: {
            ar: "يتم تأكيد حالة الوحدة بناءً على بيانات نظام الحجز المعتمد، ولا يُعد مجرد استعراض الوحدة أو إضافتها إلى المفضلة حجزًا لها.",
            en: "A unit's status is confirmed from the approved reservation system's data. Viewing a unit or adding it to favourites does not reserve it.",
          },
        },
      ],
    },
    {
      h: { ar: "الأسعار والرسوم والضرائب", en: "Prices, fees and taxes" },
      body: [
        {
          p: {
            ar: "تعرض الأسعار بالريال السعودي، ويتم توضيح الرسوم والضرائب المطبقة، إن وجدت، قبل إتمام عملية الحجز والتعاقد.",
            en: "Prices are shown in Saudi riyals. Any applicable fees and taxes are stated before the reservation and contract are completed.",
          },
        },
        {
          p: {
            ar: "يجوز للشركة تحديث أسعار الوحدات التي لم ترتبط بحجز أو التزام تعاقدي نافذ، دون المساس بحقوق العملاء الناشئة عن الاتفاقيات المعتمدة.",
            en: "The company may update the prices of units not tied to a reservation or a binding contractual commitment, without affecting customers' rights under approved agreements.",
          },
        },
      ],
    },
    {
      h: { ar: "الحجز الإلكتروني", en: "Online reservation" },
      body: [
        {
          p: {
            ar: "يتيح الموقع للعميل اختيار الوحدة العقارية واستكمال بياناته والاطلاع على شروط الحجز ودفع مبلغ الحجز إلكترونيًا.",
            en: "The website lets customers choose a unit, complete their details, review the reservation terms and pay the reservation amount online.",
          },
        },
        {
          title: { ar: "لا يعتبر الحجز مؤكدًا إلا بعد:", en: "A reservation is confirmed only after:" },
          list: [
            { ar: "استكمال البيانات المطلوبة.", en: "The required details are completed." },
            { ar: "الموافقة على شروط الحجز.", en: "The reservation terms are accepted." },
            { ar: "نجاح عملية الدفع والتحقق منها.", en: "The payment succeeds and is verified." },
            { ar: "إصدار إشعار رسمي بتأكيد الحجز.", en: "An official reservation confirmation is issued." },
          ],
        },
        { p: { ar: "ويخضع الحجز للمدة والشروط الموضحة للعميل قبل الدفع.", en: "The reservation is subject to the period and terms shown to the customer before payment." } },
      ],
    },
    {
      h: { ar: "الدفع الإلكتروني", en: "Online payment" },
      body: [
        {
          p: {
            ar: "تتم المدفوعات الإلكترونية من خلال وسائل الدفع المعتمدة ومقدمي خدمات الدفع المرخص لهم وفق الأنظمة المعمول بها في المملكة.",
            en: "Online payments are made through approved payment methods and licensed payment service providers, in line with the regulations in force in the Kingdom.",
          },
        },
        {
          p: {
            ar: "يلتزم العميل باستخدام وسيلة دفع مصرح له باستخدامها، والتأكد من صحة البيانات قبل إتمام العملية.",
            en: "The customer must use a payment method they are authorised to use and check the details before completing the transaction.",
          },
        },
        {
          p: {
            ar: "يتم إصدار إشعار إلكتروني بالعملية المالية بعد التحقق من نجاحها. وفي حال حدوث خطأ تقني أو خصم مبلغ دون تأكيد الحجز، تتم مراجعة العملية المالية ومعالجة المبلغ وفق سياسة الاسترداد والإجراءات المعتمدة.",
            en: "An electronic notice of the transaction is issued once it is verified. If a technical error occurs, or an amount is charged without the reservation being confirmed, the transaction is reviewed and the amount handled under the refund policy and approved procedures.",
          },
        },
      ],
    },
    {
      h: { ar: "الحجز وعقد البيع النهائي", en: "Reservation and the final sale contract" },
      body: [
        {
          p: {
            ar: "لا يُعد دفع مبلغ الحجز وحده عقد بيع نهائيًا أو نقلًا لملكية الوحدة العقارية.",
            en: "Paying the reservation amount is not, on its own, a final sale contract or a transfer of the unit's ownership.",
          },
        },
        {
          p: {
            ar: "ويتم استكمال عملية البيع من خلال توقيع العقود المعتمدة واستيفاء المتطلبات المالية والنظامية والإجراءات اللازمة. تبقى الحقوق والالتزامات الناتجة عن اتفاقية الحجز سارية وفق شروطها إلى حين استكمال البيع أو إنهاء الحجز.",
            en: "The sale is completed by signing the approved contracts and meeting the necessary financial, regulatory and procedural requirements. Rights and obligations under the reservation agreement remain in force on its terms until the sale is completed or the reservation ends.",
          },
        },
      ],
    },
    {
      h: { ar: "البيع على الخارطة", en: "Off-plan sales" },
      body: [
        {
          p: {
            ar: "تخضع المشاريع العقارية تحت الإنشاء للأنظمة واللوائح المنظمة لبيع وتأجير المشروعات العقارية على الخارطة، والتراخيص الصادرة عن الهيئة العامة للعقار.",
            en: "Real estate projects under construction are subject to the laws and regulations governing off-plan sale and lease of real estate projects, and to the licences issued by the Real Estate General Authority.",
          },
        },
        {
          p: {
            ar: "وتتم معالجة مبالغ الحجز والدفعات المالية وإيداعها وفق المتطلبات النظامية وحساب الضمان المخصص للمشروع، بحسب نوع الترخيص ومرحلة المشروع.",
            en: "Reservation amounts and payments are handled and deposited in line with regulatory requirements and the project's escrow account, according to the licence type and the project's stage.",
          },
        },
      ],
    },
    {
      h: { ar: "الصور والمخططات والتصاميم", en: "Images, plans and designs" },
      body: [
        {
          p: {
            ar: "قد يتضمن الموقع صورًا فوتوغرافية أو تصاميم معمارية أو نماذج ثلاثية الأبعاد أو صورًا توضيحية للمشاريع العقارية.",
            en: "The website may include photographs, architectural designs, 3D models or illustrative images of the projects.",
          },
        },
        {
          p: {
            ar: "يتم توضيح طبيعة المواد التوضيحية عند عرضها، وتخضع المواصفات النهائية للوحدات للمخططات والمواصفات المعتمدة والالتزامات التعاقدية، دون الإخلال بحقوق المشتري.",
            en: "Illustrative material is identified as such where it is shown. Final unit specifications follow the approved plans and specifications and the contractual commitments, without prejudice to the buyer's rights.",
          },
        },
      ],
    },
    {
      h: { ar: "التمويل العقاري", en: "Real estate financing" },
      body: [
        {
          p: {
            ar: "في حال توفير خدمات أو عروض التمويل العقاري عبر جهات تمويلية، فإن الموافقة على التمويل تخضع لشروط وإجراءات الجهة التمويلية المختصة. ولا يُعد تسجيل الاهتمام أو تقديم طلب التمويل موافقة نهائية عليه.",
            en: "Where financing services or offers are provided through financing institutions, approval is subject to that institution's terms and procedures. Registering interest or applying for financing is not a final approval.",
          },
        },
      ],
    },
    {
      h: { ar: "الملكية الفكرية", en: "Intellectual property" },
      body: [
        {
          p: {
            ar: "تعود حقوق المحتوى المملوك لوسم العقارية، بما يشمل العلامات التجارية والشعارات والصور والتصاميم والنصوص والمخططات والمواد التسويقية، إلى الشركة أو أصحاب الحقوق المرخص لها باستخدامها. ولا يجوز نسخها أو نشرها أو استخدامها تجاريًا دون الحصول على الإذن اللازم.",
            en: "Rights in content owned by Wasm Real Estate, including trademarks, logos, images, designs, text, plans and marketing material, belong to the company or to the rights holders who licensed it. They may not be copied, published or used commercially without the necessary permission.",
          },
        },
      ],
    },
    {
      h: { ar: "حدود المسؤولية", en: "Limitation of liability" },
      body: [
        {
          p: {
            ar: "تسعى الشركة إلى ضمان دقة المعلومات واستمرارية عمل الموقع، إلا أن بعض الخدمات قد تتأثر بأعمال الصيانة أو الأعطال التقنية أو الظروف الخارجة عن السيطرة.",
            en: "The company works to keep information accurate and the website available, but some services may be affected by maintenance, technical faults or circumstances beyond its control.",
          },
        },
        {
          p: {
            ar: "وتتم معالجة الأخطاء المتعلقة بالحجوزات والمدفوعات وفق الإجراءات المعتمدة، دون الانتقاص من الحقوق النظامية والتعاقدية للعملاء.",
            en: "Errors relating to reservations and payments are handled under the approved procedures, without diminishing customers' statutory and contractual rights.",
          },
        },
      ],
    },
    {
      h: { ar: "تعديل الشروط والأحكام", en: "Changes to these terms" },
      body: [
        {
          p: {
            ar: "يجوز تحديث هذه الشروط والأحكام عند الحاجة، ويتم نشر النسخة المحدثة على الموقع مع بيان تاريخ آخر تحديث.",
            en: "These Terms & Conditions may be updated when needed; the updated version is published on the website with its last-updated date.",
          },
        },
        {
          p: {
            ar: "ولا تؤثر التعديلات اللاحقة على الحقوق والالتزامات الناشئة عن الحجوزات والعقود السابقة، إلا وفق ما يسمح به النظام والاتفاقيات المعتمدة.",
            en: "Later changes do not affect rights and obligations arising from earlier reservations and contracts, except as the law and the approved agreements allow.",
          },
        },
      ],
    },
    {
      h: { ar: "القانون المعمول به وتسوية النزاعات", en: "Governing law and disputes" },
      body: [
        {
          p: {
            ar: "تخضع هذه الشروط والأحكام للأنظمة واللوائح المعمول بها في المملكة العربية السعودية، ويتم النظر في النزاعات من خلال الجهات المختصة وفقًا للنظام والاتفاقيات التعاقدية.",
            en: "These Terms & Conditions are governed by the laws and regulations in force in the Kingdom of Saudi Arabia. Disputes are heard by the competent authorities in accordance with the law and the contractual agreements.",
          },
        },
      ],
    },
  ],
};

/* ------------------------------------------------- reservation & refunds */

const refunds: Part = {
  id: "reservation",
  title: { ar: "سياسة الحجز والإلغاء والاسترداد", en: "Reservation, Cancellation & Refund Policy" },
  sections: [
    {
      h: { ar: "مبلغ الحجز", en: "Reservation amount" },
      body: [
        {
          p: {
            ar: "يتم تحديد مبلغ الحجز لكل وحدة أو مشروع، ويظهر المبلغ للعميل بشكل واضح قبل إتمام عملية الدفع، مع توضيح طبيعته وما إذا كان سيحتسب ضمن قيمة الوحدة عند إتمام البيع.",
            en: "A reservation amount is set for each unit or project and shown clearly to the customer before payment, along with what it is and whether it counts towards the unit's price when the sale completes.",
          },
        },
      ],
    },
    {
      h: { ar: "تأكيد الحجز", en: "Reservation confirmation" },
      body: [
        {
          p: {
            ar: "يتم تأكيد الحجز بعد التحقق من عملية الدفع وتوفر الوحدة واستيفاء المتطلبات الموضحة في اتفاقية الحجز.",
            en: "A reservation is confirmed after the payment is verified, the unit is confirmed available and the requirements in the reservation agreement are met.",
          },
        },
        {
          title: { ar: "يتلقى العميل إشعارًا إلكترونيًا يتضمن:", en: "The customer receives an electronic notice that includes:" },
          list: [
            { ar: "الرقم المرجعي للحجز.", en: "The reservation reference number." },
            { ar: "اسم المشروع ورقم الوحدة العقارية.", en: "The project name and unit number." },
            { ar: "قيمة الوحدة ومبلغ الحجز المدفوع.", en: "The unit price and the reservation amount paid." },
            { ar: "تاريخ الحجز وتاريخ انتهاء مدته.", en: "The reservation date and its expiry date." },
            { ar: "الخطوات التالية لاستكمال الشراء.", en: "The next steps to complete the purchase." },
          ],
        },
      ],
    },
    {
      h: { ar: "مدة الحجز", en: "Reservation period" },
      body: [
        {
          p: {
            ar: "تحدد مدة الحجز في اتفاقية الحجز الخاصة بالوحدة، ويتم إبلاغ العميل بتاريخ انتهائها قبل الدفع. ويجوز تمديد الحجز بموافقة الشركة وفق الشروط المتفق عليها.",
            en: "The reservation period is set in the unit's reservation agreement, and the customer is told its expiry date before paying. It may be extended with the company's approval under the agreed terms.",
          },
        },
      ],
    },
    {
      h: { ar: "انتهاء مدة الحجز", en: "Expiry of the reservation" },
      body: [
        {
          p: {
            ar: "في حال انتهاء مدة الحجز دون استكمال الإجراءات المطلوبة أو الاتفاق على تمديده، يتم التعامل مع الحجز ومبالغه وفق اتفاقية الحجز والأنظمة المعمول بها، ويجوز إعادة طرح الوحدة للبيع بعد إنهاء الحجز بصورة نظامية.",
            en: "If the reservation period ends without the required steps being completed or an extension being agreed, the reservation and its amounts are handled under the reservation agreement and the applicable regulations, and the unit may be offered for sale again once the reservation has been lawfully ended.",
          },
        },
      ],
    },
    {
      h: { ar: "إلغاء الحجز من قبل العميل", en: "Cancellation by the customer" },
      body: [
        {
          p: {
            ar: "يمكن للعميل تقديم طلب إلغاء الحجز من خلال حسابه الإلكتروني أو قنوات التواصل الرسمية. وتحدد قابلية استرداد مبلغ الحجز وأي شروط أو استقطاعات مشروعة وفق الاتفاقية التي وافق عليها العميل قبل الدفع، وبما لا يخالف الأنظمة المعمول بها.",
            en: "The customer may request cancellation through their online account or the official contact channels. Whether the reservation amount is refundable, and any lawful conditions or deductions, follow the agreement the customer accepted before paying, within the applicable regulations.",
          },
        },
      ],
    },
    {
      h: { ar: "إلغاء الحجز من قبل الشركة", en: "Cancellation by the company" },
      body: [
        {
          p: {
            ar: "إذا تعذر تأكيد الحجز أو توفير الوحدة لسبب يعود إلى الشركة، يتم إبلاغ العميل وإعادة المبالغ المستحقة له. ويجوز عرض وحدة بديلة عليه، دون إلزامه بقبولها.",
            en: "If the reservation cannot be confirmed or the unit provided for a reason attributable to the company, the customer is informed and the amounts due are returned. An alternative unit may be offered, with no obligation to accept it.",
          },
        },
      ],
    },
    {
      h: { ar: "عمليات الدفع المكررة والأخطاء التقنية", en: "Duplicate payments and technical errors" },
      body: [
        {
          p: {
            ar: "في حال خصم مبلغ الحجز أكثر من مرة، أو خصم مبلغ لحجز لم يتم تأكيده، تتم مراجعة المعاملة وإعادة المبالغ المستحقة وفق نتيجة التحقق.",
            en: "If the reservation amount is charged more than once, or charged for a reservation that was not confirmed, the transaction is reviewed and the amounts due are returned according to the result.",
          },
        },
      ],
    },
    {
      h: { ar: "آلية استرداد المبالغ", en: "How refunds are made" },
      body: [
        {
          p: {
            ar: "تتم معالجة طلبات الاسترداد بعد التحقق من بيانات الحجز والمعاملة المالية. ويتم الاسترداد إلى وسيلة الدفع الأصلية متى أمكن ذلك، وفق إجراءات مقدم خدمات الدفع والمتطلبات النظامية. يتم إبلاغ العميل بحالة طلب الاسترداد والمدة المتوقعة لإتمامه.",
            en: "Refund requests are processed after the reservation and transaction details are verified. Refunds go to the original payment method where possible, following the payment provider's procedures and regulatory requirements. The customer is told the status of the request and how long it is expected to take.",
          },
        },
      ],
    },
    {
      h: { ar: "مبالغ الحجز للمشاريع على الخارطة", en: "Reservation amounts for off-plan projects" },
      body: [
        {
          p: {
            ar: "تخضع مبالغ الحجز الخاصة بالمشاريع العقارية تحت الإنشاء للأنظمة واللوائح والتراخيص المنظمة للمشروع. ولا يجوز تحصيل مبالغ الحجز أو التصرف فيها على نحو يخالف ضوابط حسابات الضمان أو الحقوق المقررة للمشترين.",
            en: "Reservation amounts for projects under construction are subject to the laws, regulations and licences governing the project. They may not be collected or used in any way that breaches escrow account rules or buyers' established rights.",
          },
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- privacy */

const privacy: Part = {
  id: "privacy",
  title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
  sections: [
    {
      h: { ar: "التزامنا بالخصوصية", en: "Our commitment to privacy" },
      body: [
        {
          p: {
            ar: "تلتزم وسم العقارية بحماية البيانات الشخصية للعملاء والزوار ومعالجتها وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية ولوائحه التنفيذية.",
            en: "Wasm Real Estate is committed to protecting the personal data of its customers and visitors and to processing it in accordance with the Saudi Personal Data Protection Law and its implementing regulations.",
          },
        },
      ],
    },
    {
      h: { ar: "البيانات التي نقوم بجمعها", en: "Data we collect" },
      body: [
        { p: { ar: "بحسب الخدمة التي يستخدمها العميل، قد تشمل البيانات المطلوبة:", en: "Depending on the service used, the data we ask for may include:" } },
        {
          title: { ar: "البيانات الشخصية:", en: "Personal data:" },
          list: [
            { ar: "الاسم الكامل.", en: "Full name." },
            { ar: "رقم الجوال.", en: "Mobile number." },
            { ar: "البريد الإلكتروني.", en: "Email address." },
            { ar: "رقم الهوية الوطنية أو الإقامة عند وجود حاجة نظامية أو تعاقدية.", en: "National ID or residency (iqama) number, where there is a regulatory or contractual need." },
            { ar: "العنوان، عند الحاجة.", en: "Address, where needed." },
          ],
        },
        {
          title: { ar: "البيانات العقارية:", en: "Property data:" },
          list: [
            { ar: "المشاريع المفضلة.", en: "Favourite projects." },
            { ar: "الوحدات محل الاهتمام.", en: "Units of interest." },
            { ar: "طلبات الحجز.", en: "Reservation requests." },
            { ar: "الزيارات والاستفسارات.", en: "Visits and enquiries." },
            { ar: "تفضيلات الشراء والسداد.", en: "Purchase and payment preferences." },
          ],
        },
        {
          title: { ar: "بيانات المعاملات المالية:", en: "Financial transaction data:" },
          list: [
            { ar: "مبلغ الحجز.", en: "Reservation amount." },
            { ar: "تاريخ الدفع.", en: "Payment date." },
            { ar: "الرقم المرجعي للمعاملة.", en: "Transaction reference number." },
            { ar: "حالة الدفع.", en: "Payment status." },
            { ar: "بيانات الفواتير والاسترداد.", en: "Invoice and refund details." },
          ],
        },
        {
          title: { ar: "البيانات التقنية:", en: "Technical data:" },
          list: [
            { ar: "عنوان IP.", en: "IP address." },
            { ar: "نوع الجهاز والمتصفح.", en: "Device and browser type." },
            { ar: "الصفحات التي تمت زيارتها.", en: "Pages visited." },
            { ar: "بيانات استخدام الموقع وملفات تعريف الارتباط.", en: "Website usage data and cookies." },
          ],
        },
      ],
    },
    {
      h: { ar: "أغراض استخدام البيانات", en: "How we use the data" },
      body: [
        {
          title: { ar: "تتم معالجة البيانات للأغراض التالية:", en: "Data is processed to:" },
          list: [
            { ar: "إنشاء حسابات العملاء وإدارتها.", en: "Create and manage customer accounts." },
            { ar: "تسجيل الاهتمام بالمشاريع.", en: "Register interest in projects." },
            { ar: "معالجة الحجوزات والمدفوعات.", en: "Process reservations and payments." },
            { ar: "إعداد الاتفاقيات والعقود.", en: "Prepare agreements and contracts." },
            { ar: "الرد على الاستفسارات.", en: "Answer enquiries." },
            { ar: "تقديم خدمات المبيعات وخدمة العملاء.", en: "Provide sales and customer service." },
            { ar: "منع الاحتيال وحماية المعاملات.", en: "Prevent fraud and protect transactions." },
            { ar: "تحسين تجربة المستخدم.", en: "Improve the user experience." },
            { ar: "الالتزام بالمتطلبات النظامية.", en: "Meet regulatory requirements." },
            { ar: "إرسال العروض التسويقية بعد الحصول على الموافقة اللازمة.", en: "Send marketing offers once the necessary consent is given." },
          ],
        },
      ],
    },
    {
      h: { ar: "الأساس النظامي لمعالجة البيانات", en: "Legal basis for processing" },
      body: [
        {
          p: {
            ar: "تتم معالجة البيانات استنادًا إلى المسوغ النظامي المناسب لكل غرض، بما يشمل موافقة العميل، وتنفيذ الاتفاقيات، والوفاء بالالتزامات النظامية، وغيرها من الحالات التي يسمح بها النظام.",
            en: "Data is processed on the appropriate legal basis for each purpose, including the customer's consent, performance of agreements, compliance with legal obligations and other cases the law allows.",
          },
        },
        {
          p: {
            ar: "ويتم توضيح البيانات الإلزامية والاختيارية عند جمعها وأثر عدم تقديم البيانات المطلوبة.",
            en: "When data is collected, we say which items are required and which are optional, and what happens if required data is not provided.",
          },
        },
      ],
    },
    {
      h: { ar: "حماية البيانات المالية", en: "Protecting financial data" },
      body: [
        {
          p: {
            ar: "يتم استخدام بوابات دفع معتمدة لمعالجة المدفوعات الإلكترونية. ويُوصى بتصميم النظام بحيث لا يقوم موقع وسم العقارية بتخزين أرقام البطاقات البنكية الكاملة أو رموز التحقق الأمنية، وأن تتم معالجتها مباشرة من خلال مقدم خدمات الدفع.",
            en: "Approved payment gateways are used to process online payments. The system is designed so that the Wasm Real Estate website does not store full card numbers or security codes; these are processed directly by the payment service provider.",
          },
        },
      ],
    },
    {
      h: { ar: "مشاركة البيانات مع الجهات الخارجية", en: "Sharing data with third parties" },
      body: [
        {
          title: {
            ar: "قد تتم مشاركة البيانات بالقدر اللازم لتقديم الخدمات ومعالجتها وفق المسوغ النظامي المناسب مع:",
            en: "Data may be shared, only as far as needed to provide the services and on the appropriate legal basis, with:",
          },
          list: [
            { ar: "مقدمي خدمات الدفع الإلكتروني.", en: "Online payment service providers." },
            { ar: "مقدمي خدمات الاستضافة والتقنية.", en: "Hosting and technology providers." },
            { ar: "شركات التسويق وإدارة علاقات العملاء المعتمدة.", en: "Approved marketing and customer-relationship management companies." },
            { ar: "الجهات التمويلية، عند طلب التمويل.", en: "Financing institutions, when financing is requested." },
            { ar: "الجهات الحكومية والتنظيمية المختصة.", en: "Competent government and regulatory authorities." },
            { ar: "المستشارين القانونيين والمحاسبين عند الحاجة.", en: "Legal advisers and accountants, where needed." },
          ],
        },
      ],
    },
    {
      h: { ar: "تخزين البيانات والاحتفاظ بها", en: "Storage and retention" },
      body: [
        {
          p: {
            ar: "يتم الاحتفاظ بالبيانات خلال المدة اللازمة لتحقيق الغرض الذي جُمعت من أجله، أو للوفاء بالمتطلبات النظامية والتعاقدية، ثم إتلافها بطريقة آمنة وفق الإجراءات المعتمدة.",
            en: "Data is kept for as long as needed for the purpose it was collected for, or to meet regulatory and contractual requirements, and is then securely destroyed under the approved procedures.",
          },
        },
        {
          p: {
            ar: "تُحدد أماكن الاستضافة ومدد الاحتفاظ الفعلية لكل فئة من البيانات وأي معالجة أو نقل خارج المملكة وفق السياسات التنفيذية المعتمدة.",
            en: "Hosting locations, the actual retention period for each category of data, and any processing or transfer outside the Kingdom are set by the approved implementing policies.",
          },
        },
      ],
    },
    {
      h: { ar: "حقوق أصحاب البيانات الشخصية", en: "Your rights" },
      body: [
        {
          title: { ar: "يحق للعميل، وفق النظام وضوابطه:", en: "Under the law and its rules, the customer has the right to:" },
          list: [
            { ar: "معرفة كيفية استخدام بياناته وأسباب جمعها.", en: "Know how their data is used and why it is collected." },
            { ar: "الاطلاع على بياناته الشخصية والحصول على نسخة منها.", en: "Access their personal data and obtain a copy." },
            { ar: "طلب تصحيحها أو تحديثها.", en: "Ask for it to be corrected or updated." },
            { ar: "طلب إتلاف البيانات التي انتهت الحاجة إليها.", en: "Ask for data that is no longer needed to be destroyed." },
            { ar: "سحب موافقته عندما تستند المعالجة إليها.", en: "Withdraw consent where processing is based on it." },
            { ar: "إلغاء الاشتراك في الرسائل التسويقية.", en: "Unsubscribe from marketing messages." },
            { ar: "تقديم الشكاوى المتعلقة بمعالجة بياناته.", en: "Complain about how their data is processed." },
          ],
        },
      ],
    },
    {
      h: { ar: "التواصل والرسائل التسويقية", en: "Communications and marketing" },
      body: [
        {
          p: {
            ar: "يجوز للشركة إرسال إشعارات مرتبطة بالحسابات والحجوزات والمدفوعات والخدمات التي يطلبها العميل. أما الرسائل الخاصة بالعروض والمشاريع المستقبلية، فتخضع للموافقة اللازمة، مع إتاحة وسيلة واضحة لإلغاء الاشتراك.",
            en: "The company may send notices about accounts, reservations, payments and services the customer requests. Messages about offers and future projects require the necessary consent and always include a clear way to unsubscribe.",
          },
        },
      ],
    },
    {
      h: { ar: "التواصل بشأن الخصوصية", en: "Privacy contact" },
      body: [
        {
          p: {
            ar: "يمكن للعملاء تقديم استفساراتهم وطلباتهم المتعلقة بالبيانات الشخصية من خلال قنوات التواصل الرسمية للشركة الموضحة أدناه.",
            en: "Customers can send questions and requests about their personal data through the company's official contact channels below.",
          },
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------- cookies */

const cookies: Part = {
  id: "cookies",
  title: { ar: "سياسة ملفات تعريف الارتباط", en: "Cookie Policy" },
  intro: {
    ar: "يستخدم موقع وسم العقارية ملفات تعريف الارتباط والتقنيات المشابهة لتشغيل الموقع وتحسين خدماته، وفق الإعدادات والموافقات المناسبة.",
    en: "The Wasm Real Estate website uses cookies and similar technologies to run the website and improve its services, in line with the appropriate settings and consents.",
  },
  sections: [
    {
      h: { ar: "تصنيف ملفات تعريف الارتباط", en: "Types of cookies" },
      body: [
        {
          list: [
            { ar: "ملفات ضرورية: تسجيل الدخول وتأمين الحسابات وتشغيل الحجز.", en: "Essential: signing in, securing accounts and running reservations." },
            { ar: "ملفات وظيفية: حفظ اللغة والتفضيلات وإعدادات المستخدم.", en: "Functional: remembering language, preferences and user settings." },
            { ar: "ملفات تحليلية: قياس الزيارات وتحليل أداء الموقع.", en: "Analytics: measuring visits and analysing site performance." },
            { ar: "ملفات تسويقية: قياس الحملات الإعلانية وتخصيص الإعلانات.", en: "Marketing: measuring ad campaigns and personalising ads." },
          ],
        },
      ],
    },
    {
      h: { ar: "الأدوات التحليلية والتسويقية المستخدمة", en: "Analytics and marketing tools" },
      body: [
        {
          list: [
            { ar: "Google Analytics", en: "Google Analytics" },
            { ar: "Google Ads", en: "Google Ads" },
            { ar: "Meta Pixel", en: "Meta Pixel" },
            { ar: "Snapchat Pixel", en: "Snapchat Pixel" },
            { ar: "TikTok Pixel", en: "TikTok Pixel" },
          ],
        },
        {
          p: {
            ar: "يمكن للمستخدم إدارة تفضيلاته المتعلقة بملفات تعريف الارتباط غير الضرورية من خلال إعدادات الخصوصية بالموقع.",
            en: "Users can manage their preferences for non-essential cookies through the website's privacy settings.",
          },
        },
      ],
    },
  ],
};

export const TERMS: Doc = {
  title: { ar: "الشروط والأحكام", en: "Terms & Conditions" },
  lead: {
    ar: "الشروط والأحكام وسياسة الحجز والإلغاء والاسترداد الخاصة بموقع وسم العقارية.",
    en: "The Terms & Conditions and the Reservation, Cancellation & Refund Policy of the Wasm Real Estate website.",
  },
  parts: [terms, refunds],
};

export const PRIVACY: Doc = {
  title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
  lead: {
    ar: "كيف تجمع وسم العقارية بياناتك الشخصية وتستخدمها وتحميها، وسياسة ملفات تعريف الارتباط.",
    en: "How Wasm Real Estate collects, uses and protects your personal data, and our cookie policy.",
  },
  parts: [privacy, cookies],
};
