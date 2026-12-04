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
  qe("eng-b2-3-q01", "Collocations • Make and do", "Scientists are ___ research on the vaccine.", ["making", "doing", "taking", "giving"], 1, "Do research adalah kolokasi untuk melakukan penelitian.", ["Make tidak menjadi pasangan umum untuk research dalam kalimat ini.", "Take research tidak cocok dengan makna melakukan penelitian.", "Give research tidak menyatakan kegiatan meneliti."]),
  qe("eng-b2-3-q02", "Collocations • Adjective and noun", "There was ___ rain all night.", ["strong", "big", "heavy", "high"], 2, "Heavy rain adalah kolokasi umum untuk hujan deras.", ["Strong biasanya berpasangan dengan wind, bukan rain dalam frasa ini.", "Big tidak menjadi kolokasi adjective-noun yang lazim di sini.", "High tidak digunakan untuk menerangkan rain pada makna ini."]),
  qe("eng-b2-3-q03", "Phrasal verbs • Put off", "We had to ___ the meeting because of the storm.", ["put off", "put out", "put up", "put in"], 0, "Put off berarti menunda, sesuai alasan badai.", ["Put out biasanya berarti memadamkan atau mengeluarkan, bukan menunda rapat.", "Put up tidak menyatakan penundaan rapat dalam konteks ini.", "Put in berarti memasukkan atau mengajukan, bukan menunda."]),
  qe("eng-b2-3-q04", "Phrasal verbs • Come up with", "She came ___ with a creative solution.", ["across", "over", "round", "up"], 3, "Come up with berarti menghasilkan atau menemukan gagasan/solusi.", ["Come across with bukan pola untuk menyatakan menghasilkan solusi.", "Come over with tidak membentuk phrasal verb yang sesuai makna ini.", "Come round with tidak digunakan untuk menyatakan mencetuskan solusi."]),
  qe("eng-b2-3-q05", "Phrasal verbs • Pronoun position", "Choose the grammatically correct sentence.", ["She turned down it.", "She turned it down.", "She turned down it politely it.", "She down turned it."], 1, "Turn down adalah separable; object pronoun harus berada di antara verb dan particle.", ["Object pronoun it tidak diletakkan setelah particle pada pola ini.", "Susunan ini menambahkan it kedua dan tidak gramatikal.", "Particle down tidak mendahului verb turned pada phrasal verb ini."]),
  qe("eng-b2-3-q06", "Word families • Noun form", "The noun form of 'decide' is ___.", ["decision", "decisive", "decidedly", "decided"], 0, "Decision adalah noun dalam keluarga kata decide.", ["Decisive adalah adjective.", "Decidedly adalah adverb.", "Decided adalah bentuk past tense/past participle verb."]),
  qe("eng-b2-3-q07", "Affixes • Negative prefixes", "The opposite of 'possible' is ___.", ["unpossible", "dispossible", "impossible", "nonpossible"], 2, "Impossible adalah bentuk baku yang berarti tidak mungkin.", ["Unpossible bukan bentuk standar yang digunakan untuk makna ini.", "Dispossible bukan kata yang membentuk lawan possible.", "Nonpossible bukan bentuk umum untuk antonim possible dalam kalimat ini."]),
  qe("eng-b2-3-q08", "Connotation • Negative meaning", "Which word describes someone who is careful with money in a NEGATIVE way?", ["thrifty", "economical", "frugal", "stingy"], 3, "Stingy menyampaikan penilaian negatif bahwa seseorang enggan membelanjakan atau berbagi.", ["Thrifty biasanya bernada positif atau netral tentang pengelolaan uang.", "Economical biasanya berarti hemat atau efisien, bukan celaan.", "Frugal sering bernada netral atau positif tentang hidup hemat."]),
  qe("eng-b2-3-q09", "Register • Formal vocabulary", "Which verb is more formal than 'buy'?", ["purchase", "get", "grab", "pick up"], 0, "Purchase memiliki register lebih formal daripada buy.", ["Get bersifat umum dan lebih percakapan.", "Grab bernada informal dan dapat menekankan tindakan cepat.", "Pick up biasanya terdengar lebih percakapan daripada purchase."]),
  qe("eng-b2-3-q10", "Phrasal verbs • Turn down", "He turned down the offer. This means he ___.", ["accepted the offer", "ignored the offer by mistake", "refused the offer", "increased the offer"], 2, "Turn down an offer berarti menolak tawaran.", ["Accepted the offer memiliki makna berlawanan.", "Ignored by mistake berarti tidak memperhatikan, bukan menolak secara sengaja.", "Increased the offer berarti menaikkan nilai tawaran, bukan menolaknya."]),
  qe("eng-b2-4-q01", "Argument structure • Claim", "In an argument, a claim is ___.", ["a question used only to introduce the topic", "an example from daily life used to illustrate a point", "the writer's personal emotional reaction to the topic", "a statement the writer asks readers to accept"], 3, "Claim adalah pernyataan atau posisi yang penulis ingin pembaca terima.", ["Pertanyaan pembuka tidak dengan sendirinya menyatakan posisi yang ingin didukung.", "Contoh dapat menjadi ilustrasi atau bukti, bukan posisi utama.", "Reaksi emosional penulis bukan definisi klaim."]),
  qe("eng-b2-4-q02", "Evidence • Study quality", "Which is the strongest type of evidence for a broad claim about a population?", ["a single personal story from one visitor", "results from a large, well-designed study", "a friend's strong opinion shared with the group", "a rumour repeated online by several users"], 1, "Penelitian yang dirancang baik dan relevan biasanya memberi dukungan lebih sistematis untuk klaim populasi daripada opini atau rumor.", ["Satu kisah pribadi menunjukkan pengalaman individu, bukan bukti paling kuat untuk klaim populasi.", "Opini teman tidak dengan sendirinya menunjukkan metode atau bukti yang dapat diuji.", "Pengulangan rumor tidak membuktikan kebenaran."]),
  qe("eng-b2-4-q03", "Evidence • Correlation and causation", "Ice-cream sales and sunburn cases both rise in summer. What can we conclude?", ["Eating ice cream is the direct cause of sunburn in summer.", "Sunburn is the direct cause of higher ice-cream sales.", "The two patterns may both be linked to hot summer weather.", "Higher sales make the local weather change by themselves."], 2, "Cuaca panas dapat menjadi faktor bersama; pola bersamaan saja tidak menetapkan sebab-akibat.", ["Kenaikan bersama tidak membuktikan bahwa makan es krim menyebabkan sunburn.", "Kenaikan bersama tidak membuktikan bahwa sunburn menyebabkan penjualan es krim.", "Penjualan es krim tidak mengubah cuaca dalam contoh ini."]),
  qe("eng-b2-4-q04", "Fallacies • Ad hominem", "'You can't trust her proposal because she dresses badly.' This is ___.", ["a personal attack that avoids addressing the proposal", "strong evidence that directly supports the proposal", "a fair counterargument that answers the writer's reasons", "a neutral summary that accurately states the proposal"], 0, "Alasan menyerang penampilan orang, bukan menilai alasan dalam proposal.", ["Ini bukan bukti relevan yang mendukung proposal.", "Serangan pada pakaian tidak menjawab alasan penulis, sehingga bukan counterargument yang adil.", "Kalimat tersebut menilai orang, bukan merangkum proposal secara netral."]),
  qe("eng-b2-4-q05", "Fallacies • False dilemma", "'Either we ban all cars or the city will die.' This is a ___.", ["balanced view", "hasty summary", "false dilemma", "causal argument"], 2, "Kalimat menyajikan dua pilihan ekstrem seolah tidak ada alternatif lain.", ["Balanced view mempertimbangkan lebih dari satu sisi secara wajar.", "Hasty summary bukan nama pola pilihan sempit yang digunakan di sini.", "Klaim tidak menunjukkan bukti hubungan sebab-akibat yang menjadi fokus pertanyaan."]),
  qe("eng-b2-4-q06", "Tone • Sarcasm", "'Oh great, another meeting that could have been an email.' The tone is ___.", ["admiring", "neutral", "joyful", "sarcastic"], 3, "Pujian great berkontras dengan keluhan tentang rapat yang dianggap tidak perlu, menandakan sarkasme.", ["Admiring berarti memuji dengan tulus dan tidak sesuai kontras kalimat.", "Neutral tidak mencerminkan evaluasi negatif yang tersirat.", "Joyful tidak cocok dengan keluhan tentang rapat tambahan."]),
  qe("eng-b2-4-q07", "Implication • Attitude", "'I suppose the food was edible.' The speaker implies the food was ___.", ["not very good", "excellent", "surprisingly cheap", "too spicy"], 0, "I suppose dan edible saja menyiratkan pujian yang sangat terbatas, kemungkinan makanan tidak terlalu enak.", ["Excellent bertentangan dengan pujian yang dibatasi oleh edible.", "Kalimat tidak menyebut harga.", "Kalimat tidak memberi petunjuk tentang tingkat kepedasan."]),
  qe("eng-b2-4-q08", "Fallacies • Hasty generalization", "'I met two rude waiters, so all waiters are rude.' This is ___.", ["a reasonable conclusion based on several similar examples", "a hasty generalization from only two brief encounters", "strong evidence based on a representative local sample", "a fair comparison between two carefully matched local groups"], 1, "Dua pengalaman terbatas tidak cukup untuk menyimpulkan sifat semua pelayan.", ["Kesimpulan universal tidak didukung beberapa contoh yang memadai.", "Kalimat memperluas dua pengalaman menjadi klaim tentang seluruh kelompok.", "Dua pertemuan bukan sampel representatif yang menunjukkan bukti kuat.", "Kalimat tidak membandingkan dua kelompok yang dipadankan."]),
  qe("eng-b2-4-q09", "Fallacies • Bandwagon", "'Everyone is buying this phone, so it must be the best.' This is ___.", ["an appeal to authority without a relevant source", "an appeal to fear about an unlikely danger", "circular reasoning that merely repeats the claim", "a bandwagon appeal based solely on popularity"], 3, "Argumen memakai popularitas sebagai bukti bahwa produk adalah yang terbaik.", ["Tidak ada ahli atau otoritas yang dikutip.", "Kalimat tidak membangkitkan rasa takut.", "Alasan bukan pengulangan klaim dalam bentuk yang sama.", "Popularitas pembelian tidak membuktikan kualitas terbaik."]),
  qe("eng-b2-4-q10", "Critical response • Evaluation", "A good critical response to an article should ___.", ["repeat the writer's points without evaluating the evidence", "evaluate the evidence and reasoning with fairness", "attack the writer instead of assessing the claims", "avoid giving reasons or explaining a position to readers"], 1, "Respons kritis menilai bukti dan penalaran secara adil dengan alasan.", ["Mengulang poin tanpa evaluasi hanya membuat ringkasan.", "Menyerang penulis tidak mengevaluasi klaim atau dukungan.", "Respons kritis perlu alasan, bukan menghindarinya."]),
];

