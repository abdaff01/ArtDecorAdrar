/* =====================================================
   Art Decor Adrar — front-end interactions
   ===================================================== */

/* ---------- Translations ---------- */
const I18N = {
  ar: {
    dir: 'rtl',
    nav: { home: 'الرئيسية', about: 'من نحن', products: 'المنتجات', services: 'الخدمات', gallery: 'المعرض', contact: 'اتصل بنا', quote: 'طلب عرض سعر' },
    hero: {
      eyebrow: 'الفن والديكور أدرار',
      h1_pre: 'كل ألوان البيت،',
      h1_accent: 'بلمسة احترافية.',
      lead: 'محلات الفن والديكور أدرار: بيع وتحضير كل أنواع الطلاء والديكور، مع استشارات وحلول تقنية مجانية. نخدمكم بأكثر من محل في ولاية أدرار.',
      cta1: 'اطلب عرض سعر',
      cta2: 'تصفح المنتجات',
      stat1: 'سنوات خبرة', stat2: 'عميل سعيد', stat3: 'منتج', stat4: 'تقييم العملاء'
    },
    about: {
      eyebrow: 'من نحن',
      h2: 'خبراؤكم في الطلاء والديكور بأدرار',
      h3: 'الجودة، النصيحة، والخدمة — في مكان واحد.',
      p1: 'تأسست محلات الفن والديكور أدرار لتكون الوجهة الأولى لكل من يبحث عن منتجات طلاء وديكور أصلية بأسعار في متناول الجميع. نوفر لكم تشكيلة واسعة من العلامات التجارية الموثوقة لتشطيب داخلي وخارجي يدوم طويلا.',
      p2: 'فريقنا يضم متخصصين في تحضير الألوان ومطابقتها، ويقدم استشارات تقنية مجانية لمساعدتكم في اختيار الحل الأمثل لمشروعكم سواء كان منزلا، محلا تجاريا أو واجهة.',
      f1t: 'منتجات أصلية 100%', f1d: 'نتعامل مباشرة مع كبار الموردين لضمان الجودة.',
      f2t: 'استشارات مجانية', f2d: 'نصائح تقنية وأفكار تصميم قبل وأثناء الشراء.',
      f3t: 'توصيل سريع', f3d: 'خدمة توصيل لكامل ولاية أدرار وما جاورها.',
      f4t: 'تحضير الألوان', f4d: 'نحضر لكم اللون الذي تريدون بدقة عالية.'
    },
    products: {
      eyebrow: 'منتجاتنا',
      h2: 'كل ما تحتاجه لإكمال مشروعك',
      lead: 'تصفح أكثر فئاتنا طلبا — انقر على أي منتج لطلب عرض سعر مخصص.',
      all: 'الكل', interior: 'داخلي', exterior: 'خارجي', deco: 'ديكور', tools: 'أدوات',
      reqQuote: 'اطلب السعر',
      items: {
        i1: { name: 'دهان داخلي مائي', cat: 'داخلي', desc: 'دهان سهل التطبيق، عديم الرائحة، ولمسة نهائية ناعمة لجدران الغرف.', tag: '+12 لون' },
        i2: { name: 'دهان خارجي مقاوم', cat: 'خارجي', desc: 'مقاوم للأمطار والشمس والحرارة العالية، مثالي لواجهات أدرار.', tag: 'مقاوم UV' },
        i3: { name: 'دهان ديكوري (Texture)', cat: 'ديكور', desc: 'تشكيلات حديثة من الدهانات الملمسية لإضفاء طابع مميز على الجدران.', tag: 'حديث' },
        i4: { name: 'دهان أساس (Primer)', cat: 'داخلي', desc: 'يضمن التصاقا مثاليا وثباتا للون النهائي على كل الأسطح.', tag: 'أساسي' },
        i5: { name: 'ورق حائط (Wallpaper)', cat: 'ديكور', desc: 'تشكيلة واسعة من ورق الحائط الفاخر بنقوش عصرية وكلاسيكية.', tag: '+50 نموذج' },
        i6: { name: 'مضاد الرطوبة', cat: 'خارجي', desc: 'حماية مثلى للجدران من الرطوبة والتآكل، يدوم لسنوات.', tag: 'ضد الماء' },
        i7: { name: 'دهان الخشب والأبواب', cat: 'ديكور', desc: 'طلاء لامع أو مطفي للأبواب والأخشاب يحميها ويبرز جمالها.', tag: 'لمسة فاخرة' },
        i8: { name: 'أدوات الطلاء', cat: 'أدوات', desc: 'فرشاة، رولر، شرائط لاصقة، صواني — كل ما يحتاجه الحرفي.', tag: 'احترافي' }
      }
    },
    services: {
      eyebrow: 'خدماتنا',
      h2: 'أكثر من مجرد بيع منتجات',
      lead: 'نرافقكم من اختيار اللون حتى انتهاء المشروع.',
      s1t: 'استشارة الألوان', s1d: 'مستشار يساعدكم في اختيار التركيبة المثالية حسب الإضاءة والمساحة.',
      s2t: 'تحضير ومطابقة الألوان', s2d: 'نحضر اللون المطلوب بدقة، بما في ذلك مطابقة عينات.',
      s3t: 'التوصيل للمنزل', s3d: 'خدمة توصيل سريعة لكل أحياء أدرار وللمناطق المجاورة.',
      s4t: 'الاستلام من المحل', s4d: 'اطلب من الواتساب واستلم طلبك جاهزا من أحد محلينا.',
      s5t: 'نصائح تقنية', s5d: 'أسئلتك التقنية حول التحضير والتطبيق نجيب عنها مجانا.',
      s6t: 'عروض للحرفيين', s6d: 'أسعار خاصة وكميات الجملة للدهانين والمقاولين.'
    },
    gallery: {
      eyebrow: 'معرض الأعمال', h2: 'إلهام لمشروعك القادم',
      lead: 'ألوان وأفكار من تنفيذ زبائننا.',
      t1: 'صالون كلاسيكي', t2: 'لمسة ذهبية', t3: 'واجهة خارجية', t4: 'لمسة خشبية', t5: 'تأثير رخامي', t6: 'غرفة أطفال'
    },
    reviews: {
      eyebrow: 'آراء العملاء', h2: 'يوصي بنا 100% من زبائننا',
      lead: 'أكثر من 20 تقييما إيجابيا على صفحتنا على فيسبوك.',
      summary1: 'تقييم', summary2: 'يوصون بنا', summary3: 'مراجعة',
      r1: { txt: 'منتجات أصلية ونصائح صادقة. اشتريت دهان لمنزلي وكانت النتيجة فوق التوقعات.', name: 'أحمد ب.', meta: 'دهان داخلي' },
      r2: { txt: 'فريق محترف، حضروا لي اللون المطلوب بدقة. أنصح بهم بشدة.', name: 'فاطمة ز.', meta: 'تحضير ألوان' },
      r3: { txt: 'خدمة التوصيل سريعة والأسعار في متناول الجميع. تجربة ممتازة.', name: 'سفيان ق.', meta: 'توصيل' },
      r4: { txt: 'استشارة مجانية وفعلا ساعدوني أختار الديكور المناسب. شكرا فن وديكور أدرار.', name: 'أمينة ل.', meta: 'استشارة' }
    },
    quote: {
      eyebrow: 'طلب عرض سعر',
      h2: 'احصل على عرض سعر أو استشارة مجانية',
      lead: 'املأ النموذج وسنعاود الاتصال بك خلال ساعات قليلة.',
      infoH: 'تواصل معنا مباشرة',
      infoP: 'يمكنك أيضا التواصل معنا عبر الواتساب أو الهاتف أو البريد للحصول على رد فوري.',
      formH: 'نموذج الطلب',
      formP: 'أخبرنا عن مشروعك أو سؤالك التقني — سيرد عليك أحد متخصصينا.',
      lName: 'الاسم الكامل', lPhone: 'رقم الهاتف', lEmail: 'البريد الإلكتروني (اختياري)',
      lType: 'نوع الطلب', lProduct: 'المنتج المعني', lArea: 'المساحة التقريبية (م²)',
      lMsg: 'تفاصيل إضافية', sub: 'إرسال الطلب', note: 'بالضغط على إرسال أنت توافق على أن نتواصل معك.',
      tQuote: 'عرض سعر', tAdvice: 'استشارة', tProduct: 'استفسار عن منتج', tOther: 'أخرى',
      selectP: '— اختر منتجا —',
      success: 'تم استلام طلبك! سنتواصل معك قريبا. لتسريع الرد يمكنك أيضا إرسال نفس البيانات عبر الواتساب.'
    },
    contact: {
      eyebrow: 'مواقعنا', h2: 'محلان لخدمتكم في أدرار',
      lead: 'تفضلوا بزيارتنا — فريقنا مستعد لمساعدتكم.',
      b1: 'المحل الأول', b2: 'المحل الثاني',
      a1: 'شارع 05 جويلية، مقابل مخبزة القدس', a2: 'فيراج شاوش، بجوار رويال لقطع الغيار',
      hours: 'مفتوح الآن', email: 'البريد الإلكتروني'
    },
    footer: {
      tag: 'بيع وتحضير كل أنواع الطلاء والديكور بولاية أدرار.',
      h1: 'روابط سريعة', h2: 'منتجاتنا', h3: 'تواصل',
      copy: '© 2026 محلات الفن والديكور أدرار. كل الحقوق محفوظة.'
    }
  },

  fr: {
    dir: 'ltr',
    nav: { home: 'Accueil', about: 'À propos', products: 'Produits', services: 'Services', gallery: 'Galerie', contact: 'Contact', quote: 'Devis' },
    hero: {
      eyebrow: 'Art Décor Adrar',
      h1_pre: 'Toutes les couleurs de votre maison,',
      h1_accent: 'avec une touche pro.',
      lead: "Vente et préparation de tous types de peintures et de décoration. Conseils techniques gratuits et solutions adaptées à votre projet — à Adrar.",
      cta1: 'Demander un devis',
      cta2: 'Voir les produits',
      stat1: "Années d'expérience", stat2: 'Clients heureux', stat3: 'Produits', stat4: 'Satisfaction'
    },
    about: {
      eyebrow: 'À propos',
      h2: 'Vos experts en peinture et décoration à Adrar',
      h3: 'Qualité, conseil et service — au même endroit.',
      p1: "Art Décor Adrar est la destination de référence pour des produits de peinture et de décoration authentiques à des prix accessibles. Nous proposons une large gamme de marques fiables pour des finitions intérieures et extérieures qui durent.",
      p2: "Notre équipe spécialisée en préparation et mise en teinte vous accompagne avec des conseils techniques gratuits, que ce soit pour une maison, un commerce ou une façade.",
      f1t: 'Produits 100% authentiques', f1d: 'Approvisionnement direct auprès des grands fournisseurs.',
      f2t: 'Conseils gratuits', f2d: 'Idées et conseils techniques avant et pendant votre achat.',
      f3t: 'Livraison rapide', f3d: "Service de livraison dans la wilaya d'Adrar et alentours.",
      f4t: 'Mise en teinte', f4d: 'Préparation précise de la teinte souhaitée.'
    },
    products: {
      eyebrow: 'Nos produits',
      h2: 'Tout pour réussir votre projet',
      lead: "Parcourez nos catégories — cliquez sur un produit pour un devis personnalisé.",
      all: 'Tous', interior: 'Intérieur', exterior: 'Extérieur', deco: 'Décoration', tools: 'Outils',
      reqQuote: 'Demander le prix',
      items: {
        i1: { name: 'Peinture intérieure à l’eau', cat: 'Intérieur', desc: 'Application facile, sans odeur, finition douce pour vos pièces.', tag: '+12 teintes' },
        i2: { name: 'Peinture extérieure résistante', cat: 'Extérieur', desc: 'Résiste à la pluie, au soleil et aux fortes chaleurs — idéale pour Adrar.', tag: 'Anti-UV' },
        i3: { name: 'Peinture décorative (texture)', cat: 'Déco', desc: 'Effets matières modernes pour des murs au caractère unique.', tag: 'Tendance' },
        i4: { name: 'Sous-couche (Primer)', cat: 'Intérieur', desc: 'Garantit une adhérence et une couleur finale parfaites.', tag: 'Essentiel' },
        i5: { name: 'Papier peint', cat: 'Déco', desc: 'Large choix de motifs classiques et contemporains.', tag: '+50 modèles' },
        i6: { name: 'Anti-humidité', cat: 'Extérieur', desc: 'Protection durable contre l’humidité et la dégradation des murs.', tag: 'Étanche' },
        i7: { name: 'Peinture bois & portes', cat: 'Déco', desc: 'Brillant ou mat — protection et esthétique pour vos boiseries.', tag: 'Finition haut de gamme' },
        i8: { name: 'Outils de peinture', cat: 'Outils', desc: 'Pinceaux, rouleaux, rubans, bacs — tout pour le professionnel.', tag: 'Pro' }
      }
    },
    services: {
      eyebrow: 'Nos services',
      h2: 'Bien plus qu’un point de vente',
      lead: 'Nous vous accompagnons du choix de la couleur jusqu’à la fin du projet.',
      s1t: 'Conseil couleur', s1d: 'Un conseiller vous aide à choisir la teinte selon la lumière et l’espace.',
      s2t: 'Mise en teinte', s2d: 'Préparation et matching d’échantillons avec précision.',
      s3t: 'Livraison à domicile', s3d: 'Service rapide pour Adrar et ses environs.',
      s4t: 'Retrait en magasin', s4d: 'Commandez par WhatsApp et récupérez votre commande prête.',
      s5t: 'Conseils techniques', s5d: 'Questions sur la préparation ou l’application ? On y répond gratuitement.',
      s6t: 'Offres pros', s6d: 'Tarifs spéciaux et quantités de gros pour artisans et entrepreneurs.'
    },
    gallery: {
      eyebrow: 'Réalisations', h2: 'Inspiration pour votre prochain projet',
      lead: 'Couleurs et idées réalisées chez nos clients.',
      t1: 'Salon classique', t2: 'Touche dorée', t3: 'Façade extérieure', t4: 'Finition bois', t5: 'Effet marbre', t6: 'Chambre d’enfants'
    },
    reviews: {
      eyebrow: 'Avis clients', h2: '100% de recommandations',
      lead: 'Plus de 20 avis positifs sur notre page Facebook.',
      summary1: 'Note', summary2: 'Recommandent', summary3: 'Avis',
      r1: { txt: 'Produits authentiques et conseils honnêtes. Le résultat a dépassé mes attentes.', name: 'Ahmed B.', meta: 'Peinture intérieure' },
      r2: { txt: 'Équipe professionnelle, mise en teinte impeccable. Je recommande vivement.', name: 'Fatima Z.', meta: 'Mise en teinte' },
      r3: { txt: 'Livraison rapide et prix accessibles. Excellente expérience.', name: 'Sofiane Q.', meta: 'Livraison' },
      r4: { txt: 'Conseil gratuit très utile pour le choix du décor. Merci Art Décor Adrar.', name: 'Amina L.', meta: 'Conseil' }
    },
    quote: {
      eyebrow: 'Devis',
      h2: 'Obtenez un devis ou un conseil gratuit',
      lead: 'Remplissez le formulaire — nous vous recontactons en quelques heures.',
      infoH: 'Contactez-nous directement',
      infoP: 'Vous pouvez aussi nous joindre via WhatsApp, téléphone ou e-mail pour une réponse immédiate.',
      formH: 'Formulaire de demande',
      formP: 'Parlez-nous de votre projet — un de nos spécialistes vous répondra.',
      lName: 'Nom complet', lPhone: 'Téléphone', lEmail: 'E-mail (optionnel)',
      lType: 'Type de demande', lProduct: 'Produit concerné', lArea: 'Surface (m²)',
      lMsg: 'Détails supplémentaires', sub: 'Envoyer', note: 'En envoyant, vous acceptez d’être recontacté.',
      tQuote: 'Devis', tAdvice: 'Conseil', tProduct: 'Question produit', tOther: 'Autre',
      selectP: '— Choisir un produit —',
      success: 'Votre demande est reçue ! Nous vous recontactons rapidement. Vous pouvez aussi nous envoyer ces informations via WhatsApp.'
    },
    contact: {
      eyebrow: 'Nos magasins', h2: 'Deux points de vente à Adrar',
      lead: 'Venez nous rendre visite — notre équipe est prête à vous aider.',
      b1: 'Magasin 1', b2: 'Magasin 2',
      a1: 'Rue 05 Juillet, face à la boulangerie El Qods', a2: 'Virage Chaouch, à côté de Royal pièces détachées',
      hours: 'Ouvert', email: 'E-mail'
    },
    footer: {
      tag: 'Vente et préparation de tous types de peintures et décoration à Adrar.',
      h1: 'Liens rapides', h2: 'Produits', h3: 'Contact',
      copy: '© 2026 Art Décor Adrar. Tous droits réservés.'
    }
  },

  en: {
    dir: 'ltr',
    nav: { home: 'Home', about: 'About', products: 'Products', services: 'Services', gallery: 'Gallery', contact: 'Contact', quote: 'Quote' },
    hero: {
      eyebrow: 'Art Decor Adrar',
      h1_pre: 'All the colors of your home,',
      h1_accent: 'with a professional touch.',
      lead: 'We sell and prepare every type of paint and decor — with free technical advice and tailored solutions for your project in Adrar.',
      cta1: 'Request a quote',
      cta2: 'Browse products',
      stat1: 'Years experience', stat2: 'Happy clients', stat3: 'Products', stat4: 'Satisfaction'
    },
    about: {
      eyebrow: 'About us',
      h2: 'Your paint & decor experts in Adrar',
      h3: 'Quality, advice and service — all in one place.',
      p1: 'Art Decor Adrar is the go-to destination for authentic paint and decor products at affordable prices. We carry a wide range of trusted brands for interior and exterior finishes that last.',
      p2: 'Our color-mixing specialists provide free technical advice to help you pick the right solution — whether for a home, a shop or a facade.',
      f1t: '100% authentic products', f1d: 'Direct sourcing from leading suppliers for guaranteed quality.',
      f2t: 'Free advice', f2d: 'Design ideas and technical guidance before and after your purchase.',
      f3t: 'Fast delivery', f3d: 'Delivery across Adrar wilaya and neighboring areas.',
      f4t: 'Color matching', f4d: 'We mix the exact shade you need, with precision.'
    },
    products: {
      eyebrow: 'Our products',
      h2: 'Everything you need to finish your project',
      lead: 'Browse our most-requested categories — click any item to get a custom quote.',
      all: 'All', interior: 'Interior', exterior: 'Exterior', deco: 'Decor', tools: 'Tools',
      reqQuote: 'Get a price',
      items: {
        i1: { name: 'Water-based interior paint', cat: 'Interior', desc: 'Easy to apply, odorless, smooth finish for any room.', tag: '+12 shades' },
        i2: { name: 'Heavy-duty exterior paint', cat: 'Exterior', desc: 'Resists rain, sun and high heat — perfect for Adrar facades.', tag: 'UV-proof' },
        i3: { name: 'Decorative texture paint', cat: 'Decor', desc: 'Modern textured effects for walls with character.', tag: 'Trending' },
        i4: { name: 'Primer', cat: 'Interior', desc: 'Ensures perfect adhesion and a true final color on any surface.', tag: 'Essential' },
        i5: { name: 'Wallpaper', cat: 'Decor', desc: 'Wide selection of patterns — classic and contemporary.', tag: '+50 designs' },
        i6: { name: 'Anti-moisture coating', cat: 'Exterior', desc: 'Long-lasting protection against humidity and wall decay.', tag: 'Waterproof' },
        i7: { name: 'Wood & door paint', cat: 'Decor', desc: 'Gloss or matte finishes that protect and beautify woodwork.', tag: 'Premium' },
        i8: { name: 'Painting tools', cat: 'Tools', desc: 'Brushes, rollers, tape, trays — everything a pro needs.', tag: 'Pro grade' }
      }
    },
    services: {
      eyebrow: 'Services',
      h2: 'More than just a store',
      lead: 'We walk with you from picking the color to finishing the project.',
      s1t: 'Color consultation', s1d: 'An advisor helps you pick the right shade for your light and space.',
      s2t: 'Color matching', s2d: 'Precise mixing and sample matching, on demand.',
      s3t: 'Home delivery', s3d: 'Fast delivery across Adrar and the surrounding region.',
      s4t: 'Curbside pickup', s4d: 'Order on WhatsApp — pick up your prepared order at our store.',
      s5t: 'Technical advice', s5d: 'Questions on prep or application? We answer free of charge.',
      s6t: 'Pro pricing', s6d: 'Special rates and bulk pricing for painters and contractors.'
    },
    gallery: {
      eyebrow: 'Gallery', h2: 'Inspiration for your next project',
      lead: 'Colors and ideas brought to life by our customers.',
      t1: 'Classic living room', t2: 'Golden accent', t3: 'Exterior facade', t4: 'Wood finish', t5: 'Marble effect', t6: 'Kids room'
    },
    reviews: {
      eyebrow: 'Reviews', h2: '100% recommend us',
      lead: 'Over 20 positive reviews on our Facebook page.',
      summary1: 'Rating', summary2: 'Recommend', summary3: 'Reviews',
      r1: { txt: 'Authentic products and honest advice. Painted my home and the result exceeded expectations.', name: 'Ahmed B.', meta: 'Interior paint' },
      r2: { txt: 'Professional team — exact color match. Highly recommend.', name: 'Fatima Z.', meta: 'Color mixing' },
      r3: { txt: 'Fast delivery and fair prices. Excellent experience.', name: 'Sofiane Q.', meta: 'Delivery' },
      r4: { txt: 'Free consultation helped me pick the right decor. Thank you Art Decor Adrar.', name: 'Amina L.', meta: 'Consultation' }
    },
    quote: {
      eyebrow: 'Get a quote',
      h2: 'Request a quote or free advice',
      lead: 'Fill the form — we will get back to you within a few hours.',
      infoH: 'Reach us directly',
      infoP: 'You can also contact us via WhatsApp, phone or email for an instant reply.',
      formH: 'Request form',
      formP: 'Tell us about your project — one of our specialists will reply.',
      lName: 'Full name', lPhone: 'Phone', lEmail: 'Email (optional)',
      lType: 'Request type', lProduct: 'Product of interest', lArea: 'Area (m²)',
      lMsg: 'More details', sub: 'Send request', note: 'By sending, you agree we may contact you back.',
      tQuote: 'Quote', tAdvice: 'Advice', tProduct: 'Product inquiry', tOther: 'Other',
      selectP: '— Pick a product —',
      success: 'Request received! We will get back to you shortly. You can also send the same info via WhatsApp.'
    },
    contact: {
      eyebrow: 'Locations', h2: 'Two stores to serve you in Adrar',
      lead: 'Come visit — our team is ready to help.',
      b1: 'Store 1', b2: 'Store 2',
      a1: '05 July Street, opposite El Qods bakery', a2: 'Chaouch turn, next to Royal spare parts',
      hours: 'Open now', email: 'Email'
    },
    footer: {
      tag: 'Sale and preparation of all types of paint and decor in Adrar.',
      h1: 'Quick links', h2: 'Products', h3: 'Contact',
      copy: '© 2026 Art Decor Adrar. All rights reserved.'
    }
  }
};

