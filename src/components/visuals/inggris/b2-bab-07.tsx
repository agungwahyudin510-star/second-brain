"use client";

import DialogueChoice from "./DialogueChoice";
import ListenChoose from "./ListenChoose";
import MatchPairs from "./MatchPairs";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab07Visuals = {
  "eng-b2-7-opening": makeVisual(SentenceBuilder, {
    title: "Susun pembuka dan signpost",
    caption: "Bangun kalimat untuk membuka presentasi, menyatakan tujuan, beralih bagian, dan menyimpulkan.",
    items: [
      { prompt: "Pembuka dengan agenda.", tiles: ["Good", "morning;", "today", "I", "will", "outline", "the", "main", "points."], answer: "Good morning; today I will outline the main points.", explanation: "Sapaan diikuti agenda singkat membantu audiens memahami peta presentasi." },
      { prompt: "Nyatakan tujuan presentasi.", tiles: ["The", "purpose", "of", "this", "talk", "is", "to", "compare", "two", "options."], answer: "The purpose of this talk is to compare two options.", explanation: "Kalimat ini menyebutkan tujuan secara langsung." },
      { prompt: "Beralih ke isu berikutnya.", tiles: ["Turning", "to", "the", "next", "issue,", "we", "need", "to", "consider", "staffing."], answer: "Turning to the next issue, we need to consider staffing.", explanation: "Turning to menandai transisi ke bagian lain." },
      { prompt: "Simpulkan argumen sebelum Q&A.", tiles: ["In", "conclusion,", "the", "evidence", "supports", "a", "limited", "trial."], answer: "In conclusion, the evidence supports a limited trial.", explanation: "Simpulan menyatakan posisi yang mengikuti bukti." },
    ],
  }),
  "eng-b2-7-explain": makeVisual(DialogueChoice, {
    title: "Jelaskan dan nyatakan ulang",
    caption: "Pilih penjelasan yang mendefinisikan, membatasi analogi, atau memeriksa pemahaman.",
    turns: [
      { speaker: "Context", line: "A new colleague asks what a queue is in the booking system.", options: ["It is the order in which requests are handled.", "It is a complicated computer thing."], answer: 0, explanation: "Pilihan pertama memberi definisi langsung dan sesuai konteks." },
      { speaker: "Context", line: "You compare a digital queue to a line at a service desk. What clarification is accurate?", options: ["The systems are identical in every detail.", "Both show an order, but digital requests are stored electronically."], answer: 1, explanation: "Penjelasan menyebut aspek yang sama sekaligus batas analogi." },
      { speaker: "Context", line: "You explained a process but want to restate it and check understanding.", options: ["This is too complicated to explain further.", "In other words, the system tracks what comes next. Which part should I clarify?"], answer: 1, explanation: "Restatement yang sederhana diikuti pertanyaan spesifik memeriksa pemahaman lebih baik." },
    ],
  }),
  "eng-b2-7-persuade": makeVisual(MatchPairs, {
    title: "Cocokkan perangkat retoris",
    caption: "Pasangkan teknik dengan contoh yang menggambarkan fungsinya.",
    pairs: [
      { left: "Rule of three", right: "Clearer, quicker, and easier to review" },
      { left: "Rhetorical question", right: "Isn't it worth testing a small change?" },
      { left: "Contrast", right: "Not a permanent change, but a limited trial" },
      { left: "Repetition", right: "A clear purpose, a clear process, a clear review" },
    ],
  }),
  "eng-b2-7-debate": makeVisual(DialogueChoice, {
    title: "Tanggapi dalam diskusi",
    caption: "Pilih respons yang mengakui poin, memberi tantangan sopan, atau membangun gagasan.",
    turns: [
      { speaker: "Context", line: "A colleague says a new schedule may make staffing harder. Respond by acknowledging the concern and adding a possible next step.", options: ["That's a fair point; we could check the rota before setting a date.", "That concern is ridiculous and should be ignored."], answer: 0, explanation: "Respons mengakui kendala dan mengusulkan pemeriksaan yang relevan." },
      { speaker: "Context", line: "A speaker claims one visitor's experience proves everyone needs the room. Challenge the inference politely.", options: ["You never make sense in meetings.", "I see what you mean, but one account may not represent every visitor."], answer: 1, explanation: "Tantangan membahas cakupan bukti, bukan menyerang orang." },
      { speaker: "Context", line: "A participant suggests keeping the main process while testing one extra option. Build on that idea.", options: ["Building on that suggestion, we could ask staff which evenings are practical.", "No, I want to discuss a completely unrelated issue."], answer: 0, explanation: "Jawaban mengembangkan usulan dan mempertahankan kaitannya dengan topik." },
    ],
  }),
  "eng-b2-7-qa": makeVisual(ListenChoose, {
    title: "Jawab pertanyaan sulit",
    caption: "Pilih respons yang jujur, relevan, dan membantu diskusi bergerak maju.",
    items: [
      { text: "Question: How many visitors will use the room? The speaker has no collected figure.", options: ["I do not have that information; we could collect feedback during a trial.", "Many, certainly. I can give an exact figure now.", "That question is not worth answering."], answer: 0, explanation: "Respons mengakui informasi yang belum tersedia dan menawarkan cara mengumpulkannya." },
      { text: "Question: Do you mean weekday evenings or weekends? The proposal has not specified.", options: ["The schedule is already final.", "Could you clarify which days you mean? The proposal has not specified them.", "I will answer a different question instead."], answer: 1, explanation: "Pembicara secara jujur menyebut batas proposal dan meminta klarifikasi." },
      { text: "Question: Why not decide the staff rota today? Availability has not been checked.", options: ["Because every staff member has already agreed.", "We should decide now, even without checking.", "We need to check availability first, then return to the rota."], answer: 2, explanation: "Jawaban menyebut alasan dan langkah tindak lanjut tanpa mengarang persetujuan." },
    ],
  }),
};
