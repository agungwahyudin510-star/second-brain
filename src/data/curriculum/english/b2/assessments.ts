import type { AssessmentQuestion, EssayPrompt } from "@/lib/types";
import { A1_V2_ESSAY_RUBRIC, qe } from "../a1-v2/assessments";

const b2Questions: AssessmentQuestion[] = [
  qe("eng-b2-1-q01", "Narrative tenses • Earlier events", "By the time we reached the station, the train ___ and was already out of sight.", ["leaves", "had left", "is leaving", "has left"], 1, "Past perfect menandai keberangkatan yang sudah terjadi sebelum kami tiba; out of sight menegaskan keberangkatan telah selesai.", ["Leaves adalah present simple dan tidak cocok dengan titik acuan lampau reached.", "Is leaving memakai present continuous, tidak sesuai dengan titik acuan lampau reached.", "Has left tidak sesuai dengan titik acuan lampau reached."]),
  qe("eng-b2-1-q02", "Past perfect continuous • Cause", "She was exhausted because she ___ all day.", ["works", "is working", "will work", "had been working"], 3, "Past perfect continuous menyoroti aktivitas berdurasi yang menyebabkan kelelahan pada titik lampau.", ["Works menyatakan kebiasaan atau fakta kini, bukan aktivitas sebelum keadaan lampau.", "Is working menempatkan aktivitas pada masa kini.", "Will work merujuk ke masa depan, bukan sebab kelelahan lampau."]),
  qe("eng-b2-1-q03", "Present perfect continuous • Visible evidence", "Look at my hands! I ___ the car.", ["had fixed", "am fixing", "have been fixing", "was fixing"], 2, "Present perfect continuous menghubungkan aktivitas yang baru berlangsung dengan bukti yang terlihat sekarang.", ["Had fixed memerlukan titik acuan lampau lain yang tidak tersedia dalam kalimat.", "Am fixing tidak membentuk perfect dan tidak menekankan aktivitas sejak sebelumnya.", "Was fixing mengacu ke proses lampau, bukan bukti yang relevan sekarang."]),
  qe("eng-b2-1-q04", "Future continuous • Point in time", "This time next week, I ___ on a beach.", ["will be lying", "lie", "will have lay", "am lay"], 0, "Future continuous menunjukkan kegiatan yang sedang berlangsung pada waktu tertentu di masa depan.", ["Lie bukan bentuk untuk menggambarkan kegiatan yang berlangsung pada waktu mendatang ini.", "Will have lay salah karena future perfect memerlukan past participle lain, yaitu lain.", "Am lay tidak gramatikal; present continuous memerlukan bentuk lying."]),
  qe("eng-b2-1-q05", "Future perfect • Completion before a point", "By the time you read this email, I ___ the country.", ["had left", "have left", "will have left", "was leaving"], 2, "Future perfect menyatakan keberangkatan selesai sebelum waktu mendatang saat email dibaca.", ["Had left menempatkan keberangkatan sebelum titik acuan lampau, padahal read merujuk ke masa depan.", "Have left memakai present perfect, bukan bentuk yang sesuai untuk hasil sebelum waktu mendatang.", "Was leaving menggambarkan proses lampau, bukan penyelesaian sebelum titik mendatang."]),
  qe("eng-b2-1-q06", "Future in the past • Reported intention", "He said last year that he ___ call me the following day, but he never did.", ["will", "would", "is going to", "shall"], 1, "Would menjadi bentuk lampau dari will untuk rencana yang dilihat dari waktu lampau.", ["Will menyatakan masa depan dari sudut pandang kini, padahal rencana itu berasal dari tahun lalu dan sudah berlalu.", "Is going to memakai sudut pandang kini, bukan laporan rencana lampau yang tidak terlaksana.", "Shall tidak sesuai sebagai bentuk lampau dari rencana yang dilaporkan."]),
  qe("eng-b2-1-q07", "Tense consistency • Narrative frame", "Choose the sentence with a consistent past narrative.", ["When I arrive home, she cooked, and the kitchen is smelling good.", "When I had arrived home, she cooks, and the kitchen smelled very good indeed.", "When I arrived home, she was cooking, and the kitchen smell good.", "When I arrived home, she was cooking, and the kitchen smelled wonderful."], 3, "Semua verba menggambarkan satu adegan lampau: arrived sebagai kejadian, was cooking sebagai latar, dan smelled sebagai keadaan.", ["Arrive dan is smelling memakai bentuk kini di tengah narasi lampau.", "Arrived lebih awal tidak sesuai dengan cooks yang kini; had arrived juga tidak dibutuhkan untuk rangkaian tersebut.", "Smell tidak mengalami penandaan lampau yang diperlukan untuk kitchen."]),
  qe("eng-b2-1-q08", "Stative verbs • Present perfect", "I ___ him since 2010.", ["have known", "know", "am knowing", "had known"], 0, "Have known menyatakan keadaan mengenal yang dimulai pada 2010 dan berlanjut sampai sekarang.", ["Know saja tidak membentuk present perfect untuk keadaan sejak 2010.", "Am knowing tidak lazim karena know adalah verba statis dalam makna ini.", "Had known memerlukan titik acuan lampau lain yang tidak tersedia dalam kalimat."]),
  qe("eng-b2-1-q09", "Past continuous • Interrupted action", "When she called, I ___ dinner, so I didn't answer.", ["had making", "make", "was making", "has made"], 2, "Was making menyatakan kegiatan yang sedang berlangsung ketika telepon masuk.", ["Had making bukan bentuk verba yang gramatikal.", "Make adalah bentuk kini dan tidak cocok dengan called.", "Has made adalah present perfect dan tidak cocok dengan klausa lampau when she called."]),
  qe("eng-b2-1-q10", "Past perfect continuous • Duration", "He had been working there for ten years when the company ___.", ["closes", "closed", "has closed", "had close"], 1, "Closed menandai kejadian lampau yang menjadi titik acuan setelah durasi kerja sepuluh tahun.", ["Closes adalah present simple dan tidak sesuai dengan kerangka waktu lampau.", "Has closed adalah present perfect dan tidak sesuai dengan titik acuan lampau.", "Had close salah karena past perfect memerlukan past participle, bukan bentuk dasar."]),
  qe("eng-b2-2-q01", "Passive voice • Past simple", "The report ___ by the committee yesterday.", ["wrote", "has written", "is written", "was written"], 3, "Past simple passive memakai was + past participle untuk laporan yang ditulis kemarin.", ["Wrote adalah bentuk aktif tanpa subjek pelaku yang sesuai; by the committee menunjukkan pelaku.", "Has written adalah bentuk aktif present perfect dan tidak memiliki been untuk pasif.", "Is written adalah present simple passive, tidak cocok dengan yesterday."]),
  qe("eng-b2-2-q02", "Passive reporting • Infinitive", "He is said ___ rich.", ["to be", "being", "be", "is"], 0, "Pola pasif pelaporan ialah subject + is said + to-infinitive.", ["Being tidak mengikuti pola is said dalam konstruksi ini.", "Be memerlukan to setelah is said.", "Is membuat dua finite verbs tanpa penghubung."]),
  qe("eng-b2-2-q03", "Reporting verbs • Suggest", "She suggested ___ to the cinema.", ["to go", "going", "go", "went"], 1, "Suggest lazim diikuti gerund untuk menyatakan usulan.", ["To go tidak mengikuti pola suggest + gerund pada kalimat ini.", "Go tidak melengkapi pola verba tersebut tanpa that-clause dan subjek.", "Went adalah bentuk lampau dan tidak menjadi pelengkap suggest."]),
  qe("eng-b2-2-q04", "Reporting verbs • Admit", "He admitted ___ the window.", ["to break", "break", "breaking", "to breaking"], 2, "Admit diikuti gerund ketika mengakui suatu tindakan.", ["To break tidak mengikuti pola admit + gerund.", "Break tidak dapat berdiri sebagai pelengkap admit dalam struktur ini.", "To breaking mencampur penanda infinitive dengan gerund secara keliru."]),
  qe("eng-b2-2-q05", "Third conditional • Past result", "If I had studied harder for yesterday's exam, I ___ it.", ["would have passed", "would pass", "will pass", "had passed"], 0, "Third conditional memakai would have + past participle untuk hasil hipotetis dari ujian yang sudah berlangsung.", ["Would pass tidak sesuai karena ujian telah berlangsung kemarin.", "Will pass merujuk ke masa depan, bukan ujian kemarin.", "Had passed tidak membentuk klausa hasil third conditional."]),
  qe("eng-b2-2-q06", "Mixed conditional • Present result", "If she had taken the job, she ___ in London now.", ["would have lived", "lived", "will live", "would be living"], 3, "Kondisi lampau dengan hasil yang berlangsung kini membentuk mixed conditional: would be living.", ["Would have lived juga menempatkan hasil di masa lampau, bertentangan dengan now.", "Lived tidak membentuk hasil hipotetis kini dalam pola ini.", "Will live adalah prediksi masa depan, bukan hasil hipotetis dari kondisi lampau."]),
  qe("eng-b2-2-q07", "Wish • Past regret", "I wish I ___ more time yesterday.", ["have", "had had", "would have", "was having"], 1, "Wish + past perfect menyatakan penyesalan tentang keadaan atau kesempatan lampau.", ["Have adalah present dan tidak menyatakan penyesalan atas yesterday.", "Would have tidak membentuk pola wish untuk penyesalan ini.", "Was having tidak lazim untuk menyatakan penyesalan tentang keadaan lampau yang sudah selesai."]),
  qe("eng-b2-2-q08", "Past deduction • Must have", "The streets are wet, and the weather station recorded rainfall overnight. It ___ during the night.", ["must rain", "should rain", "must have rained", "can't have rained"], 2, "Must have rained menyatakan kesimpulan kuat tentang kejadian lampau yang dikonfirmasi oleh catatan cuaca.", ["Must rain adalah deduction tentang kini atau masa depan, bukan kejadian yang tercatat semalam.", "Should rain menyatakan ekspektasi, bukan inferensi tentang kejadian lampau yang sudah tercatat.", "Can't have rained bertentangan dengan catatan cuaca yang mengonfirmasi hujan."]),
  qe("eng-b2-2-q09", "Past modals • Should have", "You ___ have told me earlier, but you didn't; now it's too late.", ["mustn't", "can't", "needn't", "should"], 3, "Should have told menyatakan tindakan yang seharusnya dilakukan, tetapi tidak dilakukan.", ["Mustn't have berarti larangan atau kesimpulan negatif, bukan kritik ini.", "Can't have menyatakan ketidakmungkinan atau deduction, bukan tindakan yang seharusnya.", "Needn't have menyatakan tindakan sudah dilakukan tetapi tidak diperlukan, bertentangan dengan but you didn't."]),
  qe("eng-b2-2-q10", "Relative clauses • Non-defining", "My brother, ___ lives in Canada, is a nurse.", ["who", "that", "whom", "which"], 0, "Who menjadi subjek klausa non-defining yang memberi informasi tambahan tentang brother.", ["That tidak digunakan dalam non-defining relative clause setelah koma.", "Whom adalah bentuk objek, sedangkan pronoun di sini menjadi subjek lives.", "Which tidak digunakan untuk merujuk orang dalam klausa ini."]),
];

