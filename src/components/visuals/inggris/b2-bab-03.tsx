"use client";

import DialogueChoice from "./DialogueChoice";
import FillBlank from "./FillBlank";
import MatchPairs from "./MatchPairs";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab03Visuals = {
  "eng-b2-3-collocations": makeVisual(FillBlank, {
    title: "Pilih kolokasi yang tepat",
    caption: "Lengkapi pasangan make/do/take/have dan adjective-noun yang lazim.",
    items: [
      { sentence: "The committee needs to ___ a decision by Friday.", options: ["make", "do", "take", "have"], answer: 0, explanation: "Make a decision adalah kolokasi umum untuk mengambil keputusan." },
      { sentence: "The researchers will ___ some research before publishing.", options: ["do", "make", "take", "have"], answer: 0, explanation: "Do research adalah pasangan yang lazim untuk melakukan penelitian." },
      { sentence: "We had to drive slowly because of the ___ rain.", options: ["heavy", "strong", "high", "deep"], answer: 0, explanation: "Heavy rain adalah kolokasi adjective-noun yang lazim." },
      { sentence: "Please pay ___ attention to the final instructions.", options: ["close", "near", "strong", "high"], answer: 0, explanation: "Pay close attention adalah kolokasi tetap." },
    ],
  }),
  "eng-b2-3-phrasal": makeVisual(MatchPairs, {
    title: "Cocokkan phrasal verbs",
    caption: "Pasangkan phrasal verb dengan makna yang sesuai.",
    pairs: [
      { left: "put off", right: "postpone" },
      { left: "carry out", right: "perform" },
      { left: "turn down", right: "refuse" },
      { left: "look into", right: "investigate" },
    ],
  }),
  "eng-b2-3-wordfamily": makeVisual(FillBlank, {
    title: "Pilih bentuk kata",
    caption: "Gunakan posisi dan fungsi kata untuk mengenali kelas kata yang dibutuhkan.",
    items: [
      { sentence: "The board reached a final ___.", options: ["decision", "decisive", "decisively", "decide"], answer: 0, explanation: "Setelah a final diperlukan noun: decision." },
      { sentence: "It was a ___ moment for the project.", options: ["decisively", "decisive", "decision", "decide"], answer: 1, explanation: "Adjective decisive menerangkan noun moment." },
      { sentence: "She answered the question ___.", options: ["decision", "decisive", "decisively", "decide"], answer: 2, explanation: "Adverb decisively menerangkan cara she answered." },
      { sentence: "The instructions are clear and ___.", options: ["readability", "readable", "read", "readably"], answer: 1, explanation: "Adjective readable melengkapi pasangan clear and ..." },
    ],
  }),
  "eng-b2-3-register": makeVisual(DialogueChoice, {
    title: "Pilih register yang sesuai",
    caption: "Tentukan ungkapan yang lebih formal atau tepat untuk konteks kerja.",
    turns: [
      { speaker: "Context", line: "You are writing a polite formal email to a supplier to request a current price list.", options: ["Could you provide the current price list, please?", "Can you get me that list, yeah?"], answer: 0, explanation: "Could you provide... please? sesuai untuk permintaan tertulis formal dan sopan." },
      { speaker: "Context", line: "You are describing an equipment purchase in an official report.", options: ["The organisation got the stuff in June.", "The organisation purchased the equipment in June."], answer: 1, explanation: "Purchased the equipment lebih tepat dan formal daripada got the stuff." },
      { speaker: "Context", line: "You are closing a formal message and need the recipient's reply by Friday.", options: ["We would appreciate your response by Friday.", "Get back to us by Friday, okay?"], answer: 0, explanation: "We would appreciate... merupakan permintaan profesional yang sopan." },
    ],
  }),
  "eng-b2-3-paraphrase": makeVisual(SentenceBuilder, {
    title: "Susun parafrasa yang akurat",
    caption: "Ubah struktur tanpa mengubah maksud, kepastian, atau cakupan.",
    items: [
      { prompt: "Tim menyelidiki keluhan tersebut.", tiles: ["The", "team", "looked", "into", "the", "complaint."], answer: "The team looked into the complaint.", explanation: "Looked into menjadi parafrasa yang sesuai konteks untuk investigated." },
      { prompt: "Laporan itu mengisyaratkan bahwa penundaan mungkin berkurang.", tiles: ["The", "report", "suggests", "that", "delays", "may", "be", "reduced."], answer: "The report suggests that delays may be reduced.", explanation: "Suggests dan may mempertahankan tingkat kehati-hatian." },
      { prompt: "Mereka menunda rapat sampai hari Jumat.", tiles: ["They", "postponed", "the", "meeting", "until", "Friday."], answer: "They postponed the meeting until Friday.", explanation: "Postponed the meeting menyampaikan makna menunda rapat dengan kolokasi yang wajar." },
      { prompt: "Kelompok itu mengalami kemajuan yang stabil.", tiles: ["The", "group", "made", "steady", "progress."], answer: "The group made steady progress.", explanation: "Make progress adalah kolokasi tepat untuk menyatakan kemajuan." },
    ],
  }),
};
