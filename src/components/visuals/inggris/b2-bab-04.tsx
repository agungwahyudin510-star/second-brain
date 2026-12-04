"use client";

import DialogueChoice from "./DialogueChoice";
import ListenChoose from "./ListenChoose";
import MatchPairs from "./MatchPairs";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab04Visuals = {
  "eng-b2-4-argument": makeVisual(SentenceBuilder, {
    title: "Susun bagian argumen",
    caption: "Bangun argumen dengan klaim, dukungan, penalaran, lalu kesimpulan yang dibatasi.",
    items: [
      { prompt: "Klaim: kota perlu mempertahankan ruang baca malam.", tiles: ["The", "town", "should", "keep", "the", "reading", "room", "open", "in", "the", "evening."], answer: "The town should keep the reading room open in the evening.", explanation: "Kalimat ini menyatakan posisi utama yang perlu didukung." },
      { prompt: "Bukti: pengunjung menggunakan ruang saat uji coba.", tiles: ["During", "the", "trial,", "several", "visitors", "used", "the", "room", "after", "work."], answer: "During the trial, several visitors used the room after work.", explanation: "Kalimat menyampaikan pengamatan spesifik, bukan kesimpulan umum." },
      { prompt: "Penalaran: akses malam dapat membantu sebagian warga.", tiles: ["This", "suggests", "evening", "access", "may", "help", "some", "residents", "who", "cannot", "visit", "by", "day."], answer: "This suggests evening access may help some residents who cannot visit by day.", explanation: "Penalaran menghubungkan observasi dengan klaim secara terbatas." },
      { prompt: "Kesimpulan: uji coba terbatas layak ditinjau sebelum keputusan permanen.", tiles: ["A", "limited", "trial", "could", "be", "reviewed", "before", "a", "permanent", "decision", "is", "made."], answer: "A limited trial could be reviewed before a permanent decision is made.", explanation: "Kesimpulan tetap sebanding dengan bukti awal dan tidak mengklaim keberhasilan pasti." },
    ],
  }),
  "eng-b2-4-evidence": makeVisual(DialogueChoice, {
    title: "Nilai kekuatan bukti",
    caption: "Pilih evaluasi yang adil terhadap anekdot, metode, dan keterbatasan sumber.",
    turns: [
      { speaker: "Context", line: "One visitor says the study room was helpful. What can this anecdote support?", options: ["It illustrates that visitor's experience, but not every user's experience.", "It proves that every resident needs the room."], answer: 0, explanation: "Anekdot memberi bukti tentang pengalaman individu, bukan klaim universal." },
      { speaker: "Context", line: "A shop offers furniture for a trial and may later sell more items. What is the fair response?", options: ["Reject every statement from the shop as false.", "Disclose the possible interest and assess the offer and evidence."], answer: 1, explanation: "Kepentingan potensial patut diungkap dan dipertimbangkan, tetapi tidak otomatis membuktikan kebohongan." },
      { speaker: "Context", line: "Cold-drink sales and park visits rise on hot days. What conclusion is warranted?", options: ["One necessarily causes the other.", "They may both be associated with hot weather."], answer: 1, explanation: "Cuaca dapat menjadi faktor bersama; pola bersamaan tidak membuktikan hubungan kausal." },
    ],
  }),
  "eng-b2-4-tone": makeVisual(ListenChoose, {
    title: "Dengarkan nada dan implikasi",
    caption: "Dengarkan kalimat lalu pilih sikap atau implikasi yang paling didukung.",
    items: [
      { text: "The plan is certainly ambitious, though the equipment list is still incomplete.", options: ["Cautious criticism about readiness.", "Unqualified praise of the finished plan.", "Anger at the people who wrote it."], answer: 0, explanation: "Ambitious diikuti catatan perlengkapan belum lengkap menunjukkan kekhawatiran terukur." },
      { text: "Oh, wonderful—another form to complete before we can begin.", options: ["Plain neutral description.", "Likely sarcasm about an unwanted extra task.", "Sincere excitement with no contrast."], answer: 1, explanation: "Wonderful berkontras dengan keluhan tentang tugas tambahan, sehingga kemungkinan sarkastik." },
      { text: "I suppose the room was comfortable enough.", options: ["The speaker may have reservations about the room.", "The speaker says the room was excellent.", "The speaker is certain the room was unsafe."], answer: 0, explanation: "I suppose dan comfortable enough dapat menyiratkan pujian yang terbatas atau keraguan." },
    ],
  }),
  "eng-b2-4-fallacies": makeVisual(MatchPairs, {
    title: "Cocokkan jenis kekeliruan",
    caption: "Pasangkan nama pola penalaran dengan contoh yang sesuai.",
    pairs: [
      { left: "Ad hominem", right: "Rejecting a proposal because its author dresses badly" },
      { left: "False dilemma", right: "Claiming there are only two choices when more exist" },
      { left: "Hasty generalization", right: "Using one brief experience to judge an entire group" },
      { left: "Bandwagon", right: "Calling a product best only because many people buy it" },
    ],
  }),
  "eng-b2-4-response": makeVisual(SentenceBuilder, {
    title: "Susun respons kritis",
    caption: "Tulis evaluasi yang adil, membatasi kesimpulan, dan menjelaskan alasannya.",
    items: [
      { prompt: "Ringkas posisi penulis tentang sesi belajar malam.", tiles: ["The", "author", "proposes", "one", "evening", "study", "session", "as", "a", "trial."], answer: "The author proposes one evening study session as a trial.", explanation: "Kalimat ini merangkum usulan tanpa menilai benar-salahnya." },
      { prompt: "Nilai relevansi bukti secara proporsional.", tiles: ["The", "visitor's", "account", "is", "relevant", "to", "that", "person's", "experience,", "but", "cannot", "represent", "everyone."], answer: "The visitor's account is relevant to that person's experience, but cannot represent everyone.", explanation: "Evaluasi menyatakan kegunaan sekaligus batas cakupan bukti." },
      { prompt: "Sebutkan keterbatasan yang tidak dijelaskan dalam teks.", tiles: ["The", "passage", "does", "not", "explain", "how", "the", "feedback", "will", "be", "reviewed."], answer: "The passage does not explain how the feedback will be reviewed.", explanation: "Kritik menunjuk informasi yang memang tidak dijelaskan." },
      { prompt: "Simpulkan penilaian dengan alasan dan batasan.", tiles: ["Overall,", "a", "limited", "trial", "seems", "reasonable,", "although", "its", "review", "process", "needs", "clarification."], answer: "Overall, a limited trial seems reasonable, although its review process needs clarification.", explanation: "Kesimpulan seimbang: mendukung uji coba sambil menyebut batasan." },
    ],
  }),
};
