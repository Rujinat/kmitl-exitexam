import type { Question } from "@/types";

export const MOCK_QUESTIONS: Question[] = [
  // ========================
  // LISTENING (4 questions: Part 2–4)
  // ========================
  {
    id: "mock-01",
    lessonId: "mock-exam",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Where should I store the extra boxes of brochures?",
    audioAccent: "en-US",
    choices: [
      "The brochure design looks very modern.",
      "Please put them in the supply closet next to Room 204.",
      "Yes, we ordered five hundred copies last week.",
      "Because the conference starts on Monday morning.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถามขึ้นต้นด้วย 'Where' (ที่ไหน) จึงต้องตอบเป็นสถานที่ ตัวเลือกที่ระบุสถานที่เก็บกล่องคือ 'in the supply closet next to Room 204'",
    tipTh:
      "ทริค Part 2: จับคำแรกให้แม่น! Where → หาสถานที่/ตำแหน่ง และระวังคำพ้องเสียงหรือคำซ้ำจากโจทย์อย่าง 'brochure' ที่มักเป็นตัวหลอก",
  },
  {
    id: "mock-02",
    lessonId: "mock-exam",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Didn't Ms. Patel already send out the revised budget?",
    audioAccent: "en-GB",
    choices: [
      "No, she is still waiting for the sales figures from Bangkok.",
      "It costs roughly two thousand pounds.",
      "In the accounting office on the third floor.",
      "She took the express train to London.",
    ],
    correctIndex: 0,
    explanationTh:
      "คำถามเชิงปฏิเสธ 'Didn't ... already send out?' ถามว่าคุณปาเทลส่งงบประมาณฉบับแก้แล้วหรือยัง คำตอบที่ตรงประเด็นที่สุดคือยังไม่ได้ส่ง เพราะยังรอตัวเลขยอดขายอยู่",
    tipTh:
      "ทริค Part 2: คำถามขึ้นต้นด้วย Didn't / Isn't / Haven't ให้ตอบตามความจริง Yes/No เหมือนคำถามปกติ ไม่ต้องงงกับรูปปฏิเสธ",
  },
  {
    id: "mock-03",
    lessonId: "mock-exam",
    skill: "listening",
    toeicPart: 3,
    prompt: "What does the man offer to do?",
    audioScript:
      "Woman: Mark, the projector in Conference Room A isn't connecting to my laptop, and the clients arrive in ten minutes. Man: Oh, that HDMI cable has been loose all week. Let me bring the spare adapter from my desk and set it up for you right now.",
    audioAccent: "en-US",
    choices: [
      "Reschedule the client presentation",
      "Book a different conference room",
      "Bring a spare adapter to fix the connection",
      "Call the clients to apologize for the delay",
    ],
    correctIndex: 2,
    explanationTh:
      "ผู้ชายพูดว่า 'Let me bring the spare adapter from my desk and set it up for you right now.' แสดงว่าเขาอาสาไปหยิบอะแดปเตอร์สำรองมาช่วยต่อให้",
    tipTh:
      "ทริค Part 3: คำถาม 'What does the man/woman offer to do?' ให้ตั้งใจฟังวลีแสดงข้อเสนอ เช่น Let me..., I can..., Why don't I...",
  },
  {
    id: "mock-04",
    lessonId: "mock-exam",
    skill: "listening",
    toeicPart: 4,
    prompt: "According to the announcement, what should passengers do?",
    audioScript:
      "Attention passengers waiting for Express Train 408 to Chiang Mai. Due to routine signal maintenance on Track 3, this train will now depart from Track 6 at 4:15 P.M. Please proceed to Platform 6 and have your digital tickets ready for inspection.",
    audioAccent: "en-GB",
    choices: [
      "Exchange their tickets at the main counter",
      "Move to Platform 6 with their digital tickets ready",
      "Wait for the 4:15 P.M. bus outside the station",
      "Board the train on Track 3 immediately",
    ],
    correctIndex: 1,
    explanationTh:
      "ประกาศแจ้งเปลี่ยนชานชาลาจาก Track 3 เป็น Track 6 และขอให้ผู้โดยสารเดินไปที่ Platform 6 พร้อมเตรียมตั๋วดิจิทัลไว้ให้ตรวจ",
    tipTh:
      "ทริค Part 4: ในประกาศสนามบิน/สถานีรถไฟ คำสั่งที่ต้องทำมักอยู่ประโยคท้ายสุดหลังคำว่า 'Please...' และระวังข้อมูลเก่า (Track 3) ที่ถูกเปลี่ยนเป็นข้อมูลใหม่ (Track 6)",
  },

  // ========================
  // VOCABULARY (4 questions: Part 5)
  // ========================
  {
    id: "mock-05",
    lessonId: "mock-exam",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "All employees must _______ their monthly travel receipts by the fifth of each month to receive payment.",
    choices: ["submit", "contain", "reserve", "perform"],
    correctIndex: 0,
    explanationTh:
      "'submit' แปลว่า ยื่นหรือส่งเอกสาร (submit receipts/reports) ซึ่งเข้ากับบริบทการส่งใบเสร็จเดินทางเพื่อเบิกเงิน",
    tipTh:
      "ทริค Vocab: จำคู่คำ (Collocation) ที่ออกสอบบ่อยมาก: submit + report / receipt / application / proposal",
  },
  {
    id: "mock-06",
    lessonId: "mock-exam",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Because the main supplier is out of stock, the logistics team had to _______ the product launch by two weeks.",
    choices: ["attend", "postpone", "operate", "install"],
    correctIndex: 1,
    explanationTh:
      "เนื่องจากซัพพลายเออร์หลักของหมด ทีมโลจิสติกส์จึงต้อง 'postpone' (เลื่อนออกไป) การเปิดตัวสินค้าออกไปอีกสองสัปดาห์",
    tipTh:
      "ทริค Vocab: เห็นคำบอกเหตุผลเชิงปัญหา (out of stock / bad weather) + ระยะเวลา (by two weeks) มักคู่กับ postpone หรือ delay",
  },
  {
    id: "mock-07",
    lessonId: "mock-exam",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Completion of the online data-security course is _______ for every full-time and part-time staff member.",
    choices: ["mandatory", "fragile", "spacious", "casual"],
    correctIndex: 0,
    explanationTh:
      "'mandatory' แปลว่า เป็นข้อบังคับ/จำเป็นต้องทำ ใช้กับนโยบายหรือการอบรมที่พนักงานทุกคนต้องผ่าน",
    tipTh:
      "ทริค Vocab: คำพ้องความหมายที่ออก TOEIC บ่อย: mandatory = compulsory = required (จำเป็น/บังคับ)",
  },
  {
    id: "mock-08",
    lessonId: "mock-exam",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The accounting team found a small _______ between the supplier's invoice and the actual number of items delivered.",
    choices: ["consensus", "discrepancy", "warranty", "itinerary"],
    correctIndex: 1,
    explanationTh:
      "'discrepancy' แปลว่า ความคลาดเคลื่อนหรือไม่ตรงกัน มักใช้คู่กับ 'between A and B' ในบริบทบัญชีและเอกสาร",
    tipTh:
      "ทริค Vocab: เห็นโครงสร้าง 'a _______ between [เอกสาร A] and [เอกสาร B]' ให้เล็งคำว่า discrepancy หรือ difference ทันที",
  },

  // ========================
  // GRAMMAR (4 questions: Part 5–6)
  // ========================
  {
    id: "mock-09",
    lessonId: "mock-exam",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Ms. Siriporn reviewed the architectural drawings _______ before signing the final construction contract.",
    choices: ["careful", "carefully", "carefulness", "caring"],
    correctIndex: 1,
    explanationTh:
      "ประโยคมีกริยาแท้ 'reviewed' และกรรม 'the architectural drawings' ครบแล้ว ช่องว่างจึงต้องใช้ Adverb ('carefully') เพื่อขยายกริยา reviewed",
    tipTh:
      "ทริค Part of Speech: ถ้าประโยคสมบูรณ์แล้ว (S + V + O) ช่องว่างที่ต่อท้ายมักเป็น Adverb ลงท้ายด้วย -ly เพื่อขยายกริยา",
  },
  {
    id: "mock-10",
    lessonId: "mock-exam",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "_______ the heavy rain this morning, all participants arrived at the KMITL engineering symposium on time.",
    choices: ["Although", "Despite", "Because", "Unless"],
    correctIndex: 1,
    explanationTh:
      "หลังช่องว่างเป็นคำนามวลี 'the heavy rain this morning' (ไม่มีกริยาแท้) และความหมายขัดแย้งกับประโยคหลัง จึงต้องใช้ Preposition 'Despite' (แม้ว่า)",
    tipTh:
      "ทริคตัวเชื่อมหลอก: Although + ประโยค (S+V) ส่วน Despite / In spite of + คำนาม (Noun Phrase) ออกสอบแทบทุกชุด!",
  },
  {
    id: "mock-11",
    lessonId: "mock-exam",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "All damaged equipment in Laboratory 3 _______ by certified technicians next Thursday.",
    choices: ["will inspect", "will be inspected", "inspecting", "has inspected"],
    correctIndex: 1,
    explanationTh:
      "ประธาน 'All damaged equipment' เป็นสิ่งของ ถูกตรวจสอบโดยช่าง (มีคำว่า 'by certified technicians') และมีเวลาอนาคต 'next Thursday' จึงใช้ Future Passive 'will be inspected'",
    tipTh:
      "ทริค Passive Voice: เห็นประธานเป็นสิ่งของ + มี 'by + ผู้กระทำ' ให้เลือกโครงสร้าง be + V.3 ทันที",
  },
  {
    id: "mock-12",
    lessonId: "mock-exam",
    skill: "grammar",
    toeicPart: 6,
    prompt:
      "Should you _______ any technical issues with the new payroll portal, please contact the IT Help Desk at extension 440.",
    choices: ["experience", "experienced", "experiencing", "to experience"],
    correctIndex: 0,
    explanationTh:
      "ประโยคนี้คือ Inversion ของ If-Clause แบบที่ 1 (Should + S + V.inf) ย่อมาจาก 'If you should experience...' ดังนั้นหลัง Should + you ต้องตามด้วยกริยาช่อง 1 ไม่ผัน 'experience'",
    tipTh:
      "ทริค Exit Exam: เห็น Should ขึ้นต้นประโยคบอกเล่า (ไม่ใช่คำถาม) มันคือ 'If' แบบทางการ! ตามด้วย S + V.inf เสมอ",
  },

  // ========================
  // READING (4 questions: Part 7)
  // ========================
  {
    id: "mock-13",
    lessonId: "mock-exam",
    skill: "reading",
    toeicPart: 7,
    passage:
      "NOTICE: Campus Parking Deck B\nAnnual resurfacing work will take place on Levels 2 and 3 from Friday, May 8 at 8:00 P.M. through Sunday, May 10 at 6:00 P.M. Level 1 will remain open for visitors and permit holders. Vehicles left on closed levels after 8:00 P.M. Friday will be relocated to Lot C at the owner's expense.",
    prompt: "Which level of Parking Deck B can drivers still use on Saturday, May 9?",
    choices: ["Level 1", "Level 2", "Level 3", "All levels are closed"],
    correctIndex: 0,
    explanationTh:
      "ประกาศระบุว่าชั้น 2 และ 3 ปิดปรับปรุงตั้งแต่วันศุกร์ 8 พ.ค. ถึงวันอาทิตย์ 10 พ.ค. ส่วน 'Level 1 will remain open' (ชั้น 1 ยังเปิดใช้งานตามปกติ)",
    tipTh:
      "ทริค Part 7: อ่านคำถามก่อนแล้วค่อยสแกนหาคำสำคัญ เช่น remain open / closed เพื่อประหยัดเวลา",
  },
  {
    id: "mock-14",
    lessonId: "mock-exam",
    skill: "reading",
    toeicPart: 7,
    passage:
      "To: All Marketing Staff\nFrom: Nattapong S., Director\nSubject: Q3 Client Workshop\nDate: August 12\n\nThank you for your help preparing for next week's workshop. Because registration has exceeded 90 people, we are moving the event from Conference Room 4B to the Grand Ballroom on the first floor. The start time remains 9:30 A.M. Please update any printed signage by Thursday afternoon.",
    prompt: "Why is the workshop being moved to a new location?",
    choices: [
      "Conference Room 4B is undergoing renovation.",
      "More people registered than originally expected.",
      "The start time was changed to the afternoon.",
      "The director requested better audio equipment.",
    ],
    correctIndex: 1,
    explanationTh:
      "ในอีเมลระบุชัดว่า 'Because registration has exceeded 90 people, we are moving the event...' แปลว่ามีผู้ลงทะเบียนเกิน 90 คน จึงต้องย้ายไปห้องที่ใหญ่กว่า",
    tipTh:
      "ทริค Part 7: โจทย์ถาม 'Why' ให้กวาดตาหาคำบอกเหตุผลในบทความ เช่น Because, Due to, Since, As a result of",
  },
  {
    id: "mock-15",
    lessonId: "mock-exam",
    skill: "reading",
    toeicPart: 7,
    passage:
      "INVOICE #INV-2094 — Apex Office Solutions\nClient: Ladkrabang Tech Co., Ltd.\nItems: 10 Ergonomic Desk Chairs @ 4,500 THB = 45,000 THB\nDelivery Fee: Waived (Orders over 30,000 THB)\nPayment Terms: Net 15 days from invoice date (June 1).\nNote: A 5% early-payment discount applies if settled by June 7.",
    prompt: "What is true about this invoice?",
    choices: [
      "The client must pay an extra fee for delivery.",
      "Payment is due no later than June 16.",
      "A 10% discount is available until June 15.",
      "The order includes fifteen ergonomic chairs.",
    ],
    correctIndex: 1,
    explanationTh:
      "เงื่อนไขการชำระเงินคือ 'Net 15 days from invoice date (June 1)' นับไป 15 วันจาก 1 มิ.ย. คือวันที่ 16 มิ.ย. ส่วนค่าส่งฟรี (Waived) และส่วนลดชำระเร็วคือ 5% (ไม่ใช่ 10%)",
    tipTh:
      "ทริค Part 7: ระวังคำศัพท์การเงิน 'Waived' แปลว่า ยกเว้นค่าธรรมเนียม (ฟรี) และ 'Net 15 days' แปลว่า ต้องจ่ายภายใน 15 วัน",
  },
  {
    id: "mock-16",
    lessonId: "mock-exam",
    skill: "reading",
    toeicPart: 7,
    passage:
      "From: HR Benefits Team\nSubject: Updated Commuter Subsidy Program\n\nStarting October 1, full-time employees who commute by rail or electric bus may claim up to 2,000 THB per month—an increase from the previous 1,200 THB limit. To enroll, upload a copy of your transit card to the HR portal before September 25. Employees who already receive a company parking pass are not eligible for this subsidy.",
    prompt: "Who is NOT eligible for the updated commuter subsidy?",
    choices: [
      "Employees who travel to work by electric bus",
      "Full-time staff who enroll before September 25",
      "Staff members who already have a company parking pass",
      "Employees who previously received the 1,200 THB subsidy",
    ],
    correctIndex: 2,
    explanationTh:
      "ประโยคสุดท้ายระบุว่า 'Employees who already receive a company parking pass are not eligible for this subsidy.' (พนักงานที่ได้รับบัตรจอดรถบริษัทอยู่แล้วไม่มีสิทธิ์รับเงินอุดหนุนนี้)",
    tipTh:
      "ทริค Part 7: คำถามที่มีคำว่า NOT มักดึงข้อมูลจากเงื่อนไขยกเว้น (except / not eligible / unless) ที่ซ่อนอยู่ท้ายย่อหน้า",
  },

  // ========================
  // SPEAKING (2 questions: choice mode)
  // ========================
  {
    id: "mock-17",
    lessonId: "mock-exam",
    skill: "speaking",
    questionMode: "choice",
    toeicPart: 2,
    prompt:
      "In a TOEIC Speaking response, a client asks: 'Could we move our afternoon meeting to tomorrow at 10:00 A.M.?' Which spoken reply is the most polite and professional?",
    choices: [
      "No, I don't want to talk tomorrow.",
      "I'm afraid I'm booked at ten, but eleven o'clock works well for me.",
      "Tomorrow is Tuesday and I ate lunch already.",
      "Whatever you want, just don't call me.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำตอบที่สุภาพและได้คะแนนดีที่สุดใน TOEIC Speaking คือการปฏิเสธอย่างนุ่มนวล ('I'm afraid...') พร้อมเสนอทางเลือกใหม่ที่ชัดเจน ('but eleven o'clock works well for me')",
    tipTh:
      "ทริค Speaking: ใช้โครงสร้าง ตอบตรงประเด็น + เหตุผลสั้นๆ + ทางเลือกที่สุภาพ จะได้คะแนนทั้งด้านเนื้อหาและมารยาททางธุรกิจ",
  },
  {
    id: "mock-18",
    lessonId: "mock-exam",
    skill: "speaking",
    questionMode: "choice",
    toeicPart: 1,
    prompt:
      "When reading aloud 'Please submit the revised report by Friday, March 15, before 5:00 P.M.', where should you place the clearest stress and brief pause?",
    choices: [
      "Read every word quickly at the same flat tone with no pauses.",
      "Stress 'the', 'by', and 'before', and rush through the date and time.",
      "Stress key content words like 'submit', 'revised report', 'Friday', and '5:00 P.M.' with a brief pause at the commas.",
      "Pause between every single syllable so each letter is separated.",
    ],
    correctIndex: 2,
    explanationTh:
      "การอ่านออกเสียงที่ชัดเจนควรเน้นคำสำคัญ (Content Words) เช่น กริยา คำนาม และวันเวลา พร้อมเว้นจังหวะหายใจสั้นๆ ตรงเครื่องหมายจุลภาค (,)",
    tipTh:
      "ทริค Read Aloud: อย่าเน้นคำเล็กๆ อย่าง a/the/to/of และให้หยุดหายใจสั้นๆ ตรงเครื่องหมายวรรคตอนเพื่อความเป็นธรรมชาติ",
  },

  // ========================
  // WRITING (2 questions: choice mode)
  // ========================
  {
    id: "mock-19",
    lessonId: "mock-exam",
    skill: "writing",
    questionMode: "choice",
    toeicPart: 6,
    prompt:
      "Which sentence is the best formal phrasing for a business email requesting an updated invoice?",
    choices: [
      "Hey, give me the new invoice right now because the old one is wrong.",
      "I am writing to kindly request an updated invoice reflecting our revised order quantity.",
      "Invoice wrong again, please fix fast thanks.",
      "Because mistake, send new bill today please.",
    ],
    correctIndex: 1,
    explanationTh:
      "ตัวเลือก B ใช้โครงสร้างอีเมลธุรกิจที่เป็นทางการและสุภาพ ('I am writing to kindly request...') พร้อมระบุเหตุผลชัดเจนว่าต้องการปรับตามจำนวนสินค้าที่แก้ไข",
    tipTh:
      "ทริค Writing: หลีกเลี่ยงคำสั่งห้วนๆ ในอีเมลธุรกิจ เปลี่ยนเป็น 'I am writing to...' หรือ 'Could you please...' เพื่อโทนเสียงมืออาชีพ",
  },
  {
    id: "mock-20",
    lessonId: "mock-exam",
    skill: "writing",
    questionMode: "choice",
    toeicPart: 5,
    prompt:
      "Choose the grammatically correct sentence using the keywords 'attach' and 'proposal'.",
    choices: [
      "Please attaching the proposal to email yesterday.",
      "The proposal are attach for send tomorrow.",
      "I have attached the final proposal to this email for your review.",
      "Attached me the proposal because reviewing it.",
    ],
    correctIndex: 2,
    explanationTh:
      "ประโยคที่ถูกต้องตามหลักไวยากรณ์และเป็นธรรมชาติที่สุดคือ 'I have attached the final proposal to this email for your review.' (S + have + V3 + O + ส่วนขยายชัดเจน)",
    tipTh:
      "ทริค Writing: เช็กโครงสร้างประธาน-กริยา (I have attached) และคู่บุพบท 'attach [document] to [email]' เสมอ",
  },
];