/* ---------- Render translations ---------- */
function applyI18n(lang) {
  const t = I18N[lang];
  const body = document.body;
  body.setAttribute('dir', t.dir);
  body.setAttribute('lang', lang);
  // toggle active button
  document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const path = el.dataset.i18n.split('.');
    let val = t;
    for (const p of path) val = val?.[p];
    if (val != null) el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    const path = key.split('.');
    let val = t;
    for (const p of path) val = val?.[p];
    if (val != null) el.setAttribute(attr, val);
  });

  // re-render product cards & filters with new language
  renderProducts(lang);
  localStorage.setItem('ad_lang', lang);
}

/* ---------- Product rendering ---------- */
const PRODUCT_KEYS = ['i1','i2','i3','i4','i5','i6','i7','i8'];
const PRODUCT_ICONS = {
  i1: ['linear-gradient(135deg,#5fbcff,#1a3a8f)','🏠'],
  i2: ['linear-gradient(135deg,#f5b50a,#c98a00)','🌞'],
  i3: ['linear-gradient(135deg,#8b4513,#3a1d08)','🎨'],
  i4: ['linear-gradient(135deg,#7a8aa3,#2a5599)','🪣'],
  i5: ['linear-gradient(135deg,#d49a6a,#6b3410)','🖼️'],
  i6: ['linear-gradient(135deg,#3aaed4,#0b4d6b)','💧'],
  i7: ['linear-gradient(135deg,#c98a00,#5e3a00)','🚪'],
  i8: ['linear-gradient(135deg,#2d8f3f,#1a5e28)','🖌️']
};
const PRODUCT_CAT_MAP = {
  ar: { i1:'interior',i2:'exterior',i3:'deco',i4:'interior',i5:'deco',i6:'exterior',i7:'deco',i8:'tools' },
};

