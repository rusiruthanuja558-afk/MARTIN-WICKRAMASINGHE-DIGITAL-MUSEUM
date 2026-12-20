import type { BiographyChapter, TimelineEvent } from '../types/museum';

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: 'birth-childhood',
    number: '01',
    title: { en: 'Birth & Childhood in Koggala', si: 'කොග්ගල උපත සහ ළමා විය' },
    period: '1890 – 1900',
    summary: {
      en: 'Born on 29 May 1890 between the Indian Ocean and Koggala Lake, his early world was shaped by lagoon tides, village folklore, and coastal resilience.',
      si: '1890 මැයි 29 වන දින ඉන්දියන් සාගරය සහ කොග්ගල කලපුව අතර පිහිටි සුන්දර ග්‍රාමයේ උපන් ඔහුගේ ළමා විය සොබාදහමින් හා ගැමි ජනකතාවලින් පෝෂණය විය.',
    },
    paragraphs: {
      en: [
        'Lamahewage Martin Wickramasinghe was born on 29 May 1890 in Koggala, a coastal village in southern Sri Lanka nestled between the vast Indian Ocean and the serene waters of Koggala Lake. The rhythmic interplay of sea winds, mangrove islets, temple bells, and village artisans left an indelible mark on his literary imagination.',
        'Throughout his childhood, he wandered along the lagoon shores observing fishermen, farmers, and storytellers. Those sensory memories later blossomed into some of the most vivid landscapes in modern Sinhala prose, including Gamperaliya, Madol Doova, and his memoir Upan Da Sita.',
      ],
      si: [
        'ළමාහේවාගේ මාර්ටින් වික්‍රමසිංහ 1890 මැයි මස 29 වන දින දකුණු ලංකාවේ කොග්ගල ග්‍රාමයේදී උපත ලැබීය. ඉන්දියන් සාගරයේ රළ හඬත් කොග්ගල කලපුවේ නිසංසල බවත් මධ්‍යයේ ගෙවුණු ඔහුගේ ළමා විය පසුකාලීන සාහිත්‍ය නිර්මාණ සඳහා අමිල අත්දැකීම් ගෙන දුන්නේය.',
        'ධීවරයන්, ගොවියන් සහ ගැමි කලාකරුවන් ඇසුරු කරමින් කලපු ඉවුරු දිගේ ඇවිද ගිය කුඩා මාර්ටින්ගේ මතකයන් පසුකලෙක ගම්පෙරළිය, මඩොල් දූව සහ උපන් දා සිට වැනි අමරණීය කෘති හරහා පණ ගැන්විණි.',
      ],
    },
    marginNote: {
      en: 'Birth date: 29 May 1890 · Birthplace: Koggala, Galle District, Sri Lanka.',
      si: 'උපන් දිනය: 1890 මැයි 29 · උපන් ස්ථානය: කොග්ගල, ගාල්ල දිස්ත්‍රික්කය.',
    },
  },
  {
    id: 'family-background',
    number: '02',
    title: { en: 'Family Background', si: 'පවුල් පසුබිම' },
    period: '1890 – 1906',
    summary: {
      en: 'Raised in a respected southern household where the early loss of his father taught resilience, responsibility, and empathy for changing fortunes.',
      si: 'දකුණේ ගෞරවනීය පවුලක හැදී වැඩුණු ඔහුට, පියාගේ අකල් වියෝව ජීවිතයේ අභියෝගවලට මුහුණ දීමේ ශක්තිය හා මානුෂීය සංවේදීතාව කියා දුන්නේය.',
    },
    paragraphs: {
      en: [
        'He grew up as the only son alongside nine sisters in the household of Don Bastian Wickramasinghe, a village leader (vidane) with modest means and proud ancestral roots, and his devoted mother, Magallage Thochchohamy.',
        'When his father passed away while Martin was still a boy, the family’s financial security eroded swiftly. Witnessing the quiet endurance of his mother and sisters fostered the deep sympathy toward women and working families that distinguishes his fiction.',
      ],
      si: [
        'ගම්මුලාදෑනියෙකු (විදානේ) වූ දොන් බස්තියන් වික්‍රමසිංහ සහ මාගල්ලගේ තොච්චෝහාමි යුවළට දාව සොහොයුරියන් නවදෙනෙකු අතර එකම පිරිමි දරුවා ලෙස ඔහු හැදී වැඩුණි.',
        'කුඩා වියේදීම පියා අභාවප්‍රාප්ත වීම නිසා පවුලේ ආර්ථික තත්ත්වය දැඩි ලෙස පිරිහී ගියේය. මවගේ සහ සොහොයුරියන්ගේ නිහඬ ධෛර්යය දැකීම ඔහුගේ කෘතිවල කාන්තා චරිත සහ සාමාන්‍ය පවුල් නිරූපණයට ගැඹුරු මානුෂීය බවක් එක් කළේය.',
      ],
    },
  },
  {
    id: 'early-education',
    number: '03',
    title: { en: 'Early Education & Self-Study', si: 'මුල් අධ්‍යාපනය සහ ස්වයං අධ්‍යයනය' },
    period: '1895 – 1910',
    summary: {
      en: 'Despite limited formal schooling, relentless reading in Sinhala and English built one of South Asia’s most formidable self-taught minds.',
      si: 'විධිමත් පාසල් අධ්‍යාපනය සීමිත වුවද, සිංහල සහ ඉංග්‍රීසි පොතපත නොනවත්වා කියවීම තුළින් ඔහු දකුණු ආසියාවේ විශිෂ්ටතම ස්වයං-උගත් චින්තකයෙකු බවට පත් විය.',
    },
    paragraphs: {
      en: [
        'Martin first learned traditional Sinhala letters under a local gurunnanse before attending the village school in Koggala and briefly studying at Buonavista School in Galle and the English school in Ahangama.',
        'Economic hardship ended his formal schooling early, yet it never dimmed his curiosity. Through disciplined self-study, borrowed books, and constant observation, he mastered English, science, psychology, philosophy, and world literature—becoming an honorary doctorate recipient decades later.',
      ],
      si: [
        'ගමේ ගුරුන්නාන්සේ කෙනෙකු වෙතින් අකුරු උගත් ඔහු පසුව කොග්ගල ගම් පාසලටත්, ගාල්ල බොනවිස්ටා පාසලටත්, අහංගම ඉංග්‍රීසි පාසලටත් කෙටි කලක් ඇතුළත් විය.',
        'ආර්ථික දුෂ්කරතා නිසා විධිමත් අධ්‍යාපනය අතරමග නතර වුවද, පොත්පත් කියවීමෙන් හා විමසිලිමත් නිරීක්ෂණයෙන් ඔහු ඉංග්‍රීසි, විද්‍යාව, මනෝවිද්‍යාව, දර්ශනය සහ ලෝක සාහිත්‍යය පිළිබඳ පුළුල් දැනුමක් ගොඩනගා ගත්තේය.',
      ],
    },
  },
  {
    id: 'early-employment',
    number: '04',
    title: { en: 'Early Employment', si: 'මුල්කාලීන රැකියා ජීවිතය' },
    period: '1906 – 1919',
    summary: {
      en: 'Working as a storekeeper and clerk in Colombo and Batticaloa exposed him to urban diversity and the realities of colonial commerce.',
      si: 'කොළඹ සහ මඩකලපුව වැනි ප්‍රදේශවල ගබඩාකරුවෙකු හා ලිපිකරුවෙකු ලෙස සේවය කිරීම ඔහුට නාගරික විවිධත්වය සහ යටත්විජිත වෙළඳ ආර්ථිකය සමීපව හඳුනා ගැනීමට මග පෑදීය.',
    },
    paragraphs: {
      en: [
        'As a young man seeking to support his family, Wickramasinghe traveled to Colombo and later Batticaloa, working as a clerk and storekeeper for trading firms. Living away from Koggala gave him direct contact with diverse Sri Lankan communities.',
        'Even after long workdays, he spent evenings reading literary classics, evolutionary biology, and newspapers by lamp light, preparing notes that would soon launch his career as a novelist and journalist.',
      ],
      si: [
        'පවුලේ බර කරට ගත් තරුණ වික්‍රමසිංහ කොළඹටත් පසුව මඩකලපුවටත් ගොස් වෙළඳ ආයතනවල ලිපිකරුවෙකු හා ගබඩාකරුවෙකු ලෙස සේවය කළේය. එමගින් විවිධ ප්‍රජාවන් හා සංස්කෘතීන් සමීපව ඇසුරු කිරීමට ඔහුට අවස්ථාව උදා විය.',
        'දිවා කාලයේ වෙහෙසකර රැකියාවලින් පසු රාත්‍රී කාලයේ පහන් එළියෙන් සම්භාව්‍ය සාහිත්‍යය හා විද්‍යා කෘති හැදෑරීම ඔහුගේ අනාගත ලේඛන දිවියට ශක්තිමත් අත්තිවාරමක් විය.',
      ],
    },
  },
  {
    id: 'literary-beginnings',
    number: '05',
    title: { en: 'Literary Beginnings', si: 'සාහිත්‍ය ආරම්භය' },
    period: '1914 – 1929',
    summary: {
      en: 'From his debut novel Leela (1914) to the pioneering short story collection Gaheniyak (1924), he reshaped Sinhala prose toward psychological truth.',
      si: '1914 ප්‍රථම නවකතාව වූ "ලීලා" සිට 1924 "ගැහැණියක්" කෙටිකතා සංග්‍රහය දක්වා ඔහු සිංහල ගද්‍ය සාහිත්‍යය යථාර්ථවාදී මාර්ගයට යොමු කළේය.',
    },
    paragraphs: {
      en: [
        'In 1914, Wickramasinghe published his first novel, Leela. Though influenced by the romantic style of the era, it signaled the arrival of an ambitious storyteller eager to engage modern readers.',
        'Over the following decade, he broke decisively with artificial melodrama. His 1924 short story collection Gaheniyak and 1929 historical novel Rohini introduced plainer, sharper Sinhala prose rooted in genuine human feeling.',
      ],
      si: [
        '1914 දී ඔහු සිය ප්‍රථම නවකතාව වූ "ලීලා" ප්‍රකාශයට පත් කළේය. එය එකල පැවති රොමැන්ටික ශෛලියෙන් ආභාසය ලැබුවද නව පාඨක පරපුරක් ආකර්ෂණය කිරීමේ හැකියාව පෙන්නුම් කළේය.',
        'ඉන් පසු දශකයේදී කෘත්‍රිම අතිශයෝක්තිවලින් මිදී 1924 "ගැහැණියක්" කෙටිකතා සංග්‍රහය සහ 1929 "රෝහිණී" ඓතිහාසික නවකතාව හරහා සැබෑ මිනිස් හැඟීම් විදහා දක්වන සරල සිංහල ගද්‍ය රීතියක් බිහි කළේය.',
      ],
    },
  },
  {
    id: 'journalism-career',
    number: '06',
    title: { en: 'Journalism Career', si: 'පුවත්පත් කලා දිවිය' },
    period: '1920 – 1946',
    summary: {
      en: 'As a writer and chief editor of Dinamina, Lakmina, and Silumina, he elevated Sinhala journalism into a vibrant forum for science, culture, and debate.',
      si: 'දිනමිණ, ලක්මිණ සහ සිළුමිණ පුවත්පත්වල ලේඛකයෙකු හා ප්‍රධාන කර්තෘවරයෙකු ලෙස ඔහු සිංහල පුවත්පත් කලාව විද්‍යාව, සංස්කෘතිය සහ විචාරය පිරි ප්‍රබුද්ධ වේදිකාවක් බවට පත් කළේය.',
    },
    paragraphs: {
      en: [
        'Joining Dinamina in 1920 marked a turning point. Journalism allowed him to refine a clear, accessible prose style while introducing ordinary readers across Ceylon to world literature, evolutionary biology, history, and art.',
        'He later served briefly at Lakmina, became editor of the Sunday broadsheet Silumina in 1931, and subsequently edited Dinamina (1932–1946), shaping an entire generation of Sri Lankan journalists and essayists.',
      ],
      si: [
        '1920 දී දිනමිණ පුවත්පතට එක්වීම ඔහුගේ ජීවිතයේ හැරවුම් ලක්ෂ්‍යයක් විය. ලෝක සාහිත්‍යය, පරිණාමවාදය, ඉතිහාසය සහ කලාව සරල බසින් රටපුරා පාඨකයන් වෙත ගෙන යාමට පුවත්පත් කලාව ඔහුට මහඟු වේදිකාවක් විය.',
        'පසුව ලක්මිණ කතුවරයා ලෙසත්, 1931 දී සිළුමිණ පුවත්පතේ කතුවරයා ලෙසත්, 1932–1946 කාලයේ දිනමිණ ප්‍රධාන කර්තෘ ලෙසත් සේවය කරමින් මෙරට පුවත්පත් කලාවේ නව යුගයක් බිහි කළේය.',
      ],
    },
  },
  {
    id: 'marriage-family',
    number: '07',
    title: { en: 'Marriage & Family Life', si: 'විවාහය සහ පවුල් ජීවිතය' },
    period: '1925 – 1976',
    summary: {
      en: 'Married to Kataluwe Balage Prema de Silva in 1925, their enduring partnership created a calm intellectual home that supported six decades of writing.',
      si: '1925 දී කතළුවේ බාලගේ ප්‍රේමා ද සිල්වා මහත්මිය සමඟ විවාහ වීමෙන් පසු, ඔවුන්ගේ සාමකාමී පවුල් ජීවිතය දශක ගණනාවක සාහිත්‍ය මෙහෙවරට ශක්තිමත් රැකවරණයක් විය.',
    },
    paragraphs: {
      en: [
        'In 1925, Martin Wickramasinghe married Kataluwe Balage Prema de Silva. Together they raised six children in an atmosphere marked by affection, disciplined curiosity, and respect for Sri Lankan cultural heritage.',
        'Their home in Nawala became a quiet sanctuary of books and scholarly conversation where friends, younger writers, and researchers gathered freely.',
      ],
      si: [
        '1925 වසරේදී මාර්ටින් වික්‍රමසිංහයන් කතළුවේ බාලගේ ප්‍රේමා ද සිල්වා මහත්මිය සමඟ විවාහ විය. දරු දැරියන් හයදෙනෙකුගෙන් යුත් ඔවුන්ගේ පවුල ආදරය, කුතුහලය සහ සංස්කෘතික අගයන් මත ගොඩනැගුණි.',
        'නාවල පිහිටි ඔවුන්ගේ නිවස පොතපතට ඇලුම් කළ තරුණ ලේඛකයන්, විද්වතුන් සහ මිතුරන් හමුවන නිහඬ ශාස්ත්‍රීය කේන්ද්‍රස්ථානයක් බවට පත්විය.',
      ],
    },
  },
  {
    id: 'literary-philosophy',
    number: '08',
    title: { en: 'Mature Literary Philosophy', si: 'පරිණත සාහිත්‍ය දර්ශනය' },
    period: '1944 – 1963',
    summary: {
      en: 'Through Gamperaliya, Madol Doova, Yuganthaya, Viragaya, and Kaliyugaya, he illuminated the moral dilemmas of a society moving between tradition and modernity.',
      si: 'ගම්පෙරළිය, මඩොල් දූව, යුගාන්තය, විරාගය සහ කලියුගය වැනි කෘති හරහා සාම්ප්‍රදායිකත්වය සහ නවීකරණය අතර දෝලනය වන සමාජයේ සදාචාරාත්මක අභියෝග ඔහු විවරණය කළේය.',
    },
    paragraphs: {
      en: [
        'Beginning with Gamperaliya (1944), Wickramasinghe crafted a literature grounded in compassionate realism rather than moralizing slogans. His characters are neither pure heroes nor villains, but complex people shaped by history, biology, and inner doubt.',
        'Viragaya (1956) stands as a quiet triumph of psychological fiction, exploring detachment and yearning inside modern Sri Lankan life.',
      ],
      si: [
        '1944 ගම්පෙරළියෙන් ඇරඹුණු මෙම පරිණත යුගය තුළ ඔහු ආදර්ශවාදී සටන්පාඨ වෙනුවට කාරුණික යථාර්ථවාදය මත පදනම් වූ සාහිත්‍යයක් නිර්මාණය කළේය. ඔහුගේ චරිත පිරිසිදු වීරයන් හෝ දුෂ්ටයන් නොව, ඉතිහාසය හා අභ්‍යන්තර හැඟීම් මගින් හැඩගැසුණු සැබෑ මිනිසුන් විය.',
        '1956 විරාගය නවකතාව නූතන ශ්‍රී ලාංකික ජීවිතය තුළ ඇලීම සහ නොඇලීම අතර මානව සිත විග්‍රහ කළ විශිෂ්ටතම මනෝවිද්‍යාත්මක කෘතියක් ලෙස සැලකේ.',
      ],
    },
  },
  {
    id: 'science-and-culture',
    number: '09',
    title: { en: 'Interest in Science & Culture', si: 'විද්‍යාව සහ සංස්කෘතිය කෙරෙහි අවධානය' },
    period: '1930 – 1973',
    summary: {
      en: 'He championed empirical science, anthropology, and Sri Lankan folk arts side by side, showing that critical thinking strengthens rather than weakens cultural roots.',
      si: 'විද්‍යාව, මානව විද්‍යාව සහ ශ්‍රී ලාංකික ජන කලාව එකට සමබර කරමින්, විචාරශීලී චින්තනය සංස්කෘතික මූලයන් තවදුරටත් ශක්තිමත් කරන බව ඔහු පෙන්වා දුන්නේය.',
    },
    paragraphs: {
      en: [
        'Unlike writers confined strictly to fiction, Wickramasinghe wrote enthusiastically about evolutionary biology (Sathva Santhathiya, 1934), ancient costume history, folk masks, and Buddhist social philosophy.',
        'He believed Sinhala should be a flexible modern language capable of expressing both poetic empathy and rigorous scientific reasoning.',
      ],
      si: [
        'ප්‍රබන්ධ කලාවට පමණක් සීමා නොවූ වික්‍රමසිංහයන් පරිණාමවාදී විද්‍යාව (සත්ව සන්තතිය - 1934), පුරාණ ඇඳුම් ඉතිහාසය, ජන වෙස්මුහුණු සහ බෞද්ධ සමාජ දර්ශනය පිළිබඳවද ගැඹුරින් ලියා පළ කළේය.',
        'කාව්‍යාත්මක සංවේදීතාව මෙන්ම නිවැරදි විද්‍යාත්මක තර්කනයද ප්‍රකාශ කළ හැකි නවීන භාෂාවක් ලෙස සිංහලය වර්ධනය විය යුතු බව ඔහු විශ්වාස කළේය.',
      ],
    },
  },
  {
    id: 'international-recognition',
    number: '10',
    title: { en: 'International Recognition & Honours', si: 'ජාත්‍යන්තර පිළිගැනීම සහ ගෞරව සම්මාන' },
    period: '1950 – 1976',
    summary: {
      en: 'Translated across English, Russian, Chinese, Hindi, Tamil, and European languages, his works earned academic honors including the MBE and honorary doctorates.',
      si: 'ඉංග්‍රීසි, රුසියානු, චීන, හින්දි, දෙමළ සහ යුරෝපීය භාෂා ගණනාවකට පරිවර්තනය වූ ඔහුගේ කෘති දේශීය හා විදේශීය විශ්වවිද්‍යාලවල ගෞරව සම්මානවලට පාත්‍ර විය.',
    },
    paragraphs: {
      en: [
        'As Sri Lankan cinema adapted Gamperaliya (1963) and later Madol Doova (1976), Martin Wickramasinghe’s reputation expanded rapidly abroad. Madol Doova and Viragaya reached generations of international readers in translation.',
        'He received the Member of the Order of the British Empire (MBE) in 1953, multiple honorary doctorates (D.Litt.) from Sri Lankan universities, and widespread recognition across Asian and European literary institutions.',
      ],
      si: [
        'ගම්පෙරළිය (1963) සහ මඩොල් දූව (1976) වැනි කෘති සිනමාවට නැගීමත් සමඟ ඔහුගේ කීර්තිය ජාත්‍යන්තරයට පැතිර ගියේය. ඔහුගේ නිර්මාණ ලොව පුරා භාෂා රැසකට පරිවර්තනය විය.',
        '1953 දී MBE සම්මානයෙන්ද, මෙරට විශ්වවිද්‍යාල කිහිපයකින් ගෞරව ආචාර්ය උපාධිවලින්ද (D.Litt.) පිදුම් ලැබූ ඔහු ආසියානු හා යුරෝපීය සාහිත්‍ය සංසදවල විශේෂ ගෞරවයට ලක්විය.',
      ],
    },
  },
  {
    id: 'final-years',
    number: '11',
    title: { en: 'Final Years & Reflective Works', si: 'අවසාන කාලය සහ දාර්ශනික නිර්මාණ' },
    period: '1970 – 1976',
    summary: {
      en: 'Remaining intellectually active into his mid-eighties, he published Bavatharanaya and Buddhism & Social Philosophy before passing away on 23 July 1976.',
      si: 'වයස අසූගණන්වලදී පවා බුද්ධිමය ක්‍රියාශීලීත්වය රැකගත් ඔහු බවතරණය සහ බුදුසමය හා සමාජ දර්ශනය ප්‍රකාශයට පත් කොට 1976 ජූලි 23 දින අභාවප්‍රාප්ත විය.',
    },
    paragraphs: {
      en: [
        'Even in his eighties, Wickramasinghe wrote with undiminished clarity. In 1973 he published both Bavatharanaya and Budusamaya ha Samaja Darshanaya, synthesizing decades of ethical and philosophical inquiry.',
        'Martin Wickramasinghe passed away peacefully on 23 July 1976 at the age of eighty-six, leaving behind more than eighty books spanning fiction, criticism, autobiography, science, and cultural studies.',
      ],
      si: [
        'අසූවැනි වියේදීත් නොසැලෙන විමර්ශනශීලීත්වයෙන් ලියූ ඔහු 1973 දී "බවතරණය" සහ "බුදුසමය හා සමාජ දර්ශනය" යන ප්‍රබල කෘති ද්විත්වය ප්‍රකාශයට පත් කළේය.',
        'නවකතා, කෙටිකතා, විචාර, ස්වයං චරිතාපදාන, විද්‍යාව සහ සංස්කෘතිය ආවරණය වන කෘති අසූවකට අධික සංඛ්‍යාවක් ජාතියට දායාද කළ මාර්ටින් වික්‍රමසිංහයන් 1976 ජූලි 23 වන දින අභාවප්‍රාප්ත විය.',
      ],
    },
  },
  {
    id: 'enduring-legacy',
    number: '12',
    title: { en: 'Enduring Literary Legacy', si: 'අමරණීය සාහිත්‍ය උරුමය' },
    period: '1976 – Present',
    summary: {
      en: 'Today, the Martin Wickramasinghe Trust and Folk Museum Complex in Koggala preserve his ancestral home, manuscripts, and Sri Lanka’s rich rural memory.',
      si: 'අද වන විට කොග්ගල පිහිටි මාර්ටින් වික්‍රමසිංහ භාරකාර මණ්ඩලය සහ ජන කෞතුකාගාර සංකීර්ණය ඔහුගේ නිවස, අත්පිටපත් සහ ශ්‍රී ලාංකික ගැමි සංස්කෘතික උරුමය ආරක්ෂා කරයි.',
    },
    paragraphs: {
      en: [
        'Decades after his passing, Wickramasinghe’s books continue to anchor school and university curricula across Sri Lanka. Generations encounter Koggala not merely as a place on the map, but as a living metaphor for human transformation.',
        'His ancestral home in Koggala now anchors the Martin Wickramasinghe Folk Museum Complex, fulfilling his cherished hope of safeguarding traditional village crafts, tools, masks, and folk memory alongside his literary heritage.',
      ],
      si: [
        'ඔහුගේ අභාවයෙන් දශක ගණනාවකට පසුවත්, ශ්‍රී ලංකාවේ පාසල් සහ විශ්වවිද්‍යාල විෂය මාලාවන්හි මූලික පදනමක් ලෙස ඔහුගේ කෘති නොනැසී පවතී.',
        'කොග්ගල පිහිටි ඔහුගේ මහගෙදර කේන්ද්‍ර කරගත් මාර්ටින් වික්‍රමසිංහ ජන කෞතුකාගාර සංකීර්ණය, සාම්ප්‍රදායික ගැමි කර්මාන්ත, වෙස්මුහුණු, කලා නිර්මාණ සහ සාහිත්‍ය උරුමය අනාගත පරපුර වෙනුවෙන් ආරක්ෂා කරයි.',
      ],
    },
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1890',
    year: 1890,
    dateLabel: '29 May 1890',
    era: 'early-life',
    title: { en: 'Born in Koggala', si: 'කොග්ගල ග්‍රාමයේ උපත' },
    description: {
      en: 'Born in coastal Koggala, Galle District, in southern Sri Lanka.',
      si: 'දකුණු ලංකාවේ ගාල්ල දිස්ත්‍රික්කයේ කොග්ගල ග්‍රාමයේදී උපත ලැබීය.',
    },
    details: {
      en: 'Raised beside Koggala Lake and the Indian Ocean, absorbing village stories, artisanal traditions, and natural beauty that shaped his entire literary voice.',
      si: 'කොග්ගල කලපුවත් මහ සයුරත් අතර හැදී වැඩෙමින් ගැමි ජනකතා, කර්මාන්ත සහ සොබාදහමේ ආභාසය ලැබීය.',
    },
    imageKey: 'hero_koggala_lake',
    imageKind: 'artistic-visualization',
    caption: {
      en: 'Artistic visualization evoking Koggala Lake at dawn.',
      si: 'කොග්ගල කලපුවේ අලුයම දසුනක් සිහිගන්වන කලාත්මක නිර්මාණයක්.',
    },
    sourceNote: 'Martin Wickramasinghe Trust biography',
  },
  {
    id: 'tl-1906',
    year: 1906,
    era: 'early-life',
    title: { en: 'Leaves Village to Support Family', si: 'පවුල රැකගැනීමට නගරයට පැමිණීම' },
    description: {
      en: 'Begins early clerical and storekeeping work in Colombo and later Batticaloa.',
      si: 'කොළඹ සහ පසුව මඩකලපුවේ ලිපිකරුවෙකු හා ගබඩාකරුවෙකු ලෙස රැකියා ආරම්භ කළේය.',
    },
    details: {
      en: 'Through relentless evening reading, he mastered English literature, world history, and modern science independently.',
      si: 'විවේක කාලයේදී නොනවත්වා පොතපත කියවමින් ඉංග්‍රීසි සාහිත්‍යය, ඉතිහාසය සහ නූතන විද්‍යාව ස්වයංව හැදෑරීය.',
    },
  },
  {
    id: 'tl-1914',
    year: 1914,
    era: 'early-life',
    title: { en: 'First Novel: Leela', si: 'ප්‍රථම නවකතාව: ලීලා' },
    description: {
      en: 'Publishes his debut novel Leela at the age of twenty-four.',
      si: 'වයස අවුරුදු 24 දී සිය ප්‍රථම නවකතාව වූ "ලීලා" ප්‍රකාශයට පත් කළේය.',
    },
    details: {
      en: 'Marks the official beginning of a literary journey spanning more than six decades and over eighty published books.',
      si: 'දශක හයකට අධික කාලයක් පුරා දිවෙන කෘති අසූවකට වැඩි සාහිත්‍ය මෙහෙවරක ආරම්භය සනිටුහන් කළේය.',
    },
    imageKey: 'antique_sinhala_manuscript',
    imageKind: 'artistic-visualization',
    caption: {
      en: 'Artistic still-life representing early twentieth-century Sinhala literary craftsmanship.',
      si: '20 වන සියවසේ මුල් භාගයේ සිංහල ලේඛන කලාව නිරූපණය කරන කලාත්මක දසුනකි.',
    },
  },
  {
    id: 'tl-1920',
    year: 1920,
    era: 'journalism',
    title: { en: 'Joins Dinamina Newspaper', si: 'දිනමිණ පුවත්පතට එක්වීම' },
    description: {
      en: 'Enters professional journalism at Lake House in Colombo.',
      si: 'කොළඹ ලේක් හවුස් ආයතනයේ දිනමිණ පුවත්පතෙන් වෘත්තීය පුවත්පත් කලාවට පිවිසියේය.',
    },
    details: {
      en: 'Journalism transformed his prose into clear, vigorous Sinhala capable of engaging both rural and urban readers on science, culture, and literature.',
      si: 'විද්‍යාව, සංස්කෘතිය සහ සාහිත්‍යය පිළිබඳව ග්‍රාමීය හා නාගරික පාඨකයන් දැනුවත් කළ ප්‍රබල සරල බසක් ඔහු මෙමගින් ගොඩනගා ගත්තේය.',
    },
  },
  {
    id: 'tl-1924',
    year: 1924,
    era: 'journalism',
    title: { en: 'Gaheniyak Published', si: 'ගැහැණියක් කෙටිකතා සංග්‍රහය' },
    description: {
      en: 'Introduces realistic modern short fiction to Sinhala readers.',
      si: 'නූතන සිංහල යථාර්ථවාදී කෙටිකතාව පාඨකයන් වෙත හඳුන්වා දුන්නේය.',
    },
    details: {
      en: 'Widely recognized by literary historians as the pioneering collection of the modern Sinhala short story.',
      si: 'නූතන සිංහල කෙටිකතා කලාවේ පුරෝගාමී කෘතිය ලෙස සාහිත්‍ය ඉතිහාසයේ සටහන් වී ඇත.',
    },
  },
  {
    id: 'tl-1925',
    year: 1925,
    era: 'journalism',
    title: { en: 'Marries Prema de Silva', si: 'ප්‍රේමා ද සිල්වා මහත්මිය සමඟ විවාහය' },
    description: {
      en: 'Begins a lifelong partnership with Kataluwe Balage Prema de Silva.',
      si: 'කතළුවේ බාලගේ ප්‍රේමා ද සිල්වා මහත්මිය සමඟ විවාහ දිවියට පත් විය.',
    },
    details: {
      en: 'Together they raised six children in a warmly cultured household that nurtured decades of creative and scholarly work.',
      si: 'දරුවන් හයදෙනෙකු සමඟ සාහිත්‍යමය හා ශාස්ත්‍රීය වටපිටාවකින් යුත් පවුල් ජීවිතයක් ගත කළේය.',
    },
  },
  {
    id: 'tl-1931',
    year: 1931,
    era: 'journalism',
    title: { en: 'Editor of Silumina & Dinamina Era', si: 'සිළුමිණ හා දිනමිණ කර්තෘ පදවි' },
    description: {
      en: 'Becomes editor of Silumina (1931) and subsequently Dinamina (1932–1946).',
      si: '1931 දී සිළුමිණ කර්තෘ ලෙසත් පසුව 1932–1946 දිනමිණ කර්තෘ ලෙසත් සේවය කළේය.',
    },
    details: {
      en: 'Guided two of Sri Lanka’s most influential Sinhala newspapers, mentoring future literary critics and journalists.',
      si: 'ශ්‍රී ලංකාවේ ප්‍රධාන පුවත්පත් දෙක මෙහෙයවමින් අනාගත විචාරකයන් හා මාධ්‍යවේදීන් රැසක් බිහි කළේය.',
    },
  },
  {
    id: 'tl-1934',
    year: 1934,
    era: 'journalism',
    title: { en: 'Sathva Santhathiya (Science)', si: 'සත්ව සන්තතිය විද්‍යා කෘතිය' },
    description: {
      en: 'Brings evolutionary biology and scientific inquiry into Sinhala prose.',
      si: 'පරිණාමවාදය හා විද්‍යාත්මක චින්තනය සිංහල පාඨකයාට හඳුන්වා දුන්නේය.',
    },
    details: {
      en: 'Demonstrates his conviction that modern literature must stand alongside critical scientific understanding.',
      si: 'නූතන සාහිත්‍යය විද්‍යාත්මක විචාර බුද්ධිය සමඟ අත්වැල් බැඳගත යුතු බව මෙමගින් පෙන්වා දුන්නේය.',
    },
  },
  {
    id: 'tl-1944',
    year: 1944,
    era: 'major-works',
    title: { en: 'Gamperaliya Published', si: 'ගම්පෙරළිය ප්‍රකාශයට පත්වීම' },
    description: {
      en: 'Opens the Koggala Trilogy and transforms the modern Sinhala novel.',
      si: 'තුන් ඈඳුතු නවකතාවේ ආරම්භය සනිටුහන් කරමින් නූතන සිංහල නවකතාව වෙනස් කළේය.',
    },
    details: {
      en: 'Later adapted into Lester James Peries’ acclaimed 1963 film, winner of the Golden Peacock at the International Film Festival of India.',
      si: '1963 දී ලෙස්ටර් ජේම්ස් පීරිස් මහතා විසින් සිනමාවට නගන ලද මෙය ජාත්‍යන්තර ගෝල්ඩන් පීකොක් සම්මානය දිනා ගත්තේය.',
    },
    imageKey: 'ancestral_walauwa_museum',
    imageKind: 'artistic-visualization',
    caption: {
      en: 'Artistic visualization of traditional southern Sri Lankan ancestral village architecture.',
      si: 'දකුණු ලංකාවේ සාම්ප්‍රදායික මහගෙදරක ගෘහ නිර්මාණ ශිල්පය දක්වන කලාත්මක දසුනකි.',
    },
  },
  {
    id: 'tl-1947',
    year: 1947,
    era: 'major-works',
    title: { en: 'Madol Doova & Sinhala Lakuna', si: 'මඩොල් දූව සහ සිංහල ලකුණ' },
    description: {
      en: 'Publishes his timeless youth adventure alongside major cultural essays.',
      si: 'සදාතනික යොවුන් නවකතාව වූ "මඩොල් දූව" සහ සංස්කෘතික ලිපි සංග්‍රහය ප්‍රකාශයට පත් කළේය.',
    },
    details: {
      en: 'Madol Doova became one of Sri Lanka’s best-loved books, later translated into numerous international languages.',
      si: 'මඩොල් දූව ලොව පුරා භාෂා ගණනාවකට පරිවර්තනය වෙමින් සෑම පරපුරකම ආදරයට පාත්‍ර විය.',
    },
    imageKey: 'madol_doova_island',
    imageKind: 'artistic-visualization',
    caption: {
      en: 'Artistic illustration inspired by the mangrove island setting of Madol Doova.',
      si: 'මඩොල් දූව නවකතාවේ පරිසරයෙන් ආභාසය ලැබූ කලාත්මක චිත්‍රයකි.',
    },
  },
  {
    id: 'tl-1949',
    year: 1949,
    era: 'major-works',
    title: { en: 'Yuganthaya Published', si: 'යුගාන්තය ප්‍රකාශයට පත්වීම' },
    description: {
      en: 'Chronologically the final volume of the trilogy, released before Kaliyugaya.',
      si: 'කලියුගයට පෙර ප්‍රකාශ වුවද තුන් ඈඳුතු නවකතාවේ අවසාන කතා පරිච්ඡේදයයි.',
    },
    details: {
      en: 'Explores industrial capitalism, social awakening, and generational divergence in mid-century Sri Lanka.',
      si: 'මැද සියවසේ ශ්‍රී ලංකාවේ කාර්මික ධනවාදය සහ කම්කරු සමාජ විඥානය විවරණය කරයි.',
    },
  },
  {
    id: 'tl-1956',
    year: 1956,
    era: 'major-works',
    title: { en: 'Viragaya Published', si: 'විරාගය ප්‍රකාශයට පත්වීම' },
    description: {
      en: 'Publishes his psychological masterpiece centered on Aravinda Jayasena.',
      si: 'අරවින්ද ජයසේන කේන්ද්‍ර කරගත් විශිෂ්ට මනෝවිද්‍යාත්මක නවකතාව නිකුත් කළේය.',
    },
    details: {
      en: 'Celebrated across Sri Lankan literature for exploring Buddhist non-attachment and modern alienation with rare subtlety.',
      si: 'බෞද්ධ විරාගී චින්තනය සහ නූතන මානව සිත සියුම්ව විග්‍රහ කළ අග්‍රගණ්‍ය කෘතියක් ලෙස සැලකේ.',
    },
  },
  {
    id: 'tl-1957',
    year: 1957,
    era: 'major-works',
    title: { en: 'Kaliyugaya Completes the Trilogy', si: 'කලියුගය මගින් තුන් ඈඳුතු නවකතාව සම්පූර්ණ වීම' },
    description: {
      en: 'Bridges rural Koggala in Gamperaliya to urban Colombo in Yuganthaya.',
      si: 'ගම්පෙරළියේ කොග්ගල සහ යුගාන්තයේ කොළඹ යා කරමින් තුන් ඈඳුතු නවකතාව සම්පූර්ණ කළේය.',
    },
    details: {
      en: 'Highlights the cultural tension experienced by families migrating from traditional villages to modern city life.',
      si: 'ගමෙන් නගරයට පැමිණි පවුල් මුහුණ දුන් සංස්කෘතික ගැටුම මැනවින් විදහා දක්වයි.',
    },
  },
  {
    id: 'tl-1961',
    year: 1961,
    era: 'later-years',
    title: { en: 'Upan Da Sita (Autobiography)', si: 'උපන් දා සිට ස්වයං චරිතාපදානය' },
    description: {
      en: 'Publishes his vivid, deeply personal memoir of childhood and literary growth.',
      si: 'ළමා විය සහ ලේඛන දිවියේ වර්ධනය අළලා ලියූ ස්වයං ලිඛිත චරිතාපදානය ප්‍රකාශ කළේය.',
    },
    details: {
      en: 'Treasured by historians and readers alike as an authentic record of southern Sri Lankan village society.',
      si: 'දකුණු ලංකාවේ ග්‍රාමීය සමාජ ඉතිහාසය කියාපාන අමිල ලේඛනයක් ලෙස අදත් සැලකේ.',
    },
  },
  {
    id: 'tl-1973',
    year: 1973,
    era: 'later-years',
    title: { en: 'Bavatharanaya Published', si: 'බවතරණය ප්‍රකාශයට පත්වීම' },
    description: {
      en: 'Releases his bold philosophical novel alongside Budusamaya ha Samaja Darshanaya.',
      si: 'බවතරණය නවකතාව සහ බුදුසමය හා සමාජ දර්ශනය දාර්ශනික කෘතිය ප්‍රකාශයට පත් කළේය.',
    },
    details: {
      en: 'Sparked landmark scholarly discussion on humanistic interpretations of early Buddhist history.',
      si: 'බෞද්ධ ඉතිහාසය මානවවාදී කෝණයකින් කියවීම පිළිබඳ විද්වත් සංවාදයක් බිහි කළේය.',
    },
  },
  {
    id: 'tl-1976',
    year: 1976,
    dateLabel: '23 July 1976',
    era: 'later-years',
    title: { en: 'Passing of a Literary Legend', si: 'මහා සාහිත්‍යධරයාගේ අභාවය' },
    description: {
      en: 'Passed away on 23 July 1976 at the age of eighty-six.',
      si: '1976 ජූලි 23 වන දින වයස අවුරුදු 86 දී අභාවප්‍රාප්ත විය.',
    },
    details: {
      en: 'His ancestral estate in Koggala now houses the Martin Wickramasinghe Folk Museum Complex, safeguarding his works and Sri Lanka’s folk culture for generations.',
      si: 'කොග්ගල පිහිටි ඔහුගේ මහගෙදර අද වන විට මාර්ටින් වික්‍රමසිංහ ජන කෞතුකාගාර සංකීර්ණය ලෙස ජාතියේ උරුමය රැක ගනී.',
    },
    imageKey: 'koggala_coastal_heritage',
    imageKind: 'artistic-visualization',
    caption: {
      en: 'Artistic tribute showing the tranquil southern shoreline of Koggala.',
      si: 'කොග්ගල නිසංසල වෙරළ තීරය නිරූපණය කරන කලාත්මක දසුනකි.',
    },
  },
];