export const ENGLISH_B2_V2_QUIZZES: Record<string, AssessmentQuestion[]> = {
  "eng-b2-1": b2Questions.slice(0, 10),
  "eng-b2-2": b2Questions.slice(10),
};

const writingRubric = A1_V2_ESSAY_RUBRIC;

export const ENGLISH_B2_V2_ESSAYS: Record<string, EssayPrompt[]> = {
  "eng-b2-1": [
    {
      id: "eng-b2-1-w1",
      prompt: "Write a 10–12 sentence narrative about an unexpected event. Use past simple, past continuous, past perfect, and past perfect continuous where their meanings fit.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis 10–12 kalimat yang membentuk narasi dengan urutan kejadian jelas.",
        "Gunakan past simple untuk kejadian utama dan past continuous untuk latar yang relevan.",
        "Gunakan past perfect serta past perfect continuous untuk kejadian atau durasi sebelum titik lampau.",
        "Periksa kesesuaian bentuk kata kerja, penanda waktu, koherensi, dan apakah tense mendukung makna.",
      ],
    },
    {
      id: "eng-b2-1-w2",
      prompt: "Write 6–8 sentences about your plans five years from now. Include at least one future continuous sentence and one future perfect sentence.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis 6–8 kalimat tentang rencana atau gambaran hidup lima tahun mendatang.",
        "Gunakan future continuous untuk kegiatan yang sedang berlangsung pada waktu acuan mendatang.",
        "Gunakan future perfect untuk hasil yang akan selesai sebelum batas waktu mendatang.",
        "Pastikan bentuk auxiliary, participle, dan keterangan waktu membentuk garis waktu yang logis.",
      ],
    },
  ],
  "eng-b2-2": [
    {
      id: "eng-b2-2-w1",
      prompt: "Write an eight-sentence report of an interview. Use a range of reporting verbs and include passive voice where the focus calls for it.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis tepat delapan kalimat yang melaporkan isi wawancara dengan runtut.",
        "Gunakan beberapa reporting verbs dengan pola pelengkap yang tepat.",
        "Gunakan passive voice untuk memusatkan informasi pada proses, hasil, atau penerima tindakan bila sesuai.",
        "Periksa backshift, kata ganti, by-agent, pilihan tense, dan kesetiaan laporan pada isi wawancara.",
      ],
    },
    {
      id: "eng-b2-2-w2",
      prompt: "Write an eight-sentence reflection on a past decision. Include a third conditional, a mixed conditional, and a wish sentence.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis tepat delapan kalimat refleksi tentang satu keputusan masa lalu.",
        "Gunakan third conditional untuk hasil lampau yang berbeda dari kenyataan.",
        "Gunakan mixed conditional untuk menghubungkan kondisi lampau dengan dampak kini atau sebaliknya.",
        "Gunakan wish sesuai waktu penyesalan dan periksa konsistensi garis waktu serta kejelasan refleksi.",
      ],
    },
  ],
};