let currentFilter = 'all';

function renderProducts(lang) {
  const t = I18N[lang];
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const items = t.products.items;
  grid.innerHTML = PRODUCT_KEYS.map(k => {
    const it = items[k];
    const [bg, ico] = PRODUCT_ICONS[k];
    const filterKey = PRODUCT_CAT_MAP.ar[k];
    return `
      <article class="product-card" data-filter="${filterKey}" data-key="${k}">
        <div class="product-img" style="background:${bg}">${ico}</div>
        <div class="product-body">
          <span class="product-cat">${it.cat}</span>
          <h3>${it.name}</h3>
          <p class="product-desc">${it.desc}</p>
          <div class="product-foot">
            <span class="product-tag">${it.tag}</span>
            <button class="btn-mini" data-product="${it.name}">${t.products.reqQuote}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // populate quote-form select
  const sel = document.getElementById('fProduct');
  if (sel) {
    sel.innerHTML = `<option value="">${t.quote.selectP}</option>` +
      PRODUCT_KEYS.map(k => `<option value="${items[k].name}">${items[k].name}</option>`).join('');
  }

  // wire mini buttons
  grid.querySelectorAll('.btn-mini').forEach(btn => {
    btn.addEventListener('click', () => {
      openQuote(btn.dataset.product);
    });
  });

  // re-apply current filter
  applyFilter(currentFilter);
}

function applyFilter(key) {
  currentFilter = key;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === key));
  document.querySelectorAll('.product-card').forEach(c => {
    c.style.display = (key === 'all' || c.dataset.filter === key) ? '' : 'none';
  });
}

/* ---------- Quote / advice modal ---------- */
function openQuote(prefillProduct) {
  const modal = document.getElementById('quoteModal');
  if (!modal) {
    // no modal — scroll to quote section + prefill
    const section = document.getElementById('quote');
    section?.scrollIntoView({ behavior: 'smooth' });
  }
  // prefill select
  const sel = document.getElementById('fProduct');
  if (sel && prefillProduct) {
    [...sel.options].forEach(o => { if (o.value === prefillProduct) sel.value = prefillProduct; });
    document.getElementById('fType').value = 'product';
  }
  // smooth scroll to quote section
  document.getElementById('quote').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => document.getElementById('fName')?.focus(), 700);
}

/* ---------- Form submit ---------- */
function buildWaMessage(data, lang) {
  const t = I18N[lang];
  const lines = [
    `*${t.quote.eyebrow}* — ${t.quote.formH}`,
    `${t.quote.lName}: ${data.name}`,
    `${t.quote.lPhone}: ${data.phone}`,
    data.email ? `${t.quote.lEmail}: ${data.email}` : null,
    `${t.quote.lType}: ${data.type}`,
    data.product ? `${t.quote.lProduct}: ${data.product}` : null,
    data.area ? `${t.quote.lArea}: ${data.area}` : null,
    data.message ? `${t.quote.lMsg}: ${data.message}` : null
  ].filter(Boolean);
  return lines.join('\n');
}

function handleSubmit(e) {
  e.preventDefault();
  const lang = document.body.getAttribute('lang') || 'ar';
  const form = e.target;
  const data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
    type: form.type.value,
    product: form.product.value,
    area: form.area.value.trim(),
    message: form.message.value.trim()
  };
  if (!data.name || !data.phone) return;

  // Show success
  document.querySelector('.form-success').classList.add('show');
  // Build WA pre-fill link and open
  const msg = encodeURIComponent(buildWaMessage(data, lang));
  const waUrl = `https://wa.me/213561268990?text=${msg}`;
  setTimeout(() => { window.open(waUrl, '_blank', 'noopener'); }, 600);
  form.reset();
  setTimeout(() => document.querySelector('.form-success').classList.remove('show'), 8000);
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ---------- Header scroll state ---------- */
function setupHeaderScroll() {
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile menu ---------- */
function setupMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  toggle?.addEventListener('click', () => menu.classList.toggle('open'));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // language
  const saved = localStorage.getItem('ad_lang') || 'ar';
  applyI18n(saved);

  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.addEventListener('click', () => applyI18n(b.dataset.lang));
  });

  // product filters
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.addEventListener('click', () => applyFilter(b.dataset.filter));
  });

  // quote form
  document.getElementById('quoteForm')?.addEventListener('submit', handleSubmit);

  // CTA buttons → quote
  document.querySelectorAll('[data-action="open-quote"]').forEach(b => {
    b.addEventListener('click', e => { e.preventDefault(); openQuote(); });
  });

  setupReveal();
  setupHeaderScroll();
  setupMobileMenu();
});
