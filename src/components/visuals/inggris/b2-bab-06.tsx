"use client";

import FillBlank from "./FillBlank";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab06Visuals = {
  "eng-b2-6-register": makeVisual(FillBlank, {
    title: "Pilih register yang sesuai",
    caption: "Lengkapi kalimat dengan pilihan formal dan jelas untuk konteks akademik atau profesional.",
    items: [
      { sentence: "In a formal report, the findings ___ that further review may be needed.", options: ["suggest", "totally prove", "are super clear", "kinda show"], answer: 0, explanation: "Suggest menyampaikan hasil secara terukur dan sesuai bukti yang belum pasti." },
      { sentence: "___ you provide the revised document by Friday?", options: ["Can ya", "Could", "Gimme", "Wanna"], answer: 1, explanation: "Could membentuk permintaan sopan yang sesuai register profesional." },
      { sentence: "The team ___ the proposal before sending it to the committee.", options: ["looked at the stuff in", "had a quick look-see at", "reviewed", "checked it out"], answer: 2, explanation: "Reviewed adalah verba yang ringkas dan sesuai konteks laporan." },
      { sentence: "The preliminary results ___ indicate a need for a longer trial.", options: ["may", "might be", "is likely", "are being"], answer: 0, explanation: "May dapat langsung diikuti indicate dan membatasi kepastian sesuai sifat hasil awal." },
    ],
  }),
  "eng-b2-6-thesis": makeVisual(SentenceBuilder, {
    title: "Susun tesis dan kalimat topik",
    caption: "Bangun kalimat yang menyatakan posisi atau alasan paragraf secara jelas.",
    items: [
      { prompt: "Tesis tentang jadwal belajar.", tiles: ["Colleges", "should", "offer", "scheduled", "quiet", "study", "periods", "because", "they", "give", "learners", "predictable", "access."], answer: "Colleges should offer scheduled quiet study periods because they give learners predictable access.", explanation: "Kalimat menyatakan posisi yang dapat didukung dengan alasan." },
      { prompt: "Kalimat topik tentang jadwal tetap.", tiles: ["A", "consistent", "schedule", "helps", "learners", "plan", "their", "study", "time."], answer: "A consistent schedule helps learners plan their study time.", explanation: "Kalimat ini menyatakan satu alasan utama untuk paragraf." },
      { prompt: "Tesis dengan klaim terbatas.", tiles: ["A", "short", "trial", "may", "show", "whether", "the", "new", "booking", "process", "is", "practical."], answer: "A short trial may show whether the new booking process is practical.", explanation: "May membatasi klaim sesuai sifat uji coba." },
      { prompt: "Kalimat topik tentang kejelasan permintaan.", tiles: ["Clear", "requests", "help", "professional", "readers", "identify", "the", "action", "required."], answer: "Clear requests help professional readers identify the action required.", explanation: "Kalimat mengemukakan gagasan utama yang dapat dijelaskan dalam paragraf." },
    ],
  }),
  "eng-b2-6-evidence": makeVisual(FillBlank, {
    title: "Pilih reporting verb",
    caption: "Gunakan verba yang sesuai dengan fungsi dan kekuatan pernyataan sumber.",
    items: [
      { sentence: "The report ___ that the trial lasted one week, simply reporting the duration.", options: ["states", "insists", "admits", "denies"], answer: 0, explanation: "States melaporkan durasi secara netral; opsi lain menyiratkan desakan, pengakuan, atau penyangkalan." },
      { sentence: "The author ___ that a flexible schedule could improve access and gives reasons.", options: ["forgets", "argues", "apologises", "refuses"], answer: 1, explanation: "Argues sesuai ketika penulis mengajukan posisi beserta alasan." },
      { sentence: "The review ___ that the sample was small, without making a stronger claim.", options: ["insists", "accuses", "notes", "orders"], answer: 2, explanation: "Notes netral untuk melaporkan rincian yang disebut dalam review." },
      { sentence: "The early feedback ___ that some visitors may need a later appointment.", options: ["commands", "guarantees", "denies", "suggests"], answer: 3, explanation: "Suggests menandai inferensi terbatas dan tidak memastikan hasil." },
    ],
  }),
  "eng-b2-6-cohesion": makeVisual(FillBlank, {
    title: "Pilih linker yang tepat",
    caption: "Pilih penghubung sesuai hubungan tambahan, kontras, akibat, atau contoh.",
    items: [
      { sentence: "The sample is small. ___, the observations may help shape a later study.", options: ["However", "For example", "Therefore", "Meanwhile"], answer: 0, explanation: "However memperkenalkan kontras antara sampel kecil dan kegunaan terbatas." },
      { sentence: "The team needs a clear booking process. ___, it should explain the steps to visitors.", options: ["Nevertheless", "In addition", "Instead", "Although"], answer: 1, explanation: "In addition menambahkan tindakan pendukung." },
      { sentence: "Several visitors missed the notice. ___, the team moved it beside the entrance.", options: ["For instance", "In contrast", "As a result", "Meanwhile"], answer: 2, explanation: "As a result memperkenalkan tindakan sebagai akibat dari masalah." },
      { sentence: "Some sources may be useful; ___, a recent review can provide a starting point.", options: ["Therefore", "However", "Otherwise", "for example"], answer: 3, explanation: "For example memperkenalkan satu ilustrasi sumber yang mungkin berguna." },
    ],
  }),
  "eng-b2-6-proofread": makeVisual(FillBlank, {
    title: "Periksa dan koreksi kalimat",
    caption: "Pilih satu bentuk yang memperbaiki kesalahan yang ditargetkan pada tiap kalimat.",
    items: [
      { sentence: "The number of applicants ___ increased this year.", options: ["have", "are", "has", "were"], answer: 2, explanation: "Subjek inti number berbentuk tunggal, sehingga memakai has." },
      { sentence: "The committee is responsible ___ reviewing the draft.", options: ["for", "to", "at", "with"], answer: 0, explanation: "Pasangan yang tepat ialah responsible for." },
      { sentence: "For the first time, the report provides ___ clear summary of the trial.", options: ["the", "a", "an", "no article"], answer: 1, explanation: "Summary adalah nomina tunggal terhitung dan diperkenalkan sebagai informasi baru; gunakan a." },
      { sentence: "The revised email ___ the deadline clearly.", options: ["state", "stating", "have state", "states"], answer: 3, explanation: "Subjek tunggal email memakai states dalam present simple." },
    ],
  }),
};
