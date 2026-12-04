"use client";

import DialogueChoice from "./DialogueChoice";
import FillBlank from "./FillBlank";
import ListenChoose from "./ListenChoose";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab08Visuals = {
  "eng-b2-8-reading": makeVisual(FillBlank, {
    title: "Tebak kosakata dari konteks",
    caption: "Gunakan petunjuk pada kalimat latihan untuk memilih makna yang sesuai.",
    items: [
      { sentence: "The centre could adjust, extend, or stop the trial; the change is ___.", options: ["reversible", "permanent", "unrelated", "unavoidable"], answer: 0, explanation: "Adjust, extend, or stop menunjukkan bahwa perubahan dapat ditinjau kembali." },
      { sentence: "The comments describe a few visitors' experiences, so they are ___ rather than a complete account.", options: ["conclusive", "limited", "universal", "permanent"], answer: 1, explanation: "Pengalaman beberapa orang memiliki cakupan terbatas, bukan menyeluruh." },
      { sentence: "The writer says the room is not a guaranteed solution, showing a ___ tone.", options: ["certain", "angry", "cautious", "celebratory"], answer: 2, explanation: "Pernyataan tidak menjanjikan hasil menunjukkan sikap berhati-hati." },
      { sentence: "The centre should review the feedback before deciding whether to ___ the trial.", options: ["define", "deny", "decorate", "extend"], answer: 3, explanation: "Extend berarti melanjutkan atau memperpanjang uji coba setelah ditinjau." },
    ],
  }),
  "eng-b2-8-essay": makeVisual(SentenceBuilder, {
    title: "Susun tesis dan rebuttal",
    caption: "Bangun kalimat yang menyatakan tesis, bukti terbatas, sanggahan, dan tanggapan.",
    items: [
      { prompt: "Tesis yang terbatas tentang uji coba.", tiles: ["The", "centre", "should", "test", "one", "evening", "study", "session", "before", "making", "a", "permanent", "change."], answer: "The centre should test one evening study session before making a permanent change.", explanation: "Tesis menyatakan usulan dan batas sebelum keputusan permanen." },
      { prompt: "Hubungkan bukti karangan dengan klaim.", tiles: ["This", "illustrative", "example", "suggests", "that", "some", "visitors", "may", "benefit."], answer: "This illustrative example suggests that some visitors may benefit.", explanation: "Suggests dan may mempertahankan sifat ilustratif serta cakupan sebagian." },
      { prompt: "Sajikan counterargument secara adil.", tiles: ["A", "reasonable", "concern", "is", "that", "staff", "may", "not", "be", "available."], answer: "A reasonable concern is that staff may not be available.", explanation: "Kalimat mengakui keberatan yang relevan tanpa karikatur." },
      { prompt: "Jawab keberatan dengan rebuttal.", tiles: ["However,", "a", "limited", "trial", "could", "help", "the", "team", "review", "staffing", "needs."], answer: "However, a limited trial could help the team review staffing needs.", explanation: "Rebuttal menanggapi keberatan melalui langkah uji yang terukur." },
    ],
  }),
  "eng-b2-8-talk": makeVisual(DialogueChoice, {
    title: "Pertahankan posisi dengan santun",
    caption: "Pilih respons lisan yang mengakui keberatan dan menjawabnya dengan batas yang jelas.",
    turns: [
      { speaker: "Context", line: "A listener says, “The trial may create more work for staff.”", options: ["That is a real concern; we should check the rota before setting a date.", "That is nonsense, so I will ignore it."], answer: 0, explanation: "Respons mengakui kendala dan menyebut pemeriksaan yang relevan." },
      { speaker: "Context", line: "A listener asks whether one example proves everyone needs the room.", options: ["Yes, one example proves the universal claim.", "No. It illustrates one experience, but cannot establish what everyone needs."], answer: 1, explanation: "Jawaban membatasi cakupan bukti dan tidak melebih-lebihkan klaim." },
      { speaker: "Context", line: "A listener suggests testing the instructions before changing the whole service.", options: ["I will change the topic to avoid that suggestion.", "That suggestion is irrelevant to every part of the project.", "Building on that idea, we could review the instructions during a limited trial."], answer: 2, explanation: "Respons membangun gagasan dan menghubungkannya dengan langkah yang dapat ditinjau." },
    ],
  }),
  "eng-b2-8-listening": makeVisual(ListenChoose, {
    title: "Tafsirkan makna tersirat",
    caption: "Pilih inferensi yang didukung oleh kata dan konteks, bukan kesimpulan yang pasti tanpa bukti.",
    items: [
      { text: "“I suppose the simplest choice is to make no change, although that may only postpone the discussion.”", options: ["The speaker may have reservations about making no change.", "The speaker is delighted that the issue is permanently solved.", "The speaker orders the group to end the meeting."], answer: 0, explanation: "I suppose dan klausa although menunjukkan kemungkinan keraguan terhadap pilihan sederhana." },
      { text: "“The room is rather warm,” said while a meeting room window is closed.", options: ["The speaker is certainly complaining about the meeting.", "The speaker may be hinting that the room could be cooled.", "The speaker wants everyone to leave immediately."], answer: 1, explanation: "Dalam konteks jendela tertutup, ujaran dapat menjadi isyarat untuk mendinginkan ruang." },
      { text: "“That is an ambitious schedule; I hope the team has time to prepare.”", options: ["The speaker guarantees the schedule will succeed.", "The speaker has no view about preparation.", "The speaker may be concerned about whether the schedule is realistic."], answer: 2, explanation: "Harapan tentang waktu persiapan menyiratkan kekhawatiran, tetapi tidak memastikan penolakan." },
    ],
  }),
  "eng-b2-8-capstone": makeVisual(SentenceBuilder, {
    title: "Susun langkah capstone",
    caption: "Urutkan kalimat proyek dari memilih isu hingga mengevaluasi hasil.",
    items: [
      { prompt: "Langkah 1: pilih isu.", tiles: ["Choose", "a", "focused,", "debatable", "topic", "and", "state", "the", "question."], answer: "Choose a focused, debatable topic and state the question.", explanation: "Proyek dimulai dengan isu yang dapat ditangani dan pertanyaan jelas." },
      { prompt: "Langkah 2: kumpulkan dan catat materi.", tiles: ["Read", "or", "listen", "to", "relevant", "material", "and", "record", "its", "source."], answer: "Read or listen to relevant material and record its source.", explanation: "Catatan sumber membantu atribusi dan evaluasi bukti." },
      { prompt: "Langkah 3: tulis dan presentasikan argumen.", tiles: ["Draft", "the", "250–300-word", "essay,", "then", "prepare", "a", "three-minute", "talk."], answer: "Draft the 250–300-word essay, then prepare a three-minute talk.", explanation: "Keluaran tulisan dan lisan memakai outline serta argumen yang sama." },
      { prompt: "Langkah 4: evaluasi dan revisi.", tiles: ["Review", "the", "work", "against", "clear", "criteria", "and", "identify", "one", "next", "revision."], answer: "Review the work against clear criteria and identify one next revision.", explanation: "Evaluasi diri menghubungkan hasil dengan kriteria dan langkah perbaikan." },
    ],
  }),
};
