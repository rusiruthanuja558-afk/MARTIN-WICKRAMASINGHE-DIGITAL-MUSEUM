import type {
  GalleryItem,
  MuseumRoom,
  PhilosophyTheme,
  ReferenceSource,
} from '../types/museum';

export const MUSEUM_ROOMS: MuseumRoom[] = [
  {
    id: 'ancestral-home',
    number: '01',
    title: { en: 'The Ancestral Home', si: 'කොග්ගල මහගෙදර' },
    subtitle: { en: 'Maha Gedara · Architectural Heritage', si: 'මහගෙදර · ගෘහ නිර්මාණ උරුමය' },
    description: {
      en: 'Inspired by the preserved house where Martin Wickramasinghe was born in 1890. Timber veranda columns, clay roof tiles, and sunlit courtyards echo the southern Sri Lankan domestic life captured in Gamperaliya and Upan Da Sita.',
      si: '1890 දී මාර්ටින් වික්‍රමසිංහයන් උපන් කොග්ගල නිවස ඇසුරෙන් සකස් කෙරුණු මෙම මැදිරිය, දැව කුලුනු, සිංහල උළු සෙවිලි කළ වහල සහ නිස්කලංක මිදුල හරහා ගම්පෙරළියේ සහ උපන් දා සිට කෘතියේ ගැමි පරිසරය සිහිගන්වයි.',
    },
    imageKey: 'mw_house_authentic',
    imageKind: 'archival-photo',
    imageCaption: {
      en: 'Martin Wickramasinghe’s preserved ancestral home in Koggala, Sri Lanka. Photo: Gethmaperera (CC BY-SA 4.0 · Wikimedia Commons).',
      si: 'කොග්ගල මාර්ටින් වික්‍රමසිංහයන්ගේ සැබෑ මහගෙදර. ඡායාරූපය: Gethmaperera (CC BY-SA 4.0 · Wikimedia Commons).',
    },
    artifacts: [
      {
        id: 'art-101',
        accession: 'MWM · A-01',
        name: { en: 'Veranda Hanging Brass Lamp', si: 'ආලින්දයේ එල්ලන පිත්තල පහන' },
        description: {
          en: 'Traditional southern brass oil lamp used to illuminate evening family conversations and reading hours.',
          si: 'සැන්දෑ සමයේ පවුලේ සංවාද සහ පොත් කියවීම ආලෝකමත් කළ සාම්ප්‍රදායික පිත්තල තෙල් පහනකි.',
        },
        material: { en: 'Cast brass & cotton wick', si: 'වාත්තු පිත්තල සහ කපු තිරය' },
        origin: { en: 'Southern Province, c. late 19th c.', si: 'දකුණු පළාත, 19 වන සියවස අග' },
      },
      {
        id: 'art-102',
        accession: 'MWM · A-02',
        name: { en: 'Carved Teak Column Motifs', si: 'කැටයම් කළ තේක්ක කුලුනු' },
        description: {
          en: 'Crafted pillars supporting wide overhanging clay-tiled eaves designed to cool tropical verandas.',
          si: 'උෂ්ණාධික දේශගුණයට ඔරොත්තු දෙන පරිදි ආලින්දය සිසිල් කරවන කැටයම් සහිත දැව කුලුනු.',
        },
        material: { en: 'Seasoned timber', si: 'පදම් කළ දැව' },
        origin: { en: 'Koggala architectural tradition', si: 'කොග්ගල ගෘහ නිර්මාණ සම්ප්‍රදාය' },
      },
    ],
  },
  {
    id: 'hall-of-life',
    number: '02',
    title: { en: 'Hall of Life & Letters', si: 'ජීවිත සහ අක්ෂර ශාලාව' },
    subtitle: { en: 'Manuscripts · First Editions · Study', si: 'අත්පිටපත් · මුල් මුද්‍රණ · අධ්‍යයන කුටිය' },
    description: {
      en: 'Dedicated to six decades of literary labor—from handwritten notebooks and editorial proofs to palm-leaf literary traditions that linked modern Sinhala prose to Sri Lanka’s classical past.',
      si: 'දශක හයක ලේඛන මෙහෙවරට වෙන්වූ මෙම ශාලාව, අත්පිටපත්, පුවත්පත් කතුවැකි සහ පුස්කොළ පොත් සම්ප්‍රදාය හරහා නූතන සිංහල සාහිත්‍යය සම්භාව්‍ය උරුමය හා බැඳුණු ආකාරය පෙන්වා දෙයි.',
    },
    imageKey: 'antique_sinhala_manuscript',
    imageKind: 'artistic-visualization',
    imageCaption: {
      en: 'Artistic visualization evoking antique Sinhala books, palm-leaf manuscripts, and traditional study instruments.',
      si: 'පැරණි සිංහල පොතපත, පුස්කොළ පොත් සහ ලේඛන උපකරණ නිරූපණය කරන කලාත්මක දසුනකි.',
    },
    artifacts: [
      {
        id: 'art-201',
        accession: 'MWM · L-01',
        name: { en: 'Palm-Leaf Manuscript (Puskola Potha)', si: 'පුස්කොළ පොත' },
        description: {
          en: 'Traditional talipot palm strips inscribed with a metal stylus, representing centuries of Sri Lankan written scholarship.',
          si: 'පන්හිඳකින් අකුරු ලියන ලද තල කොළ පත්‍ර, සියවස් ගණනාවක ශ්‍රී ලාංකික ලේඛන සම්ප්‍රදාය නියෝජනය කරයි.',
        },
        material: { en: 'Treated talipot palm & cord', si: 'පදම් කළ තල කොළ සහ නූල්' },
        origin: { en: 'Traditional monastic archive', si: 'සාම්ප්‍රදායික විහාරස්ථ සම්ප්‍රදාය' },
      },
      {
        id: 'art-202',
        accession: 'MWM · L-02',
        name: { en: 'Journalist’s Editorial Desk', si: 'පුවත්පත් කර්තෘ ලියන මේසය' },
        description: {
          en: 'Symbolic study table honoring his editorial leadership at Silumina and Dinamina between 1931 and 1946.',
          si: '1931 සිට 1946 දක්වා සිළුමිණ හා දිනමිණ පුවත්පත් මෙහෙයවූ යුගය සිහිගන්වන ලියන මේසය.',
        },
        material: { en: 'Dark carved timber & brass inkstand', si: 'කැටයම් දැව සහ පිත්තල තීන්ත කූඩුව' },
        origin: { en: 'Colombo press era homage', si: 'කොළඹ පුවත්පත් යුගය' },
      },
    ],
  },
  {
    id: 'folk-culture',
    number: '03',
    title: { en: 'Folk Culture, Masks & Pottery', si: 'ජන සංස්කෘතික, වෙස්මුහුණු හා මැටි කර්මාන්ත ශාලාව' },
    subtitle: { en: 'Ambalangoda Masks · Ceramics · Reed Crafts', si: 'අම්බලන්ගොඩ වෙස්මුහුණු · වළං · පන් කර්මාන්ත' },
    description: {
      en: 'Inspired by the vast ethnographic collection established by Wickramasinghe to preserve southern folk arts—including Kolam and Sanni masks, terracotta utility ware, woven reed mats, and ceremonial brass vessels.',
      si: 'කෝලම් හා සන්නි වෙස්මුහුණු, මැටි බඳුන්, පන් පැදුරු සහ පිත්තල භාණ්ඩ ආදී දකුණු ලංකාවේ ජන කලා නිර්මාණ රැකගැනීම වෙනුවෙන් වික්‍රමසිංහයන් ආරම්භ කළ ජන කෞතුකාගාරයෙන් ආභාසය ලැබූ මැදිරියකි.',
    },
    imageKey: 'sri_lankan_folk_artifacts',
    imageKind: 'artistic-visualization',
    imageCaption: {
      en: 'Artistic gallery visualization representing traditional Sri Lankan wooden masks, pottery, brassware, and woven mats.',
      si: 'සාම්ප්‍රදායික ශ්‍රී ලාංකික වෙස්මුහුණු, මැටි භාණ්ඩ, පිත්තල උපකරණ සහ පන් පැදුරු දැක්වෙන කලාත්මක දසුනකි.',
    },
    artifacts: [
      {
        id: 'art-301',
        accession: 'MWM · F-01',
        name: { en: 'Southern Kolam & Raksha Masks', si: 'දකුණේ කෝලම් සහ රක්ෂ වෙස්මුහුණු' },
        description: {
          en: 'Hand-carved from light kaduru wood and painted with vivid traditional motifs for folk drama and healing rituals.',
          si: 'සැහැල්ලු කදුරු දැවයෙන් නෙලා සාම්ප්‍රදායික වර්ණ ගැන්වූ ජන නාට්‍ය සහ ශාන්තිකර්ම වෙස්මුහුණු.',
        },
        material: { en: 'Kaduru wood & mineral pigments', si: 'කදුරු දැව සහ ස්වාභාවික වර්ණ' },
        origin: { en: 'Ambalangoda / Galle coastal belt', si: 'අම්බලන්ගොඩ / ගාල්ල වෙරළ තීරය' },
      },
      {
        id: 'art-302',
        accession: 'MWM · F-02',
        name: { en: 'Hand-Thrown Terracotta Vessels', si: 'අතින් නිමැවූ මැටි කළ හා බඳුන්' },
        description: {
          en: 'Everyday cooling water pitchers and cooking pots crafted by rural village potters.',
          si: 'ජලය සිසිල්ව තබා ගැනීමටත් ආහාර පිසීමටත් ගැමි කුඹල්කරුවන් විසින් නිපදවූ මැටි බඳුන්.',
        },
        material: { en: 'Kiln-fired river clay', si: 'පිළිස්සූ ගංගා මැටි' },
        origin: { en: 'Southern rural craft guilds', si: 'දකුණු ග්‍රාමීය කර්මාන්ත සම්ප්‍රදාය' },
      },
    ],
  },
  {
    id: 'village-tools',
    number: '04',
    title: { en: 'Agriculture, Craft & Folk Music', si: 'කෘෂිකාර්මික මෙවලම් සහ ජන සංගීතය' },
    subtitle: { en: 'Maritime Lore · Drums · Rural Economy', si: 'ධීවර උරුමය · බෙර වාද්‍ය භාණ්ඩ · ගැමි ආර්ථිකය' },
    description: {
      en: 'Honors the working tools of paddy farmers, cinnamon peelers, and outrigger fishermen beside traditional percussion instruments such as the yak bera and rabana.',
      si: 'වී ගොවියන්, කුරුඳු තලන්නන් සහ ඔරු ධීවරයන්ගේ ජීවන මෙවලම් මෙන්ම යක් බෙරය සහ රබාන වැනි සාම්ප්‍රදායික ජන සංගීත භාණ්ඩවල උරුමය මෙහි සමරනු ලැබේ.',
    },
    imageKey: 'koggala_coastal_heritage',
    imageKind: 'artistic-visualization',
    imageCaption: {
      en: 'Artistic documentary scene recalling traditional southern wooden outrigger boats (oruwa) along Koggala’s shore.',
      si: 'කොග්ගල වෙරළ තීරයේ සාම්ප්‍රදායික දැව ඔරු දැක්වෙන කලාත්මක දසුනකි.',
    },
    artifacts: [
      {
        id: 'art-401',
        accession: 'MWM · M-01',
        name: { en: 'Outrigger Fishing Boat (Oruwa)', si: 'සාම්ප්‍රදායික ඔරුව' },
        description: {
          en: 'Hand-hewn coastal craft stabilized by an outrigger float, central to both livelihood and literary imagery in Koggala.',
          si: 'කොග්ගල ධීවර ජීවිතයේ මෙන්ම සාහිත්‍යයේද කේන්ද්‍රීය සංකේතයක් වූ කොල්ලෑව සහිත දැව ඔරුව.',
        },
        material: { en: 'Dugout timber & coir lashings', si: 'හෑරූ දැව සහ කොහු ලණු' },
        origin: { en: 'Southern coastal tradition', si: 'දකුණු වෙරළබඩ සම්ප්‍රදාය' },
      },
      {
        id: 'art-402',
        accession: 'MWM · M-02',
        name: { en: 'Pahatharata Yak Bera & Rabana', si: 'පහතරට යක් බෙරය සහ රබාන' },
        description: {
          en: 'Resonant ceremonial and festive drums anchoring southern folk dance, harvest songs, and New Year celebrations.',
          si: 'පහතරට නර්තනය, ගොයම් කවි සහ සිංහල අලුත් අවුරුදු උත්සව හැඩකළ සාම්ප්‍රදායික බෙර වාද්‍ය භාණ්ඩ.',
        },
        material: { en: 'Jackfruit timber & tensioned hide', si: 'කොස් දැව සහ සම්' },
        origin: { en: 'Low-country Sri Lanka', si: 'පහතරට ශ්‍රී ලංකාව' },
      },
    ],
  },
  {
    id: 'memorial-area',
    number: '05',
    title: { en: 'Memorial & Reflection Sanctuary', si: 'සමරු සහ ආවර්ජන කුටිය' },
    subtitle: { en: '1890 – 1976 · Living Legacy', si: '1890 – 1976 · ජීවමාන උරුමය' },
    description: {
      en: 'A quiet contemplative space dedicated to Martin Wickramasinghe’s resting place in Koggala and his vision of literature as an instrument of compassion, curiosity, and human dignity.',
      si: 'සාහිත්‍යය යනු කරුණාව, කුතුහලය සහ මානව ගරුත්වය වඩවන මෙවලමක් ලෙස දුටු මාර්ටින් වික්‍රමසිංහයන්ගේ කොග්ගල සමාධිය සහ නිහඬ උරුමය සිහිගන්වන ආවර්ජන කුටියකි.',
    },
    imageKey: 'koggala_lake_authentic',
    imageKind: 'archival-photo',
    imageCaption: {
      en: 'Authentic photograph of Koggala Lagoon shore and outrigger canoes. Photo: Richtr Jan (CC BY 4.0 · Wikimedia Commons).',
      si: 'කොග්ගල කලපුවේ සහ ඔරු වල සැබෑ ඡායාරූපය. ඡායාරූපය: Richtr Jan (CC BY 4.0 · Wikimedia Commons).',
    },
    artifacts: [
      {
        id: 'art-501',
        accession: 'MWM · S-01',
        name: { en: 'Memorial Tribute Ledger', si: 'සමරු සටහන් පොත' },
        description: {
          en: 'Honors generations of readers, teachers, students, and international scholars inspired by his body of work.',
          si: 'ඔහුගේ නිර්මාණවලින් ආලෝකය ලැබූ පාඨකයන්, ගුරුවරුන්, සිසුන් සහ විදේශීය විද්වතුන් සිහිගන්වයි.',
        },
        material: { en: 'Digital archival tribute', si: 'ඩිජිටල් සමරු සටහන' },
        origin: { en: 'Educational Digital Museum', si: 'අධ්‍යාපනික ඩිජිටල් කෞතුකාගාරය' },
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-portrait-authentic',
    title: { en: 'Martin Wickramasinghe Reading in His Study', si: 'මාර්ටින් වික්‍රමසිංහයන් පොතක් කියවන ඓතිහාසික දසුන' },
    category: 'Portraits',
    yearLabel: 'Pre-1970',
    caption: {
      en: 'Authentic historical photograph of Martin Wickramasinghe reading before his bookshelves. Preserved in the public domain under Sri Lankan copyright law.',
      si: 'සිය පොත් රාක්ක ඉදිරිපිට කියවමින් සිටින මාර්ටින් වික්‍රමසිංහයන්ගේ සැබෑ ඓතිහාසික ඡායාරූපය (1970 ට පෙර · පොදු වසම).',
    },
    attribution: 'Public Domain (Sri Lanka, pre-1970) · Daily News / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Martin223.jpg',
    mediaType: 'archival-photo',
    imageKey: 'mw_portrait_authentic',
    aspect: 'square',
  },
  {
    id: 'gal-ancestral-house-real',
    title: { en: 'Ancestral Home, Koggala (Birthplace)', si: 'කොග්ගල උපන් නිවස (මහගෙදර)' },
    category: 'Museum',
    yearLabel: '2009 Photo',
    caption: {
      en: 'Exterior view of Martin Wickramasinghe’s preserved ancestral house at the Folk Museum Complex in Koggala, Galle District.',
      si: 'ගාල්ල කොග්ගල ජන කෞතුකාගාර සංකීර්ණයේ පිහිටි මාර්ටින් වික්‍රමසිංහයන් උපන් මහගෙදර සැබෑ ඡායාරූපය.',
    },
    attribution: 'Photo: Gethmaperera · CC BY-SA 4.0 · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Martin_Wickramasinghe_House.jpg',
    mediaType: 'archival-photo',
    imageKey: 'mw_house_authentic',
    aspect: 'landscape',
  },
  {
    id: 'gal-museum-grounds-real',
    title: { en: 'Folk Museum Garden Approach', si: 'ජන කෞතුකාගාර උද්‍යාන පිවිසුම' },
    category: 'Museum',
    yearLabel: '2018 Photo',
    caption: {
      en: 'Tree-lined path leading toward Martin Wickramasinghe’s ancestral residence within the serene Koggala museum grounds.',
      si: 'කොග්ගල කෞතුකාගාර භූමියේ තුරු සෙවණ යටින් මහගෙදර වෙත දිවෙන සුන්දර මාවත.',
    },
    attribution: 'Photo: Kosala Migara · CC BY-SA 4.0 · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Author%27s_Place.jpg',
    mediaType: 'archival-photo',
    imageKey: 'mw_grounds_authentic',
    aspect: 'landscape',
  },
  {
    id: 'gal-yuganthaya-cover-real',
    title: { en: 'Yuganthaya (Vintage Cover Edition)', si: 'යුගාන්තය (පැරණි කවර මුද්‍රණය)' },
    category: 'Books',
    yearLabel: '1949 Novel',
    caption: {
      en: 'Authentic cover scan of Martin Wickramasinghe’s acclaimed 1949 novel Yuganthaya, concluding narrative volume of the Koggala Trilogy.',
      si: 'තුන් ඈඳුතු නවකතාවේ අවසන් කතා කොටස වන යුගාන්තය (1949) නවකතාවේ ඓතිහාසික කවරය.',
    },
    attribution: 'Public Domain · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yuganthaya.jpg',
    mediaType: 'archival-photo',
    imageKey: 'mw_yuganthaya_authentic',
    aspect: 'portrait',
  },
  {
    id: 'gal-madol-duwa-aerial',
    title: { en: 'Madol Duwa Island, Koggala Lagoon', si: 'මඩොල් දූව දූපත, කොග්ගල කලපුව' },
    category: 'Koggala',
    yearLabel: 'Aerial Photo',
    caption: {
      en: 'Authentic aerial photograph of Madol Duwa island rising from the shimmering waters of Koggala Lagoon.',
      si: 'කොග්ගල කලපුව මධ්‍යයේ පිහිටි සැබෑ මඩොල් දූව දූපතේ ගුවන් ඡායාරූපය.',
    },
    attribution: 'Photo: Naveendridesilva · CC BY-SA 4.0 · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Island_Madol_Duwa.jpg',
    mediaType: 'archival-photo',
    imageKey: 'koggala_madol_authentic',
    aspect: 'portrait',
  },
  {
    id: 'gal-koggala-lake-real',
    title: { en: 'Koggala Lagoon & Outrigger Canoes', si: 'කොග්ගල කලපුව සහ ඔරු' },
    category: 'Koggala',
    yearLabel: 'Lagoon Photo',
    caption: {
      en: 'Traditional wooden outrigger boats resting beneath palms along the tranquil shore of Koggala Lake.',
      si: 'කොග්ගල කලපුව අද්දර පොල් ගස් සෙවණේ නවතා ඇති සාම්ප්‍රදායික දැව ඔරු.',
    },
    attribution: 'Photo: Richtr Jan · CC BY 4.0 · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Koggala.jpg',
    mediaType: 'archival-photo',
    imageKey: 'koggala_lake_authentic',
    aspect: 'landscape',
  },
  {
    id: 'gal-koggala-mangroves-real',
    title: { en: 'Mangroves of Koggala Lagoon', si: 'කොග්ගල කලපුවේ කඩොලාන පරිසරය' },
    category: 'Koggala',
    yearLabel: 'Lagoon Photo',
    caption: {
      en: 'Lush mangrove embankments along Koggala Lagoon—the living ecosystem that inspired Wickramasinghe’s boyhood imagery.',
      si: 'කතුවරයාගේ ළමා විය හැඩගැස්වූ කොග්ගල කලපුවේ සජීවී කඩොලාන පරිසර පද්ධතිය.',
    },
    attribution: 'Photo: Richtr Jan · CC BY 4.0 · Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Koggala_mangroves.jpg',
    mediaType: 'archival-photo',
    imageKey: 'koggala_mangroves_authentic',
    aspect: 'square',
  },
  {
    id: 'gal-manuscripts',
    title: { en: 'Palm-Leaf & Antique Volumes (Study)', si: 'පුස්කොළ පොත් සහ පැරණි ග්‍රන්ථ (කලාත්මක දසුන)' },
    category: 'Manuscripts',
    yearLabel: 'Artistic Study',
    caption: {
      en: 'Artistic still-life study honoring the bridge between classical Sinhala palm-leaf manuscripts and twentieth-century print literature.',
      si: 'සම්භාව්‍ය සිංහල පුස්කොළ පොත් සහ 20 වන සියවසේ මුද්‍රිත සාහිත්‍යය අතර සබැඳියාව සිහිගන්වන කලාත්මක නිර්මාණයකි.',
    },
    attribution: 'Original Artistic Visualization (Not an archival photograph)',
    sourceUrl: 'https://www.martinwickramasinghe.info/',
    mediaType: 'artistic-visualization',
    imageKey: 'antique_sinhala_manuscript',
    aspect: 'landscape',
  },
  {
    id: 'gal-folk-crafts',
    title: { en: 'Sri Lankan Masks, Clay & Brass (Study)', si: 'ශ්‍රී ලාංකික වෙස්මුහුණු, මැටි සහ පිත්තල කලා' },
    category: 'Museum',
    yearLabel: 'Curatorial Study',
    caption: {
      en: 'Artistic gallery study celebrating the traditional southern folk crafts preserved in Koggala.',
      si: 'කොග්ගල ජන කෞතුකාගාරයේ සුරැකි සාම්ප්‍රදායික ගැමි කලා නිර්මාණ නිරූපණය කරන කලාත්මක දසුනකි.',
    },
    attribution: 'Original Artistic Visualization (Folk Art Study)',
    sourceUrl: 'https://www.martinwickramasinghe.com/',
    mediaType: 'artistic-visualization',
    imageKey: 'sri_lankan_folk_artifacts',
    aspect: 'square',
  },
  {
    id: 'gal-childhood-archive',
    title: { en: 'Childhood & Schooling Record', si: 'ළමා විය හා පාසල් අවධියේ ලේඛන' },
    category: 'Childhood',
    yearLabel: '1890 – 1906',
    caption: {
      en: 'Authorized childhood photographs are held privately by the Trust. This placeholder links to verified biographical documentation.',
      si: 'ළමා වියේ සැබෑ ඡායාරූප භාරකාර මණ්ඩලය සතුව ඇත. නිල ජීවන තොරතුරු වෙත මෙතැනින් පිවිසෙන්න.',
    },
    attribution: 'Martin Wickramasinghe Trust & National Library of Sri Lanka',
    sourceUrl: 'https://www.martinwickramasinghe.info/',
    mediaType: 'archival-reference',
    aspect: 'portrait',
  },
  {
    id: 'gal-family-archive',
    title: { en: 'Family Heritage Reference Plate', si: 'පවුල් උරුමය පිළිබඳ සංරක්ෂණ සටහන' },
    category: 'Family',
    yearLabel: '1925 – 1976',
    caption: {
      en: 'Authorized family photographs of Prema de Silva and their children are preserved by the Martin Wickramasinghe Trust.',
      si: 'ප්‍රේමා ද සිල්වා මහත්මිය සහ දරු පවුලේ සැබෑ ඡායාරූප මාර්ටින් වික්‍රමසිංහ භාරකාර මණ්ඩලය සතුව සුරැකිව ඇත.',
    },
    attribution: 'Martin Wickramasinghe Trust Family Archive',
    sourceUrl: 'https://www.martinwickramasinghe.com/',
    mediaType: 'archival-reference',
    aspect: 'square',
  },
  {
    id: 'gal-career-archive',
    title: { en: 'Silumina & Dinamina Editorial Era', si: 'සිළුමිණ හා දිනමිණ කර්තෘ යුගය' },
    category: 'Literary Career',
    yearLabel: '1920 – 1946',
    caption: {
      en: 'Archival reference honoring over two decades of transformative Sinhala journalism and essay writing in Colombo.',
      si: 'කොළඹ පුවත්පත් කලාව තුළ දශක දෙකකට අධික කාලයක් සිදු කළ සේවය පිළිබඳ සංරක්ෂණ යොමුවකි.',
    },
    attribution: 'Sri Lankan Press Historical Records',
    sourceUrl: 'https://www.martinwickramasinghe.info/',
    mediaType: 'archival-reference',
    aspect: 'landscape',
  },
  {
    id: 'gal-awards-archive',
    title: { en: 'Honours & Doctorates Record', si: 'සම්මාන සහ ගෞරව ආචාර්ය උපාධි' },
    category: 'Awards',
    yearLabel: '1953 – 1976',
    caption: {
      en: 'Documents the MBE (1953), honorary D.Litt. awards from Sri Lankan universities, and international literary recognition.',
      si: '1953 MBE සම්මානය, විශ්වවිද්‍යාල ගෞරව ආචාර්ය උපාධි සහ ජාත්‍යන්තර ඇගයීම් පිළිබඳ සංරක්ෂණ සටහනකි.',
    },
    attribution: 'Martin Wickramasinghe Trust Archives',
    sourceUrl: 'https://www.martinwickramasinghe.com/',
    mediaType: 'archival-reference',
    aspect: 'portrait',
  },
  {
    id: 'gal-hist-photos',
    title: { en: 'Historical Ceylon Collection', si: 'ඓතිහාසික ලංකා ඡායාරූප යොමුව' },
    category: 'Historical Photographs',
    yearLabel: '1900 – 1976',
    caption: {
      en: 'Pointer to verified historical photographs of mid-century Koggala, Colombo publishing houses, and literary gatherings.',
      si: 'මැද සියවසේ කොග්ගල, කොළඹ ප්‍රකාශන ආයතන සහ සාහිත්‍ය හමුවීම් පිළිබඳ විශ්වසනීය ඡායාරූප යොමුවකි.',
    },
    attribution: 'Martin Wickramasinghe Trust Digital Collections',
    sourceUrl: 'https://www.martinwickramasinghe.com/',
    mediaType: 'archival-reference',
    aspect: 'square',
  },
];

export const PHILOSOPHY_THEMES: PhilosophyTheme[] = [
  {
    id: 'phil-human-nature',
    number: '01',
    title: { en: 'Human Nature & Complexity', si: 'මානව ස්වභාවය සහ සංකීර්ණත්වය' },
    summary: {
      en: 'People in Wickramasinghe’s stories resist simple labels of virtue or vice; desire, memory, and circumstance pull them in quiet tension.',
      si: 'ඔහුගේ නිර්මාණවල චරිත පිරිසිදු යහපත් හෝ දුෂ්ට ලේබලවලට සීමා නොවන අතර, ආශාව, මතකය සහ වටපිටාව අතර දෝලනය වන සැබෑ මිනිසුන් වේ.',
    },
    analysis: {
      en: 'Drawing on psychological insight and compassionate observation, Wickramasinghe shifted Sinhala fiction away from moral fairy tales toward deeply believable portraits of inner doubt, longing, and resilience.',
      si: 'මනෝවිද්‍යාත්මක අවබෝධය හා කාරුණික නිරීක්ෂණය ඔස්සේ සිංහල ප්‍රබන්ධය උපදේශාත්මක සුරංගනා කතා රීතියෙන් ඉවත් කොට මිනිස් සිතේ සැබෑ ගැඹුර වෙත ගෙන ගියේය.',
    },
    connectedWorks: ['Viragaya (1956)', 'Karumakkarayo (1955)'],
  },
  {
    id: 'phil-identity',
    number: '02',
    title: { en: 'Sri Lankan Identity', si: 'ශ්‍රී ලාංකික අනන්‍යතාවය' },
    summary: {
      en: 'Authentic cultural pride grows from self-knowledge and openness rather than blind nostalgia or fear of global ideas.',
      si: 'සැබෑ සංස්කෘතික අභිමානය ගොඩනැගෙන්නේ අතීතය අන්ධ ලෙස වැළඳගැනීමෙන් නොව ස්වයං අවබෝධය සහ නව ලෝකයට විවෘත වීම තුළිනි.',
    },
    analysis: {
      en: 'Across essays like Sinhala Lakuna, he argued that Sri Lankan culture has always evolved by assimilating external influences through its own living folk and artistic roots.',
      si: 'සිංහල සංස්කෘතිය සැමවිටම සිය ගැමි හා කලාත්මක මූලයන් රැකගනිමින් බාහිර ආභාසයන් තමාට ගැළපෙන සේ අවශෝෂණය කර ගත් බව ඔහු පෙන්වා දුන්නේය.',
    },
    connectedWorks: ['Sinhala Lakuna (1947)', 'Rohini (1929)'],
  },
  {
    id: 'phil-rural',
    number: '03',
    title: { en: 'Rural Society & Dignity', si: 'ග්‍රාමීය සමාජය සහ ගරුත්වය' },
    summary: {
      en: 'The village is portrayed not as a romantic postcard, but as a dynamic community marked by generosity, hierarchy, and economic strain.',
      si: 'ගම යනු හුදු සුන්දර චිත්‍රයක් නොව, කරුණාව, සමාජ ස්ථර සහ ආර්ථික අරගල පිරි සජීවී මානව සමාජයක් ලෙස ඔහු නිරූපණය කළේය.',
    },
    analysis: {
      en: 'Wickramasinghe gave farmers, boatmen, and village women full literary dignity, elevating everyday spoken Sinhala idioms into timeless art.',
      si: 'ගොවියන්, ඔරු ධීවරයන් සහ ගැමි කාන්තාවන්ට සාහිත්‍යයේ ඉහළ ගරුත්වයක් ලබා දෙමින් එදිනෙදා කතාබහේ බස විශිෂ්ට කලාවක් බවට පත් කළේය.',
    },
    connectedWorks: ['Gamperaliya (1944)', 'Upan Da Sita (1961)'],
  },
  {
    id: 'phil-change',
    number: '04',
    title: { en: 'Cultural Transformation', si: 'සංස්කෘතික පරිවර්තනය' },
    summary: {
      en: 'Traditions endure only when each generation reflects critically on what remains humane and what must yield to history.',
      si: 'සාම්ප්‍රදායික වටිනාකම් නොනැසී පවතින්නේ කාලයට අනුව මානුෂීය දේ රැකගනිමින් වෙනස් විය යුතු දේ හඳුනා ගැනීමෙනි.',
    },
    analysis: {
      en: 'The Koggala Trilogy chronicles how three generations adapt as feudal status gives way to mercantile enterprise and eventually modern labor consciousness.',
      si: 'වැඩවසම් ගෞරවය ව්‍යාපාරික ආර්ථිකයටත් පසුව කම්කරු විඥානයටත් පරිවර්තනය වන ආකාරය තුන් ඈඳුතු නවකතාව විචිත්‍රවත්ව පෙන්වා දෙයි.',
    },
    connectedWorks: ['Gamperaliya (1944)', 'Kaliyugaya (1957)', 'Yuganthaya (1949)'],
  },
  {
    id: 'phil-buddhism',
    number: '05',
    title: { en: 'Buddhism & Humanist Ethics', si: 'බුදුසමය සහ මානවවාදී ආචාරධර්ම' },
    summary: {
      en: 'He read Buddhist philosophy as a compassionate, rational guide to human suffering and social harmony rather than rigid dogma.',
      si: 'බුදුදහම දැඩි අන්ධ විශ්වාසයක් ලෙස නොව, මිනිස් දුක තේරුම් ගැනීමට හා සමාජ සංහිඳියාවට මග පෙන්වන තාර්කික මානවවාදී දර්ශනයක් ලෙස ඔහු කියවීය.',
    },
    analysis: {
      en: 'Works like Viragaya, Bavatharanaya, and Budusamaya ha Samaja Darshanaya engage Buddhist insight alongside contemporary psychology and social ethics.',
      si: 'විරාගය, බවතරණය සහ බුදුසමය හා සමාජ දර්ශනය තුළින් බෞද්ධ චින්තනය නූතන මනෝවිද්‍යාව හා සමාජ ආචාරධර්ම සමඟ සංවාදයකට ලක් කරයි.',
    },
    connectedWorks: ['Bavatharanaya (1973)', 'Budusamaya ha Samaja Darshanaya (1973)'],
  },
  {
    id: 'phil-science',
    number: '06',
    title: { en: 'Scientific Thinking', si: 'විද්‍යාත්මක චින්තනය' },
    summary: {
      en: 'Evidence, curiosity, and biological evolution belong inside everyday Sinhala language and public education.',
      si: 'සාක්ෂි, කුතුහලය සහ පරිණාමවාදී විද්‍යාව එදිනෙදා සිංහල භාෂාවට සහ පොදු අධ්‍යාපනයට අත්‍යවශ්‍ය අංගයන් බව ඔහු විශ්වාස කළේය.',
    },
    analysis: {
      en: 'By publishing Sathva Santhathiya in 1934, he helped break barriers between literary culture and empirical science for generations of Sinhala readers.',
      si: '1934 දී සත්ව සන්තතිය ප්‍රකාශයට පත් කිරීමෙන් සාහිත්‍ය සංස්කෘතිය සහ විද්‍යාව අතර පැවති බාධක බිඳ දැමීමට ඔහු පුරෝගාමී විය.',
    },
    connectedWorks: ['Sathva Santhathiya (1934)'],
  },
  {
    id: 'phil-modernization',
    number: '07',
    title: { en: 'Modernization & Balance', si: 'නවීකරණය සහ සමබරතාවය' },
    summary: {
      en: 'True progress pairs economic modernization with empathy, aesthetic taste, and respect for ecological harmony.',
      si: 'සැබෑ දියුණුව යනු ආර්ථික නවීකරණය මානුෂීය කරුණාව, සෞන්දර්ය රසය සහ පරිසර සමතුලිතතාවය සමඟ එක් කිරීමයි.',
    },
    analysis: {
      en: 'In Kaliyugaya and Karuvala Gedara, material ambition devoid of inner warmth leads characters toward isolation rather than fulfillment.',
      si: 'කලියුගය සහ කරුවල ගෙදර තුළින්, මානුෂීය උණුසුමෙන් තොර ද්‍රව්‍යමය දියුණුව මිනිසා හුදකලාව කරා ගෙන යන බව පෙන්වා දෙයි.',
    },
    connectedWorks: ['Kaliyugaya (1957)', 'Karuvala Gedara (1963)'],
  },
  {
    id: 'phil-social-change',
    number: '08',
    title: { en: 'Social Change & Class Mobility', si: 'සමාජ පෙරළිය සහ පන්ති සචලතාව' },
    summary: {
      en: 'Literary realism must illuminate how education, commerce, and labor reshape opportunity across society.',
      si: 'අධ්‍යාපනය, ව්‍යාපාර සහ ශ්‍රමය සමාජයේ අවස්ථා වෙනස් කරන ආකාරය සාහිත්‍ය යථාර්ථවාදය මගින් විවරණය කළ යුතුය.',
    },
    analysis: {
      en: 'Rather than preaching ideology, his novels let readers witness social mobility through family marriages, generational arguments, and everyday choices.',
      si: 'දේශපාලන දේශන වෙනුවට පවුල් සබඳතා, විවාහ සහ පරම්පරා අතර තර්ක හරහා සමාජ පන්ති වෙනස් වන ආකාරය ඔහු සියුම්ව පෙන්නුම් කළේය.',
    },
    connectedWorks: ['Yuganthaya (1949)', 'Gamperaliya (1944)'],
  },
  {
    id: 'phil-critical',
    number: '09',
    title: { en: 'Importance of Critical Thinking', si: 'විචාරශීලී චින්තනයේ වැදගත්කම' },
    summary: {
      en: 'An independent mind questions received authority, reads widely, and tests tradition against lived human reality.',
      si: 'ස්වාධීන මනසක් යනු අන්ධව පිළිගැනීම වෙනුවට ප්‍රශ්න කරමින්, පුළුල්ව කියවමින් සැබෑ මානව අත්දැකීම් අනුව සත්‍යය විමසීමයි.',
    },
    analysis: {
      en: 'Through decades of literary criticism—especially Sinhala Sahithyaye Nagima—he modeled respectful, fearless evaluation of even Sri Lanka’s most revered classics.',
      si: 'සිංහල සාහිත්‍යයේ නැගීම වැනි විචාර කෘති හරහා මෙරට අතිශය ගෞරවනීය සම්භාව්‍ය කෘති පවා ගෞරවනීය හා නොබිය විචාරයට ලක් කළ හැකි බව ඔහු ආදර්ශයෙන් පෙන්වීය.',
    },
    connectedWorks: ['Sinhala Sahithyaye Nagima (1945)'],
  },
];

export const REFERENCE_SOURCES: ReferenceSource[] = [
  {
    id: 'ref-trust-com',
    title: { en: 'Martin Wickramasinghe Official Portal', si: 'මාර්ටින් වික්‍රමසිංහ නිල වෙබ් අඩවිය' },
    organization: 'Martin Wickramasinghe Trust',
    url: 'https://www.martinwickramasinghe.com/',
    description: {
      en: 'Official portal managed by the Martin Wickramasinghe Trust featuring authentic archival photographs, folk museum visitor information, and verified institutional records.',
      si: 'මාර්ටින් වික්‍රමසිංහ භාරකාර මණ්ඩලය මගින් පවත්වාගෙන යන නිල වෙබ් අඩවිය; සැබෑ ඡායාරූප සහ කෞතුකාගාර තොරතුරු ඇතුළත් වේ.',
    },
    category: 'official-trust',
  },
  {
    id: 'ref-trust-info',
    title: { en: 'Martin Wickramasinghe Literary Information Archive', si: 'මාර්ටින් වික්‍රමසිංහ සාහිත්‍ය තොරතුරු සංරක්ෂණාගාරය' },
    organization: 'Martin Wickramasinghe Trust',
    url: 'https://www.martinwickramasinghe.info/',
    description: {
      en: 'Comprehensive verified bibliography, biographical chronology, critical essays, and authorized publication details across Sinhala and English.',
      si: 'සිංහල හා ඉංග්‍රීසි කෘති නාමාවලිය, නිවැරදි ජීවන තොරතුරු සහ විචාර ලිපි ඇතුළත් විශ්වසනීය මූලාශ්‍රය.',
    },
    category: 'official-trust',
  },
  {
    id: 'ref-nlsl',
    title: { en: 'National Library & Documentation Services Board', si: 'ජාතික පුස්තකාල හා ප්‍රලේඛන සේවා මණ්ඩලය' },
    organization: 'Government of Sri Lanka',
    url: 'http://www.natlib.lk/',
    description: {
      en: 'National bibliographic repository preserving Sri Lankan print editions, historical Sinhala newspapers, and literary scholarship.',
      si: 'ශ්‍රී ලාංකික මුද්‍රිත ග්‍රන්ථ, පැරණි සිංහල පුවත්පත් සහ සාහිත්‍ය පර්යේෂණ සුරකින ජාතික ආයතනය.',
    },
    category: 'national-archive',
  },
  {
    id: 'ref-academic-colombo',
    title: { en: 'Sri Lankan Literary Criticism & University Curricula', si: 'ශ්‍රී ලාංකික සාහිත්‍ය විචාර සහ විශ්වවිද්‍යාල පර්යේෂණ' },
    organization: 'Sri Lankan Academic Publications',
    url: 'https://www.martinwickramasinghe.info/',
    description: {
      en: 'Scholarly context for the Koggala Trilogy, Viragaya, Bavatharanaya, and the development of modern Sinhala realism.',
      si: 'තුන් ඈඳුතු නවකතාව, විරාගය, බවතරණය සහ නූතන සිංහල යථාර්ථවාදය පිළිබඳ ශාස්ත්‍රීය අධ්‍යයනයන්.',
    },
    category: 'academic',
  },
];

export const MADOL_DOOVA_CONTENT = {
  overview: {
    en: 'Published in 1947, Madol Doova is Sri Lanka’s most cherished adventure novel for young readers and adults alike. Narrated with warmth, candor, and dry humor, it tells of two spirited boys from Koggala who flee strict household expectations and transform an uninhabited mangrove island into a thriving self-reliant sanctuary.',
    si: '1947 දී ප්‍රකාශයට පත් වූ මඩොල් දූව, යොවුන් හා වැඩිහිටි සැමගේ ආදරය දිනූ ශ්‍රී ලංකාවේ විශිෂ්ටතම වික්‍රමාන්විත නවකතාවයි. දැඩි ගෘහස්ථ නීතිවලින් මිදී කොග්ගල කලපුවේ ජනශූන්‍ය මඩොල් දූවට ගොස් ස්වයංපෝෂිත ජීවිතයක් ගොඩනගා ගන්නා යෞවනයන් දෙදෙනෙකුගේ කතාව අව්‍යාජ හා උපහාසාත්මක බසින් මෙහි කියවේ.',
  },
  characters: [
    {
      name: { en: 'Upali Giniwella', si: 'උපාලි ගිනිවැල්ල' },
      role: { en: 'Narrator & Spirited Leader', si: 'කථකයා සහ නායකයා' },
      description: {
        en: 'Curious, mischievous, and fiercely independent. Upali’s clashes with his stern father and stepmother spark the journey that matures him from a reckless boy into a resourceful young man.',
        si: 'කුතුහලයෙන් පිරි, දඟකාර එහෙත් ස්වාධීන මනසක් ඇති තරුණයෙකි. සිය පියා සහ කුඩම්මා සමඟ ඇති වන ගැටුම් හරහා ආරම්භ වන ගමන ඔහුව වගකිවයුතු තරුණයෙකු බවට පත් කරයි.',
      },
    },
    {
      name: { en: 'Jinna', si: 'ජින්නා' },
      role: { en: 'Loyal Friend & Practical Builder', si: 'විශ්වාසවන්ත මිතුරා' },
      description: {
        en: 'Upali’s devoted companion whose quiet courage, ingenuity, and loyalty anchor their survival on the island. Together they prove that friendship thrives on mutual trust rather than social rank.',
        si: 'නිහඬ ධෛර්යය, ප්‍රායෝගික බුද්ධිය සහ පක්ෂපාතීත්වයෙන් උපාලිගේ ශක්තිය වූ මිතුරාය. සමාජ තරාතිරමට වඩා අන්‍යෝන්‍ය විශ්වාසය උතුම් බව ඔවුන්ගේ මිතුදම පෙන්වා දෙයි.',
      },
    },
    {
      name: { en: 'Podigama & Village Elders', si: 'පොඩි ගමරාල සහ ගැමි වැඩිහිටියෝ' },
      role: { en: 'Community & Contrast', si: 'ග්‍රාමීය සමාජ පසුබිම' },
      description: {
        en: 'Surrounding village figures highlight the gentle friction between conservative rural discipline and youthful experimentation.',
        si: 'සාම්ප්‍රදායික ගැමි විනය සහ යෞවන නිර්මාණශීලීත්වය අතර වෙනස හා සබැඳියාව වටපිටාවේ ගැමි චරිත හරහා මනාව නිරූපණය වේ.',
      },
    },
  ],
  setting: {
    en: 'The novel unfolds around Koggala Lagoon in southern Sri Lanka—a shimmering coastal wetland dotted with dense mangrove islets, wooden canoes, egrets, and tropical orchards. The island itself mirrors the boys’ inner journey from untamed wilderness to ordered self-reliance.',
    si: 'කොග්ගල කලපුව, කඩොලාන දූපත්, ඔරු සහ කුරුලු කූජනයෙන් පිරි දකුණු ලංකාවේ සුන්දර පරිසරය නවකතාවේ පසුබිමයි. එම වල්බිහි වූ දූපත ජීවන අරගලය තුළින් ස්වයංපෝෂිත නිවහනක් බවට පත්වීම ඔවුන්ගේ අභ්‍යන්තර පරිණත වීම පිළිබිඹු කරයි.',
  },
  themes: [
    {
      en: 'Self-reliance, practical labor, and dignity in honest work',
      si: 'ස්වයංපෝෂිත බව සහ අවංක ශ්‍රමයේ ගරුත්වය',
    },
    {
      en: 'Loyalty and egalitarian friendship beyond social status',
      si: 'සමාජ තරාතිරම ඉක්මවා ගිය අව්‍යාජ මිත්‍රත්වය',
    },
    {
      en: 'Harmony between youthful curiosity and the natural world',
      si: 'යෞවන කුතුහලය සහ සොබාදහම අතර සුසංයෝගය',
    },
    {
      en: 'Maturation from rebellious escapism to responsible community building',
      si: 'දඟකාර ළමා වියෙන් වගකිවයුතු තරුණ දිවියකට පරිණත වීම',
    },
  ],
  significance: {
    en: 'Madol Doova broke away from solemn, didactic children’s writing in Sinhala. Adapted into Lester James Peries’ 1976 film and translated into languages including English, Russian, Chinese, and French, it remains an enduring emblem of Sri Lankan youth literature.',
    si: 'සාම්ප්‍රදායික උපදේශාත්මක ළමා කතා රීතිය බිඳ දැමූ මඩොල් දූව, 1976 ලෙස්ටර් ජේම්ස් පීරිස් චිත්‍රපටය හරහාද ජාත්‍යන්තර පරිවර්තන හරහාද ශ්‍රී ලාංකික යොවුන් සාහිත්‍යයේ සදාතනික සලකුණක් වී ඇත.',
  },
  analysis: {
    en: 'Educators often highlight how Wickramasinghe pairs adventurous pace with subtle social observation: Upali and Jinna only succeed on the island when they replace impulsive rebellion with cooperation, agricultural discipline, and respect for the ecosystem around them. This educational summary is original commentary and does not reproduce copyrighted text.',
    si: 'හිතුවක්කාර පලායාම වෙනුවට සහයෝගීතාවය, ගොවිතැන් විනය සහ පරිසරයට ගරු කිරීම හරහා උපාලි හා ජින්නා සාර්ථක වන ආකාරය අධ්‍යාපනවේදීහු විශේෂයෙන් අගය කරති. මෙය මුල් කෘතිය උපුටා නොදැක්වූ මුල් අධ්‍යාපනික විවරණයකි.',
  },
};
