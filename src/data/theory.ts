import type { TheoryTopic } from "@/types";

/**
 * คลังทฤษฎีและความรู้พื้นฐาน TOEIC (A2 → B1+ Exit Exam)
 * อ่านง่าย กระชับ พร้อมตัวอย่างและทริคตัดช้อยส์สำหรับหน้า /theory
 */
export const THEORY_TOPICS: TheoryTopic[] = [
  {
    id: "theory-pos",
    skill: "grammar",
    level: "A2",
    titleTh: "Part of Speech (ชนิดของคำ) — กวาดคะแนน Part 5",
    subtitleEn: "Noun · Verb · Adjective · Adverb",
    summaryTh:
      "ออกสอบเฉลี่ย 8–10 ข้อต่อชุด แค่ดูคำหน้าและคำหลังช่องว่างก็ตอบได้ภายใน 10 วินาทีโดยไม่ต้องแปลทั้งประโยค",
    keyPoints: [
      {
        heading: "1. คำนาม (Noun: -tion, -ment, -ity, -er)",
        detailTh: "วางหลัง a/an/the, my/our/their, หรือหลัง Adjective และ Preposition",
        exampleEn: "We appreciate your quick response to the proposal.",
        exampleTh: "คำว่า your (แสดงความเป็นเจ้าของ) + quick (Adj) + response (Noun)",
      },
      {
        heading: "2. คำคุณศัพท์ (Adjective: -ful, -al, -ive, -ous, -able)",
        detailTh: "วางหน้าคำนามเพื่อขยายคำนาม หรือวางหลัง Verb to be / become / remain",
        exampleEn: "The new workflow is highly efficient.",
        exampleTh: "วางหลัง is (V. to be) + Adverb (highly) → ตามด้วย Adjective (efficient)",
      },
      {
        heading: "3. กริยาวิเศษณ์ (Adverb: -ly)",
        detailTh: "ขยายกริยา (Verb), ขยาย Adjective หรือวางปิดท้ายประโยคที่สมบูรณ์แล้ว (S+V+O)",
        exampleEn: "Please review the invoice carefully before payment.",
        exampleTh: "ประโยค S+V+O ครบแล้ว จึงเติม Adverb (carefully) ขยาย review",
      },
    ],
    toeicHackTh:
      "เจอช้อยส์รากศัพท์เดียวกัน (เช่น manage / manager / management / managerial) ให้เช็กหน้า-หลังช่องว่างก่อน ไม่ต้องแปลทั้งประโยค!",
  },
  {
    id: "theory-tenses",
    skill: "grammar",
    level: "A2+",
    titleTh: "Tenses ออกสอบบ่อย + คำบอกเวลา (Time Markers)",
    subtitleEn: "Present Perfect · Future · Past Simple",
    summaryTh:
      "TOEIC ชอบให้ 'คำใบ้เวลา' ซ่อนอยู่ในประโยค จับคำใบ้ให้เจอแล้วเลือก Tense ที่คู่กันได้ทันที",
    keyPoints: [
      {
        heading: "1. Present Perfect (has/have + V3)",
        detailTh: "ใช้เมื่อมี since, for + ช่วงเวลา, over the past..., recently, already, yet",
        exampleEn: "Sales have increased steadily since last quarter.",
        exampleTh: "มี since last quarter → ใช้ have increased",
      },
      {
        heading: "2. Future & By the time (will + V1 / will have + V3)",
        detailTh: "มี next week, tomorrow, upcoming, by next Friday",
        exampleEn: "The renovation will be completed by next Monday.",
        exampleTh: "มี by next Monday และประธานถูกกระทำ → ใช้ will be + V3",
      },
      {
        heading: "3. If-Clause / Time Clause (When, Before, After, Once)",
        detailTh: "ประโยคหลังคำเชื่อมเวลา ใช้ Present Simple คู่กับประโยคหลักที่เป็น Future (will)",
        exampleEn: "Once the shipment arrives, we will notify you.",
        exampleTh: "ห้ามใช้ will หลัง Once/When/Before ให้ใช้ V1 (arrives)",
      },
    ],
    toeicHackTh:
      "อย่าลืมเช็ก Passive Voice (be + V3) ด้วย! ถ้าประธานเป็นสิ่งของ เช่น The report / The email มักถูกกระทำ",
  },
  {
    id: "theory-connectors",
    skill: "grammar",
    level: "B1",
    titleTh: "คำเชื่อมประโยค (Conjunctions vs Prepositions)",
    subtitleEn: "Although vs Despite · Because vs Because of",
    summaryTh:
      "จุดวัดคะแนนระดับ 500–650+ ต้องแยกให้ออกว่าหลังช่องว่างเป็น 'ประโยค (S+V)' หรือ 'กลุ่มคำนาม (Noun Phrase)'",
    keyPoints: [
      {
        heading: "1. ขัดแย้ง (ทั้งๆ ที่)",
        detailTh: "Although / Even though + ประโยค (S+V) | Despite / In spite of + คำนาม/V-ing",
        exampleEn: "Despite the delay, the team met the deadline.",
        exampleTh: "the delay ไม่มีกริยาแท้ → ใช้ Despite",
      },
      {
        heading: "2. เหตุผล (เพราะว่า)",
        detailTh: "Because / Since + ประโยค (S+V) | Because of / Due to / Owing to + คำนาม",
        exampleEn: "The flight was postponed due to severe weather.",
        exampleTh: "severe weather เป็นคำนาม → ใช้ due to",
      },
      {
        heading: "3. ช่วงเวลา (ระหว่าง)",
        detailTh: "While + ประโยค (S+V) | During + คำนาม",
        exampleEn: "Please silence your phone during the presentation.",
        exampleTh: "the presentation เป็นคำนาม → ใช้ during",
      },
    ],
    toeicHackTh:
      "สแกนหา Verb แท้หลังช่องว่างภายใน 3 วิ: มี Verb = Conjunction (Although/Because/While) | ไม่มี Verb = Preposition (Despite/Due to/During)",
  },
  {
    id: "theory-vocab",
    skill: "vocab",
    level: "A2",
    titleTh: "คู่คำศัพท์ธุรกิจออกสอบซ้ำ (Top Collocations)",
    subtitleEn: "Office · HR · Logistics · Finance",
    summaryTh:
      "จำคำศัพท์เป็น 'คู่คำที่ชอบมาด้วยกัน' จะช่วยให้ทำ Part 5–6 ได้เร็วและแม่นกว่าจำคำเดี่ยวๆ หลายเท่า",
    keyPoints: [
      {
        heading: "1. งานเอกสารและการประชุม",
        detailTh: "submit a report (ส่งรายงาน), attend a conference (เข้าร่วมประชุม), reschedule an appointment (เลื่อนนัด)",
        exampleEn: "All interns are required to attend the orientation.",
        exampleTh: "attend + event/meeting/orientation ใช้คู่กันเสมอ",
      },
      {
        heading: "2. การเงินและคำสั่งซื้อ",
        detailTh: "issue a refund (คืนเงิน), place an order (สั่งซื้อ), exceed the budget (เกินงบประมาณ)",
        exampleEn: "The store will issue a full refund within seven days.",
        exampleTh: "issue + refund/invoice/receipt ออกสอบบ่อยมาก",
      },
      {
        heading: "3. คำคู่หน้า-หลังที่ออกประจำ",
        detailTh: "eligible for (มีสิทธิ์ได้รับ), responsible for (รับผิดชอบ), comply with (ปฏิบัติตาม)",
        exampleEn: "Full-time staff are eligible for health benefits.",
        exampleTh: "เห็น eligible ให้มองหา for ทันที",
      },
    ],
    toeicHackTh:
      "ฝึกพลิก Flashcards วันละ 10 คำในเมนู 'แฟลชการ์ด / สมุดบันทึก' เพื่อสะสมคำศัพท์ A2→B1+ ให้ครบ 64 คำ!",
  },
  {
    id: "theory-listening",
    skill: "listening",
    level: "A2+",
    titleTh: "สูตรจับคีย์เวิร์ด Listening (Part 1–4)",
    subtitleEn: "WH-Questions · Traps · Paraphrasing",
    summaryTh:
      "พาร์ทฟังคือตัวทำคะแนนพุ่งไวที่สุดสำหรับ Exit Exam ถ้าจับคำถามแรกและหลบตัวลวงเสียงคล้ายได้ คะแนนขึ้นทันที 50–100+",
    keyPoints: [
      {
        heading: "1. Part 2: จับคำแรกให้ขาด (Who/When/Where/Why/How)",
        detailTh: "60% ของคำถาม Part 2 ตัดช้อยส์ได้ทันทีจากคำแรก เช่น Where ตัดช้อยส์เวลาทิ้งเลย",
        exampleEn: "Q: Where is the training manual? → A: On the top shelf.",
        exampleTh: "ได้ยิน Where → ล็อกเป้าหาสถานที่ (On the top shelf)",
      },
      {
        heading: "2. ระวังกับดักเสียงคล้าย (Similar Sound Trap)",
        detailTh: "คำที่ออกเสียงเหมือนโจทย์เป๊ะๆ ในตัวเลือก (เช่น copy vs coffee, board vs abroad) มักเป็นตัวลวง!",
        exampleEn: "Q: Did you copy the report? → Trap: Yes, I love coffee.",
        exampleTh: "อย่าเลือกช้อยส์เพราะได้ยินคำซ้ำเสียงคล้าย ให้ฟังความหมายรวม",
      },
      {
        heading: "3. Part 3–4: อ่านโจทย์ก่อนฟังเสมอ",
        detailTh: "กวาดตาดูคำถาม 3 ข้อก่อนเทปเปิด จะรู้ทันทีว่าต้องดักฟังอะไร (เช่น เหตุผล, อาชีพ, สิ่งที่จะทำต่อ)",
        exampleEn: "Prompt: What does the speaker ask listeners to do?",
        exampleTh: "ดักฟังประโยคคำสั่ง Please... / Make sure to... / Be sure to...",
      },
    ],
    toeicHackTh:
      "ฝึกใน Listening Lab ของเว็บโดยปรับความเร็วเป็น 1.2x บ่อยๆ พอไปเจอความเร็วปกติ 1.0x ในห้องสอบจริงจะรู้สึกช้าและฟังชัดขึ้นมาก!",
  },
  {
    id: "theory-reading",
    skill: "reading",
    level: "B1+",
    titleTh: "เทคนิคอ่านไว Part 7 (Skim & Scan ไม่ต้องแปลทุกคำ)",
    subtitleEn: "Emails · Memos · Notices · Paraphrase",
    summaryTh:
      "Part 7 เวลามีน้อย ห้ามนั่งแปลตั้งแต่บรรทัดแรกจนบรรทัดสุดท้าย ให้เริ่มจาก 'อ่านคำถามก่อน' แล้วสแกนหาคำสำคัญ",
    keyPoints: [
      {
        heading: "1. หาวัตถุประสงค์ (Purpose) ที่ย่อหน้าแรก",
        detailTh: "คำถาม 'Why was this email written?' คำตอบ 90% อยู่ใน 2 ประโยคแรกของอีเมล",
        exampleEn: "I am writing to confirm your reservation for May 12.",
        exampleTh: "เจอ I am writing to... / Please note that... = คำตอบอยู่ตรงนั้นเลย",
      },
      {
        heading: "2. มองหาคำพ้องความหมาย (Paraphrasing)",
        detailTh: "ช้อยส์ที่ถูกมักไม่ก๊อปคำจากบทความตรงๆ แต่เปลี่ยนรูปคำ เช่น free = at no cost, shut down = turn off",
        exampleEn: "Passage: 'complimentary lunch' → Choice: 'a free meal'",
        exampleTh: "complimentary = ฟรี (คำโปรดของข้อสอบ TOEIC!)",
      },
      {
        heading: "3. ข้อ NOT / EXCEPT ให้ไล่เช็กตัวเลขและเงื่อนไข",
        detailTh: "สแกนหาวันที่ เวลา ราคา และสถานที่ในบทความเพื่อตัดข้อที่ตรงกับบทความออก 3 ข้อ",
        exampleEn: "Notice: 'Open Mon–Fri' → False: 'Available on weekends'",
        exampleTh: "ระวังคำบอกเงื่อนไข must / only / not required / except",
      },
    ],
    toeicHackTh:
      "ฝึกจับเวลาจริงในโหมด 'Mini-Mock Exam' เพื่อบริหารเวลาให้เฉลี่ยไม่เกินข้อละ 45 วินาที!",
  },
];
