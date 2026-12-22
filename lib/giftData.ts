// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `كل سنة وانتي حبيبتي وأجمل حاجة في عمري، وكل سنة وانتي أقرب إنسانة لقلبي ❤️🥹
مع بداية سنة جديدة، عايز أقولك إن وجودك في حياتي هو من أجمل النعم اللي ربنا رزقني بيها، وإن مهما قابلتنا أيام ومهما حصل بينا، هيفضل قلبي متمسك بيكي ومختارك انتي. نفسي السنة دي تكون بداية لحاجات حلوة كتير لينا، ونحقق فيها كل اللي بنحلم بيه، ونفضل دايمًا سند لبعض ونفرح سوا.
أنا مش عايز من السنة الجديدة غير إنك تفضلي معايا، وإن كل سنة تعدي نكون أقرب لبعض وأكتر حب. نفسي أفضل أشوف ضحكتك وأكون سبب في سعادتك، ونعيش سوا ذكريات تفضل معانا العمر كله.
انتي مش بس حبيبتي، انتي أجمل جزء في أيامي، والشخص اللي بتمنى يكون معايا في كل سنيني الجاية. بحبك أكتر من أي كلام ممكن يوصف، وكل سنة وانتي قلبي وروحي وأحلى نصيب ليا. ❣️❣️👫♾️`,
};

export { defaultGift };
export default defaultGift;