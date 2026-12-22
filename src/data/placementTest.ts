import type { Question } from "@/types";

/**
 * ข้อสอบ Placement Mini-Test 10 ข้อ (A2 → B1+)
 * ใช้วัดระดับและหาจุดอ่อนทั้ง 4 ทักษะตอนเข้าใช้งานครั้งแรก:
 * - Listening 3 ข้อ (Part 2–4)
 * - Vocabulary 2 ข้อ (Part 5)
 * - Grammar 3 ข้อ (Part 5)
 * - Reading 2 ข้อ (Part 7)
 */
export const PLACEMENT_QUESTIONS: Question[] = [
  {
    id: "pt-01",
    lessonId: "placement-test",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the most appropriate response.",
    audioScript: "When will the quarterly budget report be ready for review?",
    audioAccent: "en-US",
    choices: [
      "Yes, it was a great meeting.",
      "By Thursday afternoon at the latest.",
      "In the conference room on the third floor.",
      "Mr. Tanaka handles the marketing team.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถามขึ้นต้นด้วย 'When' (เมื่อไหร่) คำตอบจึงต้องระบุเวลา ซึ่งคือ 'By Thursday afternoon at the latest.' (ภายในบ่ายวันพฤหัสบดีอย่างช้าที่สุด)",
    tipTh: "ฟังคำแรกของประโยค Part 2 ให้ชัด: When = ตอบเวลา, Where = ตอบสถานที่, Who = ตอบคน",
  },
  {
    id: "pt-02",
    lessonId: "placement-test",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Could you help me set up the projector before the client arrives?",
    audioAccent: "en-GB",
    choices: [
      "I will be right there in two minutes.",
      "The client flew in from Singapore.",
      "It was projected to increase by ten percent.",
      "No, I haven't bought a ticket yet.",
    ],
    correctIndex: 0,
    explanationTh:
      "เป็นการขอความช่วยเหลือ 'Could you help me...?' คำตอบที่เหมาะสมที่สุดคือ 'I will be right there in two minutes.' (เดี๋ยวผมไปช่วยในอีก 2 นาที)",
    tipTh: "ระวังตัวลวงเสียงคล้าย (projector vs projected) ใน TOEIC Part 2 ออกหลอกแทบทุกชุด!",
  },
  {
    id: "pt-03",
    lessonId: "placement-test",
    skill: "listening",
    toeicPart: 4,
    prompt: "What are passengers asked to do?",
    audioScript:
      "Attention passengers on Express Train 402 to Bangkok. Due to routine track maintenance, boarding has been moved from Platform 3 to Platform 6. Please have your boarding passes ready.",
    audioAccent: "en-US",
    choices: [
      "Cancel their train tickets immediately.",
      "Proceed to Platform 6 for boarding.",
      "Wait at Platform 3 for another hour.",
      "Purchase a new pass at the counter.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประกาศแจ้งว่าย้ายชานชาลาขึ้นรถไฟจาก Platform 3 ไปเป็น Platform 6 เนื่องจากซ่อมบำรุงราง",
    tipTh: "Part 4 ประกาศ (Announcement) มักถาม 'เกิดการเปลี่ยนแปลงอะไร' ให้จับคีย์เวิร์ด moved from A to B",
  },
  {
    id: "pt-04",
    lessonId: "placement-test",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "All employees must _______ their expense receipts to the accounting department by Friday.",
    choices: ["submit", "attend", "require", "afford"],
    correctIndex: 0,
    explanationTh:
      "'submit' แปลว่า ยื่น/ส่งเอกสาร (submit receipts = ส่งใบเสร็จเบิกค่าใช้จ่าย) เข้ากับบริบทที่สุด",
    tipTh: "จับคู่คำ (Collocation): submit + report / application / receipt ออกสอบบ่อยมากระดับ A2–B1",
  },
  {
    id: "pt-05",
    lessonId: "placement-test",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The new software update will significantly _______ the time needed to process customer orders.",
    choices: ["reduce", "replace", "depend", "complain"],
    correctIndex: 0,
    explanationTh:
      "'reduce' แปลว่า ลดลง (reduce the time = ลดเวลาที่ใช้ในการประมวลผลคำสั่งซื้อ)",
    tipTh: "เห็นคำว่า time / cost / risk ตามหลังช่องว่าง ให้เล็งคำว่า reduce / cut / lower ไว้ก่อน",
  },
  {
    id: "pt-06",
    lessonId: "placement-test",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Ms. Supaporn reviewed the contract _______ before signing it at the meeting.",
    choices: ["care", "careful", "carefully", "carefulness"],
    correctIndex: 2,
    explanationTh:
      "ตำแหน่งหลังกรรมของกริยา (reviewed the contract ___) ต้องใช้ Adverb ('carefully') เพื่อขยายกริยา 'reviewed' ว่าตรวจสอบอย่างละเอียด",
    tipTh: "สูตร Part of Speech: ประโยคสมบูรณ์แล้ว (S + V + O) ช่องว่างที่เหลือมักเป็น Adverb (-ly)",
  },
  {
    id: "pt-07",
    lessonId: "placement-test",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "_______ the heavy rain this morning, the outdoor product launch started right on schedule.",
    choices: ["Although", "Despite", "Because", "Unless"],
    correctIndex: 1,
    explanationTh:
      "'the heavy rain this morning' เป็นกลุ่มคำนาม (Noun Phrase ไม่มีกริยาแท้) และมีความหมายขัดแย้งกับประโยคหลัง จึงต้องใช้ Preposition 'Despite' (ทั้งๆ ที่)",
    tipTh: "Despite / In spite of + คำนาม (N/V-ing) | ส่วน Although / Even though + ประโยค (S + V)",
  },
  {
    id: "pt-08",
    lessonId: "placement-test",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The engineering team _______ on the prototype since early January.",
    choices: ["works", "worked", "has been working", "will work"],
    correctIndex: 2,
    explanationTh:
      "มีคำบอกเวลา 'since early January' (ตั้งแต่มกราคมจนถึงปัจจุบัน) ต้องใช้ Present Perfect / Present Perfect Continuous ('has been working')",
    tipTh: "เห็น since + จุดเวลา หรือ for + ช่วงเวลา ให้มองหา have/has + V3 หรือ have/has been + V-ing ทันที",
  },
  {
    id: "pt-09",
    lessonId: "placement-test",
    skill: "reading",
    toeicPart: 7,
    passage:
      "MEMO\nTo: All Lab Staff\nFrom: Facilities Management\nDate: March 14\nSubject: Power Maintenance\n\nPlease note that electrical maintenance will take place in Building B this Saturday from 9:00 A.M. to 1:00 P.M. All computers and lab instruments should be shut down before you leave on Friday evening.",
    prompt: "What are staff members instructed to do on Friday evening?",
    choices: [
      "Work overtime in Building B.",
      "Turn off computers and lab equipment.",
      "Meet with Facilities Management at 9:00 A.M.",
      "Move their desks to another building.",
    ],
    correctIndex: 1,
    explanationTh:
      "ในบันทึกข้อความระบุว่า 'All computers and lab instruments should be shut down before you leave on Friday evening' (shut down = turn off)",
    tipTh: "Reading Part 7 มักใช้คำพ้องความหมาย (Paraphrase): shut down = turn off, instruments = equipment",
  },
  {
    id: "pt-10",
    lessonId: "placement-test",
    skill: "reading",
    toeicPart: 7,
    passage:
      "NOTICE: KMITL Career Fair Shuttle\nFree shuttle vans between the Airport Rail Link Ladkrabang Station and the Main Auditorium will operate every 15 minutes from 8:00 A.M. to 4:30 P.M. Students must show their university ID card to board. Pre-registration is not required.",
    prompt: "According to the notice, what is true about the shuttle service?",
    choices: [
      "Students must pay a small boarding fee.",
      "It departs once every hour.",
      "Riders need to register online beforehand.",
      "A university ID card is needed to ride.",
    ],
    correctIndex: 3,
    explanationTh:
      "ประกาศระบุชัดว่า 'Students must show their university ID card to board' (ต้องแสดงบัตรนักศึกษา) ส่วนข้ออื่นผิดหมด (ฟรี, ออกทุก 15 นาที, ไม่ต้องลงทะเบียนล่วงหน้า)",
    tipTh: "ข้อคำถาม 'What is true?' ให้ตัดตัวเลือกที่มีคำขัดแย้งกับบทความออกทีละข้อ (free ≠ pay, every 15 min ≠ every hour)",
  },
];
