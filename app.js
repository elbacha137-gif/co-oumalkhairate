/* Oum Al Khairate - Professional site JS */
(function () {
  'use strict';

  const WA_NUMBER = '212611546179';
  const EMAIL = 'coop.omm.alkhairate@gmail.com';

  const PRODUCTS = [
  {
    "id": "prod-01",
    "category": "couscous",
    "price": 50,
    "name": {
      "ar": "كسكس بندق",
      "fr": "Couscous Bandak",
      "en": "Bandak Couscous"
    },
    "desc": {
      "ar": "كسكس بندق بلدي مفتول يدوياً، غني بالألياف ومذاق تقليدي أصيل.",
      "fr": "Couscous Bandak artisanal roulé à la main, riche en fibres.",
      "en": "Hand-rolled artisanal Bandak couscous, rich in fiber and authentic flavor."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-01.jpg"
  },
  {
    "id": "prod-02",
    "category": "couscous",
    "price": 25,
    "name": {
      "ar": "كسكس حمراء",
      "fr": "Couscous Hamra",
      "en": "Red Wheat Couscous"
    },
    "desc": {
      "ar": "كسكس القمح الكامل بالنخالة (الحمراء)، صحي ومغذي وسهل الهضم.",
      "fr": "Couscous de blé complet au son (Hamra), sain et digeste.",
      "en": "Whole red wheat bran couscous (Hamra), nutritious and easy to digest."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-02.jpg"
  },
  {
    "id": "prod-03",
    "category": "couscous",
    "price": 20,
    "name": {
      "ar": "كسكس سميدة القمح",
      "fr": "Couscous Smida Al9amh",
      "en": "Wheat Semolina Couscous"
    },
    "desc": {
      "ar": "كسكس سميدة القمح الصلب الممتاز بحبات ذهبية متجانسة.",
      "fr": "Couscous de semoule de blé dur de première qualité.",
      "en": "Premium durum wheat semolina couscous with uniform golden grains."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-03.png"
  },
  {
    "id": "prod-04",
    "category": "dchicha",
    "price": 25,
    "name": {
      "ar": "دشيشة شعير بلدية",
      "fr": "Dchicha Ch3ir Baldiya",
      "en": "Local Barley Dchicha"
    },
    "desc": {
      "ar": "دشيشة الشعير البلدي المجروش لتحضير الحساء المغربي التقليدي.",
      "fr": "Orge locale concassée, idéale pour la soupe marocaine traditionnelle.",
      "en": "Crushed local barley groats, ideal for traditional Moroccan soup."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-04.png"
  },
  {
    "id": "prod-05",
    "category": "dchicha",
    "price": 20,
    "name": {
      "ar": "دشيشة ذرة",
      "fr": "Dchicha Maïs",
      "en": "Corn Dchicha"
    },
    "desc": {
      "ar": "دشيشة الذرة البلدية الطبيعية، خفيفة ومناسبة لجميع الوجبات.",
      "fr": "Maïs naturel concassé, léger et nourrissant au quotidien.",
      "en": "Natural crushed corn groats, light and nourishing for daily meals."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-05.jpg"
  },
  {
    "id": "prod-06",
    "category": "dchicha",
    "price": 60,
    "name": {
      "ar": "دشيشة إيلان",
      "fr": "Dchicha Illan",
      "en": "Illan Dchicha"
    },
    "desc": {
      "ar": "دشيشة حبوب إيلان (الدخن) الغنية بالكالسيوم والمعادن الطبيعية.",
      "fr": "Semoule de millet (Illan) riche en calcium et minéraux essentiels.",
      "en": "Millet groats (Illan) naturally rich in calcium and minerals."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-06.jpg"
  },
  {
    "id": "prod-07",
    "category": "dchicha",
    "price": 20,
    "name": {
      "ar": "المفلق ديال القمح",
      "fr": "Lamfala9 Dyal 9amh",
      "en": "Cracked Wheat (Lamfala9)"
    },
    "desc": {
      "ar": "قمح بلدي مفلق بالطريقة التقليدية مع الحفاظ على كامل قيمته الغذائية.",
      "fr": "Blé local concassé traditionnellement, préservant tous ses nutriments.",
      "en": "Traditionally cracked local wheat preserving all its nutritional benefits."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-07.jpg"
  },
  {
    "id": "prod-08",
    "category": "farine",
    "price": 20,
    "name": {
      "ar": "دقيق الذرة",
      "fr": "Farine de Maïs",
      "en": "Corn Flour"
    },
    "desc": {
      "ar": "دقيق الذرة الصفراء المطحون بعناية للخبز والحلويات التقليدية.",
      "fr": "Farine de maïs jaune finement moulue pour pains et pâtisseries.",
      "en": "Finely milled yellow corn flour for traditional bread and baking."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-08.png"
  },
  {
    "id": "prod-09",
    "category": "farine",
    "price": 50,
    "name": {
      "ar": "دقيق إيلان بلدي",
      "fr": "Farine d'Illan Baldi",
      "en": "Local Illan Flour"
    },
    "desc": {
      "ar": "دقيق إيلان البلدي الصافي 100%، مقوي طبيعي للعظام والصحة.",
      "fr": "Farine de millet local (Illan) 100% pure et naturelle.",
      "en": "100% pure local millet flour (Illan), great for bone health."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-09.jpg"
  },
  {
    "id": "prod-10",
    "category": "farine",
    "price": 8,
    "name": {
      "ar": "دقيق فرينة",
      "fr": "Farine",
      "en": "Soft Wheat Flour"
    },
    "desc": {
      "ar": "دقيق فرينة بلدية ناعمة للعجين والخبز اليومي الطري.",
      "fr": "Farine de blé tendre locale pour un pain quotidien moelleux.",
      "en": "Soft local wheat flour for fluffy everyday bread."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-10.jpg"
  },
  {
    "id": "prod-11",
    "category": "farine",
    "price": 8,
    "name": {
      "ar": "دقيق قمح قليل",
      "fr": "Farine de Blé Kalil",
      "en": "Kalil Wheat Flour"
    },
    "desc": {
      "ar": "دقيق قمح بلدي تقليدي بجودة عالية وثمن في المتناول.",
      "fr": "Farine de blé traditionnel de haute qualité.",
      "en": "Traditional local wheat flour with authentic quality."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-11.jpg"
  },
  {
    "id": "prod-12",
    "category": "farine",
    "price": 15,
    "name": {
      "ar": "دقيق الشعير",
      "fr": "Farine d'Orge",
      "en": "Barley Flour"
    },
    "desc": {
      "ar": "دقيق الشعير البلدي الكامل لتحضير خبز الشعير الصحي.",
      "fr": "Farine d'orge complète pour un pain traditionnel riche en fibres.",
      "en": "Whole barley flour for healthy, fiber-rich traditional bread."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-12.jpg"
  },
  {
    "id": "prod-13",
    "category": "farine",
    "price": 30,
    "name": {
      "ar": "دقيق محمر قمح",
      "fr": "Farine de Blé Grillé",
      "en": "Roasted Wheat Flour"
    },
    "desc": {
      "ar": "دقيق القمح المحمص بعناية لتحضير السفوف والزميتة المغربية.",
      "fr": "Farine de blé grillé avec soin pour Sellou et Zamita.",
      "en": "Carefully roasted wheat flour for authentic Moroccan Sellou."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-13.jpg"
  },
  {
    "id": "prod-14",
    "category": "farine",
    "price": 50,
    "name": {
      "ar": "دقيق زميتة شعير",
      "fr": "Farine Zmita d'Orge",
      "en": "Zmita Barley Flour"
    },
    "desc": {
      "ar": "دقيق زميتة الشعير المحمص، وصفة مغربية مغذية وغنية بالطاقة.",
      "fr": "Farine Zalita d'orge grillée, recette traditionnelle nourrissante.",
      "en": "Roasted Zalita barley flour, a nourishing traditional recipe."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-14.jpg"
  },
  {
    "id": "prod-15",
    "category": "farine",
    "price": 30,
    "name": {
      "ar": "دقيق سميدة قمح",
      "fr": "Farine de Semoule de Blé",
      "en": "Wheat Semolina Flour"
    },
    "desc": {
      "ar": "دقيق سميدة القمح الممتاز لتحضير المسمن، البغرير، والحرشة.",
      "fr": "Farine de semoule de blé fine pour Msemen, Baghrir et Harcha.",
      "en": "Fine wheat semolina flour for Msemen, Baghrir, and Harcha."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-15.jpg"
  },
  {
    "id": "prod-16",
    "category": "farine",
    "price": 40,
    "name": {
      "ar": "دقيق حمص محمر",
      "fr": "Farine de Pois Chiches Grillés",
      "en": "Roasted Chickpea Flour"
    },
    "desc": {
      "ar": "دقيق الحمص المحمر والمطحون، مصدر طبيعي غني بالبروتين.",
      "fr": "Farine de pois chiches grillés, riche en protéines végétales.",
      "en": "Roasted chickpea flour, naturally rich in plant protein."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-16.jpg"
  },
  {
    "id": "prod-17",
    "category": "farine",
    "price": 60,
    "name": {
      "ar": "دقيق صوجا حمراء",
      "fr": "Farine de Soja Rouge",
      "en": "Red Soy Flour"
    },
    "desc": {
      "ar": "دقيق الصوجا الحمراء المحمصة والمطحونة بقيمة غذائية عالية.",
      "fr": "Farine de soja rouge à haute valeur nutritionnelle.",
      "en": "High-nutrition roasted red soy flour milled to perfection."
    },
    "unit": {
      "ar": "1 كغ",
      "fr": "1 kg",
      "en": "1 kg"
    },
    "image": "assets/prod-17.jpg"
  }
];

  const I18N = {
  "fr": {
    "topNote": "Fondée en 2021 · Marrakech, Maroc",
    "brandName": "Oum Al Khairate",
    "brandSub": "Coopérative féminine · Produits du terroir",
    "navHome": "Accueil",
    "navProducts": "Nos produits",
    "navAbout": "Notre histoire",
    "navContact": "Contact",
    "cart": "Panier",
    "heroKicker": "Authenticité marocaine · 100% naturel",
    "heroTitle1": "Le goût authentique du",
    "heroTitle2": "terroir marocain.",
    "heroLead": "Couscous roulé à la main, dchicha et farines locales préparés avec soin par des femmes artisans. Des produits sains, traçables et pleins de caractère — livrés chez vous.",
    "heroCta1": "Découvrir nos produits",
    "heroCta2": "Commander sur WhatsApp",
    "trust1": "Produits artisanaux",
    "trust2": "Naturel & local",
    "trust3": "Savoir-faire fondé",
    "floatNatural": "Fait main",
    "floatNaturalSub": "Roulé à la main",
    "floatQuality": "Qualité",
    "floatQualitySub": "100% naturelle",
    "val1": "Ingrédients naturels",
    "val2": "Préparé sur commande",
    "val3": "Savoir-faire traditionnel",
    "val4": "Livraison au Maroc",
    "prodKicker": "Notre catalogue",
    "prodTitle": "Des produits simples, <span class=\"title-accent\">vraiment bons.</span>",
    "prodLead": "Choisissez vos produits, ajoutez-les au panier, puis envoyez votre commande en un clic via WhatsApp ou email.",
    "searchPh": "Rechercher un produit...",
    "filterAll": "Tous",
    "filterCouscous": "Couscous",
    "filterDchicha": "Dchicha & dérivés",
    "filterFarine": "Farines locales",
    "noResults": "Aucun produit ne correspond à votre recherche.",
    "addToCart": "Ajouter",
    "added": "Ajouté",
    "currency": "DH",
    "aboutKicker": "Notre histoire",
    "aboutTitle": "Une coopérative ancrée dans <span class=\"title-accent\">la tradition.</span>",
    "aboutP1": "Fondée en 2021 à Marrakech, la Coopérative Oum Al Khairate réunit des femmes artisans autour d'un même engagement : préserver le savoir-faire marocain du couscous roulé à la main et des produits céréaliers du terroir.",
    "aboutP2": "Chaque produit est préparé avec des ingrédients naturels, sélectionnés avec soin, dans le respect des méthodes traditionnelles. Notre objectif est simple : apporter à votre table une qualité honnête, authentique et savoureuse.",
    "aboutNoteBig": "Fait par des femmes,",
    "aboutNoteSmall": "pour des familles.",
    "aboutPt1T": "Savoir-faire artisanal",
    "aboutPt1D": "Le roulage à la main, geste transmis de génération en génération.",
    "aboutPt2T": "Ingrédients sélectionnés",
    "aboutPt2D": "Des céréales locales, sans additifs inutiles, pour un goût vrai.",
    "aboutPt3T": "Impact féminin local",
    "aboutPt3D": "Une coopérative qui valorise le travail et l'autonomie des femmes.",
    "whyKicker": "Pourquoi nous choisir",
    "whyTitle": "La qualité se sent <span class=\"title-accent\">dans chaque détail.</span>",
    "why1T": "Authenticité",
    "why1D": "Des recettes et méthodes fidèles à la tradition culinaire marocaine.",
    "why2T": "Confiance",
    "why2D": "Des produits propres, bien préparés, avec une relation directe et transparente.",
    "why3T": "Fraîcheur",
    "why3D": "Une préparation soignée pour préserver le goût, la texture et les qualités nutritives.",
    "why4T": "Commande simple",
    "why4D": "Composez votre panier et commandez en quelques secondes sur WhatsApp.",
    "contactKicker": "Contact & commandes",
    "contactTitle": "Prêt à passer <span class=\"title-accent\">votre commande ?</span>",
    "contactLead": "Que vous soyez un particulier, une épicerie ou un professionnel, nous sommes à votre écoute pour les commandes au détail ou en gros.",
    "contactLocationLabel": "Localisation",
    "contactLocation": "Marrakech, Maroc · Livraison nationale",
    "orderTitle": "Commande rapide",
    "orderSub": "Remplissez vos informations, nous préparerons votre message.",
    "fName": "Nom complet",
    "fPhone": "Téléphone",
    "fCity": "Ville",
    "fNote": "Votre commande / message",
    "phName": "Votre nom",
    "phPhone": "06...",
    "phCity": "Votre ville",
    "phNote": "Ex: 2 kg Couscous Bandak, 1 kg Dchicha...",
    "formHint": "Astuce : ajoutez des produits depuis le catalogue pour générer la commande automatiquement.",
    "orderSend": "Envoyer via WhatsApp",
    "orderSendEmail": "Envoyer par email",
    "footerTag": "Couscous & produits du terroir",
    "footerDesc": "Coopérative féminine marocaine spécialisée dans le couscous artisanal, la dchicha et les farines locales — 100% naturelles.",
    "footerNav": "Navigation",
    "footerContact": "Contact",
    "footerFollow": "Suivez-nous",
    "footerRights": "Coopérative Oum Al Khairate. Tous droits réservés.",
    "footerMade": "Fait avec soin au Maroc.",
    "cartEyebrow": "Votre sélection",
    "cartTitle": "Panier",
    "cartEmpty": "Votre panier est vide.",
    "cartShop": "Voir les produits",
    "totalLabel": "Total estimé",
    "cartNote": "La commande est confirmée par WhatsApp ou par email.",
    "checkoutWa": "Commander via WhatsApp",
    "checkoutEmail": "Commander par email",
    "remove": "Retirer",
    "toastAdded": "Produit ajouté au panier",
    "toastFill": "Merci d'indiquer votre nom et téléphone.",
    "waGreeting": "Bonjour Coopérative Oum Al Khairate,",
    "waOrder": "Je souhaite passer la commande suivante :",
    "waName": "Nom",
    "waPhone": "Téléphone",
    "waCity": "Ville",
    "waTotal": "Total estimé",
    "waThanks": "Merci."
  },
  "en": {
    "topNote": "Founded in 2021 · Marrakech, Morocco",
    "brandName": "Oum Al Khairate",
    "brandSub": "Women's cooperative · Local products",
    "navHome": "Home",
    "navProducts": "Products",
    "navAbout": "Our story",
    "navContact": "Contact",
    "cart": "Cart",
    "heroKicker": "Moroccan authenticity · 100% natural",
    "heroTitle1": "The authentic taste of the",
    "heroTitle2": "Moroccan terroir.",
    "heroLead": "Hand-rolled couscous, dchicha and local flours prepared with care by women artisans. Healthy, traceable products full of character — delivered to you.",
    "heroCta1": "Discover our products",
    "heroCta2": "Order on WhatsApp",
    "trust1": "Artisanal products",
    "trust2": "Natural & local",
    "trust3": "Craft founded",
    "floatNatural": "Handmade",
    "floatNaturalSub": "Hand-rolled",
    "floatQuality": "Quality",
    "floatQualitySub": "100% natural",
    "val1": "Natural ingredients",
    "val2": "Made to order",
    "val3": "Traditional know-how",
    "val4": "Delivery across Morocco",
    "prodKicker": "Our catalog",
    "prodTitle": "Simple products, <span class=\"title-accent\">truly good.</span>",
    "prodLead": "Choose your products, add them to the cart, then send your order in one click via WhatsApp or email.",
    "searchPh": "Search a product...",
    "filterAll": "All",
    "filterCouscous": "Couscous",
    "filterDchicha": "Dchicha & grains",
    "filterFarine": "Local flours",
    "noResults": "No products match your search.",
    "addToCart": "Add",
    "added": "Added",
    "currency": "MAD",
    "aboutKicker": "Our story",
    "aboutTitle": "A cooperative rooted in <span class=\"title-accent\">tradition.</span>",
    "aboutP1": "Founded in 2021 in Marrakech, the Oum Al Khairate Cooperative brings together women artisans with a shared commitment: preserving the Moroccan craft of hand-rolled couscous and local grain products.",
    "aboutP2": "Each product is prepared with natural ingredients, carefully selected, respecting traditional methods. Our goal is simple: bring honest, authentic and delicious quality to your table.",
    "aboutNoteBig": "Made by women,",
    "aboutNoteSmall": "for families.",
    "aboutPt1T": "Artisanal know-how",
    "aboutPt1D": "Hand-rolling, a gesture passed down through generations.",
    "aboutPt2T": "Selected ingredients",
    "aboutPt2D": "Local grains, no unnecessary additives, for a true taste.",
    "aboutPt3T": "Local women's impact",
    "aboutPt3D": "A cooperative that values women's work and autonomy.",
    "whyKicker": "Why choose us",
    "whyTitle": "Quality you can feel <span class=\"title-accent\">in every detail.</span>",
    "why1T": "Authenticity",
    "why1D": "Recipes and methods faithful to Moroccan culinary tradition.",
    "why2T": "Trust",
    "why2D": "Clean, well-prepared products with a direct and transparent relationship.",
    "why3T": "Freshness",
    "why3D": "Careful preparation to preserve taste, texture and nutritional qualities.",
    "why4T": "Simple ordering",
    "why4D": "Build your cart and order in seconds on WhatsApp.",
    "contactKicker": "Contact & orders",
    "contactTitle": "Ready to place <span class=\"title-accent\">your order?</span>",
    "contactLead": "Whether you are an individual, a grocery shop or a professional, we are here for retail and bulk orders.",
    "contactLocationLabel": "Location",
    "contactLocation": "Marrakech, Morocco · Nationwide delivery",
    "orderTitle": "Quick order",
    "orderSub": "Fill in your details and we'll prepare your message.",
    "fName": "Full name",
    "fPhone": "Phone",
    "fCity": "City",
    "fNote": "Your order / message",
    "phName": "Your name",
    "phPhone": "06...",
    "phCity": "Your city",
    "phNote": "e.g. 2 kg Bandak Couscous, 1 kg Dchicha...",
    "formHint": "Tip: add products from the catalog to generate your order automatically.",
    "orderSend": "Send via WhatsApp",
    "orderSendEmail": "Send by email",
    "footerTag": "Couscous & local products",
    "footerDesc": "Moroccan women's cooperative specializing in artisanal couscous, dchicha and local flours — 100% natural.",
    "footerNav": "Navigation",
    "footerContact": "Contact",
    "footerFollow": "Follow us",
    "footerRights": "Oum Al Khairate Cooperative. All rights reserved.",
    "footerMade": "Made with care in Morocco.",
    "cartEyebrow": "Your selection",
    "cartTitle": "Cart",
    "cartEmpty": "Your cart is empty.",
    "cartShop": "Browse products",
    "totalLabel": "Estimated total",
    "cartNote": "The order is confirmed via WhatsApp or email.",
    "checkoutWa": "Order via WhatsApp",
    "checkoutEmail": "Order by email",
    "remove": "Remove",
    "toastAdded": "Product added to cart",
    "toastFill": "Please enter your name and phone number.",
    "waGreeting": "Hello Oum Al Khairate Cooperative,",
    "waOrder": "I would like to place the following order:",
    "waName": "Name",
    "waPhone": "Phone",
    "waCity": "City",
    "waTotal": "Estimated total",
    "waThanks": "Thank you."
  },
  "ar": {
    "topNote": "تأسست سنة 2021 · مراكش، المغرب",
    "brandName": "تعاونية أم الخيرات",
    "brandSub": "تعاونية نسائية · منتجات محلية",
    "navHome": "الرئيسية",
    "navProducts": "منتجاتنا",
    "navAbout": "قصتنا",
    "navContact": "تواصل معنا",
    "cart": "السلة",
    "heroKicker": "أصالة مغربية · طبيعي 100%",
    "heroTitle1": "المذاق الأصيل لـ",
    "heroTitle2": "المنتوج المغربي.",
    "heroLead": "كسكس مفتول يدويًا، دشيشة وطحين محلي محضّر بعناية من طرف نساء حرفيات. منتجات صحية وأصيلة بطابع حقيقي — توصلكم حتى باب الدار.",
    "heroCta1": "اكتشف منتجاتنا",
    "heroCta2": "اطلب عبر واتساب",
    "trust1": "منتجات حرفية",
    "trust2": "طبيعي ومحلي",
    "trust3": "خبرة منذ",
    "floatNatural": "صناعة يدوية",
    "floatNaturalSub": "مفتول يدويًا",
    "floatQuality": "الجودة",
    "floatQualitySub": "طبيعي 100%",
    "val1": "مكونات طبيعية",
    "val2": "يحضر عند الطلب",
    "val3": "خبرة تقليدية",
    "val4": "توصيل داخل المغرب",
    "prodKicker": "كتالوجنا",
    "prodTitle": "منتجات بسيطة، <span class=\"title-accent\">بمذاق حقيقي.</span>",
    "prodLead": "اختار المنتجات، زيدها للسلة، وصيفط الطلب بضغطة وحدة عبر واتساب أو الإيميل.",
    "searchPh": "ابحث عن منتج...",
    "filterAll": "الكل",
    "filterCouscous": "الكسكس",
    "filterDchicha": "الدشيشة ومشتقاتها",
    "filterFarine": "الطحين المحلي",
    "noResults": "لا توجد منتجات مطابقة لبحثك.",
    "addToCart": "أضف",
    "added": "تمت الإضافة",
    "currency": "درهم",
    "aboutKicker": "قصتنا",
    "aboutTitle": "تعاونية متجذرة في <span class=\"title-accent\">التقاليد.</span>",
    "aboutP1": "تأسست تعاونية أم الخيرات سنة 2021 بمراكش، وتجمع نساء حرفيات حول هدف واحد: الحفاظ على savoir-faire المغربي في الكسكس المفتول يدويًا ومنتجات الحبوب المحلية.",
    "aboutP2": "كل منتج كنحضروه بمكونات طبيعية مختارة بعناية، مع احترام الطرق التقليدية. هدفنا بسيط: نوصلو لمائدتكم جودة صادقة، أصيلة وبمذاق لذيذ.",
    "aboutNoteBig": "بأيدي نساء،",
    "aboutNoteSmall": "من أجل العائلات.",
    "aboutPt1T": "حرفة يدوية",
    "aboutPt1D": "الفتل باليد، مهارة متوارثة عبر الأجيال.",
    "aboutPt2T": "مكونات مختارة",
    "aboutPt2D": "حبوب محلية بدون إضافات غير ضرورية، لمذاق حقيقي.",
    "aboutPt3T": "أثر نسائي محلي",
    "aboutPt3D": "تعاونية تثمن عمل المرأة واستقلاليتها.",
    "whyKicker": "لماذا تختاروننا",
    "whyTitle": "الجودة تبان <span class=\"title-accent\">فكل تفصيل.</span>",
    "why1T": "الأصالة",
    "why1D": "وصفات وطرق وفية للتقاليد المغربية.",
    "why2T": "الثقة",
    "why2D": "منتجات نظيفة ومحضرة بعناية، مع تعامل مباشر وواضح.",
    "why3T": "الجودة والطزاجة",
    "why3D": "تحضير بعناية للحفاظ على المذاق والقيمة الغذائية.",
    "why4T": "طلب سهل",
    "why4D": "كوّن السلة ديالك وطلب في ثواني عبر واتساب.",
    "contactKicker": "التواصل والطلبات",
    "contactTitle": "واجد تمرر <span class=\"title-accent\">طلبك؟</span>",
    "contactLead": "سواء كنت فردًا أو متجرًا أو مهنيًا، نحن رهن إشارتك للطلبات بالتقسيط أو بالجملة.",
    "contactLocationLabel": "الموقع",
    "contactLocation": "مراكش، المغرب · توصيل وطني",
    "orderTitle": "طلب سريع",
    "orderSub": "عمر المعلومات ديالك وغادي نوجدو الرسالة.",
    "fName": "الاسم الكامل",
    "fPhone": "الهاتف",
    "fCity": "المدينة",
    "fNote": "الطلب / الرسالة",
    "phName": "اسمك",
    "phPhone": "06...",
    "phCity": "مدينتك",
    "phNote": "مثال: 2 كلغ كسكس بندق، 1 كلغ دشيشة...",
    "formHint": "نصيحة: زيد المنتجات من الكتالوج باش يتولد الطلب أوتوماتيكياً.",
    "orderSend": "إرسال عبر واتساب",
    "orderSendEmail": "إرسال عبر الإيميل",
    "footerTag": "الكسكس ومنتجات terroir",
    "footerDesc": "تعاونية نسائية مغربية متخصصة في الكسكس الحرفي والدشيشة والطحين المحلي — طبيعي 100%.",
    "footerNav": "روابط",
    "footerContact": "التواصل",
    "footerFollow": "تابعونا",
    "footerRights": "تعاونية أم الخيرات. جميع الحقوق محفوظة.",
    "footerMade": "صنع بعناية في المغرب.",
    "cartEyebrow": "اختيارك",
    "cartTitle": "السلة",
    "cartEmpty": "السلة فارغة.",
    "cartShop": "شوف المنتجات",
    "totalLabel": "المجموع التقديري",
    "cartNote": "يتم تأكيد الطلب عبر واتساب أو الإيميل.",
    "checkoutWa": "اطلب عبر واتساب",
    "checkoutEmail": "اطلب عبر الإيميل",
    "remove": "حذف",
    "toastAdded": "تمت إضافة المنتج للسلة",
    "toastFill": "عافاك دخل الاسم ورقم الهاتف.",
    "waGreeting": "سلام تعاونية أم الخيرات،",
    "waOrder": "بغيت نطلب:",
    "waName": "الاسم",
    "waPhone": "الهاتف",
    "waCity": "المدينة",
    "waTotal": "المجموع التقديري",
    "waThanks": "شكراً."
  }
};

  const state = {
    lang: localStorage.getItem('oak-lang') || 'fr',
    filter: 'all',
    search: '',
    cart: loadCart()
  };

  function loadCart() {
    try { return JSON.parse(localStorage.getItem('oak-cart') || '{}') || {}; }
    catch (e) { return {}; }
  }
  function saveCart() {
    localStorage.setItem('oak-cart', JSON.stringify(state.cart));
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || (I18N.fr && I18N.fr[key]) || key;
  }

  function getName(p) { return (p.name && (p.name[state.lang] || p.name.fr || p.name.en)) || ''; }
  function getDesc(p) { return (p.desc && (p.desc[state.lang] || p.desc.fr || p.desc.en)) || ''; }
  function getUnit(p) {
    const u = p.unit && (p.unit[state.lang] || p.unit.fr || p.unit.en);
    return u || (state.lang === 'ar' ? '1 كغ' : '1 kg');
  }

  function formatPrice(n) {
    return n + ' ' + t('currency');
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Language ---------- */
  function applyLang(lang) {
    state.lang = lang;
    localStorage.setItem('oak-lang', lang);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', html.dir);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.indexOf('<') !== -1) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    renderProducts();
    renderCart();
  }

  /* ---------- Products ---------- */
  function filteredProducts() {
    const q = state.search.trim().toLowerCase();
    return PRODUCTS.filter(function (p) {
      if (state.filter !== 'all' && p.category !== state.filter) return false;
      if (!q) return true;
      const hay = ((p.name.fr || '') + ' ' + (p.name.en || '') + ' ' + (p.name.ar || '') + ' ' + (p.desc.fr || '') + ' ' + (p.desc.en || '') + ' ' + (p.category || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function categoryLabel(cat) {
    if (cat === 'couscous') return t('filterCouscous');
    if (cat === 'dchicha') return t('filterDchicha');
    if (cat === 'farine') return t('filterFarine');
    return cat;
  }

  function renderProducts() {
    const grid = document.getElementById('products-grid');
    const empty = document.getElementById('products-empty');
    const list = filteredProducts();
    if (!list.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    grid.innerHTML = list.map(function (p) {
      const inCart = state.cart[p.id] ? true : false;
      const img = p.image
        ? '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(getName(p)) + '" loading="lazy" decoding="async">'
        : '<div class="product-placeholder" aria-hidden="true">'
          + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 3c-4.5 0-8 3.5-8 8 0 6 8 10 8 10s8-4 8-10c0-4.5-3.5-8-8-8Z"/><path d="m9 11 2 2 4-5"/></svg>'
          + '<span>' + escapeHtml(getName(p)) + '</span></div>';
      const btnLabel = inCart ? t('added') : t('addToCart');
      const btnClass = inCart ? 'add-btn added' : 'add-btn';
      return '<article class="product-card" data-id="' + escapeHtml(p.id) + '">'
        + '<div class="product-media">'
        +   '<span class="product-badge">' + escapeHtml(categoryLabel(p.category)) + '</span>'
        +   img
        + '</div>'
        + '<div class="product-body">'
        +   '<p class="product-cat">' + escapeHtml(categoryLabel(p.category)) + '</p>'
        +   '<h3 class="product-name">' + escapeHtml(getName(p)) + '</h3>'
        +   '<p class="product-desc">' + escapeHtml(getDesc(p)) + '</p>'
        +   '<div class="product-bottom">'
        +     '<div class="product-price">' + p.price + ' <small>' + escapeHtml(t('currency')) + ' / ' + escapeHtml(getUnit(p)) + '</small></div>'
        +     '<button class="' + btnClass + '" type="button" data-add="' + escapeHtml(p.id) + '">'
        +       '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
        +       '<span class="add-text">' + escapeHtml(btnLabel) + '</span>'
        +     '</button>'
        +   '</div>'
        + '</div>'
        + '</article>';
    }).join('');
  }

  /* ---------- Cart ---------- */
  function cartCount() {
    var n = 0;
    Object.keys(state.cart).forEach(function (id) { n += state.cart[id]; });
    return n;
  }
  function cartTotal() {
    var total = 0;
    Object.keys(state.cart).forEach(function (id) {
      var p = PRODUCTS.find(function (x) { return x.id === id; });
      if (p) total += p.price * state.cart[id];
    });
    return total;
  }

  function renderCart() {
    var itemsEl = document.getElementById('cart-items');
    var emptyEl = document.getElementById('cart-empty');
    var footEl = document.getElementById('drawer-foot');
    var countEl = document.getElementById('cart-count');
    var totalEl = document.getElementById('cart-total');

    var ids = Object.keys(state.cart).filter(function (id) { return state.cart[id] > 0; });
    countEl.textContent = String(cartCount());
    totalEl.textContent = formatPrice(cartTotal());

    if (!ids.length) {
      itemsEl.innerHTML = '';
      emptyEl.classList.add('show');
      footEl.classList.add('hidden');
      return;
    }
    emptyEl.classList.remove('show');
    footEl.classList.remove('hidden');

    itemsEl.innerHTML = ids.map(function (id) {
      var p = PRODUCTS.find(function (x) { return x.id === id; });
      if (!p) return '';
      var qty = state.cart[id];
      var thumb = p.image
        ? '<img class="cart-item-img" src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(getName(p)) + '">'
        : '<div class="cart-item-ph" aria-hidden="true">✦</div>';
      return '<div class="cart-item">'
        + thumb
        + '<div class="cart-item-info">'
        +   '<div class="cart-item-name">' + escapeHtml(getName(p)) + '</div>'
        +   '<div class="cart-item-price">' + formatPrice(p.price) + ' / ' + escapeHtml(getUnit(p)) + '</div>'
        +   '<div class="cart-item-controls">'
        +     '<button class="qty-btn" type="button" data-qty="dec" data-id="' + escapeHtml(id) + '" aria-label="Decrease">−</button>'
        +     '<span class="cart-qty">' + qty + '</span>'
        +     '<button class="qty-btn" type="button" data-qty="inc" data-id="' + escapeHtml(id) + '" aria-label="Increase">+</button>'
        +     '<button class="cart-remove" type="button" data-remove="' + escapeHtml(id) + '">' + escapeHtml(t('remove')) + '</button>'
        +   '</div>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  function addToCart(id) {
    state.cart[id] = (state.cart[id] || 0) + 1;
    saveCart();
    renderCart();
    renderProducts();
    showToast(t('toastAdded'));
  }
  function setQty(id, delta) {
    if (!state.cart[id]) return;
    state.cart[id] += delta;
    if (state.cart[id] <= 0) delete state.cart[id];
    saveCart();
    renderCart();
    renderProducts();
  }
  function removeItem(id) {
    delete state.cart[id];
    saveCart();
    renderCart();
    renderProducts();
  }

  /* ---------- Drawer ---------- */
  function openDrawer() {
    var overlay = document.getElementById('drawer-overlay');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    var overlay = document.getElementById('drawer-overlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ---------- Order message ---------- */
  function buildOrderMessage(extraNote) {
    var name = (document.getElementById('order-name').value || '').trim();
    var phone = (document.getElementById('order-phone').value || '').trim();
    var city = (document.getElementById('order-city').value || '').trim();
    var note = (document.getElementById('order-note').value || '').trim();
    var lines = [];
    lines.push(t('waGreeting'));
    lines.push('');
    lines.push(t('waOrder'));
    var ids = Object.keys(state.cart).filter(function (id) { return state.cart[id] > 0; });
    if (ids.length) {
      ids.forEach(function (id) {
        var p = PRODUCTS.find(function (x) { return x.id === id; });
        if (!p) return;
        var qty = state.cart[id];
        lines.push('- ' + getName(p) + ' x' + qty + ' (' + formatPrice(p.price * qty) + ')');
      });
      lines.push('');
      lines.push(t('waTotal') + ': ' + formatPrice(cartTotal()));
    }
    if (note) {
      lines.push('');
      lines.push(note);
    }
    if (extraNote) {
      lines.push('');
      lines.push(extraNote);
    }
    lines.push('');
    if (name) lines.push(t('waName') + ': ' + name);
    if (phone) lines.push(t('waPhone') + ': ' + phone);
    if (city) lines.push(t('waCity') + ': ' + city);
    lines.push('');
    lines.push(t('waThanks'));
    return lines.join('\n');
  }

  function getFormInfo() {
    return {
      name: (document.getElementById('order-name').value || '').trim(),
      phone: (document.getElementById('order-phone').value || '').trim(),
      city: (document.getElementById('order-city').value || '').trim(),
      note: (document.getElementById('order-note').value || '').trim()
    };
  }

  function validateForm(requireContact) {
    if (!requireContact) return true;
    var info = getFormInfo();
    if (!info.name || !info.phone) {
      showToast(t('toastFill'));
      if (!info.name) document.getElementById('order-name').focus();
      else document.getElementById('order-phone').focus();
      return false;
    }
    return true;
  }

  function sendWhatsApp(requireContact) {
    if (!validateForm(requireContact)) return;
    var msg = buildOrderMessage();
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
  }

  function sendEmail(requireContact) {
    if (!validateForm(requireContact)) return;
    var msg = buildOrderMessage();
    var subject = state.lang === 'ar' ? 'طلب جديد - تعاونية أم الخيرات' : (state.lang === 'en' ? 'New order - Oum Al Khairate' : 'Nouvelle commande - Oum Al Khairate');
    var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(msg);
    window.location.href = url;
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    // Language
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });

    // Mobile menu
    var menuToggle = document.getElementById('menu-toggle');
    var mainNav = document.getElementById('main-nav');
    menuToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Filters
    document.getElementById('filters').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-filter') === state.filter);
      });
      renderProducts();
    });

    // Search
    document.getElementById('product-search').addEventListener('input', function (e) {
      state.search = e.target.value || '';
      renderProducts();
    });

    // Product grid (add)
    document.getElementById('products-grid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add]');
      if (!btn) return;
      addToCart(btn.getAttribute('data-add'));
    });

    // Cart open/close
    document.getElementById('cart-trigger').addEventListener('click', openDrawer);
    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('drawer-overlay').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closeDrawer();
    });
    document.getElementById('empty-shop').addEventListener('click', function () { closeDrawer(); });

    // Cart actions
    document.getElementById('cart-items').addEventListener('click', function (e) {
      var qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        var id = qtyBtn.getAttribute('data-id');
        var dir = qtyBtn.getAttribute('data-qty');
        setQty(id, dir === 'inc' ? 1 : -1);
        return;
      }
      var rem = e.target.closest('[data-remove]');
      if (rem) removeItem(rem.getAttribute('data-remove'));
    });

    // Checkout
    document.getElementById('checkout-wa').addEventListener('click', function () { sendWhatsApp(false); });
    document.getElementById('checkout-email').addEventListener('click', function () { sendEmail(false); });

    // Quick order form
    document.getElementById('quick-order-form').addEventListener('submit', function (e) {
      e.preventDefault();
      sendWhatsApp(true);
    });
    document.getElementById('order-email-btn').addEventListener('click', function () {
      sendEmail(true);
    });

    // Escape closes drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });

    // Header shadow on scroll (subtle)
    var header = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10 ? '0 6px 20px rgba(43,30,23,.06)' : 'none';
    }, { passive: true });
  }

  function init() {
    document.getElementById('year').textContent = String(new Date().getFullYear());
    bindEvents();
    applyLang(state.lang);
    renderCart();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
