"use client";

import DialogueChoice from "./DialogueChoice";
import FillBlank from "./FillBlank";
import ListenChoose from "./ListenChoose";
import SentenceBuilder from "./SentenceBuilder";
import { makeVisual } from "./index";

export const EnglishB2Bab01Visuals = {
  "eng-b2-1-narrative": makeVisual(ListenChoose, {
    title: "Dengarkan narasi campuran tense",
    caption: "Kenali latar, kejadian utama, dan peristiwa yang mendahului titik acuan.",
    items: [
      { text: "I was walking to the station when I realised I had left my pass at home. I had been rushing all morning, so I took a taxi back.", options: ["The speaker had left the pass at home before noticing it.", "The speaker had arrived at the station before leaving home.", "The speaker had been waiting for a taxi all morning."], answer: 0, explanation: "Had left menandai kejadian yang lebih awal dari realised." },
      { text: "While the guide was explaining the map, the rain started. We had packed our coats, so we continued the walk.", options: ["The rain began during the guide's explanation.", "The guide explained the map after the walk ended.", "The group had forgotten to bring their coats."], answer: 0, explanation: "Was explaining menjadi latar ketika started menyela; kelompok telah membawa mantel." },
      { text: "Mara had been working at the archive for years when she discovered the letter. She photographed it and called the curator.", options: ["The long period of work came before the discovery.", "The curator discovered the letter before Mara arrived.", "Mara was calling the curator throughout her career."], answer: 0, explanation: "Past perfect continuous menunjukkan durasi sebelum penemuan lampau." },
    ],
  }),
  "eng-b2-1-pastperfect": makeVisual(FillBlank, {
    title: "Past perfect: urutan kejadian",
    caption: "Pilih bentuk yang menunjukkan kejadian yang lebih dahulu dari titik lampau.",
    items: [
      { sentence: "By the time the guests arrived, we ___ dinner.", options: ["had prepared", "prepare", "will prepare", "are preparing"], answer: 0, explanation: "Persiapan selesai sebelum tamu tiba, sehingga past perfect sesuai." },
      { sentence: "She ___ the report before the meeting began.", options: ["has submitted", "had submitted", "will submit", "is submitting"], answer: 1, explanation: "Submission terjadi lebih dahulu daripada meeting began." },
      { sentence: "After he ___ the email, he turned off his laptop.", options: ["had sent", "will send", "sends", "is sending"], answer: 0, explanation: "Had sent menandai email telah terkirim sebelum ia mematikan laptop." },
      { sentence: "I realised that I ___ my keys at the office.", options: ["leave", "have left", "had left", "will leave"], answer: 2, explanation: "Kunci tertinggal sebelum kejadian realised." },
    ],
  }),
  "eng-b2-1-continuous": makeVisual(FillBlank, {
    title: "Present perfect: hasil atau proses",
    caption: "Perhatikan apakah kalimat menekankan jumlah hasil, durasi, atau verba statis.",
    items: [
      { sentence: "Look at the grease on my hands! I ___ the engine.", options: ["have been fixing", "have fixed three engines", "am know", "fixed yesterday"], answer: 0, explanation: "Bukti yang terlihat mengarah pada proses yang baru berlangsung." },
      { sentence: "She ___ four chapters so far.", options: ["has been written", "has written", "is writing", "wrote yesterday"], answer: 1, explanation: "Jumlah hasil yang selesai ditunjukkan dengan present perfect simple." },
      { sentence: "We ___ each other since primary school.", options: ["have known", "have been knowing", "knew yesterday", "are knowing"], answer: 0, explanation: "Know adalah verba statis dalam makna ini dan since menghubungkan keadaan hingga kini." },
      { sentence: "The pavement is wet because it ___ all morning.", options: ["has rained yesterday", "has been raining", "rains last night", "is rain"], answer: 1, explanation: "Present perfect continuous menautkan proses berdurasi dengan bukti saat ini." },
    ],
  }),
  "eng-b2-1-future": makeVisual(SentenceBuilder, {
    title: "Susun future continuous dan future perfect",
    caption: "Tentukan apakah kegiatan sedang berlangsung pada waktu tertentu atau sudah selesai sebelum batas.",
    items: [
      { prompt: "Pada waktu ini minggu depan, saya akan sedang bersantai di pantai.", tiles: ["This", "time", "next", "week,", "I'll", "be", "relaxing", "on", "a", "beach."], answer: "This time next week, I'll be relaxing on a beach.", explanation: "Will be relaxing menggambarkan kegiatan pada waktu tertentu di masa depan." },
      { prompt: "Saat kamu tiba, kami sudah menyelesaikan rapat.", tiles: ["By", "the", "time", "you", "arrive,", "we'll", "have", "finished", "the", "meeting."], answer: "By the time you arrive, we'll have finished the meeting.", explanation: "Future perfect menandai rapat selesai sebelum waktu kedatangan." },
      { prompt: "Pukul sepuluh besok, mereka akan sedang mengikuti ujian.", tiles: ["At", "ten", "tomorrow,", "they'll", "be", "taking", "the", "exam."], answer: "At ten tomorrow, they'll be taking the exam.", explanation: "Will be taking menempatkan pembaca di tengah ujian pada pukul sepuluh." },
      { prompt: "Pada akhir Juni, dia akan sudah menyelesaikan proyeknya.", tiles: ["By", "the", "end", "of", "June,", "she'll", "have", "completed", "her", "project."], answer: "By the end of June, she'll have completed her project.", explanation: "By memberi batas penyelesaian dan future perfect menyatakan hasilnya." },
    ],
  }),
  "eng-b2-1-consistency": makeVisual(DialogueChoice, {
    title: "Jaga garis waktu narasi",
    caption: "Pilih kalimat yang konsisten dengan kerangka cerita lampau dan makna yang diminta.",
    turns: [
      { speaker: "Context", line: "A story happened last night. The speaker describes an ongoing walk interrupted by a phone call.", options: ["I was walking home when my phone rang.", "I walk home when my phone was ringing.", "I have walked home when my phone rings."], answer: 0, explanation: "Past continuous memberi latar, dan past simple menandai kejadian yang menyela." },
      { speaker: "Context", line: "The speaker reached the platform after the train had already departed.", options: ["When I reached the platform, the train had already left.", "When I reach the platform, the train had already left.", "When I reached the platform, the train has already left."], answer: 0, explanation: "Kedua kejadian berada di kerangka lampau; past perfect menandai keberangkatan lebih awal." },
      { speaker: "Context", line: "The narrator reports a scientific fact that remains true today.", options: ["The guide explained that water boils at 100°C at sea level.", "The guide explained that water boiled at 100°C at sea level.", "The guide explains that water had boiled at 100°C at sea level."], answer: 0, explanation: "Present simple dapat dipertahankan untuk fakta umum yang masih berlaku." },
    ],
  }),
};
