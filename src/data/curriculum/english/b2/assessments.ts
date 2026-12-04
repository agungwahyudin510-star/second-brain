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
  qe("eng-b2-5-q01", "Listening • Discussion signposts", "'Moving on to the next point' is a ___.", ["phrase that signals the speaker is about to finish", "short expression that gives a personal opinion", "signpost that shifts the discussion to another topic", "filler that shows the speaker is searching for a word"], 2, "Moving on to the next point menandai peralihan ke pokok bahasan lain.", ["Frasa itu mengarahkan diskusi ke topik berikutnya, bukan menandai penutupan.", "Ungkapan ini bukan opini pribadi tentang topik.", "Frasa tersebut bukan filler untuk mencari kata."]),
  qe("eng-b2-5-q02", "Listening • Signalling a conclusion", "'To sum up' signals that the speaker is ___.", ["about to give a summary or conclusion", "starting a new topic for discussion", "introducing a specific example", "asking another participant a question"], 0, "To sum up biasanya memperkenalkan rangkuman atau simpulan.", ["Frasa itu tidak memperkenalkan topik baru.", "Frasa itu bukan penanda contoh seperti for instance.", "Frasa itu sendiri bukan pertanyaan untuk peserta lain."]),
  qe("eng-b2-5-q03", "Listening • Speaker stance", "'I'm not entirely convinced' shows the speaker ___.", ["fully agrees with the proposal", "has no view about the proposal", "is very excited about the proposal", "has some doubt about the proposal"], 3, "Not entirely convinced menunjukkan keraguan atau keberatan yang belum sepenuhnya teratasi.", ["Frasa itu menyatakan keraguan, bukan persetujuan penuh.", "Pembicara memberi petunjuk sikap, jadi bukan tanpa pandangan.", "Kata-kata tersebut tidak menunjukkan antusiasme kuat."]),
  qe("eng-b2-5-q04", "Listening • Attitude and prosody", "After a disappointing event, a speaker says 'Well... it was interesting' with a long pause and falling tone. The likely attitude is ___.", ["open and genuine enthusiasm about the event", "polite lack of enthusiasm about the event", "open anger directed at the organisers", "great excitement about attending again"], 1, "Konteks mengecewakan, jeda panjang, dan nada turun membuat pujian terdengar sopan tetapi kurang antusias.", ["Konteks dan jeda melemahkan tafsir sebagai antusiasme tulus.", "Tidak ada petunjuk kemarahan terbuka terhadap penyelenggara.", "Tidak ada pernyataan bahwa pembicara sangat bersemangat untuk hadir lagi."]),
  qe("eng-b2-5-q05", "Listening • Indirect meaning", "'It's a bit warm in here.' The speaker probably wants someone to ___.", ["open a window or use a fan", "leave the room immediately", "switch off all the lights", "bring some hot drinks"], 0, "Dalam konteks ruangan hangat, ujaran itu mungkin mengisyaratkan permintaan untuk mendinginkan ruangan.", ["Tidak ada petunjuk bahwa seseorang harus meninggalkan ruangan.", "Mematikan lampu tidak berkaitan langsung dengan suhu.", "Minuman panas tidak menjawab isyarat untuk mengurangi rasa hangat."]),
  qe("eng-b2-5-q06", "Listening • Indirect requests", "'Could you pass the salt?' is mainly ___.", ["a question about someone's physical ability", "a complaint about the food's flavour", "a statement describing the salt on the table", "a polite request to pass the salt, please"], 3, "Dalam konteks makan, Could you pass the salt? lazim berfungsi sebagai permintaan sopan.", ["Dalam konteks ini, pembicara meminta tindakan, bukan menguji kemampuan.", "Kalimat itu tidak mengeluhkan rasa makanan.", "Kalimat itu meminta tindakan, bukan sekadar mendeskripsikan garam."]),
  qe("eng-b2-5-q07", "Listening • Note-taking strategy", "Which is the best way to take notes while listening?", ["write down every single word the speaker says", "write key ideas, key words, and abbreviations", "write only the numbers mentioned in the talk", "write nothing and rely entirely on memory"], 1, "Kata kunci dan singkatan membantu menangkap gagasan tanpa menyalin seluruh ujaran.", ["Menyalin setiap kata dapat membuat pendengar tertinggal dari alur.", "Angka saja tidak cukup untuk menyimpan hubungan antargagasan.", "Mengandalkan ingatan saja dapat membuat rincian penting terlupa."]),
  qe("eng-b2-5-q08", "Listening • Note-taking abbreviations", "In personal notes, 'w/' usually means ___.", ["without", "while", "with", "why"], 2, "Dalam singkatan catatan yang diminta di bab ini, w/ berarti with.", ["Without berarti tanpa dan bukan kepanjangan singkatan ini.", "While berarti sementara dan bukan arti w/ pada konteks ini.", "Why berarti mengapa dan bukan arti singkatan tersebut."]),
  qe("eng-b2-5-q09", "Listening • Accent variation", "Different English accents can vary in ___.", ["grammar rules only, with no sound differences", "spelling only, with identical spoken patterns", "topic choices only, regardless of pronunciation", "pronunciation, sounds, and rhythm across speech"], 3, "Aksen dapat berbeda dalam pengucapan, termasuk bunyi dan ritme.", ["Variasi aksen tidak terbatas pada aturan tata bahasa.", "Pilihan ejaan saja tidak menggambarkan perbedaan pengucapan.", "Pilihan topik bukan penentu utama perbedaan aksen."]),
  qe("eng-b2-5-q10", "Listening • Spoken summary", "A good spoken summary includes ___.", ["the main points expressed in your own words", "every example and detail from the full talk", "the speaker's exact wording for each sentence", "your personal story instead of the speaker's ideas"], 0, "Ringkasan menyampaikan gagasan utama secara akurat dengan kata-kata sendiri.", ["Ringkasan memilih poin penting, bukan setiap contoh dan rincian.", "Kata-kata persis merupakan transkrip, bukan ringkasan.", "Pengalaman pribadi tidak menggantikan isi yang diringkas."]),
  qe("eng-b2-6-q01", "Writing • Formal register", "Which sentence is more formal in an academic report?", ["We really can't say for sure from this small sample.", "The available sample does not permit a firm conclusion.", "Nobody really knows because the sample is kind of small.", "We don't know exactly, since the sample isn't very big."], 1, "The available sample does not permit a firm conclusion menggunakan diksi dan struktur yang lebih formal.", ["Really dan can't terdengar lebih percakapan daripada bentuk formal.", "Nobody really knows dan kind of bersifat informal.", "Don't dan isn't adalah kontraksi, sementara very big kurang formal daripada limited."]),
  qe("eng-b2-6-q02", "Writing • Thesis statements", "A thesis statement should ___.", ["list every source that will appear in the essay", "ask a question without stating the writer's position", "summarise only the conclusion at the end", "state the essay's central argument clearly"], 3, "Tesis menyatakan argumen utama yang akan dikembangkan dalam esai.", ["Daftar sumber bukan fungsi tesis.", "Pertanyaan saja tidak menyatakan posisi yang akan dibela.", "Tesis memberi arah argumen, bukan hanya merangkum bagian akhir."]),
  qe("eng-b2-6-q03", "Writing • Body paragraph structure", "In a basic argumentative essay, a body paragraph typically begins with ___.", ["a topic sentence that clearly states the point", "a long quotation with no context or explanation", "the full conclusion of the entire essay", "a complete list of references for every section"], 0, "Kalimat topik memperkenalkan point utama paragraf sebelum dukungan dan penjelasan.", ["Kutipan panjang tanpa konteks tidak menyatakan fokus paragraf dengan jelas.", "Kesimpulan esai tidak biasanya menjadi pembuka paragraf isi.", "Daftar referensi berada pada bagian tersendiri, bukan awal tiap paragraf."]),
  qe("eng-b2-6-q04", "Writing • Reporting verbs", "Which reporting verb is most neutral for simply reporting information?", ["claims", "insists", "states", "admits"], 2, "States melaporkan isi secara langsung tanpa menekankan desakan atau pengakuan.", ["Claims dapat menyiratkan bahwa pernyataan masih perlu dinilai atau dibuktikan.", "Insists menekankan desakan atau penegasan.", "Admits menyiratkan pengakuan atas sesuatu yang sebelumnya tidak diakui."]),
  qe("eng-b2-6-q05", "Writing • Academic integrity", "Which action avoids plagiarism when using another writer's idea?", ["copying a paragraph without identifying its source", "changing a few words but keeping the source hidden", "using the idea without naming the original writer", "paraphrasing the idea and acknowledging its source"], 3, "Parafrasa dengan atribusi menyampaikan kembali ide sambil mengakui pemilik gagasan.", ["Menyalin tanpa sumber tidak memberi atribusi.", "Mengganti beberapa kata tanpa sumber tetap bukan penggunaan yang berintegritas.", "Menggunakan gagasan tanpa menyebut penulis menghilangkan atribusi."]),
  qe("eng-b2-6-q06", "Writing • Cohesion", "Which linker introduces a contrasting idea?", ["Moreover", "However", "Therefore", "Similarly"], 1, "However menandai kontras dengan gagasan sebelumnya.", ["Moreover menambahkan informasi.", "Therefore menyatakan akibat atau kesimpulan.", "Similarly menunjukkan kemiripan."]),
  qe("eng-b2-6-q07", "Writing • Conclusions", "A conclusion should NOT ___.", ["introduce a new argument not supported in the essay", "restate the thesis clearly in fresh wording", "briefly summarise the main points already discussed", "end with a broader implication supported by the essay"], 0, "Kesimpulan tidak seharusnya memperkenalkan argumen baru yang belum didukung.", ["Menyatakan kembali tesis dengan kata berbeda merupakan fungsi kesimpulan.", "Rangkuman poin utama sesuai fungsi kesimpulan.", "Implikasi yang mengikuti pembahasan dapat menjadi penutup yang sesuai."]),
  qe("eng-b2-6-q08", "Writing • Subject-verb agreement", "The number of applicants ___ increased.", ["have", "are", "has", "were"], 2, "Subjek inti number berbentuk tunggal sehingga menggunakan has.", ["Have memerlukan subjek jamak.", "Are tidak membentuk present perfect dan tidak cocok dengan subjek tunggal.", "Were adalah bentuk lampau jamak dan tidak cocok dengan struktur kalimat."]),
  qe("eng-b2-6-q09", "Writing • Formal email closing", "In the British convention used here, which closing is conventionally paired with 'Dear Sir or Madam'?", ["Cheers", "Yours faithfully", "See ya", "Later"], 1, "Yours faithfully lazim dipasangkan dengan Dear Sir or Madam dalam konvensi British yang menjadi acuan soal ini; konvensi regional lain dapat berbeda [PERLU VERIFIKASI].", ["Cheers lebih santai daripada penutup surat formal dalam konvensi ini.", "See ya bersifat sangat informal.", "Later tidak sesuai sebagai penutup formal dalam konvensi ini."]),
  qe("eng-b2-6-q10", "Writing • Revising", "The main purpose of revising an essay is to ___.", ["correct spelling errors and nothing else", "make the essay much longer than required", "replace the topic without improving the argument", "improve the argument, organisation, and clarity"], 3, "Revisi menilai serta memperbaiki isi, susunan, dan kejelasan, bukan sekadar kesalahan permukaan.", ["Ejaan termasuk proofreading dan bukan satu-satunya tujuan revisi.", "Memperpanjang tulisan bukan tujuan jika tidak menambah mutu.", "Mengganti topik tanpa memperbaiki argumen bukan tujuan revisi yang dimaksud."]),
  qe("eng-b2-7-q01", "Presentation • Opening", "Which phrase is a typical way to open a presentation?", ["I'd like to begin by outlining today's main agenda.", "In conclusion, I will close the session and say goodbye.", "The final slide presents results and outlines next steps.", "That is all I wanted to say during today's session."], 0, "Ungkapan itu memberi sapaan atau arah awal dengan menyatakan agenda yang akan dibahas.", ["In conclusion menandai penutup, bukan pembuka.", "The final slide refers to closing material rather than an opening.", "That is all I wanted to say menandai akhir pembicaraan."]),
  qe("eng-b2-7-q02", "Presentation • Signposting", "'Turning to the next issue' is used to ___.", ["bring the current talk to a clear close", "apologise for a problem or misunderstanding", "give one example to support the main point", "move to a new section of the discussion"], 3, "Turning to menandai peralihan ke isu atau bagian berikutnya.", ["Ungkapan itu mengalihkan topik, bukan menutup seluruh presentasi.", "Frasa tersebut tidak menyampaikan permintaan maaf.", "Frasa itu bukan penanda khusus untuk memberi contoh."]),
  qe("eng-b2-7-q03", "Presentation • Restatement", "'In other words' is used to ___.", ["introduce a contrast with the previous idea", "restate an idea in clearer, simpler language", "introduce an unrelated topic for discussion", "show a result that follows from the first point"], 1, "In other words memperkenalkan restatement yang menjelaskan gagasan sebelumnya dengan kata lain.", ["Kontras biasanya ditandai dengan however atau ungkapan sejenis.", "Frasa tersebut menghubungkan makna, bukan memperkenalkan topik yang tidak terkait.", "Akibat memerlukan hubungan hasil, bukan parafrasa."]),
  qe("eng-b2-7-q04", "Presentation • Analogy", "'Think of it as a filter.' The speaker is using ___.", ["a statistic", "a quotation", "an analogy", "a command"], 2, "Think of it as membandingkan konsep dengan filter untuk membantu audiens membayangkannya.", ["Kalimat tidak menyajikan angka atau statistik.", "Tidak ada kata-kata yang diatribusikan kepada sumber lain.", "Kalimat membandingkan, bukan memerintah."]),
  qe("eng-b2-7-q05", "Persuasion • Rhetorical devices", "Which named technique groups a short series for emphasis?", ["a rhetorical question", "understatement", "repetition of one word", "the rule of three"], 3, "Rule of three mengelompokkan tiga unsur sejajar untuk memberi irama atau penekanan.", ["Rhetorical question adalah pertanyaan yang terutama mengarahkan perhatian.", "Understatement mengecilkan atau melembutkan suatu penilaian.", "Pengulangan satu kata berbeda dari pengelompokan tiga unsur."]),
  qe("eng-b2-7-q06", "Persuasion • Rhetorical questions", "'Isn't it time we acted?' is ___.", ["a rhetorical question used to invite reflection", "a genuine request for detailed factual information", "a polite refusal of a suggested action", "a summary statement of the main findings"], 0, "Dalam konteks persuasi, pertanyaan itu mengajak audiens mempertimbangkan tindakan dan tidak terutama meminta informasi.", ["Ini bukan permintaan informasi faktual yang menunggu jawaban tertentu.", "Kalimat tidak menolak suatu saran.", "Kalimat tidak merangkum temuan yang sudah dibahas."]),
  qe("eng-b2-7-q07", "Discussion • Polite challenge", "Which phrase politely challenges a point?", ["That is complete nonsense to me, so I reject it.", "You are wrong about this point once again.", "I see what you mean, but I'd question that.", "Please stop talking about this issue and move on."], 2, "Ungkapan itu mengakui pemahaman lalu menyampaikan keraguan terhadap poin secara sopan.", ["Nonsense merendahkan gagasan tanpa memberi alasan.", "You are wrong menyerang langsung dan tidak menjelaskan keberatan.", "Please stop talking menghentikan giliran, bukan menantang alasan dengan santun."]),
  qe("eng-b2-7-q08", "Discussion • Partial agreement", "'That's a fair point, but...' shows the speaker ___.", ["rejects the whole point without considering its reasons", "partly agrees with the idea, then raises a concern", "changes to a different subject instead of responding", "ends the discussion without further comment"], 1, "Frasa itu mengakui sebagian nilai argumen lalu memperkenalkan batas atau perbedaan pendapat.", ["Fair point mengakui sebagian nilai gagasan, sehingga penolakan total tidak sesuai.", "Frasa tersebut masih menanggapi topik yang sama, bukan berpindah topik.", "But biasanya membuka tanggapan, bukan menutup diskusi tanpa komentar."]),
  qe("eng-b2-7-q09", "Meetings • Q&A", "Which phrase creates a brief pause before answering an audience member?", ["That's an interesting question; let me think for a moment.", "I refuse to answer any more questions during this session.", "Next question, please, right away; I have no time to wait.", "You should have asked that before today's session began."], 0, "Frasa tersebut secara jujur meminta jeda singkat sebelum menjawab.", ["Pernyataan ini menolak pertanyaan, bukan mengambil waktu untuk berpikir.", "Jawaban ini meminta pertanyaan berikutnya tanpa jeda untuk berpikir.", "Kalimat ini menyalahkan penanya dan tidak memberi waktu berpikir."]),
  qe("eng-b2-7-q10", "Meetings • Follow-up", "The chair says, 'Let's circle back to this at our next meeting.' This means ___.", ["forget the issue and never discuss it again", "vote on the issue before the meeting ends", "cancel the meeting and send no follow-up", "return to the topic in a later discussion"], 3, "Circle back berarti kembali membahas topik itu pada waktu berikutnya.", ["Ungkapan itu menunda pembahasan, bukan melupakannya selamanya.", "Frasa tersebut tidak meminta pemungutan suara saat ini.", "Circle back tidak membatalkan rapat."]),
  qe("eng-b2-8-q01", "Applied English • Hedging", "Which sentence best expresses a hedged academic claim?", ["This proves that remote work is better in every situation.", "Remote work is always more productive for every worker in every role.", "The evidence suggests that remote work may improve productivity.", "Everyone knows that remote work works well for all teams."], 2, "Suggests dan may membatasi kepastian klaim sesuai bukti yang belum tentu berlaku universal.", ["Proves menyatakan kepastian yang tidak ditunjukkan dalam opsi.", "Always dan every worker membuat generalisasi mutlak.", "Everyone knows tidak memberi bukti dan menyatakan klaim luas."]),
  qe("eng-b2-8-q02", "Applied English • Rebuttal", "A rebuttal in an argumentative essay ___.", ["repeats your thesis without answering the opposing view", "answers an opposing view with clear, relevant reasons", "lists sources without explaining their relevance", "introduces the conclusion before discussing the argument"], 1, "Rebuttal menjawab keberatan dengan alasan yang relevan terhadap posisi penulis.", ["Mengulang tesis tidak menanggapi keberatan.", "Daftar sumber tanpa penjelasan tidak menjawab pandangan lawan.", "Kesimpulan bukan pengganti tanggapan terhadap keberatan."]),
  qe("eng-b2-8-q03", "Applied English • Mixed conditionals", "If the committee had listened, the problem ___ now.", ["would not have existed", "will not exist", "did not exist", "would not exist"], 3, "Kondisi lampau dengan hasil hipotetis yang berlaku kini memakai would + bentuk dasar: would not exist.", ["Would not have existed menempatkan hasil di masa lampau, tidak cocok dengan now.", "Will not exist menyatakan prediksi masa depan, bukan hasil hipotetis kini.", "Did not exist menyatakan fakta lampau, bukan hasil mixed conditional."]),
  qe("eng-b2-8-q04", "Applied English • Future perfect passive", "To express a completed result before a future deadline, choose: The proposal ___ by the board before month-end.", ["will have been fully approved", "will have approved at the meeting", "is currently being approve", "had approving the revised plan"], 0, "Future perfect passive memakai will have been + past participle untuk hasil yang selesai sebelum batas waktu mendatang.", ["Will have approved at the meeting memakai bentuk aktif dan tidak membentuk pasif dengan by the board.", "Being harus diikuti past participle approved, bukan approve; bentuk ini juga tidak menyatakan hasil yang selesai pada tenggat.", "Had approving bukan bentuk gramatikal untuk struktur pasif ini."]),
  qe("eng-b2-8-q05", "Applied English • Phrasal verbs", "Which phrasal verb means 'investigate'?", ["put off", "turn down", "look into", "give up"], 2, "Look into berarti menyelidiki atau memeriksa suatu persoalan.", ["Put off berarti menunda.", "Turn down berarti menolak.", "Give up berarti berhenti mencoba atau menyerah."]),
  qe("eng-b2-8-q06", "Applied English • Collocations", "The study ___ a significant effect on sleep.", ["made", "did", "took", "had"], 3, "Have an effect adalah kolokasi yang tepat untuk menyatakan adanya pengaruh.", ["Make a significant effect bukan pasangan kata yang tepat dalam kalimat ini.", "Do an effect tidak menjadi kolokasi untuk makna ini.", "Take an effect tidak digunakan dengan struktur ini."]),
  qe("eng-b2-8-q07", "Applied English • Evaluating sources", "A writer says 'Studies show...' without naming any study. What should a critical reader do?", ["ask for the source that supports the stated claim", "accept the claim without checking who produced it", "ignore the whole text and refuse to consider its claim", "assume the statement is false without examining support"], 0, "Pembaca kritis meminta sumber agar metode dan relevansi dukungan dapat diperiksa.", ["Menerima klaim tanpa mengetahui sumber tidak mengevaluasi dukungannya.", "Mengabaikan seluruh teks tidak menilai bukti yang tersedia.", "Ketiadaan sumber yang disebut perlu klarifikasi, bukan asumsi otomatis bahwa klaim salah."]),
  qe("eng-b2-8-q08", "Applied English • Tone and implication", "'Naturally, the committee ignored the report again.' The tone is most likely ___.", ["admiring", "ironic or critical", "neutral", "enthusiastic"], 1, "Naturally dan again memberi isyarat sikap kritis atau ironi terhadap pengabaian berulang.", ["Kalimat tidak menunjukkan kekaguman.", "Naturally dan ignored again mengandung evaluasi, bukan nada netral.", "Tidak ada petunjuk antusiasme."]),
  qe("eng-b2-8-q09", "Applied English • Formal register", "Which is the most formal way to say 'The boss turned down our idea'?", ["The manager said no thanks to our idea.", "The boss did not like our idea very much.", "Our idea got shot down by the boss.", "Our proposal was declined by the manager."], 3, "Declined our proposal menggunakan pilihan kata yang lebih formal daripada ungkapan percakapan pada opsi lain.", ["Said no thanks bersifat percakapan.", "Did not like our idea sangat umum dan informal.", "Got shot down adalah ungkapan informal."]),
  qe("eng-b2-8-q10", "Applied English • Implication", "After a long pause, a guest is asked for a recommendation and says, 'Well, it's not the worst restaurant I've been to.' The speaker implies it is ___.", ["excellent", "terrible", "only mediocre", "brand new"], 2, "Jeda dan konteks permintaan rekomendasi membuat not the worst terdengar sebagai pujian terbatas, bukan dukungan antusias.", ["Excellent lebih positif daripada pujian terbatas yang disampaikan.", "Terrible tidak tersirat sebagai penilaian paling mungkin dari frasa tersebut.", "Kalimat tidak memberi informasi tentang usia restoran."]),
];

