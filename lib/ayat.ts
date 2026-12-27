// Ayah of the day: Arabic (Uthmani script) and the Saheeh International translation,
// copied from the alquran.cloud API (quran-uthmani, en.sahih) so the page never depends on it.
// `n` is the ayah's number across the whole Qur'an (1-6236), used for the recitation audio.
export type Ayah = { ref: string; n: number; surah: string; ar: string; en: string };

export const ayat: Ayah[] = [
  {"ref": "2:152", "n": 159, "surah": "Al-Baqara", "ar": "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ", "en": "So remember Me; I will remember you. And be grateful to Me and do not deny Me."},
  {"ref": "2:153", "n": 160, "surah": "Al-Baqara", "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ", "en": "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."},
  {"ref": "2:186", "n": 193, "surah": "Al-Baqara", "ar": "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا۟ لِى وَلْيُؤْمِنُوا۟ بِى لَعَلَّهُمْ يَرْشُدُونَ", "en": "And when My servants ask you, [O Muhammad], concerning Me - indeed I am near. I respond to the invocation of the supplicant when he calls upon Me. So let them respond to Me [by obedience] and believe in Me that they may be [rightly] guided."},
  {"ref": "3:8", "n": 301, "surah": "Aal-i-Imraan", "ar": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ ٱلْوَهَّابُ", "en": "[Who say], \"Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower."},
  {"ref": "3:139", "n": 432, "surah": "Aal-i-Imraan", "ar": "وَلَا تَهِنُوا۟ وَلَا تَحْزَنُوا۟ وَأَنتُمُ ٱلْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ", "en": "So do not weaken and do not grieve, and you will be superior if you are [true] believers."},
  {"ref": "3:200", "n": 493, "surah": "Aal-i-Imraan", "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱصْبِرُوا۟ وَصَابِرُوا۟ وَرَابِطُوا۟ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", "en": "O you who have believed, persevere and endure and remain stationed and fear Allah that you may be successful."},
  {"ref": "11:115", "n": 1588, "surah": "Hud", "ar": "وَٱصْبِرْ فَإِنَّ ٱللَّهَ لَا يُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ", "en": "And be patient, for indeed, Allah does not allow to be lost the reward of those who do good."},
  {"ref": "13:28", "n": 1735, "surah": "Ar-Ra'd", "ar": "ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ", "en": "Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured.\""},
  {"ref": "14:7", "n": 1757, "surah": "Ibrahim", "ar": "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِى لَشَدِيدٌۭ", "en": "And [remember] when your Lord proclaimed, 'If you are grateful, I will surely increase you [in favor]; but if you deny, indeed, My punishment is severe.' \""},
  {"ref": "16:128", "n": 2029, "surah": "An-Nahl", "ar": "إِنَّ ٱللَّهَ مَعَ ٱلَّذِينَ ٱتَّقَوا۟ وَّٱلَّذِينَ هُم مُّحْسِنُونَ", "en": "Indeed, Allah is with those who fear Him and those who are doers of good."},
  {"ref": "25:63", "n": 2918, "surah": "Al-Furqaan", "ar": "وَعِبَادُ ٱلرَّحْمَٰنِ ٱلَّذِينَ يَمْشُونَ عَلَى ٱلْأَرْضِ هَوْنًۭا وَإِذَا خَاطَبَهُمُ ٱلْجَٰهِلُونَ قَالُوا۟ سَلَٰمًۭا", "en": "And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them [harshly], they say [words of] peace,"},
  {"ref": "29:69", "n": 3409, "surah": "Al-Ankaboot", "ar": "وَٱلَّذِينَ جَٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ ٱللَّهَ لَمَعَ ٱلْمُحْسِنِينَ", "en": "And those who strive for Us - We will surely guide them to Our ways. And indeed, Allah is with the doers of good."},
  {"ref": "33:41", "n": 3574, "surah": "Al-Ahzaab", "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱذْكُرُوا۟ ٱللَّهَ ذِكْرًۭا كَثِيرًۭا", "en": "O you who have believed, remember Allah with much remembrance"},
  {"ref": "39:53", "n": 4111, "surah": "Az-Zumar", "ar": "۞ قُلْ يَٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ ۚ إِنَّ ٱللَّهَ يَغْفِرُ ٱلذُّنُوبَ جَمِيعًا ۚ إِنَّهُۥ هُوَ ٱلْغَفُورُ ٱلرَّحِيمُ", "en": "Say, \"O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.\""},
  {"ref": "50:16", "n": 4646, "surah": "Qaaf", "ar": "وَلَقَدْ خَلَقْنَا ٱلْإِنسَٰنَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِۦ نَفْسُهُۥ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ ٱلْوَرِيدِ", "en": "And We have already created man and know what his soul whispers to him, and We are closer to him than [his] jugular vein"},
  {"ref": "65:3", "n": 5220, "surah": "At-Talaaq", "ar": "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥٓ ۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمْرِهِۦ ۚ قَدْ جَعَلَ ٱللَّهُ لِكُلِّ شَىْءٍۢ قَدْرًۭا", "en": "And will provide for him from where he does not expect. And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a [decreed] extent."},
  {"ref": "87:14", "n": 5962, "surah": "Al-A'laa", "ar": "قَدْ أَفْلَحَ مَن تَزَكَّىٰ", "en": "He has certainly succeeded who purifies himself"},
  {"ref": "93:5", "n": 6084, "surah": "Ad-Dhuhaa", "ar": "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰٓ", "en": "And your Lord is going to give you, and you will be satisfied."},
  {"ref": "94:5", "n": 6095, "surah": "Ash-Sharh", "ar": "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", "en": "For indeed, with hardship [will be] ease."},
  {"ref": "2:45", "n": 52, "surah": "Al-Baqara", "ar": "وَٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى ٱلْخَٰشِعِينَ", "en": "And seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive [to Allah]"},
  {"ref": "21:83", "n": 2566, "surah": "Al-Anbiyaa", "ar": "۞ وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُۥٓ أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ", "en": "And [mention] Job, when he called to his Lord, \"Indeed, adversity has touched me, and you are the Most Merciful of the merciful.\""},
  {"ref": "42:36", "n": 4308, "surah": "Ash-Shura", "ar": "فَمَآ أُوتِيتُم مِّن شَىْءٍۢ فَمَتَٰعُ ٱلْحَيَوٰةِ ٱلدُّنْيَا ۖ وَمَا عِندَ ٱللَّهِ خَيْرٌۭ وَأَبْقَىٰ لِلَّذِينَ ءَامَنُوا۟ وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ", "en": "So whatever thing you have been given - it is but [for] enjoyment of the worldly life. But what is with Allah is better and more lasting for those who have believed and upon their Lord rely"},
  {"ref": "55:13", "n": 4914, "surah": "Ar-Rahmaan", "ar": "فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ", "en": "So which of the favors of your Lord would you deny?"},
  {"ref": "64:11", "n": 5210, "surah": "At-Taghaabun", "ar": "مَآ أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ ٱللَّهِ ۗ وَمَن يُؤْمِنۢ بِٱللَّهِ يَهْدِ قَلْبَهُۥ ۚ وَٱللَّهُ بِكُلِّ شَىْءٍ عَلِيمٌۭ", "en": "No disaster strikes except by permission of Allah. And whoever believes in Allah - He will guide his heart. And Allah is Knowing of all things."},
  {"ref": "8:46", "n": 1206, "surah": "Al-Anfaal", "ar": "وَأَطِيعُوا۟ ٱللَّهَ وَرَسُولَهُۥ وَلَا تَنَٰزَعُوا۟ فَتَفْشَلُوا۟ وَتَذْهَبَ رِيحُكُمْ ۖ وَٱصْبِرُوٓا۟ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ", "en": "And obey Allah and His Messenger, and do not dispute and [thus] lose courage and [then] your strength would depart; and be patient. Indeed, Allah is with the patient."},
  {"ref": "17:24", "n": 2053, "surah": "Al-Israa", "ar": "وَٱخْفِضْ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحْمَةِ وَقُل رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًۭا", "en": "And lower to them the wing of humility out of mercy and say, \"My Lord, have mercy upon them as they brought me up [when I was] small.\""},
  {"ref": "59:18", "n": 5144, "surah": "Al-Hashr", "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَلْتَنظُرْ نَفْسٌۭ مَّا قَدَّمَتْ لِغَدٍۢ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ خَبِيرٌۢ بِمَا تَعْمَلُونَ", "en": "O you who have believed, fear Allah. And let every soul look to what it has put forth for tomorrow - and fear Allah. Indeed, Allah is Acquainted with what you do."},
  {"ref": "73:8", "n": 5483, "surah": "Al-Muzzammil", "ar": "وَٱذْكُرِ ٱسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًۭا", "en": "And remember the name of your Lord and devote yourself to Him with [complete] devotion."},
];

// Recitation by Mishary Alafasy, served by the Islamic Network CDN (same numbering as alquran.cloud).
export const ayahAudio = (n: number) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${n}.mp3`;

// Same ayah for everyone on the same London calendar day.
export function ayahIndexFor(date: Date) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(date)
    .split("-")
    .map(Number);
  const day = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return ((day % ayat.length) + ayat.length) % ayat.length;
}
