"use client";

import DialogueChoice from "./DialogueChoice";
import ListenChoose from "./ListenChoose";
import MatchPairs from "./MatchPairs";
import { makeVisual } from "./index";

export const EnglishB2Bab05Visuals = {
  "eng-b2-5-signposts": makeVisual(ListenChoose, {
    title: "Dengarkan penanda diskusi",
    caption: "Pilih fungsi penanda wacana yang paling sesuai dengan ujaran.",
    items: [
      { text: "Moving on to the schedule, we need to discuss staff availability.", options: ["The speaker is changing to another topic.", "The speaker is returning to a previous question.", "The speaker is giving a final summary."], answer: 0, explanation: "Moving on to memperkenalkan pokok bahasan berikutnya." },
      { text: "Going back to the access question, can evening users reach the room?", options: ["The speaker is closing the meeting.", "The speaker is returning to an earlier topic.", "The speaker is introducing an example."], answer: 1, explanation: "Going back to menandai kembali ke topik terdahulu." },
      { text: "To sum up, we will test the schedule and review the feedback.", options: ["The speaker is adding an unrelated topic.", "The speaker is asking for clarification.", "The speaker is summarising the main points."], answer: 2, explanation: "To sum up memperkenalkan rangkuman." },
    ],
  }),
  "eng-b2-5-stance": makeVisual(ListenChoose, {
    title: "Kenali sikap pembicara",
    caption: "Gunakan kata-kata dan konteks untuk memilih sikap yang paling didukung.",
    items: [
      { text: "I'm not entirely convinced that the earlier start will work for everyone.", options: ["The speaker has some doubt.", "The speaker gives complete support.", "The speaker is celebrating a success."], answer: 0, explanation: "Not entirely convinced menyatakan keraguan, bukan dukungan penuh." },
      { text: "That sounds promising; the short trial could answer our main question.", options: ["The speaker rejects the proposal outright.", "The speaker shows cautious positive interest.", "The speaker has no view on the proposal."], answer: 1, explanation: "Promising dan usulan uji coba menunjukkan dukungan awal yang terukur." },
      { text: "I appreciate the work, although the evidence is not ready yet.", options: ["The speaker says the evidence is conclusive.", "The speaker is openly angry about the work.", "The speaker recognises effort but notes a limitation."], answer: 2, explanation: "Pujian atas usaha disertai batasan tentang bukti." },
    ],
  }),
  "eng-b2-5-accents": makeVisual(MatchPairs, {
    title: "Cocokkan variasi kosakata",
    caption: "Pasangkan istilah yang digunakan dalam variasi bahasa Inggris.",
    pairs: [
      { left: "lift", right: "elevator" },
      { left: "flat", right: "apartment" },
      { left: "autumn", right: "fall" },
      { left: "holiday", right: "vacation" },
    ],
  }),
  "eng-b2-5-implicature": makeVisual(DialogueChoice, {
    title: "Tafsirkan maksud tersirat",
    caption: "Pilih interpretasi yang masuk akal tanpa menganggap implikasi sebagai kepastian.",
    turns: [
      { speaker: "Context", line: "A colleague says, “It's a bit warm in here,” while the window is closed.", options: ["They may be hinting that the room could be cooled.", "They are certainly ordering everyone to leave."], answer: 0, explanation: "Dalam konteks ini, ujaran dapat menjadi isyarat tidak langsung, tetapi bukan perintah pasti." },
      { speaker: "Context", line: "A guest asks, “Could you pass the salt, please?”", options: ["They are testing whether you have physical ability.", "They are making a polite request for the salt."], answer: 1, explanation: "Bentuk could you lazim dipakai untuk permintaan sopan dalam konteks makan." },
      { speaker: "Context", line: "Someone says, “I'm afraid I have another commitment that evening.”", options: ["They are definitely accepting the invitation.", "They are giving a direct instruction to reschedule.", "They are probably declining that time politely."], answer: 2, explanation: "Alasan komitmen lain biasanya menyampaikan penolakan halus untuk waktu tersebut." },
    ],
  }),
  "eng-b2-5-notes": makeVisual(MatchPairs, {
    title: "Cocokkan singkatan catatan",
    caption: "Pasangkan singkatan dengan makna yang digunakan dalam catatan.",
    pairs: [
      { left: "w/", right: "with" },
      { left: "e.g.", right: "for example" },
      { left: "i.e.", right: "that is" },
      { left: "etc.", right: "and so on" },
    ],
  }),
};