export const ENGLISH_B2_V2_QUIZZES: Record<string, AssessmentQuestion[]> = {
  "eng-b2-1": b2Questions.slice(0, 10),
  "eng-b2-2": b2Questions.slice(10, 20),
  "eng-b2-3": b2Questions.slice(20, 30),
  "eng-b2-4": b2Questions.slice(30, 40),
  "eng-b2-5": b2Questions.slice(40, 50),
  "eng-b2-6": b2Questions.slice(50, 60),
  "eng-b2-7": b2Questions.slice(60, 70),
  "eng-b2-8": b2Questions.slice(70, 80),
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
  "eng-b2-5": [
    {
      id: "eng-b2-5-w1",
      prompt: `Read this original 120–150-word discussion transcript. Take brief notes, then write a five- or six-sentence summary in your own words.

Chair: We need to decide whether to test later opening hours at the learning centre. Some evening learners say they cannot arrive before work ends, but we have not collected feedback from everyone. The front desk team is concerned about staffing and would need a clear rota. One option is to open one evening each week for a short trial. During the trial, staff could note attendance, record any delays, and invite visitors to give brief feedback. We should not assume that one busy evening proves the plan will work all year. The building manager also wants to check transport arrangements before a date is chosen. If the trial is practical, the committee can review the notes and decide whether to extend it. For now, the group agrees to prepare a cost outline and ask staff about availability before making a final decision.`,
      rubric: writingRubric,
      reviewPoints: [
        "Buat catatan singkat tentang usulan, keberatan, langkah uji coba, dan keputusan sementara.",
        "Tulis ringkasan lima atau enam kalimat dengan kata sendiri tanpa menambah fakta.",
        "Pertahankan batasan bahwa satu malam tidak membuktikan kelayakan sepanjang tahun.",
        "Susun gagasan secara runtut dan bedakan usulan uji coba dari keputusan final.",
      ],
    },
    {
      id: "eng-b2-5-w2",
      prompt: `For each indirect utterance below, write one or two sentences explaining its literal meaning and one plausible implied meaning. Note that context may allow other interpretations.
1. "It's a bit warm in here."
2. "Would you mind sending the notes when you have a moment?"
3. "I'm afraid I already have another commitment that evening."`,
      rubric: writingRubric,
      reviewPoints: [
        "Jelaskan arti literal dan satu kemungkinan makna tersirat untuk ketiga ujaran.",
        "Gunakan konteks ujaran dan jangan menyatakan implikasi sebagai kepastian.",
        "Bedakan permintaan tidak langsung dari pertanyaan literal bila sesuai.",
        "Tulis satu atau dua kalimat yang jelas untuk setiap ujaran.",
      ],
    },
  ],
  "eng-b2-6": [
    {
      id: "eng-b2-6-w1",
      prompt: `Write one academic paragraph of 120–150 words about whether a community centre should offer one evening study session each week. Include a clear thesis or topic sentence, original illustrative evidence (do not present it as real data), an explanation connecting the evidence to the claim, and a linking sentence. Use an appropriately cautious tone.`,
      rubric: writingRubric,
      reviewPoints: [
        "Tulis satu paragraf akademik sepanjang 120–150 kata dengan tesis atau kalimat topik yang jelas.",
        "Gunakan bukti ilustratif karangan sendiri dan tandai sebagai contoh, bukan data nyata.",
        "Jelaskan hubungan bukti dengan klaim dan pertahankan tingkat kepastian yang proporsional.",
        "Akhiri dengan tautan ke argumen utama atau gagasan paragraf berikutnya.",
      ],
    },
    {
      id: "eng-b2-6-w2",
      prompt: "Write an eight- to ten-sentence formal email or short report for a reader you do not know. State the purpose early, use an appropriate professional register, include any relevant action or deadline, and choose a suitable formal closing.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis delapan sampai sepuluh kalimat untuk pembaca yang tidak dikenal.",
        "Nyatakan tujuan dan tindakan atau tenggat yang relevan secara jelas.",
        "Gunakan register profesional yang konsisten dan hindari ungkapan terlalu santai.",
        "Pilih sapaan serta penutup formal yang sesuai dengan konvensi atau panduan penerima.",
      ],
    },
  ],
  "eng-b2-7": [
    {
      id: "eng-b2-7-w1",
      prompt: "For the topic “Should a community centre test one evening study session?”, write a five-point presentation plan followed by an opening and clear signposting. Keep the whole response to 120–150 words. Make the purpose, agenda, transitions, and intended conclusion clear.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis 120–150 kata dan berikan tepat lima poin dalam rencana.",
        "Nyatakan hook atau pembuka yang relevan, tujuan, dan agenda presentasi.",
        "Gunakan signposting untuk menunjukkan transisi antarbagian dan penutup yang akan dicapai.",
        "Pastikan isi tetap berfokus pada topik dan tidak mengarang data atau hasil nyata.",
      ],
    },
    {
      id: "eng-b2-7-w2",
      prompt: "Write a ten-line dialogue for a discussion about whether a community centre should test one evening study session. Include a polite challenge, partial agreement, and a line that builds on the other speaker's idea. Keep the disagreement focused on reasons, not people.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis tepat sepuluh baris dialog yang saling menanggapi.",
        "Sertakan tantangan sopan dan pengakuan sebagian terhadap poin lawan bicara.",
        "Bangun satu gagasan peserta lain dengan alasan atau langkah lanjutan yang relevan.",
        "Jaga nada profesional dan bedakan kritik terhadap argumen dari serangan pribadi.",
      ],
    },
  ],
  "eng-b2-8": [
    {
      id: "eng-b2-8-w1",
      prompt: "Write a 250–300-word argumentative essay on whether a community centre should test one evening study session. Include a clear thesis, original illustrative evidence labelled as an example (not real data), a fair counterargument, a reasoned rebuttal, cohesive paragraphs, and a conclusion.",
      rubric: writingRubric,
      reviewPoints: [
        "Tulis esai 250–300 kata dengan tesis yang menjawab pertanyaan.",
        "Gunakan bukti ilustratif karangan sendiri dan jangan menyajikannya sebagai data nyata.",
        "Sajikan counterargument secara adil lalu jawab melalui rebuttal beralasan.",
        "Periksa kohesi, atribusi bila memakai sumber, batas klaim, dan kesimpulan yang mengikuti argumen.",
      ],
    },
    {
      id: "eng-b2-8-w2",
      prompt: "Prepare an outline for a three-minute talk on your capstone topic. Present the outline as points, add five complete opening sentences that state the hook, purpose, and agenda, and write one response to an anticipated objection.",
      rubric: writingRubric,
      reviewPoints: [
        "Susun outline berupa poin yang dapat disampaikan dalam talk tiga menit.",
        "Tulis tepat lima kalimat pembuka yang mencakup hook, tujuan, dan agenda.",
        "Sertakan satu jawaban terhadap keberatan yang diantisipasi dengan alasan dan batas klaim.",
        "Pastikan struktur, signposting, dan simpulan mendukung tesis capstone.",
      ],
    },
  ],
};
