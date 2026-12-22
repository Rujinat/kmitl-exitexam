import type { Question } from "@/types";

export const QUESTIONS: Question[] = [
  // =========================================================================
  // UNIT 1 (A2): OFFICE SURVIVAL
  // =========================================================================

  // --- u1-l1: Daily Office Essentials (vocab) ---
  {
    id: "q-u1-l1-1",
    lessonId: "u1-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Please _______ the sales chart to your email before sending it to the manager.",
    choices: ["attach", "borrow", "arrive", "repair"],
    correctIndex: 0,
    explanationTh:
      "'attach' แปลว่า แนบ (ไฟล์หรือเอกสาร) ใช้คู่กับ 'to your email' ได้ตรงบริบทที่สุด",
    tipTh: "จำคู่คำ: attach [ไฟล์] to an email = แนบไฟล์ไปกับอีเมล",
  },
  {
    id: "q-u1-l1-2",
    lessonId: "u1-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "All team members worked overtime on Friday to meet the project _______.",
    choices: ["furniture", "deadline", "elevator", "receipt"],
    correctIndex: 1,
    explanationTh:
      "'meet the deadline' เป็นสำนวนธุรกิจที่แปลว่า ทำงานเสร็จทันกำหนดส่ง",
    tipTh: "ทริค TOEIC: เห็นกริยา meet + the _______ ในบริบทงาน มักตอบ deadline!",
  },
  {
    id: "q-u1-l1-3",
    lessonId: "u1-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Conference Room 2B is not _______ this afternoon because the HR team booked it for interviews.",
    choices: ["available", "expensive", "friendly", "narrow"],
    correctIndex: 0,
    explanationTh:
      "'available' แปลว่า ว่างหรือพร้อมใช้งาน ห้องประชุมไม่ว่างเพราะฝ่ายบุคคลจองไว้สัมภาษณ์แล้ว",
    tipTh: "available ออกสอบบ่อยมาก ใช้ได้ทั้งห้องว่าง (room is available) และคนว่าง (I am available)",
  },
  {
    id: "q-u1-l1-4",
    lessonId: "u1-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Please contact the IT _______ if you need help resetting your office password.",
    choices: ["package", "department", "customer", "calendar"],
    correctIndex: 1,
    explanationTh:
      "'IT department' แปลว่า แผนกไอที ซึ่งเป็นหน่วยงานที่ดูแลเรื่องรหัสผ่านและระบบคอมพิวเตอร์",
    tipTh: "ชื่อแผนกในบริษัทใช้คู่กับ department เช่น HR department, Accounting department, IT department",
  },
  {
    id: "q-u1-l1-5",
    lessonId: "u1-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "A technician will come tomorrow morning to _______ the broken copy machine on the fourth floor.",
    choices: ["deliver", "invite", "repair", "attend"],
    correctIndex: 2,
    explanationTh:
      "'repair' แปลว่า ซ่อมแซม สอดคล้องกับคำว่า 'technician' (ช่างเทคนิค) และ 'broken copy machine' (เครื่องถ่ายเอกสารเสีย)",
    tipTh: "จับคำใบ้ในประโยค: technician / broken / out of order มักคู่กับ repair หรือ fix",
  },

  // --- u1-l2: Core Tenses & Prepositions (grammar) ---
  {
    id: "q-u1-l2-1",
    lessonId: "u1-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The accounting team _______ the weekly expense report every Friday afternoon.",
    choices: ["review", "reviews", "reviewing", "reviewed"],
    correctIndex: 1,
    explanationTh:
      "มีคำบอกความถี่ 'every Friday afternoon' จึงใช้ Present Simple และประธาน 'The accounting team' เป็นเอกพจน์ กริยาจึงต้องเติม -s เป็น 'reviews'",
    tipTh: "ทริค Tense: เห็น every day/week/Friday ให้เลือก Present Simple และเช็กประธานเอกพจน์-พหูพจน์ให้ดี",
  },
  {
    id: "q-u1-l2-2",
    lessonId: "u1-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Ms. Ananya _______ a new set of monitors for the design lab yesterday.",
    choices: ["orders", "will order", "ordered", "is ordering"],
    correctIndex: 2,
    explanationTh:
      "มีคำบอกเวลาอดีต 'yesterday' (เมื่อวานนี้) จึงต้องใช้ Past Simple Tense คือ 'ordered'",
    tipTh: "เห็นคำว่า yesterday, last week, ago ให้พุ่งเป้าไปที่ V.2 (Past Simple) ทันที",
  },
  {
    id: "q-u1-l2-3",
    lessonId: "u1-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The orientation session for new interns begins _______ 9:00 A.M. in Auditorium 1.",
    choices: ["in", "on", "at", "to"],
    correctIndex: 2,
    explanationTh:
      "การใช้คำบุพบทบอกเวลา: 'at' ใช้กับเวลาที่ระบุเป็นนาฬิกา (at 9:00 A.M.)",
    tipTh: "จำสูตร IN-ON-AT: IN (เดือน/ปี) — ON (วัน/วันที่) — AT (เวลานาฬิกา)",
  },
  {
    id: "q-u1-l2-4",
    lessonId: "u1-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Mr. Kato left _______ laptop charger in the main conference room after lunch.",
    choices: ["he", "him", "his", "himself"],
    correctIndex: 2,
    explanationTh:
      "หน้าคำนาม 'laptop charger' ต้องใช้คำคุณศัพท์แสดงความเป็นเจ้าของ (Possessive Adjective) ของผู้ชาย คือ 'his'",
    tipTh: "ทริค Pronoun: หน้าคำนามต้องใช้ my, your, his, her, its, our, their เสมอ",
  },
  {
    id: "q-u1-l2-5",
    lessonId: "u1-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Our company will open a new branch office in Chiang Mai _______ October.",
    choices: ["in", "on", "at", "by"],
    correctIndex: 0,
    explanationTh:
      "ชื่อเดือน (October) ที่ไม่มีวันที่กำกับ ต้องใช้คำบุพบท 'in' (in October)",
    tipTh: "ระวังกับดัก! in October (มีแค่เดือน) แต่ on October 15 (มีวันที่ด้วยใช้ on)",
  },

  // --- u1-l3: Quick Office Q&A (listening) ---
  {
    id: "q-u1-l3-1",
    lessonId: "u1-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "When does the staff meeting start?",
    audioAccent: "en-US",
    choices: [
      "In the large meeting room.",
      "At ten-thirty this morning.",
      "Yes, all staff members are here.",
      "Mr. Somchai will lead it.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถามขึ้นต้นด้วย 'When' (เมื่อไหร่) คำตอบจึงต้องบอกเวลา คือ 'At ten-thirty this morning.'",
    tipTh: "Part 2 ฟังคำแรกให้ชัด: When = เวลา, Where = สถานที่, Who = คน",
  },
  {
    id: "q-u1-l3-2",
    lessonId: "u1-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Where is the nearest printer?",
    audioAccent: "en-GB",
    choices: [
      "It prints twenty pages per minute.",
      "We ran out of black ink.",
      "Right down the hall next to the kitchen.",
      "Tomorrow afternoon around three.",
    ],
    correctIndex: 2,
    explanationTh:
      "คำถามขึ้นต้นด้วย 'Where' ถามหาตำแหน่งของเครื่องพิมพ์ คำตอบที่ถูกต้องคือ 'Right down the hall next to the kitchen.'",
    tipTh: "ระวังตัวหลอกเสียงคล้าย เช่น โจทย์มี printer ตัวเลือก A มีคำว่า prints มักเป็นตัวหลอก!",
  },
  {
    id: "q-u1-l3-3",
    lessonId: "u1-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Who is responsible for ordering office supplies?",
    audioAccent: "en-US",
    choices: [
      "Ploy from the administration team.",
      "They arrived by courier this morning.",
      "About five hundred baht per box.",
      "Yes, we need more sticky notes.",
    ],
    correctIndex: 0,
    explanationTh:
      "คำถาม 'Who' ถามหาบุคคลที่รับผิดชอบการสั่งซื้ออุปกรณ์สำนักงาน คำตอบที่ระบุชื่อคน/แผนกคือ 'Ploy from the administration team.'",
    tipTh: "คำถาม Who ตอบได้ทั้งชื่อคน ตำแหน่งงาน (the manager) หรือชื่อแผนก (HR)",
  },
  {
    id: "q-u1-l3-4",
    lessonId: "u1-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Did you receive the package from our Bangkok office?",
    audioAccent: "en-US",
    choices: [
      "No, I haven't been to Bangkok yet.",
      "Yes, it's sitting on your desk right now.",
      "At the post office across the street.",
      "He packed his suitcase last night.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถาม Yes/No ถามว่าได้รับพัสดุหรือยัง คำตอบที่ตรงประเด็นคือ 'Yes, it's sitting on your desk right now.'",
    tipTh: "ระวังตัวหลอกคำซ้ำ (Bangkok / post office / packed) ให้ฟังความหมายรวมของประโยค",
  },
  {
    id: "q-u1-l3-5",
    lessonId: "u1-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "How much does a monthly parking pass cost?",
    audioAccent: "en-GB",
    choices: [
      "You can park on the second floor.",
      "It's six hundred baht per month.",
      "Because the car park is full.",
      "Once every Tuesday.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถาม 'How much' ถามราคา คำตอบที่บอกจำนวนเงินคือ 'It's six hundred baht per month.'",
    tipTh: "How much = ราคา/ปริมาณ, How many = จำนวนนับ, How long = ระยะเวลา",
  },

  // --- u1-l4: Notices & Schedules (reading) ---
  {
    id: "q-u1-l4-1",
    lessonId: "u1-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "OFFICE NOTICE: Cafeteria Hours\nEffective Monday, March 4, the building cafeteria will open at 7:30 A.M. instead of 8:00 A.M. to serve breakfast to early-shift employees. Lunch service remains from 11:30 A.M. to 2:00 P.M. Please note that the cafeteria is closed on weekends.",
    prompt: "What time will the cafeteria open starting March 4?",
    choices: ["7:30 A.M.", "8:00 A.M.", "11:30 A.M.", "2:00 P.M."],
    correctIndex: 0,
    explanationTh:
      "ประกาศระบุว่าตั้งแต่วันจันทร์ที่ 4 มี.ค. โรงอาหารจะเปิดเวลา 7:30 A.M. แทนเวลาเดิม 8:00 A.M.",
    tipTh: "เจอคำว่า 'instead of' (แทนที่) ให้โฟกัสตัวเลขด้านหน้าคำนี้ เพราะเป็นข้อมูลใหม่!",
  },
  {
    id: "q-u1-l4-2",
    lessonId: "u1-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "NEW EMPLOYEE ORIENTATION SCHEDULE — Room 302\n09:00 A.M. – Welcome & ID Badge Pickup\n10:00 A.M. – Company Policies with HR\n11:15 A.M. – IT Laptop Setup\n12:30 P.M. – Team Lunch (1st Floor Cafe)",
    prompt: "What will new employees do at 11:15 A.M.?",
    choices: [
      "Pick up their ID badges",
      "Learn about company policies",
      "Set up their work laptops",
      "Have lunch at the cafe",
    ],
    correctIndex: 2,
    explanationTh:
      "ตามตารางเวลา 11:15 A.M. คือกิจกรรม 'IT Laptop Setup' (ตั้งค่าแล็ปท็อปทำงาน)",
    tipTh: "ข้อสอบตาราง (Schedule) ง่ายและเก็บคะแนนเร็วมาก! กวาดตาหาเวลาที่โจทย์ถามแล้วอ่านบรรทัดนั้นได้เลย",
  },
  {
    id: "q-u1-l4-3",
    lessonId: "u1-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "REMINDER: Visitor Security Policy\nAll visitors must sign in at the front reception desk and show a valid photo ID. Reception staff will issue a temporary visitor badge, which must be worn at all times inside the building. Badges should be returned before leaving.",
    prompt: "What must visitors show at the reception desk?",
    choices: [
      "A business card",
      "A valid photo ID",
      "An email confirmation",
      "A parking ticket",
    ],
    correctIndex: 1,
    explanationTh:
      "ประโยคแรกระบุว่า 'All visitors must sign in at the front reception desk and show a valid photo ID.'",
    tipTh: "คำว่า must / required to ในประกาศมักเป็นจุดที่ข้อสอบชอบหยิบมาตั้งคำถาม",
  },
  {
    id: "q-u1-l4-4",
    lessonId: "u1-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "MAINTENANCE ALERT\nThe main elevator in Building A will be out of service on Wednesday from 1:00 P.M. to 3:00 P.M. for routine safety inspection. During this period, staff and visitors are asked to use the stairs or the service elevator near the east entrance.",
    prompt: "Why will the main elevator be unavailable on Wednesday afternoon?",
    choices: [
      "It is being replaced with a larger model.",
      "It is undergoing a routine safety inspection.",
      "The east entrance is closed for cleaning.",
      "Power will be turned off in Building A.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประกาศแจ้งว่าลิฟต์หลักปิดใช้งานชั่วคราว 'for routine safety inspection' (เพื่อตรวจสอบความปลอดภัยตามรอบปกติ)",
    tipTh: "คำว่า 'out of service' แปลว่า ปิดปรับปรุง/ไม่พร้อมใช้งาน พบบ่อยมากในป้ายประกาศ TOEIC",
  },
  {
    id: "q-u1-l4-5",
    lessonId: "u1-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "CAMPUS BOOKSTORE SALE\nShow your student or staff ID card this Friday to receive 20% off all notebooks, pens, and desk organizers. Textbooks and electronic calculators are excluded from this promotion. Store hours: 8:30 A.M. – 5:30 P.M.",
    prompt: "Which item is NOT included in the 20% discount?",
    choices: ["Notebooks", "Pens", "Desk organizers", "Textbooks"],
    correctIndex: 3,
    explanationTh:
      "ป้ายระบุว่า 'Textbooks and electronic calculators are excluded from this promotion.' (หนังสือเรียนและเครื่องคิดเลขไม่ร่วมรายการลดราคา)",
    tipTh: "จำคำว่า 'excluded' = ยกเว้น/ไม่รวม (ตรงข้ามกับ included) ข้อสอบ NOT ชอบออกคำนี้!",
  },

  // =========================================================================
  // UNIT 2 (A2+): BUSINESS FLOW
  // =========================================================================

  // --- u2-l1: Meetings & Business Travel (vocab) ---
  {
    id: "q-u2-l1-1",
    lessonId: "u2-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Please read the meeting _______ before 10:00 A.M. so you know which topics we will discuss.",
    choices: ["agenda", "luggage", "receipt", "warehouse"],
    correctIndex: 0,
    explanationTh:
      "'agenda' แปลว่า วาระการประชุม ซึ่งระบุหัวข้อ (topics) ที่จะหารือกันในการประชุม",
    tipTh: "จำคำคู่: meeting agenda (วาระการประชุม) และ meeting minutes (รายงานการประชุม)",
  },
  {
    id: "q-u2-l1-2",
    lessonId: "u2-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The travel coordinator emailed our complete _______, including flight numbers and hotel addresses.",
    choices: ["inventory", "itinerary", "warranty", "applicant"],
    correctIndex: 1,
    explanationTh:
      "'itinerary' แปลว่า กำหนดการเดินทาง ซึ่งรวมรายละเอียดเที่ยวบินและโรงแรม",
    tipTh: "เห็น flight numbers / hotel addresses / travel coordinator ให้คิดถึง itinerary ทันที",
  },
  {
    id: "q-u2-l1-3",
    lessonId: "u2-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Because two key directors are sick, we need to _______ the budget review until next Tuesday.",
    choices: ["postpone", "manufacture", "deliver", "collect"],
    correctIndex: 0,
    explanationTh:
      "'postpone' แปลว่า เลื่อนออกไป (postpone ... until next Tuesday)",
    tipTh: "จำคำพ้องความหมาย: postpone = put off = reschedule = delay (เลื่อนเวลาออกไป)",
  },
  {
    id: "q-u2-l1-4",
    lessonId: "u2-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The hotel's grand ballroom is large enough to _______ up to 400 conference guests.",
    choices: ["revise", "notify", "accommodate", "confirm"],
    correctIndex: 2,
    explanationTh:
      "'accommodate' แปลว่า รองรับ (จำนวนคน) ใช้คู่กับ 'up to 400 guests' ได้อย่างเป็นธรรมชาติ",
    tipTh: "accommodate + [จำนวนคน] = รองรับคนได้จำนวน... ออกสอบทั้ง Part 5 และ Part 7",
  },
  {
    id: "q-u2-l1-5",
    lessonId: "u2-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Please _______ the HR office at least three days in advance if you plan to take personal leave.",
    choices: ["notify", "arrive", "depend", "belong"],
    correctIndex: 0,
    explanationTh:
      "'notify' แปลว่า แจ้งให้ทราบ (notify someone) ใช้ในบริบทการแจ้งลางานล่วงหน้า",
    tipTh: "notify + คน/แผนก (ไม่ต้องมี to!) ต่างจาก inform someone of something",
  },

  // --- u2-l2: Word Forms & Modals (grammar) ---
  {
    id: "q-u2-l2-1",
    lessonId: "u2-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The marketing team created a very _______ presentation for our international partners.",
    choices: ["impress", "impressive", "impressively", "impression"],
    correctIndex: 1,
    explanationTh:
      "โครงสร้าง 'a + very + [Adj] + presentation (Noun)' ต้องใช้ Adjective คือ 'impressive' เพื่อขยายคำนาม presentation",
    tipTh: "ทริค Suffix: คำลงท้าย -ive (impressive, effective, productive) มักเป็น Adjective วางหน้าคำนาม",
  },
  {
    id: "q-u2-l2-2",
    lessonId: "u2-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Passengers _______ present both a boarding pass and a passport at the departure gate.",
    choices: ["must", "are", "have", "were"],
    correctIndex: 0,
    explanationTh:
      "หลังช่องว่างเป็นกริยาช่อง 1 ไม่ผัน 'present' จึงต้องใช้ Modal Verb 'must' (ต้อง) เพื่อให้โครงสร้างถูกต้อง (must + V.inf)",
    tipTh: "Modal Verbs (must, should, can, will, may) ตามด้วย V.inf (กริยาไม่ผัน) เสมอ!",
  },
  {
    id: "q-u2-l2-3",
    lessonId: "u2-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The new express train is much _______ than the older commuter model.",
    choices: ["fast", "faster", "fastest", "fastly"],
    correctIndex: 1,
    explanationTh:
      "มีคำว่า 'than' และ 'much' นำหน้า แสดงการเปรียบเทียบขั้นกว่า (Comparative) จึงต้องใช้ 'faster'",
    tipTh: "เห็นคำว่า 'than' = ขั้นกว่า (-er หรือ more) และคำว่า much / far / even ใช้วางหน้าขั้นกว่าเพื่อเน้นความหมาย",
  },
  {
    id: "q-u2-l2-4",
    lessonId: "u2-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "We need to finish the quarterly audit _______ we can submit the tax forms on Friday.",
    choices: ["so that", "because of", "during", "despite"],
    correctIndex: 0,
    explanationTh:
      "หลังช่องว่างเป็นประโยคสมบูรณ์ (we can submit...) และสื่อจุดประสงค์ (เพื่อที่จะ...) จึงใช้ 'so that'",
    tipTh: "so that + S + can/will + V.inf = เพื่อที่จะ... ส่วน because of / during / despite ต้องตามด้วยคำนาม",
  },
  {
    id: "q-u2-l2-5",
    lessonId: "u2-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "Ms. Narisa spoke _______ during the client negotiation and answered every question calmly.",
    choices: ["clear", "clarity", "clearly", "clearing"],
    correctIndex: 2,
    explanationTh:
      "ต้องการคำขยายกริยา 'spoke' (พูดอย่างชัดเจน) จึงต้องใช้ Adverb ลงท้ายด้วย -ly คือ 'clearly'",
    tipTh: "กริยาแท้ (spoke, worked, responded) + Adverb (-ly) เป็นแพตเทิร์นที่ออกสอบ Part 5 บ่อยที่สุด",
  },

  // --- u2-l3: Office Dialogues & Updates (listening) ---
  {
    id: "q-u2-l3-1",
    lessonId: "u2-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Would you like to book a morning flight or an afternoon one?",
    audioAccent: "en-US",
    choices: [
      "Yes, I like flying very much.",
      "The morning flight works better for my schedule.",
      "It departs from Gate 14.",
      "About two hours by plane.",
    ],
    correctIndex: 1,
    explanationTh:
      "คำถามให้เลือก (A or B) ไม่ควรตอบ Yes/No แต่ควรเลือกตัวเลือกใดตัวเลือกหนึ่ง คือ 'The morning flight works better...'",
    tipTh: "ทริค Part 2: คำถามที่มี 'or' (Choice Question) ตัดตัวเลือกที่ขึ้นต้นด้วย Yes/No ทิ้งก่อนได้เลย!",
  },
  {
    id: "q-u2-l3-2",
    lessonId: "u2-l3",
    skill: "listening",
    toeicPart: 2,
    prompt: "Listen to the question and choose the best response.",
    audioScript: "Why was the marketing workshop moved to Friday?",
    audioAccent: "en-GB",
    choices: [
      "Because the guest speaker is out of town on Thursday.",
      "In the training center downstairs.",
      "Around thirty employees attended.",
      "Yes, we moved the chairs already.",
    ],
    correctIndex: 0,
    explanationTh:
      "คำถาม 'Why' ถามหาเหตุผล คำตอบที่ถูกต้องคือ 'Because the guest speaker is out of town on Thursday.'",
    tipTh: "คำถาม Why มักตอบด้วย Because / Since / Due to หรือบอกเหตุผลตรงๆ",
  },
  {
    id: "q-u2-l3-3",
    lessonId: "u2-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What does the woman ask the man to do?",
    audioScript:
      "Woman: Hi David, have you printed the agendas for the 2:00 P.M. client meeting? Man: Not yet—I was waiting for the updated sales numbers from Sarah. Woman: She just sent them. Could you print twenty copies and leave them on the conference table?",
    audioAccent: "en-US",
    choices: [
      "Email the updated sales numbers to Sarah",
      "Print twenty copies of the agenda",
      "Reschedule the meeting to 3:00 P.M.",
      "Reserve a larger conference room",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้หญิงขอร้องผู้ชายในประโยคสุดท้ายว่า 'Could you print twenty copies and leave them on the conference table?'",
    tipTh: "คำถาม 'What does X ask Y to do?' ให้ตั้งใจฟังประโยคคำขออย่าง Could you..., Would you mind..., Please...",
  },
  {
    id: "q-u2-l3-4",
    lessonId: "u2-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "Where are the speakers most likely going next?",
    audioScript:
      "Man: Our flight to Singapore is delayed by ninety minutes due to heavy rain. Woman: That's frustrating, but at least we have time to eat. Let's head to the business lounge near Gate B4 so we can grab lunch and answer emails.",
    audioAccent: "en-US",
    choices: [
      "To the baggage claim area",
      "To the hotel shuttle stop",
      "To the business lounge near Gate B4",
      "To the airline ticket counter",
    ],
    correctIndex: 2,
    explanationTh:
      "ผู้หญิงชวนว่า 'Let's head to the business lounge near Gate B4...' แปลว่าทั้งคู่จะเดินไปที่ห้องรับรองธุรกิจใกล้ประตู B4",
    tipTh: "ฟังสำนวนชักชวนอย่าง 'Let's head to...' (ไปที่...กันเถอะ) ซึ่งมักเป็นคำตอบของคำถามสถานที่ถัดไป",
  },
  {
    id: "q-u2-l3-5",
    lessonId: "u2-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What problem does the man mention?",
    audioScript:
      "Man: Hello, I'm calling about my hotel reservation for next week under the name Kenji Sato. I booked a single room for three nights, but the confirmation email shows only two nights. Woman: I apologize for the mistake, Mr. Sato. Let me extend your stay right now.",
    audioAccent: "en-GB",
    choices: [
      "He was charged twice for his room.",
      "His confirmation email has the wrong number of nights.",
      "The hotel has no single rooms available.",
      "His flight to the city was canceled.",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้ชายแจ้งปัญหาว่าจองไว้ 3 คืน แต่อีเมลยืนยันระบุแค่ 2 คืน ('shows only two nights')",
    tipTh: "ในบทสนทนาแจ้งปัญหา คำตอบมักตามหลังคำเชื่อม 'but' (จองแบบนี้... but เกิดปัญหาแบบนี้)",
  },

  // --- u2-l4: Emails & Internal Memos (reading) ---
  {
    id: "q-u2-l4-1",
    lessonId: "u2-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "To: Engineering Team\nFrom: Chaiwat K., Project Lead\nSubject: Weekly Sync Moved\n\nHi everyone, since several engineers will be visiting the Rayong factory on Wednesday morning, I am moving our weekly sync from Wednesday at 10:00 A.M. to Thursday at 2:00 P.M. Please add any urgent items to the shared agenda by Wednesday evening.",
    prompt: "When will the weekly sync take place this week?",
    choices: [
      "Wednesday at 10:00 A.M.",
      "Wednesday evening",
      "Thursday at 10:00 A.M.",
      "Thursday at 2:00 P.M.",
    ],
    correctIndex: 3,
    explanationTh:
      "อีเมลระบุว่าย้ายการประชุมจากวันพุธ 10:00 น. ไปเป็น 'Thursday at 2:00 P.M.'",
    tipTh: "โครงสร้าง 'moving X from [เวลาเก่า] to [เวลาใหม่]' ให้เลือกข้อมูลหลังคำว่า 'to' เสมอ",
  },
  {
    id: "q-u2-l4-2",
    lessonId: "u2-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "INTERNAL MEMO\nTo: All Staff\nFrom: Facilities Management\nDate: April 18\nSubject: Air Conditioning Upgrade\n\nTechnicians will replace the cooling units on the fifth floor this Saturday, April 20. Staff who need to work over the weekend are advised to use the hot-desking zone on the third floor, where Wi-Fi and power outlets will operate normally.",
    prompt: "What should fifth-floor staff do if they need to work on Saturday?",
    choices: [
      "Work from home without logging in",
      "Use the hot-desking zone on the third floor",
      "Contact the technicians before arriving",
      "Bring their own portable fans",
    ],
    correctIndex: 1,
    explanationTh:
      "บันทึกข้อความแนะนำพนักงานที่ต้องทำงานวันเสาร์ให้ไปใช้ 'the hot-desking zone on the third floor'",
    tipTh: "คำว่า 'are advised to' / 'are encouraged to' แปลว่า ได้รับคำแนะนำให้ทำ... มักตรงกับคำถาม What should X do?",
  },
  {
    id: "q-u2-l4-3",
    lessonId: "u2-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "From: reservations@skylinehotels.com\nTo: pimchanok@kmitl-tech.co.th\nSubject: Booking Confirmation #SH-8821\n\nDear Ms. Pimchanok,\nYour Deluxe King room is confirmed for check-in on November 12 and check-out on November 15. Daily breakfast is included in your corporate rate. Free cancellation is available up to 48 hours before arrival.",
    prompt: "What is included in Ms. Pimchanok's corporate rate?",
    choices: [
      "Airport limousine transfer",
      "Daily breakfast",
      "Meeting room rental",
      "Laundry service",
    ],
    correctIndex: 1,
    explanationTh:
      "อีเมลยืนยันการจองระบุว่า 'Daily breakfast is included in your corporate rate.'",
    tipTh: "สแกนหาคำว่า 'included' ในอีเมลโรงแรม/ตั๋วเครื่องบินเพื่อตอบคำถามเรื่องสิทธิพิเศษได้ทันที",
  },
  {
    id: "q-u2-l4-4",
    lessonId: "u2-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "To: All Department Heads\nFrom: Finance Office\nSubject: Q2 Travel Budget Requests\n\nPlease submit your department's estimated travel expenses for Q2 using Form TR-4 by Friday, March 29. Any request exceeding 50,000 THB must include a brief justification and the vice president's signature.",
    prompt: "What is required for a travel budget request over 50,000 THB?",
    choices: [
      "Approval from the HR department",
      "Three separate hotel quotes",
      "A brief justification and the vice president's signature",
      "Submission at least one month early",
    ],
    correctIndex: 2,
    explanationTh:
      "ประโยคสุดท้ายระบุเงื่อนไขของคำขอที่เกิน 50,000 บาทว่า 'must include a brief justification and the vice president's signature'",
    tipTh: "คำว่า 'exceeding' แปลว่า เกินกว่า (= over / more than) จำไว้ใช้เชื่อมคำในโจทย์กับบทความ!",
  },
  {
    id: "q-u2-l4-5",
    lessonId: "u2-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "Hi Ben,\nThanks for sending the draft brochure so quickly. The layout looks clean, and the product photos are sharp. Before we send it to the print shop, could you double-check the phone number on the back cover? I think the last two digits are reversed.\nBest,\nTanya",
    prompt: "Why did Tanya write to Ben?",
    choices: [
      "To ask him to check a possible error in the brochure",
      "To request new product photographs",
      "To cancel the order with the print shop",
      "To invite him to a design meeting",
    ],
    correctIndex: 0,
    explanationTh:
      "Tanya ชมเลย์เอาต์และรูปภาพ แต่ขอให้ Ben ตรวจเบอร์โทรศัพท์บนปกหลังอีกครั้งเพราะคิดว่าเลขสองตัวท้ายสลับกัน ('digits are reversed')",
    tipTh: "อีเมลสั้นมักมีโครงสร้าง: ขอบคุณ/ชม → ตามด้วยคำขอหรือปัญหาที่แท้จริงในประโยคกลางๆ",
  },

  // =========================================================================
  // UNIT 3 (B1): CORPORATE CORE
  // =========================================================================

  // --- u3-l1: HR, Finance & Logistics (vocab) ---
  {
    id: "q-u3-l1-1",
    lessonId: "u3-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The company will _______ employees for approved taxi fares and meals during out-of-town business trips.",
    choices: ["reimburse", "recruit", "dispatch", "negotiate"],
    correctIndex: 0,
    explanationTh:
      "'reimburse' แปลว่า จ่ายเงินคืน/ชดเชยค่าใช้จ่าย (reimburse someone for expenses) ตรงกับบริบทการเบิกค่าแท็กซี่และค่าอาหาร",
    tipTh: "จำโครงสร้าง: reimburse + [คน] + for + [ค่าใช้จ่าย] ออกสอบ TOEIC บ่อยมาก!",
  },
  {
    id: "q-u3-l1-2",
    lessonId: "u3-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Full-time staff who have completed their 90-day probation period are _______ for the annual dental benefit.",
    choices: ["eligible", "confidential", "tentative", "fragile"],
    correctIndex: 0,
    explanationTh:
      "'eligible for' แปลว่า มีสิทธิ์ได้รับ (สวัสดิการ/ส่วนลด/ทุน) ใช้คู่กับบุพบท 'for' เสมอ",
    tipTh: "เห็นคำว่า '_______ for' ในบริบทสวัสดิการ HR หรือโปรโมชัน ให้เล็งคำว่า eligible หรือ qualified",
  },
  {
    id: "q-u3-l1-3",
    lessonId: "u3-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Online orders placed before 1:00 P.M. are usually _______ from our Bangna warehouse on the same afternoon.",
    choices: ["allocated", "dispatched", "negotiated", "recruited"],
    correctIndex: 1,
    explanationTh:
      "'dispatched' แปลว่า ถูกส่งออก (สินค้า/พัสดุ) จากคลังสินค้า ซึ่งสอดคล้องกับ 'online orders' และ 'warehouse'",
    tipTh: "ศัพท์ Logistics ที่ออกบ่อย: dispatch (ส่งออก), warehouse (คลังสินค้า), shipment (ล็อตสินค้า), customs (ศุลกากร)",
  },
  {
    id: "q-u3-l1-4",
    lessonId: "u3-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "The board agreed to _______ an additional two million baht to the AI research division next quarter.",
    choices: ["allocate", "attend", "operate", "inspect"],
    correctIndex: 0,
    explanationTh:
      "'allocate' แปลว่า จัดสรร (งบประมาณ/ทรัพยากร) ใช้คู่กับ 'funds/money/resources to [แผนก]'",
    tipTh: "จำคู่คำการเงิน: allocate funds / budget to [department] = จัดสรรงบประมาณให้แผนก...",
  },
  {
    id: "q-u3-l1-5",
    lessonId: "u3-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Every new laptop sold by SiamTech includes a two-year _______ covering both parts and labor.",
    choices: ["revenue", "warranty", "agenda", "attrition"],
    correctIndex: 1,
    explanationTh:
      "'warranty' แปลว่า การรับประกันสินค้า ซึ่งครอบคลุมทั้งอะไหล่และค่าแรง ('parts and labor')",
    tipTh: "คำใบ้ 'parts and labor' หรือ 'two-year' มักคู่กับ warranty (การรับประกันสินค้า)",
  },

  // --- u3-l2: Passive, Relatives & Clauses (grammar) ---
  {
    id: "q-u3-l2-1",
    lessonId: "u3-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The annual financial report _______ by an independent auditing firm before it is published.",
    choices: ["reviews", "must be reviewed", "reviewing", "has reviewed"],
    correctIndex: 1,
    explanationTh:
      "ประธาน 'The annual financial report' เป็นสิ่งของ ถูกตรวจสอบโดยบริษัทสอบบัญชี ('by an independent auditing firm') จึงต้องใช้ Passive Voice คือ 'must be reviewed'",
    tipTh: "Modal Passive = Modal (must/should/will) + be + V.3 ใช้เมื่อประธานเป็นผู้ถูกกระทำ",
  },
  {
    id: "q-u3-l2-2",
    lessonId: "u3-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The candidate _______ portfolio impressed the hiring panel was offered the senior UX designer position.",
    choices: ["who", "whom", "whose", "which"],
    correctIndex: 2,
    explanationTh:
      "หลังช่องว่างมีคำนาม 'portfolio' ที่เป็นของ 'The candidate' จึงต้องใช้ Relative Pronoun แสดงความเป็นเจ้าของคือ 'whose' (ผู้ซึ่งพอร์ตโฟลิโอของเขา...)",
    tipTh: "ทริค Relative Pronoun: [คน] + whose + [คำนามที่คนนั้นเป็นเจ้าของ] ออกสอบ Part 5 บ่อยมาก!",
  },
  {
    id: "q-u3-l2-3",
    lessonId: "u3-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "If the supplier _______ the spare parts by noon tomorrow, our factory can resume production immediately.",
    choices: ["delivers", "delivered", "will deliver", "delivering"],
    correctIndex: 0,
    explanationTh:
      "ประโยคเงื่อนไขแบบที่ 1 (First Conditional): If + Present Simple (delivers), S + can/will + V.inf (ห้ามใช้ will หลัง If)",
    tipTh: "กฎเหล็ก If-Clause: หลัง If ที่พูดถึงอนาคต ห้ามใส่ will เด็ดขาด ให้ใช้ Present Simple (V.1/V.s) แทน!",
  },
  {
    id: "q-u3-l2-4",
    lessonId: "u3-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The operations manager suggested _______ the warehouse layout to reduce packing times.",
    choices: ["reorganize", "to reorganize", "reorganizing", "reorganized"],
    correctIndex: 2,
    explanationTh:
      "กริยา 'suggest' เมื่อตามด้วยกริยาอีกตัวทันที ต้องใช้รูป Gerund (V-ing) คือ 'reorganizing'",
    tipTh: "จำกลุ่มกริยาตามด้วย V-ing: suggest, recommend, consider, avoid, postpone, finish + V-ing!",
  },
  {
    id: "q-u3-l2-5",
    lessonId: "u3-l2",
    skill: "grammar",
    toeicPart: 6,
    prompt:
      "Employees interested in joining the mentorship program are encouraged _______ the online registration form by Friday.",
    choices: ["complete", "completing", "to complete", "completed"],
    correctIndex: 2,
    explanationTh:
      "โครงสร้าง Passive ของกริยา encourage คือ 'be encouraged + to + V.inf' (ได้รับการสนับสนุนให้ทำ...)",
    tipTh: "กลุ่มกริยา be encouraged / be required / be asked / be expected ตามด้วย 'to + V.inf' เสมอ",
  },

  // --- u3-l3: Voicemails & Team Talks (listening) ---
  {
    id: "q-u3-l3-1",
    lessonId: "u3-l3",
    skill: "listening",
    toeicPart: 4,
    prompt: "Why is the speaker leaving this voicemail?",
    audioScript:
      "Hi Ms. Chutima, this is Daniel from GreenLine Logistics. I'm calling to let you know that your shipment of solar panels cleared customs this morning. Our driver will deliver the crates to your Ladkrabang facility tomorrow between 9:00 and 11:00 A.M. Please call me back at 555-0192 if someone won't be available to sign for them.",
    audioAccent: "en-US",
    choices: [
      "To request missing customs paperwork",
      "To confirm the delivery window for a shipment",
      "To apologize for damaged solar panels",
      "To change the billing address on an invoice",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้พูดโทรมาแจ้งว่าสินค้าผ่านศุลกากรแล้ว และยืนยันช่วงเวลาจัดส่งคือพรุ่งนี้ระหว่าง 9:00–11:00 น.",
    tipTh: "ทริค Part 4 Voicemail: วัตถุประสงค์ของการโทรมักอยู่ในประโยคที่ 2 หลังคำว่า 'I'm calling to...'",
  },
  {
    id: "q-u3-l3-2",
    lessonId: "u3-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What does the woman recommend doing?",
    audioScript:
      "Man: Our customer support team has been overwhelmed with calls since the new mobile app launched. Woman: I noticed the average wait time jumped to twelve minutes. Why don't we add a short FAQ chatbot on the homepage so users can reset passwords themselves? Man: Good idea—I'll bring that up with the developers today.",
    audioAccent: "en-US",
    choices: [
      "Hiring ten temporary call-center agents",
      "Delaying the launch of the mobile app",
      "Adding an FAQ chatbot to the homepage",
      "Shortening the customer support operating hours",
    ],
    correctIndex: 2,
    explanationTh:
      "ผู้หญิงเสนอแนะว่า 'Why don't we add a short FAQ chatbot on the homepage...' เพื่อช่วยลดปริมาณสายเรียกเข้า",
    tipTh: "คำถาม 'What does X recommend/suggest?' ให้จับสัญญาณวลี 'Why don't we...', 'How about...', 'We should...'",
  },
  {
    id: "q-u3-l3-3",
    lessonId: "u3-l3",
    skill: "listening",
    toeicPart: 4,
    prompt: "What are employees reminded to do before Friday?",
    audioScript:
      "Good afternoon, everyone. Before we wrap up today's town hall, HR has one quick reminder. The open enrollment period for next year's health insurance plans closes this Friday at 5:00 P.M. Even if you want to keep your current plan, you must log into the employee portal and click confirm so your coverage doesn't lapse.",
    audioAccent: "en-GB",
    choices: [
      "Submit a medical certificate to HR",
      "Confirm their health insurance choice on the portal",
      "Attend an extra town hall meeting on Friday",
      "Switch to a different insurance provider",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้ประกาศย้ำว่าถึงแม้ต้องการใช้แผนประกันเดิม พนักงานก็ต้องเข้า portal ไปกด confirm ภายในวันศุกร์เวลา 17:00 น.",
    tipTh: "ฟังคำเน้นอย่าง 'Even if...' และ 'you must...' เพราะมักเป็นเงื่อนไขสำคัญที่โจทย์นำมาถาม",
  },
  {
    id: "q-u3-l3-4",
    lessonId: "u3-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What does the man say about the new vendor?",
    audioScript:
      "Woman: Have you reviewed the bids from the three catering companies for our annual seminar? Man: Yes, I did. FreshBite is slightly more expensive than our usual caterer, but they offer vegetarian and gluten-free options at no extra charge, and their client reviews are outstanding.",
    audioAccent: "en-US",
    choices: [
      "They are the cheapest option available.",
      "They include special dietary options without extra fees.",
      "They cannot serve more than fifty guests.",
      "They require full payment two months in advance.",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้ชายบอกว่า FreshBite แพงกว่าเจ้าเดิมเล็กน้อย แต่มีเมนูมังสวิรัติและปลอดกลูเตนให้โดยไม่คิดเงินเพิ่ม ('at no extra charge')",
    tipTh: "จำคำพ้องความหมายใน Listening: at no extra charge = free = complimentary = without extra fees",
  },
  {
    id: "q-u3-l3-5",
    lessonId: "u3-l3",
    skill: "listening",
    toeicPart: 4,
    prompt: "Who is the intended audience for this announcement?",
    audioScript:
      "Welcome to the KMITL Robotics Innovation Lab. Before entering the assembly floor, please make sure your safety goggles are fastened and your visitor badges are clearly visible. Feel free to take photos in the exhibition hallway, but photography is strictly prohibited inside the prototype testing zone.",
    audioAccent: "en-GB",
    choices: [
      "Equipment repair technicians",
      "Tour visitors at a robotics laboratory",
      "Security guards on the night shift",
      "Full-time factory assembly workers",
    ],
    correctIndex: 1,
    explanationTh:
      "คำใบ้ชัดเจนมากคือ 'Welcome to...', 'visitor badges', และ 'Feel free to take photos in the exhibition hallway' แสดงว่าผู้ฟังคือผู้เข้าชมห้องปฏิบัติการ",
    tipTh: "คำถาม 'Who is the audience?' ให้จับคำเรียกและคำใบ้บริบท เช่น visitor badges, welcome to, tour",
  },

  // --- u3-l4: Policies, Invoices & Reports (reading) ---
  {
    id: "q-u3-l4-1",
    lessonId: "u3-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "HYBRID WORK POLICY UPDATE — Effective July 1\nFull-time employees in non-laboratory roles may work remotely up to two days per week with prior approval from their department manager. Core collaboration days are Tuesday and Thursday, when all team members are expected to be on-site. Remote workdays cannot be carried over to the following week.",
    prompt: "According to the policy, on which days must all team members work on-site?",
    choices: [
      "Monday and Friday",
      "Tuesday and Thursday",
      "Wednesday and Friday",
      "Any three days chosen by the employee",
    ],
    correctIndex: 1,
    explanationTh:
      "นโยบายระบุว่า 'Core collaboration days are Tuesday and Thursday, when all team members are expected to be on-site.'",
    tipTh: "คำว่า 'on-site' แปลว่า มาทำงานที่ออฟฟิศ/หน้างาน (ตรงข้ามกับ remote / work from home)",
  },
  {
    id: "q-u3-l4-2",
    lessonId: "u3-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "PURCHASE ORDER #PO-5519\nVendor: Pacific Lab Supplies\nShip To: KMITL Smart Systems Lab, Building 4\nItems: 25 Digital Multimeters @ 1,800 THB = 45,000 THB\nShipping Method: Express Courier (Expected arrival: Sept 14)\nSpecial Instructions: Please deliver to the loading dock on the north side before 4:00 P.M. Contact Mr. Worawut at ext. 312 upon arrival.",
    prompt: "What should the delivery driver do upon reaching Building 4?",
    choices: [
      "Leave the boxes at the main reception desk",
      "Collect a cash payment of 45,000 THB",
      "Go to the north loading dock and contact Mr. Worawut",
      "Deliver the items after 4:00 P.M.",
    ],
    correctIndex: 2,
    explanationTh:
      "หัวข้อ Special Instructions ระบุว่าให้ส่งที่จุดโหลดสินค้าฝั่งเหนือ (north side) ก่อน 16:00 น. และติดต่อคุณวรวุฒิที่เบอร์ต่อ 312 เมื่อมาถึง",
    tipTh: "ในใบสั่งซื้อ/ใบแจ้งหนี้ ข้อมูลคำตอบมักซ่อนอยู่ในช่อง 'Note' หรือ 'Special Instructions' ด้านล่างสุด!",
  },
  {
    id: "q-u3-l4-3",
    lessonId: "u3-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "Q4 PROJECT STATUS SUMMARY — Smart Campus App\nCompleted: User authentication, course schedule sync, and dark-mode UI.\nIn Progress: Shuttle bus GPS tracking (delayed 1 week due to sensor calibration).\nUpcoming: Beta testing with 200 engineering students starting November 20.\nBudget Status: 8% under budget.",
    prompt: "Why is the shuttle bus GPS tracking feature behind schedule?",
    choices: [
      "The project has run out of funding.",
      "The sensors require calibration.",
      "Beta testers have not signed up yet.",
      "Dark-mode UI took longer than planned.",
    ],
    correctIndex: 1,
    explanationTh:
      "รายงานระบุในหัวข้อ In Progress ว่าฟีเจอร์ GPS tracking ล่าช้า 1 สัปดาห์ 'due to sensor calibration'",
    tipTh: "เห็นวงเล็บในรายงาน/ตาราง ห้ามอ่านข้าม! ข้อสอบ TOEIC ชอบเอาข้อความในวงเล็บมาออกคำถามเหตุผล",
  },
  {
    id: "q-u3-l4-4",
    lessonId: "u3-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "From: procurement@eastern-mfg.co.th\nTo: sales@bangkoksteel.com\nSubject: Discrepancy in Shipment #BS-402\n\nDear Sales Team,\nWe received Shipment #BS-402 this morning, and the quality of the steel sheets meets our standards. However, our warehouse count shows 180 units instead of the 200 units listed on Invoice #9910. Please arrange for the missing 20 units to be dispatched by Friday or issue a revised invoice.",
    prompt: "What problem is the writer reporting?",
    choices: [
      "The steel sheets were damaged during shipping.",
      "The shipment arrived one week late.",
      "Fewer units were delivered than stated on the invoice.",
      "The vendor sent the wrong thickness of steel.",
    ],
    correctIndex: 2,
    explanationTh:
      "ผู้เขียนแจ้งว่านับสินค้าได้ 180 ชิ้นแทนที่จะเป็น 200 ชิ้นตามใบแจ้งหนี้ (ขาดไป 20 ชิ้น)",
    tipTh: "คำว่า 'However' คือจุดเปลี่ยนเรื่องที่สำคัญมากในอีเมลธุรกิจ — ปัญหาหลักมักอยู่ทันทีหลังคำนี้",
  },
  {
    id: "q-u3-l4-5",
    lessonId: "u3-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "EXPENSE REIMBURSEMENT GUIDELINES\n1. Submit claims within 14 days of returning from a business trip.\n2. Attach itemized receipts for all purchases over 300 THB; credit card slips alone are not accepted.\n3. Approved claims are paid directly to the employee's payroll account on the 25th of each month.",
    prompt: "Which of the following is NOT accepted as proof for a 1,200 THB dinner expense?",
    choices: [
      "An itemized restaurant receipt",
      "A claim submitted 10 days after the trip",
      "A credit card slip without an itemized receipt",
      "A digital invoice showing every ordered item",
    ],
    correctIndex: 2,
    explanationTh:
      "ข้อ 2 ระบุชัดเจนว่าต้องแนบใบเสร็จที่แจกแจงรายการ (itemized receipts) สำหรับยอดเกิน 300 บาท และ 'credit card slips alone are not accepted'",
    tipTh: "ศัพท์ HR/Finance ที่ควรรู้: itemized receipt = ใบเสร็จที่แสดงรายละเอียดรายการสินค้าแต่ละชิ้น",
  },

  // =========================================================================
  // UNIT 4 (B1+): EXIT EXAM SPRINT
  // =========================================================================

  // --- u4-l1: High-Frequency Collocations (vocab) ---
  {
    id: "q-u4-l1-1",
    lessonId: "u4-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "By automating invoice verification, the new ERP platform will significantly _______ our monthly accounting workflow.",
    choices: ["streamline", "fluctuate", "stipulate", "accommodate"],
    correctIndex: 0,
    explanationTh:
      "'streamline' แปลว่า ทำให้กระบวนการทำงานกระชับ คล่องตัว และมีประสิทธิภาพมากขึ้น เข้าคู่กับ 'workflow' ได้อย่างสมบูรณ์แบบ",
    tipTh: "จำคู่คำระดับ B1+: streamline + workflow / operations / processes (ออกสอบบ่อยมากในแนวธุรกิจ/ไอที)",
  },
  {
    id: "q-u4-l1-2",
    lessonId: "u4-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "All medical device manufacturers must operate in strict _______ with international quality regulations.",
    choices: ["compliance", "attrition", "layover", "consensus"],
    correctIndex: 0,
    explanationTh:
      "'in compliance with' เป็นสำนวนทางการที่แปลว่า ปฏิบัติตามกฎระเบียบหรือมาตรฐานอย่างเคร่งครัด",
    tipTh: "จำก้อนคำตายตัว: in compliance with + regulations / standards / policies (เห็น in ___ with กฎ ตอบ compliance ทันที!)",
  },
  {
    id: "q-u4-l1-3",
    lessonId: "u4-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "We have set a _______ date of October 18 for the product launch, though it may shift depending on factory testing.",
    choices: ["unanimous", "tentative", "lucrative", "mandatory"],
    correctIndex: 1,
    explanationTh:
      "'tentative' แปลว่า ชั่วคราว/ยังไม่แน่นอน สอดคล้องกับวลี 'though it may shift' (แต่อาจมีการเปลี่ยนแปลงได้)",
    tipTh: "tentative + date / schedule / agreement = กำหนดการชั่วคราวที่ยังปรับเปลี่ยนได้",
  },
  {
    id: "q-u4-l1-4",
    lessonId: "u4-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "Because the client needed the prototype urgently, we paid an additional courier fee to _______ delivery.",
    choices: ["expedite", "postpone", "delegate", "fluctuate"],
    correctIndex: 0,
    explanationTh:
      "'expedite' แปลว่า เร่งรัดให้ดำเนินการเร็วขึ้น ตรงกับบริบทที่ลูกค้าต้องการด่วน ('urgently') จึงจ่ายค่าขนส่งเพิ่ม",
    tipTh: "expedite = speed up = accelerate (เร่งรัด) มักออกคู่กับ delivery / shipping / approval process",
  },
  {
    id: "q-u4-l1-5",
    lessonId: "u4-l1",
    skill: "vocab",
    toeicPart: 5,
    prompt:
      "After two hours of discussion, the executive committee reached a _______ on expanding into the Vietnamese market.",
    choices: ["discrepancy", "consensus", "contingency", "procurement"],
    correctIndex: 1,
    explanationTh:
      "'reach a consensus' เป็นสำนวนธุรกิจที่แปลว่า บรรลุฉันทามติ/เห็นพ้องต้องกัน",
    tipTh: "จำก้อนคำ: reach a consensus (บรรลุข้อตกลงร่วมกัน) และ unanimous decision (มติเป็นเอกฉันท์)",
  },

  // --- u4-l2: Advanced Traps & Connectors (grammar) ---
  {
    id: "q-u4-l2-1",
    lessonId: "u4-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "_______ the initial prototype passed all safety checks, the engineering team decided to run one more durability test.",
    choices: ["Despite", "Although", "During", "Because of"],
    correctIndex: 1,
    explanationTh:
      "หลังช่องว่างเป็นประโยคสมบูรณ์มีประธานและกริยาแท้ ('the initial prototype passed...') และมีความหมายขัดแย้ง จึงต้องใช้ Conjunction 'Although'",
    tipTh: "เช็กหลังช่องว่างเสมอ: มี S+V ใช้ Although / Even though / While แต่ถ้ามีแค่คำนามใช้ Despite / In spite of",
  },
  {
    id: "q-u4-l2-2",
    lessonId: "u4-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "_______ in 2012, Vertex Robotics has grown into one of Southeast Asia's leading automation suppliers.",
    choices: ["Founding", "Founded", "To found", "Having found"],
    correctIndex: 1,
    explanationTh:
      "Participial Clause (การลดรูปอนุประโยค): ประธานหลักคือ 'Vertex Robotics' ซึ่งเป็นบริษัท จึง 'ถูกก่อตั้ง' (Passive) ในปี 2012 ลดรูปจาก 'Which was founded in 2012' เหลือเพียง 'Founded'",
    tipTh: "ทริค Exit Exam: หน้าคอมม่าเป็น V.3 (Founded / Designed / Located) เมื่อประธานหลังคอมม่าเป็นผู้ถูกกระทำ!",
  },
  {
    id: "q-u4-l2-3",
    lessonId: "u4-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The safety inspector recommended that every laboratory technician _______ protective eyewear at all times.",
    choices: ["wears", "wore", "wear", "wearing"],
    correctIndex: 2,
    explanationTh:
      "Subjunctive Mood: หลังกริยาแนะนำ/สั่งการ (recommend / suggest / insist / demand) + that + ประธาน ต้องตามด้วย V.inf ไม่ผัน ('wear') แม้ประธานจะเป็นเอกพจน์!",
    tipTh: "กับดักตัวพ่อ! recommend / suggest / insist + that + S + V.inf (ห้ามเติม -s ห้ามเปลี่ยนเป็น V.2 เด็ดขาด!)",
  },
  {
    id: "q-u4-l2-4",
    lessonId: "u4-l2",
    skill: "grammar",
    toeicPart: 6,
    prompt:
      "Not only _______ the project ahead of schedule, but the team also reduced material costs by 15 percent.",
    choices: [
      "the team completed",
      "did the team complete",
      "completed the team",
      "has completed the team",
    ],
    correctIndex: 1,
    explanationTh:
      "Negative Inversion: เมื่อขึ้นต้นประโยคด้วย 'Not only' ต้องกลับรูปประโยคเหมือนประโยคคำถาม (กริยาช่วย + ประธาน + กริยาแท้) จึงต้องใช้ 'did the team complete'",
    tipTh: "จำสูตร Inversion: Not only / Rarely / Seldom / Never ขึ้นต้นประโยค → ต้องเอา V.ช่วย (do/does/did/has/will) มานำหน้าประธาน!",
  },
  {
    id: "q-u4-l2-5",
    lessonId: "u4-l2",
    skill: "grammar",
    toeicPart: 5,
    prompt:
      "The revised contract will take effect on August 1, _______ both parties sign the final addendum by Friday.",
    choices: ["provided that", "in spite of", "as well as", "owing to"],
    correctIndex: 0,
    explanationTh:
      "'provided that' แปลว่า โดยมีเงื่อนไขว่า (= if / on the condition that) และตามด้วยประโยคสมบูรณ์ ('both parties sign...')",
    tipTh: "ตัวเชื่อมเงื่อนไขระดับ B1+: provided that = providing that = as long as (ตราบใดที่ / โดยมีเงื่อนไขว่า) ออกสอบบ่อยมาก!",
  },

  // --- u4-l3: Inference & Detail Listening (listening) ---
  {
    id: "q-u4-l3-1",
    lessonId: "u4-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What does the woman imply when she says, 'I've barely touched the Q3 forecast'?",
    audioScript:
      "Man: Hey Lisa, could you take over organizing the new-hire orientation next week? Our HR coordinator is on leave. Woman: I'd love to help, Tom, but with the board meeting on Monday, I've barely touched the Q3 forecast. Maybe Priya from operations has some bandwidth.",
    audioAccent: "en-US",
    choices: [
      "She has already completed the Q3 forecast.",
      "She is too busy to take on an extra task right now.",
      "She wants Tom to lead the board meeting.",
      "She does not know how to prepare a forecast.",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้หญิงพูดว่าแทบยังไม่ได้เริ่มทำรายงานพยากรณ์ไตรมาส 3 ทั้งที่มีประชุมบอร์ดวันจันทร์ แล้วเสนอชื่อ Priya แทน แสดงนัยยะว่าเธอยุ่งเกินกว่าจะรับงานเพิ่ม",
    tipTh: "ทริคโจทย์นัยยะ (Imply/Mean): ให้ฟังประโยคก่อนหน้าและถัดไปประกอบ! คำว่า 'barely touched' = แทบยังไม่ได้แตะ (งานล้นมือ)",
  },
  {
    id: "q-u4-l3-2",
    lessonId: "u4-l3",
    skill: "listening",
    toeicPart: 4,
    prompt: "What change is the speaker announcing?",
    audioScript:
      "Thank you all for joining today's quarterly briefing. Over the past year, our customer base in southern Thailand has doubled, which has put tremendous pressure on our Bangkok distribution hub. Starting next quarter, we will open a regional fulfillment center in Hat Yai to cut delivery times from four days to just one.",
    audioAccent: "en-US",
    choices: [
      "Closing the Bangkok distribution hub",
      "Raising shipping fees for southern provinces",
      "Opening a regional fulfillment center in Hat Yai",
      "Switching to a third-party airline carrier",
    ],
    correctIndex: 2,
    explanationTh:
      "ผู้พูดประกาศแผนการเปลี่ยนแปลงในไตรมาสหน้าว่าจะเปิดศูนย์กระจายสินค้าภูมิภาคที่หาดใหญ่ ('open a regional fulfillment center in Hat Yai') เพื่อลดเวลาจัดส่ง",
    tipTh: "ในสปีชธุรกิจ Part 4 คำว่า 'Starting next quarter/month...' มักนำหน้าการเปลี่ยนแปลงสำคัญที่เป็นคำตอบ",
  },
  {
    id: "q-u4-l3-3",
    lessonId: "u4-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "What will the speakers most likely do next?",
    audioScript:
      "Woman: We just got word that the keynote speaker's flight from Tokyo was canceled due to a typhoon. She won't arrive until tomorrow morning. Man: Oh no, her talk was supposed to open the summit at 3:00 P.M. today! Woman: Luckily, Dr. Somkiat is already here and said he could move his AI panel up to the 3:00 P.M. slot. Let's update the event app and notify the attendees right away.",
    audioAccent: "en-GB",
    choices: [
      "Cancel the entire summit until tomorrow",
      "Book a hotel room in Tokyo for the speaker",
      "Update the event app with the revised schedule",
      "Ask Dr. Somkiat to fly in from Tokyo",
    ],
    correctIndex: 2,
    explanationTh:
      "ประโยคสุดท้ายผู้หญิงสรุปขั้นตอนถัดไปว่า 'Let's update the event app and notify the attendees right away.'",
    tipTh: "คำถาม 'What will X do next?' เกือบ 90% คำตอบจะอยู่ในประโยคสุดท้ายของบทสนทนา!",
  },
  {
    id: "q-u4-l3-4",
    lessonId: "u4-l3",
    skill: "listening",
    toeicPart: 4,
    prompt: "According to the message, how can listeners receive a full refund?",
    audioScript:
      "Thank you for calling Metro Conference Services. If you registered for the Green Energy Expo on May 15 and can no longer attend, you may transfer your pass to a colleague at no cost up to 24 hours before the event. To request a full refund instead, please email billing@metroexpo.org with your confirmation code no later than May 1.",
    audioAccent: "en-US",
    choices: [
      "By transferring their pass to a colleague",
      "By calling the helpline on May 15",
      "By emailing the billing team with their confirmation code by May 1",
      "By visiting the registration desk 24 hours early",
    ],
    correctIndex: 2,
    explanationTh:
      "ข้อความระบุวิธีขอคืนเงินเต็มจำนวนไว้ชัดว่าให้ส่งอีเมลไปที่ billing@metroexpo.org พร้อมรหัสยืนยันภายในวันที่ 1 พฤษภาคม",
    tipTh: "ระวังข้อมูลสองเงื่อนไขคู่กัน (transfer pass vs. full refund) — ฟังให้ชัดว่าโจทย์ถามเงื่อนไขไหน!",
  },
  {
    id: "q-u4-l3-5",
    lessonId: "u4-l3",
    skill: "listening",
    toeicPart: 3,
    prompt: "Why does the man mention the warranty?",
    audioScript:
      "Woman: The industrial 3D printer in Lab 2 stopped heating properly again. Should we ask the campus maintenance crew to open it up and replace the nozzle? Man: Wait—we only bought that unit eight months ago, and it's still under the two-year manufacturer warranty. If we open it ourselves, we'll void the coverage. Let's call the vendor's service line first.",
    audioAccent: "en-GB",
    choices: [
      "To complain that the warranty has already expired",
      "To warn that opening the printer themselves could void the warranty",
      "To ask the woman to purchase an extended warranty",
      "To confirm that the maintenance crew is certified by the vendor",
    ],
    correctIndex: 1,
    explanationTh:
      "ผู้ชายยกเรื่องการรับประกันขึ้นมาเตือนว่าถ้าเปิดซ่อมเองจะทำให้ประกันขาด ('void the coverage') จึงควรโทรเรียกศูนย์บริการของผู้ขายก่อน",
    tipTh: "คำว่า 'void the warranty/coverage' แปลว่า ทำให้ประกันขาด (เป็นสำนวนที่ออกบ่อยใน Part 3–4 และ Part 7)",
  },

  // --- u4-l4: Exit Exam Reading Mastery (reading) ---
  {
    id: "q-u4-l4-1",
    lessonId: "u4-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "PRESS RELEASE — Bangkok, September 10\nSiamGrid Energy announced today that it has signed a five-year partnership with KMITL's Faculty of Engineering to develop next-generation microgrid battery storage. Under the agreement, SiamGrid will fund a 40-million-baht testing facility on campus and offer paid internships to thirty senior students annually. Construction of the facility is scheduled to begin in January and conclude by November.",
    prompt: "What is NOT mentioned as part of the partnership?",
    choices: [
      "Funding for an on-campus testing facility",
      "Annual paid internships for thirty senior students",
      "Joint development of microgrid battery storage",
      "Full scholarships for international graduate students",
    ],
    correctIndex: 3,
    explanationTh:
      "ข่าวประชาสัมพันธ์พูดถึงการสร้างศูนย์ทดสอบ 40 ล้านบาท ฝึกงานแบบมีค่าตอบแทน 30 คนต่อปี และพัฒนาระบบแบตเตอรี่ไมโครกริด แต่ไม่ได้กล่าวถึงทุนการศึกษาปริญญาโทสำหรับนักศึกษาต่างชาติ",
    tipTh: "ข้อสอบ NOT ใน Part 7 ให้ใช้วิธีติ๊กตัดตัวเลือกที่มีในบทความออกทีละข้อ จะแม่นยำ 100%",
  },
  {
    id: "q-u4-l4-2",
    lessonId: "u4-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "To: All Software Engineers\nFrom: DevOps Team\nSubject: Mandatory Cloud Migration — Action Required\n\nThis Sunday from 1:00 A.M. to 5:00 A.M., we will migrate all staging databases to our new Tokyo cloud region to reduce latency for Asian clients. While production apps will remain online without interruption, staging environments will be read-only during the four-hour window. Please commit and merge any pending staging changes by Saturday at 10:00 P.M.",
    prompt: "What will happen to production apps during the migration window?",
    choices: [
      "They will be offline for four hours.",
      "They will switch to read-only mode.",
      "They will continue running without interruption.",
      "They will be permanently moved to Bangkok.",
    ],
    correctIndex: 2,
    explanationTh:
      "อีเมลระบุว่า 'While production apps will remain online without interruption, staging environments will be read-only...' ระวังอย่าสับสนระหว่าง production กับ staging!",
    tipTh: "จับคำเชื่อม 'While A..., B...' (ในขณะที่ A เป็นอย่างหนึ่ง B เป็นอีกอย่างหนึ่ง) ข้อสอบชอบเอาข้อมูลของ A กับ B มาสลับหลอก!",
  },
  {
    id: "q-u4-l4-3",
    lessonId: "u4-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "Dear Ms. Supaporn,\nThank you for interviewing for the Data Analyst position at NovaFin. Our hiring panel was genuinely impressed by your SQL case study and clear presentation. Although we have selected another candidate whose background aligns more closely with our banking compliance team, we would like to keep your resume on file for an upcoming Business Intelligence role opening next month. Please let us know if you would like to be considered.",
    prompt: "What is the main purpose of this email?",
    choices: [
      "To offer Ms. Supaporn the Data Analyst position",
      "To invite Ms. Supaporn to redo her SQL case study",
      "To inform her she was not selected for this role while offering future consideration",
      "To confirm the start date for the Business Intelligence role",
    ],
    correctIndex: 2,
    explanationTh:
      "อีเมลแจ้งอย่างสุภาพว่าบริษัทเลือกผู้สมัครคนอื่นสำหรับตำแหน่ง Data Analyst แต่ประทับใจผลงานและขอเก็บประวัติไว้พิจารณาตำแหน่ง Business Intelligence เดือนหน้า",
    tipTh: "อีเมลปฏิเสธงานแบบสุภาพมักใช้ประโยค 'Although we have selected another candidate..., we would like to keep your resume on file.'",
  },
  {
    id: "q-u4-l4-4",
    lessonId: "u4-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "CONTRACT ADDENDUM — Office Lease #OL-774\nEffective January 1, the monthly lease for Suite 1204 will be adjusted from 85,000 THB to 90,000 THB to reflect updated building security and high-speed fiber upgrades. Tenants who renew for a two-year term before December 15 will have the rate increase waived for the first six months. All other clauses of the original lease remain unchanged.",
    prompt: "How much will a tenant who signs a two-year renewal on December 10 pay in March?",
    choices: ["80,000 THB", "85,000 THB", "90,000 THB", "95,000 THB"],
    correctIndex: 1,
    explanationTh:
      "ผู้เช่าที่ต่อสัญญา 2 ปีก่อน 15 ธ.ค. จะได้รับการยกเว้นการขึ้นค่าเช่า ('rate increase waived') ใน 6 เดือนแรก (ม.ค.–มิ.ย.) ดังนั้นเดือนมีนาคมจึงยังจ่ายอัตราเดิมคือ 85,000 บาท",
    tipTh: "โจทย์คำนวณเงื่อนไขใน Part 7: เช็กวันเดดไลน์ (Dec 10 < Dec 15 = ได้สิทธิ์!) และช่วงเวลา (March อยู่ใน 6 เดือนแรก = จ่ายเรตเดิม)",
  },
  {
    id: "q-u4-l4-5",
    lessonId: "u4-l4",
    skill: "reading",
    toeicPart: 7,
    passage:
      "CUSTOMER ADVISORY — AeroThai Cargo\nDue to runway resurfacing at Suvarnabhumi Airport between November 3 and November 7, overnight freight flights may experience delays of up to four hours. Perishable goods and medical supplies will receive priority boarding on all unaffected daytime departures. Shippers seeking to reroute urgent parcels through Don Mueang should contact their account representative at least 12 hours prior to scheduled pickup.",
    prompt: "What does the advisory state about medical supplies between November 3 and November 7?",
    choices: [
      "They cannot be shipped until November 8.",
      "They will automatically be rerouted through Don Mueang.",
      "They will be given priority on unaffected daytime flights.",
      "They require an extra priority handling surcharge.",
    ],
    correctIndex: 2,
    explanationTh:
      "ประกาศระบุว่า 'Perishable goods and medical supplies will receive priority boarding on all unaffected daytime departures.' (สินค้าเน่าเสียง่ายและเวชภัณฑ์จะได้สิทธิ์ขึ้นเครื่องก่อนในเที่ยวบินกลางวันที่ไม่ได้รับผลกระทบ)",
    tipTh: "จำคำศัพท์ Logistics ระดับ B1+: perishable goods (สินค้าเน่าเสียง่าย), priority boarding (สิทธิ์ขึ้นเครื่องก่อน), reroute (เปลี่ยนเส้นทาง)",
  },

  // =========================================================================
  // SPEAKING & WRITING EXTENSIONS (40 QUESTIONS: 20 Speaking + 20 Writing)
  // =========================================================================

  // --- u1-l5: Read Aloud: Office Basics (speaking, A2) ---
  {
    id: "q-u1-l5-1",
    lessonId: "u1-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read the office sentence aloud clearly and at a steady pace.",
    speakingTarget: "Good morning, please send the sales report to my email before noon.",
    audioScript: "Good morning, please send the sales report to my email before noon.",
    audioAccent: "en-US",
    choices: [
      "Good morning, please send the sales report to my email before noon.",
      "Good morning, please broke the sales report yesterday noon.",
      "Please sending sales email morning report noon.",
      "Sales report are send morning before email.",
    ],
    correctIndex: 0,
    explanationTh:
      "ประโยคมาตรฐานที่สุภาพและชัดเจนคือ 'Good morning, please send the sales report to my email before noon.' ควรเว้นจังหวะสั้นๆ หลัง Good morning และเน้นคำว่า sales report กับ noon",
    tipTh: "ทริค Speaking A2: หยุดหายใจสั้นๆ หลังเครื่องหมายจุลภาค (,) และออกเสียงท้ายคำ report กับ noon ให้ชัด",
  },
  {
    id: "q-u1-l5-2",
    lessonId: "u1-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this meeting reminder aloud with clear stress on the time and place.",
    speakingTarget: "The staff meeting starts at ten o'clock in Conference Room B.",
    audioScript: "The staff meeting starts at ten o'clock in Conference Room B.",
    audioAccent: "en-GB",
    choices: [
      "The staff meeting start at ten clock Room B.",
      "The staff meeting starts at ten o'clock in Conference Room B.",
      "Staff meeting are starting ten o'clock conference.",
      "Meeting starts ten clock room in B conference.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประธาน 'The staff meeting' เป็นเอกพจน์ กริยาจึงออกเสียง 'starts' (มีเสียง /s/ ท้ายคำ) และใช้บุพบท 'at' กับเวลา 'in' กับห้อง",
    tipTh: "อย่าลืมเสียง /s/ ท้ายคำ starts และเน้นเสียงหนักที่ ten o'clock และ Room B",
  },
  {
    id: "q-u1-l5-3",
    lessonId: "u1-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this polite workplace question aloud with natural intonation.",
    speakingTarget: "Excuse me, where can I find the nearest office printer today?",
    audioScript: "Excuse me, where can I find the nearest office printer today?",
    audioAccent: "en-US",
    choices: [
      "Excuse me, where I can found nearest printer?",
      "Excuse me, where find the office printer nearest?",
      "Excuse me, where can I find the nearest office printer today?",
      "Excuse me, printer is where nearest find office?",
    ],
    correctIndex: 2,
    explanationTh:
      "คำถาม WH ที่สุภาพใช้โครงสร้าง 'where + can + I + find...' และลงเสียงต่ำท้ายประโยคคำถาม WH",
    tipTh: "คำถามขึ้นต้นด้วย Where/When/Who ให้ลงเสียงต่ำช่วงท้ายประโยค (Falling intonation)",
  },
  {
    id: "q-u1-l5-4",
    lessonId: "u1-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this short IT update aloud clearly.",
    speakingTarget: "Our IT department will fix the copy machine tomorrow morning.",
    audioScript: "Our IT department will fix the copy machine tomorrow morning.",
    audioAccent: "en-US",
    choices: [
      "Our IT department fixing copy machine tomorrow.",
      "IT department will fixed copy machine yesterday.",
      "Our IT department will fix the copy machine tomorrow morning.",
      "Copy machine will fix our IT morning tomorrow.",
    ],
    correctIndex: 2,
    explanationTh:
      "โครงสร้างอนาคตใช้ 'will + V.inf' ('will fix') และออกเสียงเน้นที่ IT department, copy machine, และ tomorrow morning",
    tipTh: "ออกเสียงคำว่า IT แยกทีละตัวอักษรชัดเจน (ไอ-ที) และเชื่อมคำว่า copy machine ให้ลื่นไหล",
  },
  {
    id: "q-u1-l5-5",
    lessonId: "u1-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this phone greeting message aloud in a friendly, clear voice.",
    speakingTarget: "Thank you for calling; the reception desk opens at eight thirty.",
    audioScript: "Thank you for calling; the reception desk opens at eight thirty.",
    audioAccent: "en-GB",
    choices: [
      "Thank you for call; reception desk open eight thirty.",
      "Thank you for calling; the reception desk opens at eight thirty.",
      "Thanks call reception opens eight thirty at.",
      "Thank for calling desk reception is opening thirty eight.",
    ],
    correctIndex: 1,
    explanationTh:
      "หลังคำว่า 'for' ใช้ V-ing ('calling') และประธานเอกพจน์ 'the reception desk' ตามด้วยกริยาเติม -s ('opens')",
    tipTh: "หยุดหายใจสั้นๆ ตรงเครื่องหมายอัฒภาค (;) เพื่อแบ่งข้อความทักทายกับเวลาเปิดทำการให้ฟังง่าย",
  },

  // --- u2-l5: Speak: Schedules & Travel (speaking, A2+) ---
  {
    id: "q-u2-l5-1",
    lessonId: "u2-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this polite colleague request aloud.",
    speakingTarget: "Could you please print twenty copies of the agenda before the client arrives?",
    audioScript: "Could you please print twenty copies of the agenda before the client arrives?",
    audioAccent: "en-US",
    choices: [
      "Could you please print twenty copies of the agenda before the client arrives?",
      "Could you printed twenty copy agenda before client arrive?",
      "Please you print agenda twenty copies client arriving?",
      "Can you printing agenda twenty copy before arrives?",
    ],
    correctIndex: 0,
    explanationTh:
      "ประโยคคำขอขึ้นต้นด้วย 'Could you please + V.inf' และหลังคำว่า 'before' ใช้ Present Simple ('the client arrives')",
    tipTh: "ออกเสียงคำว่า twenty copies และ agenda ให้ชัดเจน พร้อมยกเสียงสูงเล็กน้อยตอนจบคำถาม Yes/No",
  },
  {
    id: "q-u2-l5-2",
    lessonId: "u2-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this travel update aloud with clear grouping.",
    speakingTarget: "Our flight to Singapore is delayed, so let us wait near Gate Four.",
    audioScript: "Our flight to Singapore is delayed, so let us wait near Gate Four.",
    audioAccent: "en-GB",
    choices: [
      "Our flight Singapore delay so waiting near Gate Four.",
      "Flight to Singapore are delayed let wait Gate Four.",
      "Our flight to Singapore is delayed, so let us wait near Gate Four.",
      "Our Singapore flight delayed to wait near Gate Four.",
    ],
    correctIndex: 2,
    explanationTh:
      "โครงสร้าง Passive 'is delayed' แปลว่าเที่ยวบินล่าช้า และเชื่อมด้วย 'so let us wait...' เพื่อบอกแผนต่อไป",
    tipTh: "หยุดสั้นๆ หลัง delayed และเน้นเสียงที่คำว่า Singapore, delayed, และ Gate Four",
  },
  {
    id: "q-u2-l5-3",
    lessonId: "u2-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this rescheduling request aloud in a polite tone.",
    speakingTarget: "I would like to reschedule Tuesday's budget meeting to Thursday afternoon instead.",
    audioScript: "I would like to reschedule Tuesday's budget meeting to Thursday afternoon instead.",
    audioAccent: "en-US",
    choices: [
      "I like rescheduling Tuesday budget meeting on Thursday instead.",
      "I would like to reschedule Tuesday's budget meeting to Thursday afternoon instead.",
      "I would reschedule budget meeting Tuesday instead Thursday afternoon.",
      "Me want to move Tuesday meeting Thursday afternoon.",
    ],
    correctIndex: 1,
    explanationTh:
      "วลี 'I would like to + V.inf' สุภาพกว่า 'I want to' และเน้นคู่คำ Tuesday's ... to Thursday afternoon ให้ผู้ฟังเทียบวันได้ชัดเจน",
    tipTh: "ออกเสียงคำว่า reschedule (รี-สเก็ด-จูล / รี-เช็ด-จูล) ให้ชัดทั้งพยางค์กลางและท้าย",
  },
  {
    id: "q-u2-l5-4",
    lessonId: "u2-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this hotel confirmation sentence aloud smoothly.",
    speakingTarget: "Daily breakfast is included with your hotel reservation, and checkout is at noon.",
    audioScript: "Daily breakfast is included with your hotel reservation, and checkout is at noon.",
    audioAccent: "en-US",
    choices: [
      "Daily breakfast include your hotel booking and checkout noon.",
      "Daily breakfast is including with hotel reservation checkout noon.",
      "Daily breakfast is included with your hotel reservation, and checkout is at noon.",
      "Hotel reservation including daily breakfast at noon checkout.",
    ],
    correctIndex: 2,
    explanationTh:
      "ใช้ 'is included' (Passive Voice) สำหรับสิทธิพิเศษที่รวมอยู่ในอัตราห้องพัก และเชื่อมอีกข้อมูลด้วย ', and checkout is at noon.'",
    tipTh: "ออกเสียง /d/ ท้าย included และพักจังหวะสั้นๆ ตรงจุลภาคก่อนพูดคำว่า and checkout",
  },
  {
    id: "q-u2-l5-5",
    lessonId: "u2-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this HR policy reminder aloud clearly.",
    speakingTarget: "Please notify the human resources office three days before taking personal leave.",
    audioScript: "Please notify the human resources office three days before taking personal leave.",
    audioAccent: "en-GB",
    choices: [
      "Please notify to human resources three days before take leave.",
      "Please notify the human resources office three days before taking personal leave.",
      "Notify please human resource office before three day personal leave.",
      "Please notifying the HR office three days taking leave.",
    ],
    correctIndex: 1,
    explanationTh:
      "กริยา 'notify' ตามด้วยกรรมตรงได้เลย (ไม่ต้องใส่ to) และหลัง 'before' ที่ไม่มีประธานใช้ V-ing ('taking')",
    tipTh: "เน้นจังหวะคำว่า notify, three days, และ personal leave เพื่อให้ข้อกำหนดชัดเจน",
  },

  // --- u3-l5: Speak: Policies & Updates (speaking, B1) ---
  {
    id: "q-u3-l5-1",
    lessonId: "u3-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this expense reimbursement update aloud clearly.",
    speakingTarget: "All approved travel expenses will be reimbursed directly to your payroll account next month.",
    audioScript: "All approved travel expenses will be reimbursed directly to your payroll account next month.",
    audioAccent: "en-US",
    choices: [
      "All approved travel expenses will be reimbursed directly to your payroll account next month.",
      "All approve travel expense will reimburse direct to payroll next month.",
      "Travel expenses approving will reimbursed directly your account month.",
      "Approved travel expense are reimburse directly to payroll account.",
    ],
    correctIndex: 0,
    explanationTh:
      "ใช้ Future Passive 'will be reimbursed' เพราะค่าใช้จ่ายถูกจ่ายคืน และมี Adverb 'directly' ขยายกริยา",
    tipTh: "ฝึกออกเสียงคำว่า reimbursed (รี-อิม-เบิร์สต์) และ payroll (เพย์-โรล) ให้ชัดก่อนกดอัด",
  },
  {
    id: "q-u3-l5-2",
    lessonId: "u3-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this HR reminder about insurance enrollment aloud.",
    speakingTarget: "Please remember to confirm your health insurance selection on the employee portal by Friday.",
    audioScript: "Please remember to confirm your health insurance selection on the employee portal by Friday.",
    audioAccent: "en-GB",
    choices: [
      "Please remember confirming health insurance select in portal Friday.",
      "Remember please confirm your insurance health on employee portal.",
      "Please remember to confirm your health insurance selection on the employee portal by Friday.",
      "Please remembering to confirm health insurance portal by Friday.",
    ],
    correctIndex: 2,
    explanationTh:
      "โครงสร้าง 'remember + to + V.inf' ใช้เตือนให้ทำสิ่งที่จะเกิดขึ้น ('to confirm') และเน้นเดดไลน์ 'by Friday'",
    tipTh: "แบ่งประโยคเป็น 3 ก้อนลมหายใจ: Please remember to confirm / your health insurance selection / on the employee portal by Friday.",
  },
  {
    id: "q-u3-l5-3",
    lessonId: "u3-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this logistics update aloud at a confident, clear pace.",
    speakingTarget: "Our warehouse will dispatch the replacement parts tomorrow morning so production can continue smoothly.",
    audioScript: "Our warehouse will dispatch the replacement parts tomorrow morning so production can continue smoothly.",
    audioAccent: "en-US",
    choices: [
      "Our warehouse dispatching replace parts tomorrow so production smoothly.",
      "Our warehouse will dispatch the replacement parts tomorrow morning so production can continue smoothly.",
      "Warehouse will dispatched replacement part tomorrow production continue.",
      "Our warehouse will dispatch replacement parts smooth production morning.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประโยคใช้คำเชื่อม 'so' เชื่อมเหตุ (dispatch replacement parts) กับผล (production can continue smoothly)",
    tipTh: "เน้นคำว่า dispatch, replacement parts, และ smoothly เพื่อแสดงความมั่นใจในบริการ",
  },
  {
    id: "q-u3-l5-4",
    lessonId: "u3-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this team recommendation aloud with clear emphasis.",
    speakingTarget: "We recommend adding a short help chat feature to reduce customer waiting times significantly.",
    audioScript: "We recommend adding a short help chat feature to reduce customer waiting times significantly.",
    audioAccent: "en-US",
    choices: [
      "We recommend to add help chat feature reducing wait time.",
      "We recommend adding a short help chat feature to reduce customer waiting times significantly.",
      "We recommends add short help chat for reduce waiting time.",
      "Recommended we add a help chat feature customer time reduce.",
    ],
    correctIndex: 1,
    explanationTh:
      "หลังกริยา 'recommend' ตามด้วย V-ing ('adding') และใช้ 'to reduce' เพื่อบอกวัตถุประสงค์",
    tipTh: "ออกเสียงคำว่า feature (ฟี-เชอะ) และ significantly (ซิก-นิฟ-ฟิ-คันท์-ลี) ให้ครบทุกพยางค์",
  },
  {
    id: "q-u3-l5-5",
    lessonId: "u3-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this laboratory safety announcement aloud.",
    speakingTarget: "Before entering the robotics laboratory, visitors must fasten safety goggles and wear ID badges.",
    audioScript: "Before entering the robotics laboratory, visitors must fasten safety goggles and wear ID badges.",
    audioAccent: "en-GB",
    choices: [
      "Before enter robotics lab, visitors must fastened goggles and badges.",
      "Before entering robotics laboratory, visitors must fasten goggles wear ID.",
      "Before entering the robotics laboratory, visitors must fasten safety goggles and wear ID badges.",
      "Visitors before entering laboratory must wearing goggles and badge.",
    ],
    correctIndex: 2,
    explanationTh:
      "หลังบุพบท 'Before' ใช้ V-ing ('entering') และหลัง 'must' ใช้กริยาไม่ผันเชื่อมด้วย 'and' ('fasten ... and wear')",
    tipTh: "คำว่า fasten ออกเสียง /ˈfæs.ən/ (ไม่ออกเสียงตัว t) และพักจังหวะสั้นๆ หลัง laboratory",
  },

  // --- u4-l5: Speak: Executive Responses (speaking, B1+) ---
  {
    id: "q-u4-l5-1",
    lessonId: "u4-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this engineering update aloud with natural contrast stress.",
    speakingTarget: "Although the initial prototype passed safety testing, our engineers will run one additional durability check.",
    audioScript: "Although the initial prototype passed safety testing, our engineers will run one additional durability check.",
    audioAccent: "en-US",
    choices: [
      "Despite the initial prototype passed safety testing, engineers run durability.",
      "Although the initial prototype passed safety testing, our engineers will run one additional durability check.",
      "Although initial prototype pass testing, our engineers running additional check.",
      "Even though prototype passed, engineers will ran durability check.",
    ],
    correctIndex: 1,
    explanationTh:
      "ใช้ 'Although + ประโยค (S+V)' เชื่อมความขัดแย้งระหว่างผ่านการทดสอบความปลอดภัยแล้ว กับยังคงต้องตรวจความทนทานเพิ่มเติม",
    tipTh: "ลงจังหวะพักหลังคำว่า testing แล้วเน้นคำว่า additional durability check เพื่อชูประเด็นหลัก",
  },
  {
    id: "q-u4-l5-2",
    lessonId: "u4-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 1,
    prompt: "Read this executive announcement aloud smoothly.",
    speakingTarget: "Starting next quarter, our regional fulfillment center will reduce southern delivery times to one day.",
    audioScript: "Starting next quarter, our regional fulfillment center will reduce southern delivery times to one day.",
    audioAccent: "en-US",
    choices: [
      "Start next quarter, regional center reducing south delivery one day.",
      "Starting next quarter, our regional fulfillment center reduce delivery time.",
      "Starting next quarter, our regional fulfillment center will reduce southern delivery times to one day.",
      "Next quarter starting, fulfillment center will reduced southern delivery.",
    ],
    correctIndex: 2,
    explanationTh:
      "วลี 'Starting next quarter,' เป็นคำเปิดมาตรฐานระดับบริหาร ตามด้วยประโยคหลักที่ชัดเจนและมีเป้าหมายตัวเลข ('to one day')",
    tipTh: "เน้นคำว่า one day ตอนท้ายและลงเสียงต่ำเพื่อให้ประกาศฟังดูมั่นใจและน่าเชื่อถือ",
  },
  {
    id: "q-u4-l5-3",
    lessonId: "u4-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this formal project reminder aloud clearly.",
    speakingTarget: "Please submit your written approval before Friday to avoid delaying the scheduled cloud migration process.",
    audioScript: "Please submit your written approval before Friday to avoid delaying the scheduled cloud migration process.",
    audioAccent: "en-GB",
    choices: [
      "Please submit your written approval before Friday to avoid delaying the scheduled cloud migration process.",
      "Please submit write approval Friday for avoid delay cloud migration.",
      "Submit please written approval before Friday avoiding to delay migration.",
      "Please submitting written approval before Friday to avoid delayed process.",
    ],
    correctIndex: 0,
    explanationTh:
      "โครงสร้างสำคัญคือ 'avoid + V-ing' ('avoid delaying') และใช้ 'scheduled' (V3) เป็น Adjective ขยาย cloud migration process",
    tipTh: "ออกเสียง written (ริท-เทิน) ไม่ออกเสียง w และ cloud migration process ให้ชัดเป็นกลุ่มคำ",
  },
  {
    id: "q-u4-l5-4",
    lessonId: "u4-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this polite recommendation about equipment warranty aloud.",
    speakingTarget: "Rather than opening the printer ourselves, let us contact the manufacturer to preserve our warranty.",
    audioScript: "Rather than opening the printer ourselves, let us contact the manufacturer to preserve our warranty.",
    audioAccent: "en-US",
    choices: [
      "Rather than open printer ourself, let contact manufacturer preserve warranty.",
      "Rather than opening the printer ourselves, let us contact the manufacturer to preserve our warranty.",
      "Rather to opening the printer ourselves, contact manufacturer for warranty.",
      "Instead open printer ourselves, let us contacting manufacturer preserving warranty.",
    ],
    correctIndex: 1,
    explanationTh:
      "โครงสร้าง 'Rather than + V-ing' แปลว่า แทนที่จะ... และ 'to preserve our warranty' บอกจุดประสงค์ในการติดต่อผู้ผลิต",
    tipTh: "เน้นคำว่า Rather than opening กับ preserve our warranty เพื่อสื่อเหตุผลที่ชัดเจน",
  },
  {
    id: "q-u4-l5-5",
    lessonId: "u4-l5",
    skill: "speaking",
    questionMode: "speaking",
    toeicPart: 2,
    prompt: "Read this professional closing remark aloud with a warm, steady tone.",
    speakingTarget: "I appreciate your flexibility during the sudden schedule change and will update the event application immediately.",
    audioScript: "I appreciate your flexibility during the sudden schedule change and will update the event application immediately.",
    audioAccent: "en-GB",
    choices: [
      "I appreciate flexible during sudden change schedule and update app.",
      "I appreciate your flexibility during the sudden schedule change and will update the event application immediately.",
      "Appreciate you flexibility while schedule change and updating app immediately.",
      "I am appreciate your flexibility during change schedule immediately update.",
    ],
    correctIndex: 1,
    explanationTh:
      "หลัง 'your' ใช้คำนาม 'flexibility' และหลัง 'during' ใช้กลุ่มคำนาม 'the sudden schedule change' ก่อนปิดด้วยกริยาอนาคต",
    tipTh: "ออกเสียงคำยาวอย่าง flexibility (เฟล็ก-ซิ-บิล-ลิ-ที) และ immediately (อิ-มี-เดียท-ลี) ช้าๆ ชัดๆ",
  },

  // --- u1-l6: Simple Office Messages (writing, A2) ---
  {
    id: "q-u1-l6-1",
    lessonId: "u1-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 5,
    prompt: "Write a short sentence asking a colleague to attach the sales report to an email.",
    writingKeywords: ["attach", "report", "email"],
    writingMinWords: 6,
    writingSample: "Please attach the sales report to your email today.",
    choices: [
      "Please attach the sales report to your email today.",
      "Attach report email sales yesterday please.",
      "Sales report please emailing to attach.",
      "You attached report email today no.",
    ],
    correctIndex: 0,
    explanationTh:
      "ประโยคคำขอที่สุภาพและชัดเจนคือ 'Please attach the sales report to your email today.' ใช้คู่คำ 'attach ... to ...' ได้ถูกต้อง",
    tipTh: "ทริค Writing A2: เริ่มประโยคคำขอด้วย Please + V.inf และตรวจคีย์เวิร์ด attach, report, email ให้ครบ",
  },
  {
    id: "q-u1-l6-2",
    lessonId: "u1-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 5,
    prompt: "Write a short message informing your team that the meeting starts at 10:00 A.M. in Room 2B.",
    writingKeywords: ["meeting", "starts", "room"],
    writingMinWords: 6,
    writingSample: "The team meeting starts at 10:00 A.M. in Room 2B.",
    choices: [
      "Team meeting starting on 10:00 A.M. at Room 2B.",
      "The team meeting starts at 10:00 A.M. in Room 2B.",
      "Meeting start in 10:00 A.M. on Room 2B.",
      "In Room 2B meeting are starts ten o'clock.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประธานเอกพจน์ 'The team meeting' ใช้กริยา 'starts' พร้อมบุพบท 'at' นำหน้าเวลาและ 'in' นำหน้าชื่อห้อง",
    tipTh: "จำสูตร IN-ON-AT: at + เวลานาฬิกา, in + ห้องประชุม/สถานที่ปิด",
  },
  {
    id: "q-u1-l6-3",
    lessonId: "u1-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 5,
    prompt: "Write a polite sentence saying you are not available this afternoon.",
    writingKeywords: ["sorry", "available", "afternoon"],
    writingMinWords: 6,
    writingSample: "I am sorry, I am not available this afternoon.",
    choices: [
      "No available afternoon today sorry.",
      "I sorry not available at afternoon.",
      "I am sorry, I am not available this afternoon.",
      "Me is sorry, afternoon not available.",
    ],
    correctIndex: 2,
    explanationTh:
      "ประโยคภาษาอังกฤษที่สมบูรณ์ต้องมีประธานและ V. to be ('I am sorry, I am not available this afternoon.')",
    tipTh: "อย่าลืม V. to be (am/is/are) หน้า Adjective อย่าง sorry และ available",
  },
  {
    id: "q-u1-l6-4",
    lessonId: "u1-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 5,
    prompt: "Write a short request asking IT support to help reset your office password.",
    writingKeywords: ["help", "reset", "password"],
    writingMinWords: 6,
    writingSample: "Could you please help me reset my office password?",
    choices: [
      "Help reset password office me now.",
      "Could you please help me reset my office password?",
      "Please you helping me password reset.",
      "Can reset office password you helping me?",
    ],
    correctIndex: 1,
    explanationTh:
      "โครงสร้าง 'Could you please help me + V.inf?' สุภาพและเป็นธรรมชาติมากสำหรับการติดต่อแผนกไอที",
    tipTh: "จบประโยคคำถามด้วยเครื่องหมายคำถาม (?) และใส่คีย์เวิร์ด help, reset, password ให้ครบ",
  },
  {
    id: "q-u1-l6-5",
    lessonId: "u1-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 5,
    prompt: "Write a short sentence confirming that you received the package today.",
    writingKeywords: ["received", "package", "today"],
    writingMinWords: 6,
    writingSample: "I confirm that we received the package safely today.",
    choices: [
      "I confirm package receive today yes.",
      "Package received I confirm safe today.",
      "We receiving package confirm today.",
      "I confirm that we received the package safely today.",
    ],
    correctIndex: 3,
    explanationTh:
      "เหตุการณ์ที่เกิดขึ้นแล้วใช้ Past Simple ('received') และสามารถใช้ 'confirm that + S + V' เพื่อยืนยันอย่างเป็นทางการ",
    tipTh: "คำว่า received สะกดแบบ e ก่อน i (re-ce-i-ved) ตามกฎ i before e except after c",
  },

  // --- u2-l6: Write: Requests & Bookings (writing, A2+) ---
  {
    id: "q-u2-l6-1",
    lessonId: "u2-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 6,
    prompt: "Write a polite sentence asking to postpone the budget meeting until next Tuesday.",
    writingKeywords: ["postpone", "meeting", "tuesday"],
    writingMinWords: 8,
    writingSample: "Could we please postpone the budget meeting until next Tuesday morning?",
    choices: [
      "Could we please postpone the budget meeting until next Tuesday morning?",
      "We want postpone meeting budget Tuesday.",
      "Please postponed budget meeting on next Tuesday.",
      "Postpone meeting next Tuesday please we can?",
    ],
    correctIndex: 0,
    explanationTh:
      "วลี 'Could we please postpone ... until ...?' เป็นประโยคขอเลื่อนนัดที่สุภาพและได้คะแนนสูงใน TOEIC Writing",
    tipTh: "ใช้ postpone + [กิจกรรม] + until + [วัน/เวลาใหม่] ทุกครั้งเมื่อต้องการเลื่อนกำหนดการ",
  },
  {
    id: "q-u2-l6-2",
    lessonId: "u2-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 6,
    prompt: "Write a short email line sending the meeting agenda before tomorrow's session.",
    writingKeywords: ["attached", "agenda", "meeting"],
    writingMinWords: 8,
    writingSample: "I have attached the agenda for tomorrow's client meeting below.",
    choices: [
      "Agenda attach meeting tomorrow I send.",
      "I have attached the agenda for tomorrow's client meeting below.",
      "I attaching agenda for meeting tomorrow client.",
      "Below attached the agenda meeting for tomorrow have.",
    ],
    correctIndex: 1,
    explanationTh:
      "ประโยค 'I have attached ... for ...' เป็นรูปแบบมาตรฐานที่นิยมใช้ที่สุดในอีเมลธุรกิจสำหรับแจ้งแนบไฟล์",
    tipTh: "ใช้ Present Perfect (have attached) เพื่อแจ้งว่าได้แนบเอกสารมาในอีเมลฉบับนี้เรียบร้อยแล้ว",
  },
  {
    id: "q-u2-l6-3",
    lessonId: "u2-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 6,
    prompt: "Write a polite note informing HR that you will take personal leave next Friday.",
    writingKeywords: ["leave", "friday", "notify"],
    writingMinWords: 8,
    writingSample: "I am writing to notify HR about my personal leave next Friday.",
    choices: [
      "Notify HR I leave personal Friday.",
      "I writing notify to HR personal leave Friday.",
      "I am writing to notify HR about my personal leave next Friday.",
      "I am write notifying HR of leave next Friday.",
    ],
    correctIndex: 2,
    explanationTh:
      "ขึ้นต้นอีเมลอย่างเป็นทางการด้วย 'I am writing to notify [ใคร] about [เรื่อง]' (หลัง notify ไม่ต้องใส่ to)",
    tipTh: "จำไว้: notify someone about something — ไม่ใช่ notify to someone!",
  },
  {
    id: "q-u2-l6-4",
    lessonId: "u2-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 6,
    prompt: "Write a short sentence confirming a hotel booking for three nights.",
    writingKeywords: ["confirm", "hotel", "nights"],
    writingMinWords: 8,
    writingSample: "Please confirm my hotel reservation for three nights starting November 12.",
    choices: [
      "Please confirm my hotel reservation for three nights starting November 12.",
      "Confirm hotel nights three booking please.",
      "Please confirming hotel booking three night.",
      "My hotel confirm reservation on three night November.",
    ],
    correctIndex: 0,
    explanationTh:
      "ระบุรายละเอียดจำนวนคืน ('for three nights') และวันเริ่มต้น ('starting November 12') ทำให้ข้อความชัดเจนและสมบูรณ์",
    tipTh: "ใช้พหูพจน์ 'nights' เมื่อตัวเลขมากกว่า 1 (three nights)",
  },
  {
    id: "q-u2-l6-5",
    lessonId: "u2-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 6,
    prompt: "Write a polite sentence asking a teammate to double-check a phone number on a brochure.",
    writingKeywords: ["check", "number", "brochure"],
    writingMinWords: 8,
    writingSample: "Could you please double-check the phone number printed on the brochure?",
    choices: [
      "You check number brochure phone please.",
      "Check brochure phone number double please now.",
      "Could you checking phone number on brochure?",
      "Could you please double-check the phone number printed on the brochure?",
    ],
    correctIndex: 3,
    explanationTh:
      "กริยา 'double-check' แปลว่าตรวจซ้ำให้แน่ใจ และ 'printed on the brochure' ช่วยขยายชัดเจนว่าหมายถึงเบอร์ไหน",
    tipTh: "ใช้ prepositions 'on the brochure / on the cover' สำหรับข้อความที่พิมพ์อยู่บนเอกสาร",
  },

  // --- u3-l6: Write: Workplace Notices (writing, B1) ---
  {
    id: "q-u3-l6-1",
    lessonId: "u3-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a business sentence telling an employee to submit itemized receipts for reimbursement.",
    writingKeywords: ["submit", "receipts", "reimbursement"],
    writingMinWords: 10,
    writingSample: "Please submit all itemized travel receipts within fourteen days to receive reimbursement.",
    choices: [
      "Please submit all itemized travel receipts within fourteen days to receive reimbursement.",
      "Submit receipts travel reimbursement fourteen day please.",
      "Please submitting itemized receipt for receive reimburse.",
      "All receipts must submit within day for reimbursement.",
    ],
    correctIndex: 0,
    explanationTh:
      "ประโยคครบถ้วนทั้งการกระทำ ('submit all itemized travel receipts'), กรอบเวลา ('within fourteen days'), และจุดประสงค์ ('to receive reimbursement')",
    tipTh: "คำว่า 'within + ระยะเวลา' = ภายในไม่เกิน... เหมาะกับข้อความนโยบายการเงิน",
  },
  {
    id: "q-u3-l6-2",
    lessonId: "u3-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a polite email line notifying a customer that their order was dispatched today.",
    writingKeywords: ["order", "dispatched", "warehouse"],
    writingMinWords: 10,
    writingSample: "We are pleased to confirm that your order was dispatched from our warehouse today.",
    choices: [
      "Your order send warehouse today good news.",
      "We are pleased to confirm that your order was dispatched from our warehouse today.",
      "We please confirm order dispatch in warehouse.",
      "Your order are dispatching from warehouse today.",
    ],
    correctIndex: 1,
    explanationTh:
      "วลี 'We are pleased to confirm that...' เป็นโทนเสียงบริการลูกค้าที่สุภาพ และใช้ Passive 'was dispatched' อย่างถูกต้อง",
    tipTh: "ใช้บุพบท 'from our warehouse' เมื่อกล่าวถึงจุดต้นทางที่สินค้าถูกส่งออก",
  },
  {
    id: "q-u3-l6-3",
    lessonId: "u3-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a formal sentence explaining that staff who complete probation are eligible for dental benefits.",
    writingKeywords: ["eligible", "benefits", "probation"],
    writingMinWords: 10,
    writingSample: "Full-time employees who complete their probation period are eligible for annual dental benefits.",
    choices: [
      "Employees probation finish eligible dental benefit.",
      "Full-time staff completing probation is eligible benefits.",
      "Full-time employees who complete their probation period are eligible for annual dental benefits.",
      "Staff who completed probation eligible for benefit dental.",
    ],
    correctIndex: 2,
    explanationTh:
      "ใช้ Relative Clause 'employees who complete...' ขยายประธานพหูพจน์ จึงใช้กริยา 'are eligible for'",
    tipTh: "เช็กประธานพหูพจน์ (employees) คู่กับ 'are' และคู่บุพบท 'eligible for'",
  },
  {
    id: "q-u3-l6-4",
    lessonId: "u3-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a short email sentence reporting a discrepancy of twenty missing units in a shipment.",
    writingKeywords: ["discrepancy", "shipment", "missing"],
    writingMinWords: 10,
    writingSample: "Our warehouse found a discrepancy in the shipment with twenty units missing today.",
    choices: [
      "Shipment discrepancy twenty unit miss warehouse.",
      "Found warehouse discrepancy shipment missing unit.",
      "Our warehouse find a discrepancy in shipment twenty missing.",
      "Our warehouse found a discrepancy in the shipment with twenty units missing today.",
    ],
    correctIndex: 3,
    explanationTh:
      "ใช้ Past Simple 'found' รายงานสิ่งที่ตรวจพบ พร้อมระบุปริมาณที่ขาดหายอย่างชัดเจน ('with twenty units missing')",
    tipTh: "ใช้คำว่า discrepancy เมื่อต้องการแจ้งยอดไม่ตรงกันอย่างสุภาพและเป็นทางการ",
  },
  {
    id: "q-u3-l6-5",
    lessonId: "u3-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a polite sentence reminding employees to confirm their health insurance plan by Friday.",
    writingKeywords: ["confirm", "insurance", "friday"],
    writingMinWords: 10,
    writingSample: "Please log into the portal to confirm your health insurance plan before Friday.",
    choices: [
      "Please log into the portal to confirm your health insurance plan before Friday.",
      "Log portal confirm insurance Friday please.",
      "Please logging into portal confirm health insurance plan.",
      "Confirm your insurance health plan on portal Friday.",
    ],
    correctIndex: 0,
    explanationTh:
      "ประโยคบอกขั้นตอนปฏิบัติได้ชัดเจน ('log into the portal'), จุดประสงค์ ('to confirm...'), และกำหนดเวลา ('before Friday')",
    tipTh: "ใช้ 'log into' เมื่อกล่าวถึงการเข้าสู่ระบบเว็บไซต์หรือพอร์ทัลองค์กร",
  },

  // --- u4-l6: Write: Formal Business Emails (writing, B1+) ---
  {
    id: "q-u4-l6-1",
    lessonId: "u4-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a formal email opening stating you are writing to confirm a partnership agreement.",
    writingKeywords: ["writing", "confirm", "agreement"],
    writingMinWords: 11,
    writingSample: "I am writing to formally confirm the terms of our five-year partnership agreement.",
    choices: [
      "I am writing to formally confirm the terms of our five-year partnership agreement.",
      "Writing to confirm agreement partnership five year.",
      "I write for formally confirm our agreement terms.",
      "Am writing confirming terms partnership agreement.",
    ],
    correctIndex: 0,
    explanationTh:
      "การเปิดอีเมลทางการด้วย 'I am writing to formally confirm...' บอกวัตถุประสงค์ได้ตั้งแต่ประโยคแรกอย่างสง่างามและมืออาชีพ",
    tipTh: "วาง Adverb 'formally' หน้ากริยาแท้ 'confirm' เพื่อเพิ่มความเป็นทางการในอีเมลสัญญา",
  },
  {
    id: "q-u4-l6-2",
    lessonId: "u4-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a professional sentence explaining that a product launch date is tentative and may change.",
    writingKeywords: ["tentative", "launch", "schedule"],
    writingMinWords: 11,
    writingSample: "Please note that our product launch date is tentative and the schedule may shift.",
    choices: [
      "Note launch product tentative maybe schedule change.",
      "Please note that our product launch date is tentative and the schedule may shift.",
      "Please noting our product launch date tentative schedule.",
      "Our product launch is tentative so schedule shifting may.",
    ],
    correctIndex: 1,
    explanationTh:
      "โครงสร้าง 'Please note that...' เหมาะสำหรับแจ้งข้อมูลสำคัญที่ผู้รับต้องรับทราบ พร้อมใช้คำศัพท์ B1+ อย่าง tentative และ shift",
    tipTh: "เชื่อมสองประโยคสมบูรณ์ด้วย 'and' อย่างชัดเจน (date is tentative, and the schedule may shift)",
  },
  {
    id: "q-u4-l6-3",
    lessonId: "u4-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a formal sentence requesting expedited delivery because a client needs a prototype urgently.",
    writingKeywords: ["expedite", "delivery", "urgently"],
    writingMinWords: 11,
    writingSample: "Could you please expedite the delivery because our client urgently needs the prototype?",
    choices: [
      "Expedite delivery because client urgent prototype.",
      "Please expediting delivery because client needs urgent.",
      "Could you please expedite the delivery because our client urgently needs the prototype?",
      "Can expedite the delivery urgent prototype because client?",
    ],
    correctIndex: 2,
    explanationTh:
      "ใช้ 'Could you please expedite...' เพื่อให้คำขอเร่งด่วนฟังสุภาพ และเชื่อมเหตุผลด้วย 'because + ประโยคสมบูรณ์'",
    tipTh: "ใช้ Adverb 'urgently' ขยายกริยา 'needs' ไม่ใช่ Adjective 'urgent'",
  },
  {
    id: "q-u4-l6-4",
    lessonId: "u4-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a polite business email sentence warning that opening equipment could void the warranty.",
    writingKeywords: ["warranty", "void", "vendor"],
    writingMinWords: 11,
    writingSample: "Please contact the vendor first because opening the machine ourselves would void the warranty.",
    choices: [
      "Contact vendor because open machine void warranty.",
      "Opening machine ourselves will voiding warranty vendor.",
      "Please contacting vendor first because void the warranty.",
      "Please contact the vendor first because opening the machine ourselves would void the warranty.",
    ],
    correctIndex: 3,
    explanationTh:
      "ใช้ Gerund Subject 'opening the machine ourselves' เป็นประธานของประโยคเหตุผล ตามด้วย 'would void the warranty' เพื่อสื่อผลที่อาจเกิดขึ้น",
    tipTh: "จำสำนวน B1+: void the warranty = ทำให้การรับประกันสิ้นสุดลง/ขาดประกัน",
  },
  {
    id: "q-u4-l6-5",
    lessonId: "u4-l6",
    skill: "writing",
    questionMode: "writing",
    toeicPart: 7,
    prompt: "Write a formal email closing thanking a candidate for interviewing and keeping their resume on file.",
    writingKeywords: ["thank", "resume", "future"],
    writingMinWords: 12,
    writingSample: "Thank you for interviewing with us; we will keep your resume on file for future openings.",
    choices: [
      "Thank you for interviewing with us; we will keep your resume on file for future openings.",
      "Thanks interview us, resume file keep future.",
      "Thank you for interview with us keeping resume future.",
      "We thank your interview and keep resume on future file.",
    ],
    correctIndex: 0,
    explanationTh:
      "ใช้ 'Thank you for + V-ing' ('for interviewing') และสำนวน HR มาตรฐาน 'keep your resume on file for future openings'",
    tipTh: "เครื่องหมายอัฒภาค (;) ช่วยเชื่อมประโยคสมบูรณ์สองประโยคที่มีความหมายต่อเนื่องกันได้อย่างสละสลวย",
  },
];

