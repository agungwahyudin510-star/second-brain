import type { CurriculumModule } from "@/lib/types";

export const ENGLISH_B2_BAB_02: CurriculumModule = {
  id: "eng-b2-2",
  title: "B2 • Bab 2: Advanced Grammar",
  summary: "Menggunakan pasif, pola reporting verbs, conditional dan wish, modal deduction, serta relative clauses untuk menyampaikan informasi kompleks dengan fokus dan tingkat kepastian yang tepat.",
  lessons: [
    {
      id: "eng-b2-2-1",
      title: "Passive Voice",
      minutes: 32,
      speechText: "The original design was created by a local architect. It is believed that the building will be restored, and the work is expected to begin next year.",
      listening: {
        question: "Who created the original design?",
        options: ["A local architect.", "The restoration committee.", "The building's current owner."],
        answer: 0,
        explanation: "The passive sentence identifies a local architect as the agent.",
      },
      content: `# Passive Voice

**Tujuan:** membentuk passive voice pada berbagai tense, memilih apakah by-agent perlu disebutkan, dan menggunakan konstruksi impersonal untuk melaporkan klaim atau informasi.

Kalimat aktif menempatkan pelaku sebagai subjek: “The committee approved the proposal.” Kalimat pasif memindahkan objek atau penerima tindakan ke posisi subjek: “The proposal was approved.” Bentuk dasar pasif ialah **be + past participle**; tense dan agreement ditandai pada **be**, bukan pada participle. Gunakan pasif ketika pelaku tidak diketahui, tidak penting, sudah jelas, atau ketika topik teks adalah benda, proses, atau hasil. Gaya formal dan laporan sering memulai kalimat dengan hal yang dibahas, tetapi pasif tidak otomatis lebih formal atau lebih baik.

Pertahankan tense saat mengubah aktif menjadi pasif. Present simple: “They inspect every bridge” menjadi “Every bridge is inspected.” Past simple: “The team released the report” menjadi “The report was released.” Present perfect: “They have repaired the road” menjadi “The road has been repaired.” Future: “They will announce the result” menjadi “The result will be announced.” Untuk continuous, gunakan **be + being + past participle**: “They are renovating the hall” menjadi “The hall is being renovated.” Untuk modal, gunakan **modal + be + past participle**: “They must protect the data” menjadi “The data must be protected.” Bentuk pasif perfect continuous secara tata bahasa mungkin, tetapi sering berat; penulis biasanya memilih susunan aktif atau merumuskan ulang.

Pelaku dapat diperkenalkan dengan **by** jika informasi itu relevan, baru, atau penting: “The portrait was painted by Amara.” Jika pelaku generik seperti **someone**, **people**, atau **they** tidak menambah informasi, hilangkan: “My wallet was stolen.” Jangan menambahkan **by** untuk alat; gunakan **with** dalam contoh seperti “The lock was opened with a key.” Beberapa verba memerlukan preposisi yang tetap ikut dalam pasif: “The proposal was agreed on” atau “The child was looked after.” Periksa apakah verba transitif—verba yang memiliki objek—karena verba intransitif biasanya tidak dapat dipasifkan tanpa mengubah konstruksi.

Dua bentuk impersonal berguna ketika sumber klaim tidak spesifik. **It + passive reporting verb + that-clause**: “It is said that the painting is authentic.” Bentuk alternatif memindahkan subjek klausa: “The painting is said to be authentic.” Jika klaim merujuk ke kejadian lampau sebelum pelaporan, gunakan perfect infinitive: “The painting is believed to have been stolen.” Untuk keadaan yang berlangsung pada waktu pelaporan, gunakan infinitive biasa: “The director is expected to arrive.” Bentuk ini melaporkan penilaian atau kabar; bukan bukti bahwa pernyataan itu pasti benar.

Saat merevisi, tanyakan apa yang perlu menjadi topik kalimat dan apakah pembaca perlu tahu pelakunya. Pasif dapat mengaburkan tanggung jawab jika pelaku justru penting: “Mistakes were made” tidak menyebut siapa yang membuat kesalahan. Dalam teks prosedur, pasif dapat membantu memusatkan perhatian pada langkah, tetapi gunakan kalimat aktif jika pelaku perlu melakukan tindakan dengan jelas. Pastikan participle benar, **be** sesuai tense/subjek, dan jangan memasukkan objek pasif jika verba asal tidak memilikinya.

| English | Arti | Kapan dipakai |
|---|---|---|
| The report was published yesterday. | Laporan itu diterbitkan kemarin. | Pelaku tidak menjadi fokus |
| The bridge is being repaired. | Jembatan sedang diperbaiki. | Proses pasif sedang berlangsung |
| The data have been checked. | Data telah diperiksa. | Hasil yang relevan sekarang |
| The rule must be followed. | Aturan itu harus diikuti. | Modal dalam bentuk pasif |
| He is said to live abroad. | Dia dikatakan tinggal di luar negeri. | Pelaporan impersonal |

**Dialog:**
Nadia: Has the exhibition catalogue been printed?
Leo: Yes, it was delivered this morning.
Nadia: Who designed the cover?
Leo: It was created by a local illustrator.
Nadia: Are the captions being checked too?
Leo: They are being reviewed by the curators now.
Nadia: I heard the opening might be delayed.
Leo: It is expected to begin at six, but the schedule could change.
Nadia: Has the final time been confirmed?
Leo: The organisers say it will be confirmed by noon.

[[visual:eng-b2-2-passive]]

**Key phrases:**
- It is believed that...
- The report was published by...
- The issue is being investigated.
- It has been confirmed that...
- The rules must be followed.
- She is thought to have...
- No date has been announced.

**Nuansa:** “They say the bridge is unsafe” menonjolkan sumber yang tidak spesifik sebagai subjek **they**. “The bridge is said to be unsafe” memusatkan perhatian pada bridge dan terdengar lebih impersonal/formal. Kedua bentuk melaporkan klaim; tidak satu pun dengan sendirinya menjamin kebenarannya.

**Kesalahan umum:** menempatkan tense pada participle (“was wrote”), menghilangkan **be**, atau memakai pasif pada verba tanpa objek. Jangan menambahkan by-agent jika tidak membantu pembaca. Untuk reporting passive tentang peristiwa yang lebih dahulu, gunakan **to have + past participle**, bukan infinitive biasa.

**Latihan singkat + jawaban:**
1. Ubah: “The council opened the library in 1998.” **Jawaban: The library was opened by the council in 1998.**
2. Lengkapi: “The new system ___ (install) at the moment.” **Jawaban: is being installed.**
3. Ubah secara impersonal: “People believe that she is an expert.” **Jawaban: She is believed to be an expert.**`,
    },
    {
      id: "eng-b2-2-2",
      title: "Reported Speech and Reporting Verbs",
      minutes: 32,
      speechText: "The manager admitted making a mistake, but she promised to correct it. She also warned us not to publish the figures before they were checked.",
      listening: {
        question: "What did the manager promise to do?",
        options: ["Correct the mistake.", "Publish the figures immediately.", "Warn the other managers."],
        answer: 0,
        explanation: "Promise is followed by a to-infinitive: promised to correct it.",
      },
      content: `# Reported Speech and Reporting Verbs

**Tujuan:** melaporkan ucapan dengan pola reporting verbs yang tepat, menyesuaikan waktu dan sudut pandang secara akurat, serta mengenali kapan backshift tidak diperlukan.

Reported speech menyampaikan isi ucapan tanpa mengutip kata demi kata. Setelah reporting verb lampau seperti **said**, tense sering bergeser ke bentuk lampau jika sudut pandang pelapor juga berada di masa lampau: “I am busy” menjadi “She said she was busy.” Kata ganti, keterangan waktu, dan tempat dapat berubah sesuai konteks, misalnya **today** menjadi **that day**. Pergeseran ini disebut **backshift**, tetapi bukan perubahan mekanis yang wajib untuk setiap ucapan. Jika informasi masih benar atau situasinya belum berubah, present dapat dipertahankan: “The lecturer said that water boils at 100°C.”

Pilih reporting verb berdasarkan fungsi dan pola gramatikalnya. **Say** umumnya diikuti klausa atau **that-clause** (“He said that he was ready”); **tell** memerlukan objek orang (“He told me that he was ready”). Hindari “said me”; gunakan “said to me” atau “told me.” Banyak verba memiliki pola pelengkap khusus. **Suggest, admit, dan deny** lazim diikuti gerund: “She suggested taking a taxi,” “He admitted breaking the vase,” “They denied copying the answers.” Suggest juga dapat diikuti **that + subject + base verb** dalam bentuk subjunctive, atau should pada sejumlah variasi: “She suggested that we take a taxi.”

**Promise, offer, dan refuse** diikuti to-infinitive: “He promised to return,” “I offered to carry the box,” “They refused to comment.” **Advise** dan **warn** lazimnya menyertakan objek sebelum infinitive: “She advised us to leave early,” “They warned visitors not to touch the display.” Perbedaan objek penting: “He advised to wait” tidak mengikuti pola umum ketika maksudnya memberi saran kepada seseorang; katakan “He advised me to wait” atau “He advised waiting.” Reporting verb lain memiliki pola sendiri, jadi jangan menebak berdasarkan terjemahan. **Accuse someone of doing**, **apologise for doing**, dan **insist on doing** mempertahankan preposisi diikuti gerund.

Backshift bergantung pada hubungan waktu dan perspektif. Jika pelaporan terjadi segera dan isi masih benar, penutur dapat mempertahankan present: “Mina says she needs help.” Jika pelapor berbicara setelah ucapan dan memandangnya dari masa lampau, bentuk lampau umum: “Mina said she needed help.” Modal **would, could, should, might**, dan **ought to** sering tidak berubah karena sudah berbentuk lampau atau tidak mempunyai bentuk backshift biasa. Keterangan waktu berubah hanya jika titik acuannya berubah: **tomorrow** dapat tetap tomorrow jika masih hari yang sama, atau menjadi **the following day** ketika dilaporkan nanti.

Saat melaporkan pertanyaan, gunakan urutan klausa pernyataan, bukan inversi pertanyaan langsung: “Where are you going?” menjadi “She asked where I was going.” Pertanyaan ya/tidak memakai **if** atau **whether**: “Are you ready?” menjadi “He asked if I was ready.” Untuk perintah, gunakan reporting verb dan pola yang sesuai, misalnya **tell/ask + object + to-infinitive**: “Please wait” menjadi “She asked us to wait.” Pilih verb yang menyampaikan sikap pembicara dengan tepat; **admit** menunjukkan pengakuan, sedangkan **claim** menandai pernyataan yang belum tentu diverifikasi.

| English | Arti | Kapan dipakai |
|---|---|---|
| She admitted making an error. | Dia mengakui telah membuat kesalahan. | Admit + gerund |
| He promised to call. | Dia berjanji akan menelepon. | Promise + to-infinitive |
| They warned us not to enter. | Mereka memperingatkan kami agar tidak masuk. | Warn + object + infinitive |
| I suggested that we wait. | Saya menyarankan agar kita menunggu. | Suggest + that-clause |
| She asked whether I was free. | Dia bertanya apakah saya senggang. | Reported yes/no question |

**Dialog:**
Fahmi: What did the director say about the schedule?
Rosa: She said the first session would start at nine.
Fahmi: Did she mention the delay?
Rosa: Yes. She admitted making a mistake in the timetable.
Fahmi: What did the staff suggest?
Rosa: They suggested moving the break to eleven.
Fahmi: Did the director agree?
Rosa: She promised to discuss it and offered to send an update.
Fahmi: Did she warn anyone about the room?
Rosa: She warned us not to use the west entrance.

[[visual:eng-b2-2-reporting]]

**Key phrases:**
- She admitted doing...
- He denied having...
- They promised to...
- I advised her to...
- We were warned not to...
- She suggested that we...
- He asked whether...

**Nuansa:** “He stopped talking” berarti ia menghentikan kegiatan berbicara. “He stopped to talk” berarti ia berhenti melakukan kegiatan lain agar dapat berbicara. Pola gerund dan infinitive dapat mengubah makna, bukan hanya bentuk. Khusus reporting verbs, **suggest doing** tidak sama polanya dengan **promise to do**.

**Kesalahan umum:** menulis “suggested to go”, “promised going”, atau “told that” tanpa objek orang. Ingat pola utama: suggest/admit/deny + gerund; promise/offer/refuse + infinitive; advise/warn + object + infinitive. Jangan mengubah fakta umum menjadi past jika masih berlaku tanpa alasan konteks.

**Latihan singkat + jawaban:**
1. Lengkapi: “She denied ___ (take) the document.” **Jawaban: taking.**
2. Laporkan: “Please do not share the password.” **Jawaban contoh: He warned us not to share the password.**
3. Ubah: “We should leave early,” he said. **Jawaban contoh: He suggested that we leave early.**`,
    },
    {
      id: "eng-b2-2-3",
      title: "Conditionals, Wishes, and Regrets",
      minutes: 32,
      speechText: "If I had accepted the offer, I would be living abroad now. I wish I had asked more questions before making that decision.",
      listening: {
        question: "What does the speaker regret?",
        options: ["Not asking more questions before deciding.", "Accepting an offer to live abroad.", "Moving back home last year."],
        answer: 0,
        explanation: "Wish + past perfect expresses regret about an earlier action.",
      },
      content: `# Conditionals, Wishes, and Regrets

**Tujuan:** membentuk third dan mixed conditional, menyatakan penyesalan dengan wish/if only, serta membatasi syarat menggunakan unless, provided that, dan as long as.

**Third conditional** membayangkan hasil masa lalu yang berbeda dari kenyataan atau kemungkinan yang tidak terjadi. Pola umum: **if + past perfect, would have + past participle**: “If I had left earlier, I would have caught the train.” Pembicara tidak meninggalkan lebih awal dan tidak naik kereta itu. Klausa if dapat berada di akhir; gunakan koma jika klausa if berada di awal. Dalam klausa hasil, **could have** dapat menekankan kemampuan atau kemungkinan, sementara **might have** menandai hasil yang lebih tidak pasti. Jangan memakai would pada kedua klausa dalam pola standar.

**Mixed conditional** menghubungkan waktu kondisi dan waktu hasil yang berbeda. Kondisi lampau dengan hasil kini: **if + past perfect, would + base verb**—“If I had taken that course, I would have a better job now.” Kondisi umum atau kini dengan hasil lampau juga mungkin: **if + past simple, would have + past participle**—“If I were more organised, I wouldn't have missed the deadline yesterday.” Pilih bentuk berdasarkan garis waktu yang dimaksud, bukan karena setiap kalimat hipotetis harus mengikuti satu pola. **Were** dapat dipakai untuk semua subjek dalam kondisi imajiner formal, khususnya “If I were you.”

Untuk penyesalan tentang masa lampau, gunakan **wish/if only + past perfect**: “I wish I had kept a copy.” Maknanya berlawanan dengan fakta lampau—saya tidak menyimpan salinan. Untuk keadaan kini yang ingin berbeda, gunakan **wish + past simple**: “I wish I knew the answer.” Bentuk lampau di sini menyatakan jarak atau ketidaknyataan, bukan waktu lampau. Untuk keluhan tentang tindakan yang berulang atau ingin orang lain berubah, **wish + would** dapat digunakan: “I wish the neighbours would turn the music down.” Bentuk ini dapat terdengar seperti frustrasi dan umumnya tidak dipakai untuk mengharapkan perubahan pada diri sendiri (“I wish I would…” biasanya tidak alami dalam makna ini).

**If only** menyampaikan gagasan wish dengan penekanan emosional lebih kuat: “If only we had booked earlier!” **Unless** umumnya berarti **if not**: “Unless you hurry, you'll miss the bus” sama maknanya dengan “If you don't hurry...” Jangan gunakan not lagi jika sudah memakai unless dalam klausa yang sama, kecuali struktur khusus menuntutnya. **Provided that** dan **as long as** berarti “dengan syarat bahwa” dan memperkenalkan kondisi yang harus dipenuhi: “You can borrow the equipment as long as you return it by Friday.” Keduanya sering terdengar lebih eksplisit daripada if; **provided that** cenderung lebih formal.

Modal pada hasil dapat mengubah tingkat kepastian: “If they had checked the figures, they might have noticed the error.” Ini menyatakan kemungkinan, bukan kepastian. Sebaliknya, “would have noticed” menyatakan hasil hipotetis yang lebih tegas. Konteks tetap penting karena kalimat kontrafaktual tidak selalu menunjukkan penyesalan; bisa dipakai untuk analisis sebab-akibat. Hindari menganggap bentuk past perfect sebagai bukti kejadian benar-benar terjadi—ia menandai jarak hipotetis dalam konstruksi ini.

| English | Arti | Kapan dipakai |
|---|---|---|
| If I had known, I would have called. | Seandainya saya tahu, saya tentu sudah menelepon. | Kondisi dan hasil lampau |
| If she had applied, she would work here now. | Seandainya dia melamar, sekarang dia bekerja di sini. | Kondisi lampau, hasil kini |
| I wish I had listened. | Saya berharap dulu saya mendengarkan. | Penyesalan masa lampau |
| If only we had more time. | Andai saja kita punya lebih banyak waktu. | Keadaan kini yang diharapkan berbeda |
| You may join provided that you register. | Kamu boleh ikut asalkan mendaftar. | Syarat yang harus dipenuhi |

**Dialog:**
Nina: Do you ever think about the job you turned down?
Bima: Sometimes. If I had accepted it, I might be living overseas now.
Nina: Would you have enjoyed that?
Bima: I don't know. I wish I had asked about the working hours.
Nina: If only they had explained the schedule clearly.
Bima: True, but I could have requested more details myself.
Nina: Would you make the same choice now?
Bima: I would, unless the role offered a better balance.
Nina: You can still apply next year, provided that a position opens.
Bima: Yes, as long as I prepare carefully this time.

[[visual:eng-b2-2-conditionals]]

**Key phrases:**
- If I had known...
- I would have...
- I wish I had...
- If only we could...
- Unless something changes...
- Provided that...
- As long as...

**Nuansa:** “I wish I had saved more” menyesali tindakan lampau yang tidak dilakukan. “I wish I saved more” biasanya tidak dipakai untuk penyesalan spesifik itu; past simple lebih lazim untuk keadaan kini yang diinginkan berbeda, seperti “I wish I saved more each month” sebagai harapan mengenai kebiasaan sekarang. Untuk peristiwa selesai lampau, pilih past perfect.

**Kesalahan umum:** memakai “If I would have known” dalam klausa if, menulis “unless you don't hurry” untuk makna if not, atau memakai wish + would untuk menyesali tindakan sendiri yang sudah selesai. Cocokkan bentuk klausa dengan waktu kondisi dan hasil sebelum menentukan modal.

**Latihan singkat + jawaban:**
1. Lengkapi: “If they ___ (leave) earlier, they would have caught the train.” **Jawaban: had left.**
2. Lengkapi mixed conditional: “If I had studied medicine, I ___ (be) a doctor now.” **Jawaban: would be.**
3. Nyatakan penyesalan: “I didn't save the file.” **Jawaban: I wish I had saved the file.**`,
    },
    {
      id: "eng-b2-2-4",
      title: "Modals of Deduction and Past Modals",
      minutes: 32,
      speechText: "The lights are on, so someone must be inside. The windows are locked, but the caretaker might have left through the back door.",
      listening: {
        question: "What does the speaker conclude about the caretaker?",
        options: ["The caretaker may have left through the back door.", "The caretaker must be inside the building.", "The caretaker cannot have locked the windows."],
        answer: 0,
        explanation: "Might have expresses a possible past explanation, not certainty.",
      },
      content: `# Modals of Deduction and Past Modals

**Tujuan:** menyatakan kesimpulan dengan tingkat kepastian yang sesuai menggunakan must, can't, dan might, lalu membedakan kewajiban, kritik, dan kesempatan yang tidak dimanfaatkan melalui past modals.

Modal deduction menyampaikan kesimpulan berdasarkan petunjuk, bukan kewajiban. Untuk situasi kini, **must + base verb** menyatakan keyakinan kuat bahwa sesuatu benar: “The lights are on; someone must be home.” Bentuk negatif yang lazim untuk kesimpulan kuat adalah **can't/cannot + base verb**: “That can't be the right address.” **Might/may/could + base verb** menyatakan kemungkinan yang lebih terbuka: “She might be in a meeting.” Ketiganya tidak menyatakan kepastian matematis; penutur mengungkapkan penilaian berdasarkan bukti yang tersedia.

Untuk menyimpulkan tentang masa lampau, gunakan **must have, can't have,** atau **might have + past participle**. “The ground is soaked; it must have rained overnight” adalah kesimpulan kuat dari bukti. “He can't have taken the key; he was abroad” menyatakan pembicara menganggap hal itu mustahil atau sangat tidak mungkin. “They might have missed the announcement” menawarkan kemungkinan, bukan kepastian. Modal **could have** juga dapat menyatakan kemungkinan lampau, tetapi dapat memiliki makna lain, jadi konteks perlu jelas. Jangan gunakan **mustn't have** sebagai padanan standar untuk kesimpulan “pasti tidak”; pilih **can't have**.

**Should have + past participle** sering menyatakan kritik, penyesalan, atau ekspektasi yang tidak terpenuhi: “You should have checked the address.” Maksudnya pemeriksaan itu seharusnya dilakukan, tetapi tidak dilakukan. Dalam konteks tertentu, bentuk ini dapat menyatakan harapan bahwa sesuatu sudah terjadi: “The parcel should have arrived by now,” yakni menurut perkiraan, paket mestinya sudah tiba. Makna mengikuti konteks, termasuk intonasi dan keterangan waktu.

Bedakan **needn't have + past participle** dan **didn't need to + base verb**. “You needn't have booked a taxi” menyiratkan bahwa kamu memesan, tetapi ternyata tidak perlu. “You didn't need to book a taxi” hanya menyatakan tidak ada kebutuhan; kalimat itu tidak memastikan apakah kamu memesan atau tidak. Sebaliknya, **could have + past participle** dapat menunjukkan kesempatan/kemampuan yang tersedia tetapi tidak digunakan (“We could have taken the earlier train”) atau kemungkinan tentang masa lalu (“That noise could have been the wind”). Tentukan tafsir dari konteks sebelum menyimpulkan.

Modal perfect juga bisa menilai kemungkinan atau menyatakan kemampuan yang tidak terjadi. **Would have** sering muncul pada hasil hipotetis: “I would have helped if you had asked.” **Might have** dapat menyatakan kemungkinan yang tidak pasti; **must have** menyatakan inferensi kuat. Setelah modal, gunakan **have** tanpa perubahan bentuk, lalu past participle: **must have forgotten**, bukan “must has forgotten” atau “must had forgotten.” Modal tidak mengambil **to**, kecuali konstruksi khusus seperti **ought to**.

Dalam percakapan, jangan mengubah deduction menjadi fakta tanpa bukti. “She must have forgotten” adalah kesimpulan pembicara, bukan laporan langsung tentang apa yang terjadi. Gunakan might atau could jika ada beberapa penjelasan yang sama-sama masuk akal. Saat memberi kritik, **should have** dapat terdengar tegas; imbangi dengan konteks atau ungkapan yang lebih lunak bila hubungan sosial memerlukannya. Ketepatan modal membantu pembaca memahami tingkat kepastian dan sikap pembicara.

| English | Arti | Kapan dipakai |
|---|---|---|
| He must be at work. | Dia pasti sedang bekerja. | Kesimpulan kuat tentang kini |
| They can't have forgotten. | Mereka tidak mungkin sudah lupa. | Kesimpulan negatif tentang lampau |
| She might have taken a taxi. | Mungkin dia naik taksi. | Kemungkinan lampau |
| You should have called. | Seharusnya kamu menelepon. | Kritik/penyesalan |
| We needn't have hurried. | Ternyata kita tidak perlu terburu-buru. | Tindakan dilakukan tetapi tidak perlu |

**Dialog:**
Arun: The office is dark, but I can hear a printer.
Mila: Someone must be working in the back room.
Arun: Could it be the new assistant?
Mila: It might be. She said she had a deadline.
Arun: The front door is locked.
Mila: She may have entered through the side entrance.
Arun: I should have brought my access card.
Mila: You needn't have; I have a spare one.
Arun: I thought you had gone home already.
Mila: I could have left, but I wanted to finish this report.

[[visual:eng-b2-2-modals]]

**Key phrases:**
- It must be...
- That can't be...
- They might have...
- You should have...
- We needn't have...
- It could have been...
- There must have been...

**Nuansa:** “You needn't have bought bread” berarti kamu membeli roti, tetapi pembelian itu tidak diperlukan. “You didn't need to buy bread” hanya mengatakan tidak ada kebutuhan dan tidak memastikan apakah kamu membeli. Bentuk perfect menyoroti tindakan yang benar-benar dilakukan; bentuk did not need tidak menyatakan hasilnya.

**Kesalahan umum:** memakai “mustn't have” untuk kesimpulan negatif, lupa past participle setelah modal perfect, atau menyamakan “could have” dengan satu makna saja. Bedakan **should have** untuk evaluasi dengan **must have** untuk inferensi berdasarkan bukti.

**Latihan singkat + jawaban:**
1. Simpulkan dengan bukti: “The pavement is wet; it ___ (rain) overnight.” **Jawaban: must have rained.**
2. Pilih kritik: “You ___ (tell) me the meeting was cancelled.” **Jawaban: should have told.**
3. Jelaskan “needn't have paid.” **Jawaban: Pembayaran sudah dilakukan, tetapi ternyata tidak diperlukan.**`,
    },
    {
      id: "eng-b2-2-5",
      title: "Advanced Relative Clauses",
      minutes: 32,
      speechText: "The researcher, whose latest article examines urban forests, interviewed residents who had lived near the park for decades.",
      listening: {
        question: "What does the relative clause tell us about the researcher?",
        options: ["The researcher has a recent article about urban forests.", "The researcher has lived beside the park for decades.", "The researcher interviewed the park's designers."],
        answer: 0,
        explanation: "The non-defining clause gives extra information about the researcher's article.",
      },
      content: `# Advanced Relative Clauses

**Tujuan:** membedakan defining dan non-defining relative clauses, membentuk klausa dengan preposisi dan whom/which, serta memahami participle clauses sederhana.

Relative clause menerangkan noun atau frasa noun yang disebut **antecedent**. **Defining relative clause** memberi informasi yang dibutuhkan untuk mengidentifikasi orang atau benda: “The researcher who led the project will speak.” Klausa tanpa koma membatasi makna researcher—klausa tersebut menjawab researcher yang mana. **Non-defining relative clause** memberi informasi tambahan tentang antecedent yang sudah dapat dikenali: “Dr Lee, who led the project, will speak.” Gunakan koma untuk memisahkannya; jangan gunakan **that** dalam non-defining clause. Klausa tambahan ini dapat dihapus tanpa menghilangkan identitas utama referen.

Pilihan relative word bergantung pada peran dalam klausa. Gunakan **who/that** untuk orang sebagai subjek defining clause, **which/that** untuk benda, dan **whose** untuk kepemilikan. **Whom** digunakan untuk objek orang, terutama dalam gaya formal: “The consultant whom we hired has arrived.” Dalam defining clause, relative pronoun objek sering dapat dihilangkan: “The consultant (whom) we hired...” Namun, pronoun subjek tidak dapat dihilangkan: “The consultant who called...” harus mempertahankan who karena ia menjadi subjek kata kerja called. Dalam non-defining clause, jangan hilangkan relative pronoun.

Preposisi dapat berada di akhir klausa dalam gaya netral atau percakapan: “the colleague who I spoke to.” Dalam gaya formal, preposisi dapat ditempatkan sebelum **whom/which**: “the colleague to whom I spoke,” “the issue about which we disagreed.” Setelah preposisi dalam bentuk ini, gunakan **whom** untuk orang dan **which** untuk benda, bukan that atau who. Pilihan gaya bergantung pada register dan panjang kalimat; bentuk formal dengan preposisi di depan cenderung terasa lebih resmi dan tidak selalu perlu untuk prosa biasa.

**Where** merujuk tempat jika klausa menyatakan lokasi suatu kegiatan: “the café where we met.” Jika kata benda tempat menjadi objek verba, gunakan **which/that** atau kosongkan objeknya: “the café (which) we visited.” **When** dapat merujuk waktu, dan **why** dapat merujuk alasan, tetapi relative word perlu menjalankan fungsi yang sesuai di dalam klausa. Hindari “the place where we visited” jika maksudnya mengunjungi tempat tersebut; gunakan “the place we visited” atau “the place where we had lunch.”

Participle clause dapat merangkum relative clause ketika subjek klausa relatif sama dengan noun yang diterangkan dan hubungan maknanya jelas. **Present participle (-ing)** biasanya menunjukkan tindakan aktif atau proses bersamaan: “People living near the airport complained” setara dengan “People who live/lived near the airport...” **Past participle** umumnya bermakna pasif atau keadaan hasil: “The documents stored in this folder are confidential” setara dengan “documents that are stored...” Jangan menghilangkan relative pronoun jika itu akan membuat hubungan subjek tidak jelas. Participle clause harus menempel secara logis pada noun yang diterangkan agar tidak menghasilkan dangling modifier.

Saat mengedit, periksa koma, fungsi relative word, dan apakah informasi benar-benar membatasi identitas. Jangan memakai koma hanya karena jeda saat berbicara; koma mengubah makna defining/non-defining. Periksa pula apakah preposisi mempunyai objek dan apakah klausa participle menerangkan noun yang dimaksud. Struktur relatif membantu variasi kalimat, tetapi dua kalimat pendek lebih jelas daripada klausa bertingkat yang terlalu panjang.

| English | Arti | Kapan dipakai |
|---|---|---|
| The book that won the prize is here. | Buku yang memenangkan hadiah itu ada di sini. | Defining clause untuk benda |
| Ava, who works nearby, is a doctor. | Ava, yang bekerja di dekat sini, adalah dokter. | Informasi tambahan |
| The person to whom I wrote replied. | Orang yang saya kirimi surat membalas. | Preposisi + whom, formal |
| This is the room where we met. | Ini ruangan tempat kami bertemu. | Relative clause lokasi |
| Students studying abroad need support. | Siswa yang belajar di luar negeri membutuhkan dukungan. | Participle clause aktif |

**Dialog:**
Hana: Have you read the article that Sam recommended?
Iwan: Yes, the one that discusses city parks?
Hana: That's the one. The author, whose office is near the station, interviewed local families.
Iwan: Is that the park where the new library is being built?
Hana: No, the library is planned for the site we visited last month.
Iwan: The guide to whom we spoke mentioned another location.
Hana: Right, the building being renovated beside the river.
Iwan: The volunteers working there have already cleared the garden.
Hana: The report, which was published last week, includes their comments.
Iwan: I'll send it to the colleague who asked for local research.

[[visual:eng-b2-2-relative]]

**Key phrases:**
- The person who...
- The report, which...
- The colleague to whom...
- The place where...
- The reason why...
- Anyone looking for...
- The documents stored...

**Nuansa:** “My sister who lives in Canada is visiting” biasanya mengidentifikasi saudara perempuan yang tinggal di Kanada, mungkin membedakannya dari saudara lain. “My sister, who lives in Canada, is visiting” menambahkan informasi bahwa saudara perempuan yang sudah dimaksud tinggal di Kanada. Koma mengubah fungsi informasi, bukan sekadar jeda.

**Kesalahan umum:** memakai **that** setelah koma, menghilangkan relative pronoun yang menjadi subjek, atau memakai **where** ketika tempat adalah objek verba (“the town where I visited”). Jangan menggantungkan participle clause pada noun yang keliru; pastikan pelaku participle sama dengan antecedent.

**Latihan singkat + jawaban:**
1. Gabungkan dengan klausa non-defining: “Maya is a doctor. She lives next door.” **Jawaban: Maya, who lives next door, is a doctor.**
2. Ubah ke bentuk formal: “The client who I spoke to called again.” **Jawaban: The client to whom I spoke called again.**
3. Ringkas: “People who work at night need flexible transport.” **Jawaban: People working at night need flexible transport.**`,
    },
  ],
  chapterResources: {
    summary: [
      "Passive voice memakai be + past participle dan menonjolkan penerima tindakan atau topik, bukan selalu pelaku.",
      "Reporting verbs memiliki pola pelengkap yang berbeda; backshift mengikuti perspektif dan konteks.",
      "Third conditional membayangkan hasil lampau; mixed conditional menghubungkan kondisi dan hasil pada waktu berbeda.",
      "Wish + past perfect menyesali masa lampau, sedangkan wish + past simple mengharapkan keadaan kini yang berbeda.",
      "Modals of deduction menunjukkan tingkat kepastian; past modals juga menandai kritik atau tindakan yang tidak perlu.",
      "Relative clauses dapat membatasi identitas atau menambah informasi, dan punctuation memengaruhi makna.",
    ],
    glossary: [
      { term: "kalimat pasif", english: "passive voice", definition: "Konstruksi yang menjadikan penerima tindakan sebagai subjek." },
      { term: "pelaku", english: "agent", definition: "Orang atau hal yang melakukan tindakan dalam klausa." },
      { term: "past participle", english: "past participle", definition: "Bentuk verba yang dipakai dalam perfect dan passive." },
      { term: "klausa pelaporan", english: "reporting clause", definition: "Klausa yang menyatakan siapa menyampaikan informasi." },
      { term: "reporting verb", english: "reporting verb", definition: "Verba untuk melaporkan ucapan, sikap, atau pertanyaan." },
      { term: "backshift", english: "backshift", definition: "Pergeseran tense saat melaporkan ucapan dari sudut pandang lampau." },
      { term: "gerund", english: "gerund", definition: "Bentuk verb-ing yang berfungsi sebagai pelengkap atau nomina." },
      { term: "infinitive", english: "infinitive", definition: "Bentuk dasar verba, sering didahului to." },
      { term: "third conditional", english: "third conditional", definition: "Pola hipotetis untuk kondisi dan hasil masa lampau." },
      { term: "mixed conditional", english: "mixed conditional", definition: "Pola yang menghubungkan waktu kondisi dan hasil berbeda." },
      { term: "kontrafaktual", english: "counterfactual", definition: "Pernyataan tentang keadaan yang berbeda dari kenyataan." },
      { term: "penyesalan", english: "regret", definition: "Perasaan bahwa tindakan atau pilihan lampau seharusnya berbeda." },
      { term: "syarat", english: "condition", definition: "Kejadian yang harus terjadi agar hasil tertentu berlaku." },
      { term: "deduksi", english: "deduction", definition: "Kesimpulan yang dibuat berdasarkan bukti atau petunjuk." },
      { term: "modal", english: "modal verb", definition: "Kata bantu yang menyatakan kemungkinan, kewajiban, atau sikap." },
      { term: "tingkat kepastian", english: "degree of certainty", definition: "Seberapa yakin pembicara terhadap suatu kesimpulan." },
      { term: "past modal", english: "past modal", definition: "Modal perfect yang mengomentari atau menyimpulkan masa lampau." },
      { term: "relative clause", english: "relative clause", definition: "Klausa yang menerangkan nomina atau frasa nomina." },
      { term: "antecedent", english: "antecedent", definition: "Nomina yang diterangkan oleh relative clause." },
      { term: "defining clause", english: "defining clause", definition: "Klausa yang membatasi atau mengidentifikasi referen." },
      { term: "non-defining clause", english: "non-defining clause", definition: "Klausa tambahan yang dipisahkan dengan koma." },
      { term: "preposisi", english: "preposition", definition: "Kata yang menghubungkan nomina/pronomina dengan unsur lain." },
      { term: "participle clause", english: "participle clause", definition: "Klausa ringkas yang menggunakan bentuk participle." },
      { term: "subjunctive", english: "subjunctive", definition: "Bentuk dasar verba dalam klausa usulan atau tuntutan tertentu." },
      { term: "register", english: "register", definition: "Tingkat formalitas bahasa sesuai situasi dan pembaca." },
      { term: "klausa pelengkap", english: "complement clause", definition: "Klausa yang melengkapi makna verba atau ekspresi." },
    ],
    exercises: [
      { prompt: "Ubah ke pasif: “The team is reviewing the application.”", solution: "The application is being reviewed (by the team)." },
      { prompt: "Pilih pola yang benar: “They suggested (to postpone/postponing) the launch.”", solution: "Postponing; suggest lazimnya diikuti gerund." },
      { prompt: "Lengkapi: “If I had seen the message, I ___ (reply) sooner.”", solution: "Would have replied; ini third conditional." },
      { prompt: "Perbaiki relative clause: “The gallery where we visited was closed.”", solution: "The gallery that/which we visited was closed. Gallery menjadi objek visited, bukan lokasi kegiatan." },
    ],
    furtherReading: [
      { title: "English Grammar in Use", authors: "Raymond Murphy" },
      { title: "Advanced Grammar in Use", authors: "Martin Hewings" },
      { title: "Practical English Usage", authors: "Michael Swan" },
      { title: "English Vocabulary in Use Upper-intermediate", authors: "Michael McCarthy and Felicity O'Dell" },
    ],
  },
};