export const ENGLISH_B2_V2_QUIZZES: Record<string, AssessmentQuestion[]> = {
  "eng-b2-1": b2Questions.slice(0, 10),
  "eng-b2-2": b2Questions.slice(10, 20),
  "eng-b2-3": b2Questions.slice(20, 30),
  "eng-b2-4": b2Questions.slice(30, 40),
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
  "eng-b2-3": [
    {
      id: "eng-b2-3-w1",
      prompt: `Rewrite this six-sentence paragraph using suitable collocations, phrasal verbs, and context-appropriate synonyms while preserving its meaning:
"I did work on a work plan. I made a choice about the plan. I looked at a problem in the plan. I made an idea for a fix. I put the meeting off because the plan was not ready. I did more work and made progress on the plan."`,
      rubric: writingRubric,
      reviewPoints: [
        "Pertahankan keenam gagasan utama dari paragraf asal tanpa menambah fakta baru.",
        "Ganti frasa berulang atau terlalu umum dengan kolokasi dan phrasal verbs yang sesuai konteks.",
        "Gunakan sinonim yang menjaga makna, tingkat kepastian, dan register.",
        "Periksa posisi objek pada phrasal verb, kelas kata, ejaan, dan kelancaran paragraf.",
      ],
    },
    {
      id: "eng-b2-3-w2",
      prompt: "Write eight sentences about your work or studies. Use at least six suitable collocations or phrasal verbs from this chapter, and make their meanings clear from context.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis tepat delapan kalimat yang membentuk uraian tentang pekerjaan atau studi.",
        "Gunakan sekurang-kurangnya enam kolokasi atau phrasal verbs secara alami.",
        "Pastikan kelas kata, posisi objek pronomina, dan pasangan kata tepat.",
        "Variasikan kosakata tanpa mengubah maksud; periksa tata bahasa dan kohesi.",
      ],
    },
  ],
  "eng-b2-4": [
    {
      id: "eng-b2-4-w1",
      prompt: `Write an eight-sentence critical response to the argument below. Evaluate its claim and evidence, identify one reasoning fallacy, and give a proportionate conclusion.
"Every student needs a new indoor cycle room at the college. Some classmates said they avoid cycling in rain, so the current rack is useless for everyone. Either the college builds the room this month or it does not care about student safety. A shop sells locks, and its owner says this plan is the only sensible choice. Many students like the idea, which proves it will solve transport problems. Anyone who questions the proposal clearly wants students to arrive late. The college should spend its whole facilities budget on the room before considering any other option."`,
      rubric: writingRubric,
      reviewPoints: [
        "Tulis tepat delapan kalimat dan nyatakan klaim penulis secara adil.",
        "Nilai apakah bukti yang diberikan relevan dan cukup untuk mendukung cakupan klaim.",
        "Identifikasi satu pola penalaran yang lemah dan jelaskan alasannya, bukan hanya memberi label.",
        "Simpulkan secara proporsional dengan membedakan hal yang didukung dan yang belum terbukti.",
      ],
    },
    {
      id: "eng-b2-4-w2",
      prompt: `For each statement, write one or two sentences explaining its tone and a plausible implication. Note when context could support more than one interpretation.
1. "Oh, wonderful—another form to complete before we can begin."
2. "The room is rather warm."
3. "The proposal is ambitious, but its schedule remains unclear."`,
      rubric: writingRubric,
      reviewPoints: [
        "Beri penjelasan satu atau dua kalimat untuk masing-masing dari tiga pernyataan.",
        "Bedakan nada (sikap yang terdengar) dari makna literal dan implikasi.",
        "Tunjukkan kata atau konteks yang menjadi dasar tafsir, serta hindari klaim pasti bila tafsir alternatif mungkin.",
        "Gunakan istilah evaluatif secara tepat dan tulis penjelasan yang jelas.",
      ],
    },
  ],
};
