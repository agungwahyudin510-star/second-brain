"use client";

import FillBlank from "./FillBlank";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab02Visuals = {
  "eng-b2-2-passive": makeVisual(FillBlank, {
    title: "Passive voice",
    caption: "Pertahankan tense dan gunakan be bersama past participle.",
    items: [
      { sentence: "The final report ___ by the committee yesterday.", options: ["was written", "wrote", "has writing", "is write"], answer: 0, explanation: "Past simple passive: was + past participle." },
      { sentence: "The new bridge ___ at the moment.", options: ["is building", "is being built", "has built", "builds"], answer: 1, explanation: "Present continuous passive memakai is being + past participle." },
      { sentence: "All applications ___ before the deadline.", options: ["must submit", "must be submitted", "must have submitting", "are submit"], answer: 1, explanation: "Modal passive dibentuk dengan modal + be + past participle." },
      { sentence: "The painting is believed ___ during the war.", options: ["to have been stolen", "to steal", "being stolen", "have stole"], answer: 0, explanation: "Kejadian lampau yang mendahului pelaporan memakai perfect infinitive pasif." },
    ],
  }),
  "eng-b2-2-reporting": makeVisual(FillBlank, {
    title: "Reporting verb patterns",
    caption: "Pilih gerund, infinitive, atau objek sesuai pola verba pelaporan.",
    items: [
      { sentence: "She suggested ___ the meeting until Friday.", options: ["to postpone", "postponing", "postpone", "postponed"], answer: 1, explanation: "Suggest lazimnya diikuti gerund." },
      { sentence: "He admitted ___ the wrong file.", options: ["to send", "send", "sending", "sent"], answer: 2, explanation: "Admit diikuti gerund untuk mengakui tindakan." },
      { sentence: "They promised ___ us with the move.", options: ["helping", "help", "to help", "helped"], answer: 2, explanation: "Promise diikuti to-infinitive." },
      { sentence: "The guide warned visitors ___ the railing.", options: ["not to climb", "not climbing", "to not climbed", "not climb"], answer: 0, explanation: "Warn + object + not to-infinitive memberi peringatan kepada pengunjung." },
    ],
  }),
  "eng-b2-2-conditionals": makeVisual(FillBlank, {
    title: "Conditionals and wishes",
    caption: "Cocokkan waktu kondisi dan hasil hipotetis.",
    items: [
      { sentence: "If I ___ the map, I would have found the hotel.", options: ["checked", "had checked", "would check", "have checked"], answer: 1, explanation: "Third conditional memakai past perfect pada klausa if." },
      { sentence: "If she had taken the job, she ___ in London now.", options: ["would live", "will live", "would be living", "had lived"], answer: 2, explanation: "Kondisi lampau dengan hasil kini membentuk mixed conditional." },
      { sentence: "I wish I ___ the answer to this question now.", options: ["know", "knew", "had known", "will know"], answer: 1, explanation: "Wish + past simple menyatakan keadaan kini yang diharapkan berbeda." },
      { sentence: "You may borrow the car as long as you ___ it by six.", options: ["returned", "will return", "return", "would return"], answer: 2, explanation: "Klausa syarat masa depan memakai present simple." },
    ],
  }),
  "eng-b2-2-modals": makeVisual(FillBlank, {
    title: "Modals of deduction and past modals",
    caption: "Pilih modal sesuai tingkat kepastian dan makna tindakan lampau.",
    items: [
      { sentence: "The lights are on; someone ___ be at home.", options: ["must", "can't", "should have", "needn't"], answer: 0, explanation: "Must menyatakan kesimpulan kuat tentang situasi kini." },
      { sentence: "He was abroad all week, so he ___ have attended the meeting.", options: ["must", "can't", "should", "needn't"], answer: 1, explanation: "Can't have menyatakan kesimpulan negatif tentang masa lampau." },
      { sentence: "You ___ have told me earlier; now the deadline has passed.", options: ["might", "must", "should", "needn't"], answer: 2, explanation: "Should have menyatakan kritik bahwa tindakan seharusnya dilakukan." },
      { sentence: "We needn't have booked a taxi; the host ___ us up.", options: ["picked", "had picked", "will pick", "is picking"], answer: 0, explanation: "Needn't have menandakan tindakan sudah dilakukan, tetapi tak diperlukan; simple past menyebut fakta penjemputan." },
    ],
  }),
  "eng-b2-2-relative": makeVisual(SentenceBuilder, {
    title: "Susun advanced relative clauses",
    caption: "Susun klausa relatif dengan koma, preposisi, atau participle yang tepat.",
    items: [
      { prompt: "Maya, yang bekerja di dekat sini, adalah seorang dokter.", tiles: ["Maya,", "who", "works", "nearby,", "is", "a", "doctor."], answer: "Maya, who works nearby, is a doctor.", explanation: "Informasi tambahan non-defining dipisahkan dengan koma." },
      { prompt: "Klien yang saya ajak bicara menelepon lagi.", tiles: ["The", "client", "to", "whom", "I", "spoke", "called", "again."], answer: "The client to whom I spoke called again.", explanation: "Dalam gaya formal, preposisi mendahului whom." },
      { prompt: "Ini tempat kami bertemu untuk pertama kali.", tiles: ["This", "is", "the", "place", "where", "we", "first", "met."], answer: "This is the place where we first met.", explanation: "Where merujuk lokasi terjadinya pertemuan." },
      { prompt: "Dokumen yang disimpan di folder ini bersifat rahasia.", tiles: ["The", "documents", "stored", "in", "this", "folder", "are", "confidential."], answer: "The documents stored in this folder are confidential.", explanation: "Past participle clause merangkum documents that are stored." },
    ],
  }),
};
