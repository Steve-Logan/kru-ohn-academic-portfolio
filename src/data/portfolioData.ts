export interface NavLink {
  href: string;
  label: string;
  shortLabel?: string;
}

export interface StatItem {
  label: string;
  value: string;
  sublabel: string;
  icon: "book" | "flask" | "calendar" | "award";
}

export interface EducationItem {
  period: string;
  degree: string;
  major: string;
  institution: string;
  gpax?: string;
  thesis?: string;
  honors?: string;
}

export interface EvaluationHonorItem {
  round: string;
  period: string;
  announcedDate: string;
  rating: string;
  driveUrl?: string;
}

export interface DpaArtifactItem {
  id: string;
  code: string;
  title: string;
  category: "แผนการสอน" | "รายงานผลลัพธ์" | "คลิปวิดีโอ" | "เอกสารอ้างอิง";
  description: string;
  driveUrl: string;
}

export interface DpaSubmissionArchive {
  title: string;
  rankRequested: string;
  submittedDate: string;
  subjectCode: string;
  subjectName: string;
  grade: string;
  unitName: string;
  lessonTitle: string;
  method: string;
  taughtDate: string;
  folderUrl: string;
  outcomeSummary: {
    preTScore: string;
    postTScore: string;
    diffTScore: string;
    percentGain: string;
    note: string;
  };
  artifacts: DpaArtifactItem[];
}

export interface CourseItem {
  code: string;
  name: string;
  grade: string;
  semester: string;
  credits: string;
  hoursPerWeek: string;
  description: string;
}

export type TeachingResourceType =
  | "ทั้งหมด"
  | "แผนการสอน"
  | "ใบความรู้/ใบงาน"
  | "ข้อสอบ"
  | "คลิปการสอน";

export type ExamPeriod = "กลางภาค" | "ปลายภาค" | "ทั่วไป";

export interface TeachingResource {
  id: string;
  title: string;
  type: Exclude<TeachingResourceType, "ทั้งหมด">;
  subject: string;
  grade: string;
  academicYear?: string;
  semester?: string;
  examPeriod?: ExamPeriod;
  updatedAt: string;
  description: string;
  driveUrl: string;
  highlight?: boolean;
  isCustom?: boolean;
  localFileName?: string;
  localFileSize?: string;
}

export type WebAppCategory =
  | "การสอน/ข้อสอบ"
  | "งานวิชาการ/หลักสูตร"
  | "เครื่องมือครู";

export interface WebAppTool {
  id: string;
  name: string;
  shortTag: string;
  category: WebAppCategory;
  description: string;
  url: string;
  icon:
    | "certificate"
    | "file"
    | "exam"
    | "chemistry"
    | "timetable"
    | "survey"
    | "iqa"
    | "smte"
    | "school"
    | "curriculum"
    | "academic"
    | "gamepad"
    | "sparkles";
}

export interface InnovationItem {
  id: string;
  title: string;
  category: "Web App / AI Tool" | "Classroom Action Research" | "Student Mentoring";
  year: string;
  summary: string;
  impact: string;
  tags: string[];
  linkUrl?: string;
  linkLabel?: string;
  repoUrl?: string;
}

export interface EvaluationDoc {
  id: string;
  code: string;
  title: string;
  description: string;
  status: "พร้อมตรวจสอบ" | "กำลังดำเนินการ" | "อนุมัติแล้ว";
  updatedAt: string;
  driveUrl: string;
}

export interface EvaluationYearData {
  year: string;
  fiscalLabel: string;
  summaryNote: string;
  pa: EvaluationDoc[];
  sar: EvaluationDoc[];
  salary: {
    round1: EvaluationDoc[];
    round2: EvaluationDoc[];
  };
}

export type AwardCategory =
  | "ทั้งหมด"
  | "รางวัล/ผลประเมิน"
  | "เกียรติบัตรการอบรม"
  | "ผลงานทางวิชาการ"
  | "ที่ปรึกษา/โครงงาน";

export interface AwardItem {
  id: string;
  title: string;
  category: Exclude<AwardCategory, "ทั้งหมด">;
  issuer: string;
  year: string;
  dateLabel: string;
  level?: string;
  description: string;
  driveUrl?: string;
  highlight?: boolean;
  isCustom?: boolean;
}

export type GalleryCategory =
  | "ทั้งหมด"
  | "การจัดการเรียนรู้"
  | "ปฏิบัติการเคมี"
  | "โครงงาน/นวัตกรรม"
  | "อบรม/พัฒนาตนเอง"
  | "กิจกรรมโรงเรียน";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "ทั้งหมด">;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
  aspect?: "landscape" | "portrait" | "square";
}

export const portfolioData = {
  profile: {
    prefix: "นาย",
    firstName: "ศตายุ",
    lastName: "นุ่นสวัสดิ์",
    fullName: "นายศตายุ นุ่นสวัสดิ์",
    nickname: "ครูอ้น",
    academicRank: "ครูชำนาญการ (คศ. 2)",
    department: "กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี",
    subjectSpecialty: "สาขาวิชาเคมี",
    schoolName:
      "โรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร",
    schoolShortName: "โรงเรียนเฉลิมพระเกียรติฯ สกลนคร (ฉ.ภ.สกลนคร)",
    affiliation: "สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาสกลนคร (สพม.สกลนคร)",
    profileImage: "/images/profile.jpg",
    initials: "ศน",
    tagline:
      "ครูผู้สอนสาขาวิชาเคมีและกรรมการ/ผู้ขับเคลื่อนโครงการห้องเรียนพิเศษ SMTE มุ่งมั่นจัดการเรียนรู้วิทยาศาสตร์เชิงรุก ผสานบริบทจริง เทคโนโลยีดิจิทัล และปัญญาประดิษฐ์ (AI) เพื่อสร้างนักคิด นักทดลอง และผู้เรียนที่เรียนรู้ได้ตลอดชีวิต",
    teachingPhilosophy:
      "เชื่อว่าผู้เรียนทุกคนสามารถเข้าใจวิทยาศาสตร์และเคมีได้อย่างลึกซึ้ง เมื่อได้ลงมือทดลอง เชื่อมโยงความรู้สู่ชีวิตจริง และมีเครื่องมือดิจิทัลที่ช่วยลดข้อจำกัดในการเรียนรู้ บทบาทของครูจึงไม่ใช่เพียงผู้ถ่ายทอดเนื้อหา แต่เป็นผู้ออกแบบประสบการณ์การเรียนรู้และโค้ชที่คอยจุดประกายความสงสัยใคร่รู้",
    philosophyPillars: [
      {
        title: "Active Learning & Inquiry",
        description:
          "จัดการเรียนรู้แบบสืบเสาะหาความรู้ (5E) และปฏิบัติการทดลองจริง เพื่อให้ผู้เรียนสร้างองค์ความรู้ด้วยตนเอง",
      },
      {
        title: "AI & EdTech Integration",
        description:
          "พัฒนาเว็บแอปพลิเคชัน สื่อจำลองเสมือนจริง และเครื่องมือช่วยสอนด้วย AI เพื่อส่งเสริมการเรียนรู้ที่หลากหลายตามศักยภาพผู้เรียน",
      },
      {
        title: "Research-Driven Practice",
        description:
          "นำปัญหาที่พบในชั้นเรียนมาพัฒนาเป็นงานวิจัยในชั้นเรียน (CAR) และส่งเสริมให้ผู้เรียนทำโครงงานวิทยาศาสตร์เพื่อแก้ปัญหาในท้องถิ่น",
      },
    ],
    contact: {
      email: "ohnsatayu@gmail.com",
      phone: "ติดต่อผ่านโรงเรียน / อีเมล (สงวนเบอร์ส่วนตัวตาม PDPA)",
      office: "ห้องพักครูกลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี อาคารปฏิบัติการเคมี",
      address:
        "โรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร",
      githubUrl: "https://github.com/Steve-Logan/kru-ohn-academic-portfolio",
      facebookUrl: "https://facebook.com",
      lineId: "@kru-ohn-chem",
    },
  },

  navLinks: [
    { href: "/", label: "หน้าแรก", shortLabel: "หน้าแรก" },
    { href: "/profile", label: "ประวัติ/การศึกษา", shortLabel: "ประวัติ" },
    { href: "/teaching", label: "สื่อและแผนการสอน", shortLabel: "สื่อการสอน" },
    { href: "/innovations", label: "นวัตกรรม/วิจัย", shortLabel: "นวัตกรรม" },
    { href: "/evaluation", label: "ประเมิน วPA/SAR", shortLabel: "วPA/SAR" },
    { href: "/awards", label: "เกียรติบัตร/รางวัล", shortLabel: "รางวัล" },
    { href: "/gallery", label: "ภาพกิจกรรม", shortLabel: "ภาพกิจกรรม" },
  ] satisfies NavLink[],

  quickStats: [
    {
      label: "รายวิชาที่สอน",
      value: "4 รายวิชา",
      sublabel: "เคมี ม.4–ม.6 และโครงงานวิทย์ฯ",
      icon: "book",
    },
    {
      label: "โครงงาน/นวัตกรรม",
      value: "6+ ชิ้นงาน",
      sublabel: "Web App, AI Tool และงานวิจัย",
      icon: "flask",
    },
    {
      label: "ปีงบประมาณประเมิน",
      value: "2570",
      sublabel: "เอกสาร วPA, SAR และเลื่อนเงินเดือน",
      icon: "calendar",
    },
    {
      label: "วิทยฐานะปัจจุบัน",
      value: "คศ. 2",
      sublabel: "ครูชำนาญการ สาขาวิชาเคมี",
      icon: "award",
    },
  ] satisfies StatItem[],

  educationTimeline: [
    {
      period: "24 ธ.ค. 2567 – ปัจจุบัน",
      degree: "ข้าราชการครู ตำแหน่งครู (วิทยฐานะครูชำนาญการ คศ. 2)",
      major: "กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี (สาขาวิชาเคมี)",
      institution:
        "โรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร (ฉ.ภ.สกลนคร)",
      honors:
        "ยื่นคำขอมีวิทยฐานะครูชำนาญการ (คศ. 2) ผ่านระบบ DPA วันที่ 24 ธ.ค. 2567 (ใช้วุฒิปริญญาโทลดระยะเวลา 3 ปี พร้อมผลประเมินดีเด่น 4 รอบติดต่อกัน)",
    },
    {
      period: "16 ธ.ค. 2562",
      degree: "บรรจุเข้ารับราชการครู (สังกัด สพม.สกลนคร)",
      major: "ครูผู้สอนรายวิชาเคมี ระดับมัธยมศึกษาตอนปลาย",
      institution:
        "โรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร",
      honors:
        "กรรมการและผู้ร่วมขับเคลื่อนโครงการห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ เทคโนโลยี และสิ่งแวดล้อม (SMTE)",
    },
    {
      period: "31 ก.ค. 2560 – 31 ก.ค. 2562",
      degree: "ศึกษาศาสตรมหาบัณฑิต (ศษ.ม.) — M.Ed. (Science Education)",
      major: "สาขาวิชาวิทยาศาสตร์ศึกษา (บัณฑิตวิทยาลัย)",
      institution: "มหาวิทยาลัยเกษตรศาสตร์ (Kasetsart University)",
      gpax: "GPAX 3.92 (45 หน่วยกิต)",
      thesis:
        "The Development of Cross Level Conceptions of Solids, Liquids, and Gases of 11th Grade Students Using Context-Based Learning (การพัฒนาการเชื่อมโยงระดับแนวคิดของนักเรียนชั้นมัธยมศึกษาปีที่ 5 เรื่อง ของแข็ง ของเหลว และแก๊ส ด้วยการจัดการเรียนรู้โดยใช้บริบทเป็นฐาน)",
    },
    {
      period: "23 พ.ค. 2555 – 20 มิ.ย. 2559",
      degree: "วิทยาศาสตรบัณฑิต (วท.บ.) — B.Sc. (Chemistry)",
      major: "ภาควิชาเคมี คณะวิทยาศาสตร์",
      institution: "จุฬาลงกรณ์มหาวิทยาลัย (Chulalongkorn University)",
      gpax: "GPAX 2.86 (148 หน่วยกิต)",
      thesis:
        "Senior Project: การตรวจหาปริมาณกลูโคสในปัสสาวะด้วยแถบกระดาษทดสอบเปลี่ยนสี (ร่วมกับ วศิษฐ์พล สินธุผล · ผลการประเมินระดับ A)",
    },
    {
      period: "สำเร็จการศึกษา 31 มี.ค. 2554",
      degree: "มัธยมศึกษาตอนปลาย (ม.6)",
      major: "แผนการเรียนวิทยาศาสตร์–คณิตศาสตร์",
      institution: "จังหวัดสกลนคร",
    },
  ] satisfies EducationItem[],

  evaluationHonors: [
    {
      round: "รอบที่ 2/2567",
      period: "1 เม.ย. 2567 – 30 ก.ย. 2567",
      announcedDate: "ประกาศ 9 ต.ค. 2567",
      rating: "ระดับดีเด่น",
      driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
    },
    {
      round: "รอบที่ 1/2567",
      period: "1 ต.ค. 2566 – 31 มี.ค. 2567",
      announcedDate: "ประกาศ 11 เม.ย. 2567",
      rating: "ระดับดีเด่น",
      driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
    },
    {
      round: "รอบที่ 2/2566",
      period: "1 เม.ย. 2566 – 30 ก.ย. 2566",
      announcedDate: "ประกาศ 16 ต.ค. 2566",
      rating: "ระดับดีเด่น",
      driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
    },
    {
      round: "รอบที่ 1/2566",
      period: "1 ต.ค. 2565 – 31 มี.ค. 2566",
      announcedDate: "ประกาศ 12 เม.ย. 2566",
      rating: "ระดับดีเด่น",
      driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
    },
  ] satisfies EvaluationHonorItem[],

  dpaSubmissionK2: {
    title: "ฐานข้อมูลผลงานยื่นขอมีวิทยฐานะครูชำนาญการ (คศ. 2) ระบบ DPA",
    rankRequested: "ครูชำนาญการ (คศ. 2) — เกณฑ์ลดเวลาด้วยวุฒิ ป.โท 3 ปี",
    submittedDate: "24 ธันวาคม 2567",
    subjectCode: "ว32223",
    subjectName: "เคมี 3",
    grade: "มัธยมศึกษาปีที่ 5 (ภาคเรียนที่ 1 ปีการศึกษา 2567)",
    unitName: "หน่วยการเรียนรู้ที่ 2 อัตราการเกิดปฏิกิริยาเคมี",
    lessonTitle: "แผนการจัดการเรียนรู้ที่ 5 เรื่อง ความเข้มข้นของสารกับอัตราการเกิดปฏิกิริยาเคมี",
    method: "การจัดการเรียนรู้แบบสืบเสาะหาความรู้ 5 ขั้น (5Es) ปฏิบัติการทดลอง CaCO₃ กับ HCl",
    taughtDate: "11 กันยายน 2567 (เวลา 1 คาบ 50 นาที)",
    folderUrl: "https://drive.google.com/drive/folders/1-peyTcww_9wKlsES6hfD6aOv0FUR87gC",
    outcomeSummary: {
      preTScore: "43.21",
      postTScore: "56.79",
      diffTScore: "+13.58",
      percentGain: "+31.42%",
      note: "คะแนนเฉลี่ย T-score (Average T-score) เปรียบเทียบก่อนเรียน–หลังเรียน รายวิชาเคมี 3 (ว32223) ไม่แสดงรายชื่อนักเรียนเพื่อคุ้มครองข้อมูลส่วนบุคคลตาม PDPA",
    },
    artifacts: [
      {
        id: "dpa-01",
        code: "แผนฯ 5",
        title: "แผนการจัดการเรียนรู้ เรื่อง ความเข้มข้นของสารกับอัตราการเกิดปฏิกิริยาเคมี",
        category: "แผนการสอน",
        description: "ฉบับยื่นระบบ DPA (PDF) จัดการเรียนรู้แบบ 5Es Inquiry-Based Learning เวลา 50 นาที",
        driveUrl: "https://drive.google.com/file/d/13aJP11Pcd7SCQCGhApDTeIII97oe_xVp/view",
      },
      {
        id: "dpa-02",
        code: "ผลลัพธ์ 1",
        title: "รายงานผลลัพธ์การเรียนรู้ของผู้เรียน (ไฟล์ 1)",
        category: "รายงานผลลัพธ์",
        description: "รายละเอียดกระบวนการสอน 5Es และการเปรียบเทียบคะแนนเฉลี่ย T-score ก่อน–หลังเรียน (+31.42%)",
        driveUrl: "https://drive.google.com/file/d/1_0gc0X98Ratuti_G4o8kSctwxIxZhxHa/view",
      },
      {
        id: "dpa-03",
        code: "ผลลัพธ์ 2",
        title: "รายงานผลลัพธ์การเรียนรู้: ผลงานนักเรียนและแบบฝึกหัด (ไฟล์ 2)",
        category: "รายงานผลลัพธ์",
        description: "รวมตัวอย่างแบบฝึกหัดและหลักฐานการเรียนรู้ของผู้เรียนที่สะท้อนผลการพัฒนา",
        driveUrl: "https://drive.google.com/file/d/1Cw0gHT-QZerDA-YA-VT858x-YvJYh0q9/view",
      },
      {
        id: "dpa-04",
        code: "ผลลัพธ์ 3",
        title: "รายงานผลลัพธ์การเรียนรู้: ผลงานนักเรียนและภาพกิจกรรม (ไฟล์ 3)",
        category: "รายงานผลลัพธ์",
        description: "ประมวลภาพบรรยากาศการทดลองจริง การนำเสนอกลุ่ม และชิ้นงานนักเรียน",
        driveUrl: "https://drive.google.com/file/d/1BoIlXf9NZG8jj_U004dRWP5HWQyc4dWZ/view",
      },
      {
        id: "dpa-05",
        code: "คลิป 50 นาที",
        title: "วีดิทัศน์บันทึกการสอน 50 นาที (PA 2567 — 5Es)",
        category: "คลิปวิดีโอ",
        description: "คลิปการสอนจริงในชั้นเรียนและห้องปฏิบัติการเคมี ม.5 เพื่อประกอบการประเมินด้านที่ 1",
        driveUrl: "https://drive.google.com/file/d/1zWn4GCHs8vIwVuzIa9g99cQxKycw6wro/view",
      },
      {
        id: "dpa-06",
        code: "แรงบันดาลใจ",
        title: "วีดิทัศน์แสดงสภาพปัญหา ที่มา และแรงบันดาลใจ (DPA)",
        category: "คลิปวิดีโอ",
        description: "คลิปนำเสนอสภาพปัญหา แนวคิดการแก้ปัญหา และผลลัพธ์ที่คาดหวัง (บันทึก 24 ธ.ค. 2567)",
        driveUrl: "https://drive.google.com/file/d/1qdtnhWGZBE7l07lmBLgDt15NfOiAnoAm/view",
      },
      {
        id: "dpa-07",
        code: "ประกาศฯ",
        title: "ประกาศโรงเรียน: ผลประเมินการปฏิบัติงานระดับดีเด่น 4 รอบล่าสุด",
        category: "เอกสารอ้างอิง",
        description: "หลักฐานประกอบเกณฑ์ลดระยะเวลาด้วยวุฒิปริญญาโท (รอบ 1/2566 – รอบ 2/2567)",
        driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
      },
    ],
  } satisfies DpaSubmissionArchive,

  coursesTaught: [
    {
      code: "ว30221",
      name: "เคมี 1 (อะตอม ตารางธาตุ และพันธะเคมี)",
      grade: "มัธยมศึกษาปีที่ 4",
      semester: "ภาคเรียนที่ 1",
      credits: "1.5 หน่วยกิต",
      hoursPerWeek: "3 ชั่วโมง/สัปดาห์",
      description:
        "ศึกษาโครงสร้างอะตอม สมบัติของธาตุตามตารางธาตุ และการเกิดพันธะเคมีพร้อมปฏิบัติการจำลองโมเลกุล",
    },
    {
      code: "ว30222",
      name: "เคมี 2 (โมล สูตรเคมี และสารละลาย)",
      grade: "มัธยมศึกษาปีที่ 4",
      semester: "ภาคเรียนที่ 2",
      credits: "1.5 หน่วยกิต",
      hoursPerWeek: "3 ชั่วโมง/สัปดาห์",
      description:
        "เน้นทักษะการคำนวณปริมาณสารสัมพันธ์ การเตรียมสารละลาย และการใช้เครื่องมือวัดในห้องปฏิบัติการเคมี",
    },
    {
      code: "ว30223",
      name: "เคมี 3 (แก๊ส อัตราการเกิดปฏิกิริยา และสมดุลเคมี)",
      grade: "มัธยมศึกษาปีที่ 5",
      semester: "ภาคเรียนที่ 1",
      credits: "1.5 หน่วยกิต",
      hoursPerWeek: "3 ชั่วโมง/สัปดาห์",
      description:
        "วิเคราะห์กฎของแก๊ส ปัจจัยที่มีผลต่ออัตราการเกิดปฏิกิริยา และหลักของเลอชาเตอลิเอในสมดุลเคมี",
    },
    {
      code: "ว30225",
      name: "เคมี 5 (เคมีอินทรีย์ และพอลิเมอร์)",
      grade: "มัธยมศึกษาปีที่ 6",
      semester: "ภาคเรียนที่ 1",
      credits: "1.5 หน่วยกิต",
      hoursPerWeek: "3 ชั่วโมง/สัปดาห์",
      description:
        "เชื่อมโยงหมู่ฟังก์ชันของสารประกอบอินทรีย์ ปฏิกิริยาเคมี และพอลิเมอร์สู่วัสดุและพลังงานในชีวิตประจำวัน",
    },
    {
      code: "ว30291",
      name: "โครงงานวิทยาศาสตร์ / IS",
      grade: "มัธยมศึกษาปีที่ 5",
      semester: "ตลอดปีการศึกษา",
      credits: "1.0 หน่วยกิต",
      hoursPerWeek: "2 ชั่วโมง/สัปดาห์",
      description:
        "ให้คำปรึกษาการตั้งสมมติฐาน การออกแบบการทดลอง การวิเคราะห์ข้อมูลเชิงสถิติ และการนำเสนอผลงานวิจัยนักเรียน",
    },
    {
      code: "ว30101",
      name: "วิทยาศาสตร์กายภาพ 1 (เคมี)",
      grade: "มัธยมศึกษาปีที่ 4–5 (แผนอื่น)",
      semester: "ภาคเรียนที่ 1",
      credits: "1.0 หน่วยกิต",
      hoursPerWeek: "2 ชั่วโมง/สัปดาห์",
      description:
        "วิทยาศาสตร์พื้นฐานสำหรับผู้เรียนสายศิลป์ เน้นความเข้าใจสารรอบตัว อาหาร ยา และความปลอดภัยในชีวิตประจำวัน",
    },
  ] satisfies CourseItem[],

  teachingDriveFolderUrl: "https://drive.google.com",

  teachingResources: [
    {
      id: "res-01",
      title: "แผนการจัดการเรียนรู้เชิงรุก เรื่อง พันธะเคมี (5E + Web Simulation)",
      type: "แผนการสอน",
      subject: "เคมี 1 (ว30221)",
      grade: "ม.4",
      academicYear: "2569",
      semester: "ภาคเรียนที่ 1",
      updatedAt: "พ.ค. 2569",
      description:
        "แผนการสอนบูรณาการแบบจำลองโครงสร้างโมเลกุล 3 มิติ พร้อมแบบประเมินสมรรถนะและรูบริกส์",
      driveUrl: "/resources/plan-chemical-bonding-5e.html",
      highlight: true,
    },
    {
      id: "res-02",
      title: "ชุดใบความรู้และใบงาน เรื่อง โมลและสูตรเคมี (พร้อมเฉลยละเอียด)",
      type: "ใบความรู้/ใบงาน",
      subject: "เคมี 2 (ว30222)",
      grade: "ม.4",
      academicYear: "2568",
      semester: "ภาคเรียนที่ 2",
      updatedAt: "พ.ย. 2568",
      description:
        "แบบฝึกทักษะการแปลงหน่วยทางเคมีแบบมีลำดับขั้น (Scaffolded Worksheet) สำหรับนักเรียนทุกระดับ",
      driveUrl: "/resources/worksheet-mole-formula.html",
    },
    {
      id: "res-03",
      title: "คลังข้อสอบกลางภาคและปลายภาค เคมี 3 (สมดุลเคมีและอัตราการเกิดปฏิกิริยา)",
      type: "ข้อสอบ",
      subject: "เคมี 3 (ว30223)",
      grade: "ม.5",
      academicYear: "2568",
      semester: "ภาคเรียนที่ 1",
      examPeriod: "ปลายภาค",
      updatedAt: "ก.ย. 2568",
      description:
        "ข้อสอบปรนัยและอัตนัยวัดทักษะการคิดวิเคราะห์ตามตัวชี้วัด สสวท. พร้อมตารางวิเคราะห์ข้อสอบ",
      driveUrl: "/resources/exam-chem3-equilibrium.html",
    },
    {
      id: "res-04",
      title: "คลิปการสอน: เทคนิคการไทเทรตกรด-เบส และความปลอดภัยในห้องปฏิบัติการ",
      type: "คลิปการสอน",
      subject: "เคมี 4 (ว30224)",
      grade: "ม.5",
      academicYear: "2568",
      semester: "ภาคเรียนที่ 2",
      updatedAt: "ก.พ. 2569",
      description:
        "วิดีโอสาธิตขั้นตอนการใช้อุปกรณ์ บิวเรตต์ ปิเปตต์ และการอ่านค่าปริมาตรที่ถูกต้องสำหรับทบทวนก่อนลงมือปฏิบัติจริง",
      driveUrl: "/resources/video-guide-titration.html",
      highlight: true,
    },
    {
      id: "res-05",
      title: "แผนการจัดการเรียนรู้ เรื่อง หมู่ฟังก์ชันสารอินทรีย์ในชีวิตประจำวัน",
      type: "แผนการสอน",
      subject: "เคมี 5 (ว30225)",
      grade: "ม.6",
      academicYear: "2569",
      semester: "ภาคเรียนที่ 1",
      updatedAt: "มิ.ย. 2569",
      description:
        "กิจกรรมกลุ่มวิเคราะห์ฉลากผลิตภัณฑ์จริงเชื่อมโยงกับโครงสร้างและสมบัติของสารประกอบอินทรีย์",
      driveUrl: "/resources/plan-organic-functional-groups.html",
    },
    {
      id: "res-06",
      title: "ใบงานปฏิบัติการ: การทดสอบความเป็นกรด-เบสด้วยสารสกัดธรรมชาติในท้องถิ่นสกลนคร",
      type: "ใบความรู้/ใบงาน",
      subject: "วิทยาศาสตร์กายภาพ (เคมี)",
      grade: "ม.4",
      academicYear: "2569",
      semester: "ภาคเรียนที่ 1",
      updatedAt: "ก.ค. 2569",
      description:
        "ใบงานบูรณาการท้องถิ่นใช้อัญชันและกะหล่ำปลีม่วงเป็นอินดิเคเตอร์ธรรมชาติ",
      driveUrl: "/resources/worksheet-natural-indicator.html",
    },
    {
      id: "res-07",
      title: "ข้อสอบจำลอง A-Level เคมี (ชุดที่ 1) พร้อมคำอธิบายแนวคิด",
      type: "ข้อสอบ",
      subject: "เตรียมสอบเข้ามหาวิทยาลัย",
      grade: "ม.6",
      academicYear: "2569",
      semester: "ภาคเรียนที่ 1",
      examPeriod: "ทั่วไป",
      updatedAt: "ส.ค. 2569",
      description:
        "แบบทดสอบฝึกทักษะสำหรับนักเรียน ม.6 เพื่อเตรียมความพร้อมสอบแข่งขันระดับประเทศ",
      driveUrl: "/resources/exam-alevel-chem-set1.html",
    },
    {
      id: "res-08",
      title: "คลิปการสอน: การดุลสมการรีดอกซ์แบบครึ่งปฏิกิริยาและเลขออกซิเดชัน",
      type: "คลิปการสอน",
      subject: "เคมี 4 (ว30224)",
      grade: "ม.5",
      academicYear: "2568",
      semester: "ภาคเรียนที่ 2",
      updatedAt: "ม.ค. 2569",
      description:
        "คลิปสรุปสั้น 12 นาที อธิบายขั้นตอนการดุลสมการเคมีไฟฟ้าอย่างเป็นระบบ",
      driveUrl: "/resources/video-guide-redox.html",
    },
  ] satisfies TeachingResource[],

  webApps: [
    {
      id: "app-chem-classroom",
      name: "ห้องเรียนเคมีครูอ้น",
      shortTag: "Web App · Vercel",
      category: "การสอน/ข้อสอบ",
      description:
        "แพลตฟอร์มห้องเรียนออนไลน์รายวิชาเคมี รวมบทเรียน สื่อการสอน และกิจกรรมสำหรับนักเรียน",
      url: "https://kru-ohn-chemistry-classroom.vercel.app",
      icon: "chemistry",
    },
    {
      id: "app-exam-builder",
      name: "ระบบทำข้อสอบ (Thai Exam Builder)",
      shortTag: "Web App · Vercel",
      category: "การสอน/ข้อสอบ",
      description:
        "เครื่องมือช่วยออกแบบและจัดทำข้อสอบภาษาไทยสำหรับคุณครู สะดวกรวดเร็วและพร้อมใช้งานจริง",
      url: "https://thai-exam-builder-5ttp.vercel.app",
      icon: "exam",
    },
    {
      id: "app-exam-survey",
      name: "ระบบจัดสอบและแบบสำรวจออนไลน์",
      shortTag: "Web App · Vercel",
      category: "การสอน/ข้อสอบ",
      description:
        "พอร์ทัลกลางสำหรับจัดสอบออนไลน์และเก็บข้อมูลแบบสำรวจความพึงพอใจของผู้เรียน",
      url: "https://school-exam-survey-portal.vercel.app/",
      icon: "survey",
    },
    {
      id: "app-classroom-games",
      name: "ระบบเกมจัดการห้องเรียน",
      shortTag: "Web App · Vercel",
      category: "การสอน/ข้อสอบ",
      description:
        "Classroom Management Toolkit — ชุดเกมและเครื่องมือจัดการชั้นเรียนเชิงรุก ช่วยกระตุ้นการมีส่วนร่วมของนักเรียน",
      url: "https://classroom-management-toolkit.vercel.app/",
      icon: "gamepad",
    },
    {
      id: "app-cert-reader",
      name: "ระบบอ่านเกียรติบัตร",
      shortTag: "Google Apps Script",
      category: "เครื่องมือครู",
      description:
        "เครื่องมืออ่านและจัดการข้อมูลจากเกียรติบัตรอัตโนมัติ ช่วยลดเวลาจัดทำทะเบียนและเอกสารประเมิน",
      url: "https://script.google.com/macros/s/AKfycbywfQVg7lkm9awONvxMqELVZnT88boyctJzXfukRbn6pmxYawj1Sv6EYZ-q2ewsMzG7/exec",
      icon: "certificate",
    },
    {
      id: "app-dockit",
      name: "เครื่องมือจัดการเอกสาร (DocKit)",
      shortTag: "Web App · Vercel",
      category: "เครื่องมือครู",
      description:
        "ชุดเครื่องมือจัดการและเตรียมเอกสารดิจิทัลออนไลน์ สำหรับงานสอน งานวิชาการ และแฟ้มประเมิน",
      url: "https://dockit-document-toolkit.vercel.app",
      icon: "file",
    },
    {
      id: "app-timetable",
      name: "โปรแกรมจัดตารางสอน",
      shortTag: "Web App · Vercel",
      category: "เครื่องมือครู",
      description:
        "OhnDIY Timetable — เครื่องมือช่วยวางแผนและจัดตารางสอนสำหรับครูและงานบริหารวิชาการ",
      url: "https://ohndiy-timetable.vercel.app",
      icon: "timetable",
    },
    {
      id: "app-academic-portal",
      name: "ระบบพัฒนากลุ่มบริหารวิชาการ",
      shortTag: "Web App · Vercel",
      category: "งานวิชาการ/หลักสูตร",
      description:
        "พอร์ทัลรวมระบบงานและการพัฒนาคุณภาพของกลุ่มบริหารวิชาการ โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      url: "https://cpsn-academic-portal.vercel.app",
      icon: "academic",
    },
    {
      id: "app-curriculum",
      name: "ระบบพัฒนาหลักสูตรสถานศึกษา",
      shortTag: "GitHub Pages",
      category: "งานวิชาการ/หลักสูตร",
      description:
        "ระบบเผยแพร่และพัฒนาหลักสูตรสถานศึกษา โรงเรียนเฉลิมพระเกียรติฯ สกลนคร ปีการศึกษา 2569",
      url: "https://steve-logan.github.io/cpsn-curriculum-2569/",
      icon: "curriculum",
    },
    {
      id: "app-iqa",
      name: "ระบบส่งเอกสาร IQA",
      shortTag: "Google Apps Script",
      category: "งานวิชาการ/หลักสูตร",
      description:
        "ระบบรวบรวมและส่งเอกสารหลักฐานประกอบการประกันคุณภาพภายในสถานศึกษา (IQA)",
      url: "https://script.google.com/d/1sXzAE1mJbG5ev5RtZxk_eSZOdJI3dHut2W30yGFRPaCum1aIS9qj5SWF/edit",
      icon: "iqa",
    },
    {
      id: "app-smte",
      name: "ระบบรวมงานห้องเรียนพิเศษ SMTE",
      shortTag: "Web App · Vercel",
      category: "งานวิชาการ/หลักสูตร",
      description:
        "ศูนย์รวมผลงาน กิจกรรม และข้อมูลโครงการห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ เทคโนโลยี และสิ่งแวดล้อม",
      url: "https://smte-cpsn-showcase.vercel.app",
      icon: "smte",
    },
    {
      id: "app-kanchana",
      name: "ระบบรวมงานกลุ่มโรงเรียนกาญจนาภิเษกวิทยาลัย",
      shortTag: "GitHub Pages",
      category: "งานวิชาการ/หลักสูตร",
      description:
        "ฐานข้อมูลและสรุปผลการดำเนินงานย้อนหลัง 3 ปี กลุ่มโรงเรียนกาญจนาภิเษกวิทยาลัยและโรงเรียนเฉลิมพระเกียรติฯ",
      url: "https://steve-logan.github.io/kanchana-sakon-3years",
      icon: "school",
    },
  ] satisfies WebAppTool[],

  innovations: [
    {
      id: "inn-01",
      title:
        "การพัฒนาการเชื่อมโยงระดับแนวคิดของนักเรียน ม.5 เรื่อง ของแข็ง ของเหลว และแก๊ส ด้วยการจัดการเรียนรู้โดยใช้บริบทเป็นฐาน",
      category: "Classroom Action Research",
      year: "งานวิจัยวิชาการ",
      summary:
        "Crossing Levels of Representations in Solids, Liquids and Gases Through Context-Based Learning — งานวิจัยด้านวิทยาศาสตร์ศึกษาที่มุ่งพัฒนาความสามารถของผู้เรียนในการเชื่อมโยงระดับแนวคิดทางเคมี (มหภาค จุลภาค และสัญลักษณ์) ผ่านสถานการณ์บริบทจริง",
      impact:
        "นำเสนอผลงานทางวิชาการในเวที Australasian Science Education Research Association (ASERA) และเผยแพร่ในคลังงานวิจัยวิทยาศาสตร์ศึกษาของไทย",
      tags: ["ASERA", "Context-Based Learning", "Levels of Representation", "เคมี ม.5"],
      linkUrl: "https://scholar.google.com/scholar?q=%22Crossing+Levels+of+Representations+in+Solids+Liquids+and+Gases%22",
      linkLabel: "ค้นหางานวิจัยเพิ่มเติม",
    },
    {
      id: "inn-02",
      title: "การตรวจหาปริมาณกลูโคสในปัสสาวะด้วยแถบกระดาษทดสอบเปลี่ยนสี",
      category: "Classroom Action Research",
      year: "2558",
      summary:
        "งานวิจัยระดับอุดมศึกษา ณ ภาควิชาเคมี คณะวิทยาศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย (ร่วมกับ วศิษฐ์พล สินธุผล) พัฒนาวิธีการตรวจวัดปริมาณกลูโคสในปัสสาวะอย่างง่ายโดยใช้แถบกระดาษทดสอบที่ผสมสารเคอร์คูมิน",
      impact:
        "เป็นองค์ความรู้พื้นฐานด้านเคมีวิเคราะห์และนวัตกรรมการทดสอบอย่างง่ายที่นำมาประยุกต์ต่อยอดในการจัดการเรียนรู้และโครงงานนักเรียน",
      tags: ["เคมีวิเคราะห์", "จุฬาลงกรณ์มหาวิทยาลัย", "Curcumin", "Test Strip"],
      linkUrl: "https://scholar.google.com/scholar?q=%22%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%88%E0%B8%AB%E0%B8%B2%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B8%81%E0%B8%A5%E0%B8%B9%E0%B9%82%E0%B8%84%E0%B8%AA%E0%B9%83%E0%B8%99%E0%B8%9B%E0%B8%B1%E0%B8%AA%E0%B8%AA%E0%B8%B2%E0%B8%A7%E0%B8%B0%E0%B8%94%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B9%81%E0%B8%96%E0%B8%9A%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%94%E0%B8%B2%E0%B8%A9%E0%B8%97%E0%B8%94%E0%B8%AA%E0%B8%AD%E0%B8%9A%E0%B9%80%E0%B8%9B%E0%B8%A5%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%99%E0%B8%AA%E0%B8%B5%22",
      linkLabel: "ค้นหาเอกสารวิจัย",
    },
    {
      id: "inn-03",
      title: "Smart e-PA & Academic Portfolio System",
      category: "Web App / AI Tool",
      year: "2569",
      summary:
        "เว็บไซต์รวบรวมผลงานทางวิชาการ แผนการสอน และเอกสารประเมิน วPA/SAR ที่ออกแบบตามแนวคิด Data-Driven เพื่อให้คณะกรรมการประเมินเข้าถึงเอกสารหลักฐานได้สะดวก รวดเร็ว และเป็นระบบ",
      impact: "ลดเวลาการจัดเตรียมแฟ้มเอกสารและเพิ่มความโปร่งใสในการตรวจสอบหลักฐาน",
      tags: ["Next.js App Router", "TailwindCSS", "Data-Driven UI"],
      linkUrl: "/evaluation",
      linkLabel: "ดูหน้าประเมิน วPA",
    },
    {
      id: "inn-04",
      title: "ChemAssist AI — เว็บผู้ช่วยเรียนรู้เคมีและตรวจคำอธิบายแนวคิดนักเรียน",
      category: "Web App / AI Tool",
      year: "2569",
      summary:
        "เว็บแอปพลิเคชันที่ช่วยให้นักเรียนฝึกถาม-ตอบปัญหาเคมี ทบทวนสมการเคมี และรับข้อเสนอแนะเชิงสร้างสรรค์แบบทันที (Instant Feedback) โดยเน้นคำแนะนำแบบชี้แนะ (Socratic Hint) แทนการเฉลยคำตอบตรง ๆ",
      impact: "นักเรียน ม.4–ม.6 มีคะแนนแบบฝึกหัดเฉลี่ยเพิ่มขึ้นและกล้าตั้งคำถามมากขึ้น",
      tags: ["Next.js", "TypeScript", "AI Prompting", "EdTech"],
      linkUrl: "https://example.com",
      linkLabel: "เปิดทดลองใช้งาน",
      repoUrl: "https://github.com/Steve-Logan/kru-ohn-academic-portfolio",
    },
    {
      id: "inn-05",
      title: "การขับเคลื่อนและนิเทศโครงงานวิทยาศาสตร์โครงการห้องเรียนพิเศษ SMTE",
      category: "Student Mentoring",
      year: "ปัจจุบัน",
      summary:
        "ปฏิบัติหน้าที่ร่วมเป็นกรรมการและครูผู้ขับเคลื่อนกิจกรรมโครงการห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ เทคโนโลยี และสิ่งแวดล้อม (SMTE) ส่งเสริมทักษะกระบวนการทางวิทยาศาสตร์และการทำโครงงานวิจัยของนักเรียน",
      impact: "เสริมสร้างเครือข่ายวิชาการและพัฒนาศักยภาพผู้เรียนด้านวิทยาศาสตร์และเทคโนโลยีระดับโรงเรียนและเครือข่าย",
      tags: ["SMTE", "โครงงานวิทยาศาสตร์", "เคมีศึกษา", "เครือข่ายวิชาการ"],
      linkUrl: "https://drive.google.com",
      linkLabel: "ดูเอกสารที่เกี่ยวข้อง",
    },
    {
      id: "inn-06",
      title: "Virtual Chemistry Pre-Lab Checklist & Safety Guide",
      category: "Web App / AI Tool",
      year: "2568",
      summary:
        "ชุดสื่อเตรียมความพร้อมก่อนเข้าห้องปฏิบัติการเคมี ครอบคลุมสัญลักษณ์ความปลอดภัย GHS ขั้นตอนการจัดการสารเคมีหกรั่วไหล และแบบทดสอบสั้นก่อนทำปฏิบัติการ",
      impact: "ลดข้อผิดพลาดในการใช้อุปกรณ์แก้วและเพิ่มความตระหนักด้านความปลอดภัยในห้องแล็บ",
      tags: ["Lab Safety", "GHS", "Micro-learning", "QR Code"],
      linkUrl: "https://drive.google.com",
      linkLabel: "เปิดคู่มือ",
    },
  ] satisfies InnovationItem[],

  evaluations: [
    {
      year: "2572",
      fiscalLabel: "ปีงบประมาณ 2572 (1 ต.ค. 2571 – 30 ก.ย. 2572)",
      summaryNote:
        "เตรียมโครงสร้างเอกสารล่วงหน้าสำหรับปีงบประมาณ 2572 — สามารถอัปเดตลิงก์ Google Drive หรือไฟล์ PA 1/2/3, SAR และรายงานเลื่อนเงินเดือนได้ทันทีเมื่อเข้าสู่รอบประเมิน",
      pa: [
        {
          id: "pa1-2572",
          code: "PA 1",
          title: "แบบข้อตกลงในการพัฒนางาน (วPA) ประจำปีงบประมาณ 2572",
          description:
            "พื้นที่จัดเตรียมแบบข้อตกลงในการพัฒนางาน (PA 1/ส) รอบวันที่ 1 ตุลาคม 2571 – 30 กันยายน 2572",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa2-2572",
          code: "PA 2",
          title: "แบบประเมินผลการพัฒนางานตามข้อตกลง (วPA) ปีงบประมาณ 2572",
          description:
            "สรุปผลลัพธ์การเรียนรู้ของผู้เรียนทั้งเชิงปริมาณและเชิงคุณภาพ พร้อมหลักฐานร่องรอย",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa3-2572",
          code: "PA 3",
          title: "แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA 3) ปีงบประมาณ 2572",
          description:
            "เอกสารสรุปคะแนนจากคณะกรรมการประเมินตามข้อตกลง (วPA) ระดับสถานศึกษา",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
      ],
      sar: [
        {
          id: "sar-2572",
          code: "SAR",
          title: "รายงานการประเมินตนเอง (Self-Assessment Report: SAR) ปีการศึกษา 2571",
          description:
            "รายงานผลการปฏิบัติงานตามมาตรฐานการศึกษาขั้นพื้นฐาน ทั้ง 3 มาตรฐาน",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "iqa-2572",
          code: "IQA",
          title: "เอกสารประกอบการประกันคุณภาพภายในสถานศึกษา (IQA) กลุ่มสาระวิทยาศาสตร์ฯ",
          description:
            "หลักฐานการจัดการเรียนรู้ ผลสัมฤทธิ์ทางการเรียน และกิจกรรม PLC",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
      ],
      salary: {
        round1: [
          {
            id: "sal1-2572",
            code: "รอบ 1",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 1/2572",
            description: "รอบการประเมินวันที่ 1 ตุลาคม 2571 – 31 มีนาคม 2572",
            status: "กำลังดำเนินการ",
            updatedAt: "รอเปิดรอบ",
            driveUrl: "https://drive.google.com",
          },
        ],
        round2: [
          {
            id: "sal2-2572",
            code: "รอบ 2",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 2/2572",
            description: "รอบการประเมินวันที่ 1 เมษายน 2572 – 30 กันยายน 2572",
            status: "กำลังดำเนินการ",
            updatedAt: "รอเปิดรอบ",
            driveUrl: "https://drive.google.com",
          },
        ],
      },
    },
    {
      year: "2571",
      fiscalLabel: "ปีงบประมาณ 2571 (1 ต.ค. 2570 – 30 ก.ย. 2571)",
      summaryNote:
        "เตรียมโครงสร้างเอกสารล่วงหน้าสำหรับปีงบประมาณ 2571 — สามารถอัปเดตลิงก์ Google Drive หรือไฟล์ PA 1/2/3, SAR และรายงานเลื่อนเงินเดือนได้ทันทีเมื่อเข้าสู่รอบประเมิน",
      pa: [
        {
          id: "pa1-2571",
          code: "PA 1",
          title: "แบบข้อตกลงในการพัฒนางาน (วPA) ประจำปีงบประมาณ 2571",
          description:
            "พื้นที่จัดเตรียมแบบข้อตกลงในการพัฒนางาน (PA 1/ส) รอบวันที่ 1 ตุลาคม 2570 – 30 กันยายน 2571",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa2-2571",
          code: "PA 2",
          title: "แบบประเมินผลการพัฒนางานตามข้อตกลง (วPA) ปีงบประมาณ 2571",
          description:
            "สรุปผลลัพธ์การเรียนรู้ของผู้เรียนทั้งเชิงปริมาณและเชิงคุณภาพ พร้อมหลักฐานร่องรอย",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa3-2571",
          code: "PA 3",
          title: "แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA 3) ปีงบประมาณ 2571",
          description:
            "เอกสารสรุปคะแนนจากคณะกรรมการประเมินตามข้อตกลง (วPA) ระดับสถานศึกษา",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
      ],
      sar: [
        {
          id: "sar-2571",
          code: "SAR",
          title: "รายงานการประเมินตนเอง (Self-Assessment Report: SAR) ปีการศึกษา 2570",
          description:
            "รายงานผลการปฏิบัติงานตามมาตรฐานการศึกษาขั้นพื้นฐาน ทั้ง 3 มาตรฐาน",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "iqa-2571",
          code: "IQA",
          title: "เอกสารประกอบการประกันคุณภาพภายในสถานศึกษา (IQA) กลุ่มสาระวิทยาศาสตร์ฯ",
          description:
            "หลักฐานการจัดการเรียนรู้ ผลสัมฤทธิ์ทางการเรียน และกิจกรรม PLC",
          status: "กำลังดำเนินการ",
          updatedAt: "รอเปิดรอบ",
          driveUrl: "https://drive.google.com",
        },
      ],
      salary: {
        round1: [
          {
            id: "sal1-2571",
            code: "รอบ 1",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 1/2571",
            description: "รอบการประเมินวันที่ 1 ตุลาคม 2570 – 31 มีนาคม 2571",
            status: "กำลังดำเนินการ",
            updatedAt: "รอเปิดรอบ",
            driveUrl: "https://drive.google.com",
          },
        ],
        round2: [
          {
            id: "sal2-2571",
            code: "รอบ 2",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 2/2571",
            description: "รอบการประเมินวันที่ 1 เมษายน 2571 – 30 กันยายน 2571",
            status: "กำลังดำเนินการ",
            updatedAt: "รอเปิดรอบ",
            driveUrl: "https://drive.google.com",
          },
        ],
      },
    },
    {
      year: "2570",
      fiscalLabel: "ปีงบประมาณ 2570 (1 ต.ค. 2569 – 30 ก.ย. 2570)",
      summaryNote:
        "ปีงบประมาณปัจจุบัน — รวมเอกสารข้อตกลงในการพัฒนางาน (วPA) รายงานการประเมินตนเอง (SAR/IQA) และเอกสารประกอบการพิจารณาเลื่อนเงินเดือน ทั้งรอบที่ 1 และรอบที่ 2 สำหรับคณะกรรมการตรวจสอบ",
      pa: [
        {
          id: "pa1-2570",
          code: "PA 1",
          title: "แบบข้อตกลงในการพัฒนางาน (วPA) ประจำปีงบประมาณ 2570",
          description:
            "ข้อตกลง 2 ส่วน ได้แก่ ภาระงานตามมาตรฐานตำแหน่งครูชำนาญการ (คศ. 2) 3 ด้าน 15 ตัวชี้วัด และประเด็นท้าทายด้านการเชื่อมโยงระดับแนวคิดทางเคมีด้วย 5E + Context-Based Learning",
          status: "พร้อมตรวจสอบ",
          updatedAt: "ต.ค. 2569",
          driveUrl: "/resources/pa1-2570-satayu.html",
        },
        {
          id: "pa2-2570",
          code: "PA 2",
          title: "แบบประเมินผลการพัฒนางานตามข้อตกลง (วPA) ปีงบประมาณ 2570",
          description:
            "สรุปผลลัพธ์การเรียนรู้ของผู้เรียนทั้งเชิงปริมาณและเชิงคุณภาพ พร้อมหลักฐานร่องรอยการจัดการเรียนรู้และผลงานนักเรียน",
          status: "กำลังดำเนินการ",
          updatedAt: "ธ.ค. 2569",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa3-2570",
          code: "PA 3",
          title: "แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA 3) ปีงบประมาณ 2570",
          description:
            "เอกสารสรุปคะแนนจากคณะกรรมการประเมินตามข้อตกลง (วPA) ระดับสถานศึกษา (ปลายรอบปีงบประมาณ 2570)",
          status: "กำลังดำเนินการ",
          updatedAt: "ธ.ค. 2569",
          driveUrl: "https://drive.google.com",
        },
      ],
      sar: [
        {
          id: "sar-2570",
          code: "SAR",
          title: "รายงานการประเมินตนเอง (Self-Assessment Report: SAR) ปีการศึกษา 2569",
          description:
            "รายงานผลการปฏิบัติงานตามมาตรฐานการศึกษาขั้นพื้นฐาน ทั้ง 3 มาตรฐาน พร้อมจุดเด่นและแนวทางพัฒนา",
          status: "กำลังดำเนินการ",
          updatedAt: "ธ.ค. 2569",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "iqa-2570",
          code: "IQA",
          title: "เอกสารประกอบการประกันคุณภาพภายในสถานศึกษา (IQA) กลุ่มสาระวิทยาศาสตร์ฯ",
          description:
            "หลักฐานการจัดการเรียนรู้ ผลสัมฤทธิ์ทางการเรียน และการมีส่วนร่วมในชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC)",
          status: "กำลังดำเนินการ",
          updatedAt: "ธ.ค. 2569",
          driveUrl: "https://drive.google.com",
        },
      ],
      salary: {
        round1: [
          {
            id: "sal1-2570",
            code: "รอบ 1",
            title: "รายงานผลการปฏิบัติงานเพื่อประกอบการพิจารณาเลื่อนเงินเดือน รอบที่ 1/2570",
            description: "รอบการประเมินวันที่ 1 ตุลาคม 2569 – 31 มีนาคม 2570",
            status: "กำลังดำเนินการ",
            updatedAt: "ธ.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
          {
            id: "sal1-att-2570",
            code: "ภาคผนวก 1",
            title: "ภาคผนวกเกียรติบัตร คำสั่งแต่งตั้ง และการอบรมพัฒนาตนเอง รอบที่ 1/2570",
            description: "รวมหลักฐานการปฏิบัติหน้าที่เพิ่มเติมและชั่วโมงการพัฒนาตนเอง",
            status: "กำลังดำเนินการ",
            updatedAt: "ธ.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
        ],
        round2: [
          {
            id: "sal2-2570",
            code: "รอบ 2",
            title: "รายงานผลการปฏิบัติงานเพื่อประกอบการพิจารณาเลื่อนเงินเดือน รอบที่ 2/2570",
            description: "รอบการประเมินวันที่ 1 เมษายน 2570 – 30 กันยายน 2570",
            status: "กำลังดำเนินการ",
            updatedAt: "ธ.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
          {
            id: "sal2-att-2570",
            code: "ภาคผนวก 2",
            title: "ภาคผนวกเกียรติบัตร คำสั่งแต่งตั้ง และการอบรมพัฒนาตนเอง รอบที่ 2/2570",
            description: "รวมหลักฐาน PLC การเป็นครูที่ปรึกษา และการเข้าร่วมประชุมวิชาการ",
            status: "กำลังดำเนินการ",
            updatedAt: "ธ.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
        ],
      },
    },
    {
      year: "2569",
      fiscalLabel: "ปีงบประมาณ 2569 (1 ต.ค. 2568 – 30 ก.ย. 2569)",
      summaryNote:
        "รวมเอกสารข้อตกลงในการพัฒนางาน (วPA) รายงานการประเมินตนเองของสถานศึกษา/ครู (SAR/IQA) และเอกสารประกอบการพิจารณาเลื่อนเงินเดือน ทั้งรอบที่ 1 และรอบที่ 2 สำหรับคณะกรรมการตรวจสอบ",
      pa: [
        {
          id: "pa1-2569",
          code: "PA 1",
          title: "แบบข้อตกลงในการพัฒนางาน (วPA) ประจำปีงบประมาณ 2569",
          description:
            "ข้อตกลง 2 ส่วน ได้แก่ ภาระงานตามมาตรฐานตำแหน่งครูชำนาญการ (คศ. 2) 3 ด้าน 15 ตัวชี้วัด และประเด็นท้าทายด้านการเชื่อมโยงระดับแนวคิดทางเคมีด้วย 5E + Context-Based Learning",
          status: "พร้อมตรวจสอบ",
          updatedAt: "ต.ค. 2568",
          driveUrl: "/resources/pa1-2569-satayu.html",
        },
        {
          id: "pa2-2569",
          code: "PA 2",
          title: "แบบประเมินผลการพัฒนางานตามข้อตกลง (วPA) — รายงานผลและหลักฐานร่องรอย",
          description:
            "สรุปผลลัพธ์การเรียนรู้ของผู้เรียนทั้งเชิงปริมาณและเชิงคุณภาพ พร้อมลิงก์หลักฐานภาพถ่าย แผนการสอน และผลงานนักเรียน",
          status: "พร้อมตรวจสอบ",
          updatedAt: "ก.ย. 2569",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa3-2569",
          code: "PA 3",
          title: "แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA 3)",
          description:
            "เอกสารสรุปคะแนนจากคณะกรรมการประเมินตามข้อตกลง (วPA) ระดับสถานศึกษา",
          status: "กำลังดำเนินการ",
          updatedAt: "ก.ย. 2569",
          driveUrl: "https://drive.google.com",
        },
      ],
      sar: [
        {
          id: "sar-2569",
          code: "SAR",
          title: "รายงานการประเมินตนเอง (Self-Assessment Report: SAR) ปีการศึกษา 2568",
          description:
            "รายงานผลการปฏิบัติงานตามมาตรฐานการศึกษาขั้นพื้นฐาน ทั้ง 3 มาตรฐาน พร้อมจุดเด่นและแนวทางพัฒนาในปีถัดไป",
          status: "พร้อมตรวจสอบ",
          updatedAt: "พ.ค. 2569",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "iqa-2569",
          code: "IQA",
          title: "เอกสารประกอบการประกันคุณภาพภายในสถานศึกษา (IQA) กลุ่มสาระวิทยาศาสตร์ฯ",
          description:
            "หลักฐานการจัดการเรียนรู้ ผลสัมฤทธิ์ทางการเรียน และการมีส่วนร่วมในชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC)",
          status: "พร้อมตรวจสอบ",
          updatedAt: "มิ.ย. 2569",
          driveUrl: "https://drive.google.com",
        },
      ],
      salary: {
        round1: [
          {
            id: "sal1-2569",
            code: "รอบ 1",
            title: "รายงานผลการปฏิบัติงานเพื่อประกอบการพิจารณาเลื่อนเงินเดือน รอบที่ 1/2569",
            description: "รอบการประเมินวันที่ 1 ตุลาคม 2568 – 31 มีนาคม 2569",
            status: "อนุมัติแล้ว",
            updatedAt: "มี.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
          {
            id: "sal1-att-2569",
            code: "ภาคผนวก 1",
            title: "ภาคผนวกเกียรติบัตร คำสั่งแต่งตั้ง และการอบรมพัฒนาตนเอง รอบที่ 1/2569",
            description: "รวมหลักฐานการปฏิบัติหน้าที่เพิ่มเติมและชั่วโมงการพัฒนาตนเอง",
            status: "อนุมัติแล้ว",
            updatedAt: "มี.ค. 2569",
            driveUrl: "https://drive.google.com",
          },
        ],
        round2: [
          {
            id: "sal2-2569",
            code: "รอบ 2",
            title: "รายงานผลการปฏิบัติงานเพื่อประกอบการพิจารณาเลื่อนเงินเดือน รอบที่ 2/2569",
            description: "รอบการประเมินวันที่ 1 เมษายน 2569 – 30 กันยายน 2569",
            status: "พร้อมตรวจสอบ",
            updatedAt: "ก.ย. 2569",
            driveUrl: "https://drive.google.com",
          },
          {
            id: "sal2-att-2569",
            code: "ภาคผนวก 2",
            title: "ภาคผนวกเกียรติบัตร คำสั่งแต่งตั้ง และการอบรมพัฒนาตนเอง รอบที่ 2/2569",
            description: "รวมหลักฐาน PLC การเป็นครูที่ปรึกษา และการเข้าร่วมประชุมวิชาการ",
            status: "พร้อมตรวจสอบ",
            updatedAt: "ก.ย. 2569",
            driveUrl: "https://drive.google.com",
          },
        ],
      },
    },
    {
      year: "2568",
      fiscalLabel: "ปีงบประมาณ 2568 (1 ต.ค. 2567 – 30 ก.ย. 2568)",
      summaryNote:
        "เอกสารย้อนหลังประจำปีงบประมาณ 2568 เพื่อใช้เปรียบเทียบพัฒนาการผลการปฏิบัติงานและผลลัพธ์ผู้เรียนอย่างต่อเนื่อง",
      pa: [
        {
          id: "pa1-2568",
          code: "PA 1",
          title: "แบบข้อตกลงในการพัฒนางาน (วPA) ประจำปีงบประมาณ 2568",
          description: "ประเด็นท้าทายเรื่องการพัฒนาผลสัมฤทธิ์ทางการเรียนปริมาณสารสัมพันธ์ด้วย 5E",
          status: "อนุมัติแล้ว",
          updatedAt: "ต.ค. 2567",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa2-2568",
          code: "PA 2",
          title: "แบบประเมินผลการพัฒนางานตามข้อตกลง (วPA) ปีงบประมาณ 2568",
          description: "สรุปผลสัมฤทธิ์และหลักฐานร่องรอยการจัดการเรียนรู้ตลอดปีงบประมาณ 2568",
          status: "อนุมัติแล้ว",
          updatedAt: "ก.ย. 2568",
          driveUrl: "https://drive.google.com",
        },
        {
          id: "pa3-2568",
          code: "PA 3",
          title: "แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA 3) ปีงบประมาณ 2568",
          description: "ผลการประเมินผ่านเกณฑ์ระดับดีเด่น/ตามเกณฑ์ ก.ค.ศ. กำหนด",
          status: "อนุมัติแล้ว",
          updatedAt: "ก.ย. 2568",
          driveUrl: "https://drive.google.com",
        },
      ],
      sar: [
        {
          id: "sar-2568",
          code: "SAR",
          title: "รายงานการประเมินตนเอง (SAR) ปีการศึกษา 2567",
          description: "รายงานผลการปฏิบัติงานประจำปีการศึกษา 2567 ฉบับสมบูรณ์",
          status: "อนุมัติแล้ว",
          updatedAt: "พ.ค. 2568",
          driveUrl: "https://drive.google.com",
        },
      ],
      salary: {
        round1: [
          {
            id: "sal1-2568",
            code: "รอบ 1",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 1/2568",
            description: "รอบ 1 ตุลาคม 2567 – 31 มีนาคม 2568",
            status: "อนุมัติแล้ว",
            updatedAt: "มี.ค. 2568",
            driveUrl: "https://drive.google.com",
          },
        ],
        round2: [
          {
            id: "sal2-2568",
            code: "รอบ 2",
            title: "รายงานผลการปฏิบัติงานเลื่อนเงินเดือน รอบที่ 2/2568",
            description: "รอบ 1 เมษายน 2568 – 30 กันยายน 2568",
            status: "อนุมัติแล้ว",
            updatedAt: "ก.ย. 2568",
            driveUrl: "https://drive.google.com",
          },
        ],
      },
    },
  ] satisfies EvaluationYearData[],

  awards: [
    {
      id: "awd-01",
      title: "ผลการประเมินการปฏิบัติงาน “ระดับดีเด่น” 4 รอบติดต่อกัน (รอบ 1/2566 – รอบ 2/2567)",
      category: "รางวัล/ผลประเมิน",
      issuer: "โรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร",
      year: "2567",
      dateLabel: "เม.ย. 2566 – ต.ค. 2567",
      level: "ระดับสถานศึกษา",
      description:
        "ได้รับการยกย่องให้มีผลการประเมินการปฏิบัติราชการอยู่ในระดับดีเด่นต่อเนื่อง 4 รอบ ได้แก่ รอบที่ 1/2566 (12 เม.ย. 2566), รอบที่ 2/2566 (16 ต.ค. 2566), รอบที่ 1/2567 (11 เม.ย. 2567) และรอบที่ 2/2567 (9 ต.ค. 2567)",
      driveUrl: "https://drive.google.com/file/d/1FwD1sVH618Oeknbgu2_yTWschxNbgaEz/view",
      highlight: true,
    },
    {
      id: "awd-02",
      title: "เข้าร่วมการประชุมวิชาการเครือข่ายห้องเรียนพิเศษ SMTE ประจำปี 2569",
      category: "เกียรติบัตรการอบรม",
      issuer: "เครือข่ายห้องเรียนพิเศษ SMTE ภาคตะวันออกเฉียงเหนือตอนบน",
      year: "2569",
      dateLabel: "ส.ค. 2569",
      level: "ระดับภูมิภาค",
      description:
        "เข้าร่วมการประชุมวิชาการและแลกเปลี่ยนเรียนรู้การพัฒนาหลักสูตร โครงงานวิทยาศาสตร์ และศักยภาพผู้เรียนในโครงการห้องเรียนพิเศษ SMTE ณ จังหวัดขอนแก่น",
      driveUrl: "https://drive.google.com",
      highlight: true,
    },
    {
      id: "awd-03",
      title: "การยื่นคำขอมีวิทยฐานะครูชำนาญการ (คศ. 2) ระบบ DPA (เกณฑ์ลดเวลาวุฒิ ป.โท 3 ปี)",
      category: "รางวัล/ผลประเมิน",
      issuer: "สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาสกลนคร / ก.ค.ศ.",
      year: "2567",
      dateLabel: "24 ธ.ค. 2567",
      level: "ระดับวิชาชีพ",
      description:
        "ส่งผลงานแผนการจัดการเรียนรู้ 5Es (เคมี 3 ว32223), วีดิทัศน์บันทึกการสอน 50 นาที และรายงานผลลัพธ์การเรียนรู้ (คะแนนเฉลี่ย T-score เพิ่มขึ้น +31.42%)",
      driveUrl: "https://drive.google.com/drive/folders/1-peyTcww_9wKlsES6hfD6aOv0FUR87gC",
    },
    {
      id: "awd-04",
      title: "นำเสนอผลงานวิจัยระดับนานาชาติ (ASERA) เรื่องการเชื่อมโยงระดับแนวคิดทางเคมี",
      category: "ผลงานทางวิชาการ",
      issuer: "Australasian Science Education Research Association (ASERA) / มหาวิทยาลัยเกษตรศาสตร์",
      year: "2562",
      dateLabel: "พ.ศ. 2562",
      level: "ระดับนานาชาติ",
      description:
        "วิทยานิพนธ์และบทความวิชาการเรื่อง “Crossing Levels of Representations in Solids, Liquids and Gases Through Context-Based Learning”",
      driveUrl: "https://scholar.google.com/scholar?q=%22Crossing+Levels+of+Representations+in+Solids+Liquids+and+Gases%22",
      highlight: true,
    },
    {
      id: "awd-05",
      title: "ครูที่ปรึกษาโครงงานและผู้ร่วมนำเสนอเวที Inno-Research Symposium 2026",
      category: "ที่ปรึกษา/โครงงาน",
      issuer: "โรงเรียนเฉลิมพระเกียรติฯ สกลนคร และเครือข่ายวิชาการ",
      year: "2569",
      dateLabel: "พ.ศ. 2569",
      level: "ระดับเครือข่าย",
      description:
        "นิเทศ ให้คำปรึกษาการออกแบบการทดลอง วิเคราะห์ข้อมูล และนำนักเรียนนำเสนอผลงานโครงงานวิจัยแบบโปสเตอร์",
      driveUrl: "https://drive.google.com",
    },
    {
      id: "awd-06",
      title: "วิทยากร / ผู้ร่วมจัดอบรม “การสร้างนวัตกรรมด้วยกระบวนการวิจัยของนักเรียน”",
      category: "เกียรติบัตรการอบรม",
      issuer: "โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      year: "2569",
      dateLabel: "ก.ค. 2569",
      level: "ระดับสถานศึกษา",
      description:
        "ส่งเสริมทักษะกระบวนการวิจัย การตั้งปัญหา และพัฒนาโครงงานนวัตกรรมสำหรับนักเรียนประจำปีการศึกษา 2569",
      driveUrl: "https://drive.google.com",
    },
    {
      id: "awd-07",
      title: "โครงงานวิจัยระดับปริญญาตรี Senior Project (ระดับคะแนน A)",
      category: "ผลงานทางวิชาการ",
      issuer: "ภาควิชาเคมี คณะวิทยาศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย",
      year: "2558",
      dateLabel: "พ.ศ. 2558",
      level: "ระดับอุดมศึกษา",
      description:
        "งานวิจัยเรื่อง “การตรวจหาปริมาณกลูโคสในปัสสาวะด้วยแถบกระดาษทดสอบเปลี่ยนสี” (ร่วมกับ วศิษฐ์พล สินธุผล)",
      driveUrl: "https://scholar.google.com/scholar?q=%22%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%88%E0%B8%AB%E0%B8%B2%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B8%81%E0%B8%A5%E0%B8%B9%E0%B9%82%E0%B8%84%E0%B8%AA%E0%B9%83%E0%B8%99%E0%B8%9B%E0%B8%B1%E0%B8%AA%E0%B8%AA%E0%B8%B2%E0%B8%A7%E0%B8%B0%E0%B8%94%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B9%81%E0%B8%96%E0%B8%9A%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%94%E0%B8%B2%E0%B8%A9%E0%B8%97%E0%B8%94%E0%B8%AA%E0%B8%AD%E0%B8%9A%E0%B9%80%E0%B8%9B%E0%B8%A5%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%99%E0%B8%AA%E0%B8%B5%22",
    },
  ] satisfies AwardItem[],

  gallery: [
    {
      id: "gal-t01",
      title: "การจัดการเรียนรู้หน้าชั้นเรียน (ครูศตายุ นุ่นสวัสดิ์)",
      category: "การจัดการเรียนรู้",
      date: "2569",
      location: "ห้องเรียนวิทยาศาสตร์ โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "บรรยากาศการจัดกิจกรรมการเรียนรู้เชิงรุก เปิดโอกาสให้นักเรียนร่วมอภิปราย ซักถาม และแลกเปลี่ยนความคิดเห็นในชั้นเรียน",
      imageUrl: "/images/gallery/kru-ohn-teaching-smile.jpg",
    },
    {
      id: "gal-t02",
      title: "การอธิบายแนวคิดและเขียนแผนภาพประกอบการสอนเคมี",
      category: "การจัดการเรียนรู้",
      date: "2569",
      location: "ห้องเรียนวิทยาศาสตร์ โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "ครูอ้นอธิบายเนื้อหาและเขียนแผนภาพสรุปมโนทัศน์บนกระดานเพื่อเชื่อมโยงความเข้าใจของผู้เรียนอย่างเป็นระบบ",
      imageUrl: "/images/gallery/kru-ohn-whiteboard.jpg",
    },
    {
      id: "gal-t03",
      title: "การนิเทศและสังเกตชั้นเรียนร่วมกับผู้บริหารและคณะครู",
      category: "อบรม/พัฒนาตนเอง",
      date: "2569",
      location: "โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "ต้อนรับคณะผู้บริหารและคณะกรรมการร่วมสังเกตการจัดกิจกรรมการเรียนรู้ เพื่อสะท้อนผลและพัฒนาคุณภาพการสอนอย่างต่อเนื่อง",
      imageUrl: "/images/gallery/kru-ohn-supervision-team.jpg",
    },
    {
      id: "gal-01",
      title: "การประชุมวิชาการเครือข่ายห้องเรียนพิเศษ SMTE ประจำปี 2569",
      category: "อบรม/พัฒนาตนเอง",
      date: "ส.ค. 2569",
      location: "จังหวัดขอนแก่น (เครือข่ายภาคตะวันออกเฉียงเหนือตอนบน)",
      description:
        "เข้าร่วมการประชุมวิชาการเครือข่ายห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ เทคโนโลยี และสิ่งแวดล้อม (SMTE) เพื่อแลกเปลี่ยนเรียนรู้แนวทางการพัฒนาโครงงานและศักยภาพผู้เรียน",
      imageUrl: "/images/gallery/smte-symposium-2569.jpg",
    },
    {
      id: "gal-02",
      title: "บรรยากาศการจัดการเรียนรู้และแบบฝึกทักษะรายวิชาเคมี เล่ม 3",
      category: "การจัดการเรียนรู้",
      date: "2569",
      location: "ห้องเรียนวิทยาศาสตร์ โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "นักเรียนระดับชั้นมัธยมศึกษาตอนปลายตั้งใจศึกษาค้นคว้าและฝึกทำแบบฝึกหัดรายวิชาเคมีเพื่อเสริมสร้างความเข้าใจเชิงลึก",
      imageUrl: "/images/gallery/classroom-chem3.jpg",
    },
    {
      id: "gal-03",
      title: "นักเรียนนำเสนอผลงานวิจัยในการประชุมวิชาการ Inno-Research Symposium 2026",
      category: "โครงงาน/นวัตกรรม",
      date: "2569",
      location: "เวทีนำเสนอผลงานวิจัยนักเรียน",
      description:
        "นักเรียนในความดูแลนำเสนอผลงานโครงงานวิทยาศาสตร์แบบโปสเตอร์และตอบข้อซักถามจากคณะกรรมการผู้ทรงคุณวุฒิ",
      imageUrl: "/images/gallery/student-poster-symposium.jpg",
    },
    {
      id: "gal-04",
      title: "อบรมเชิงปฏิบัติการ “การสร้างนวัตกรรมด้วยกระบวนการวิจัยของนักเรียน”",
      category: "อบรม/พัฒนาตนเอง",
      date: "ก.ค. 2569",
      location: "ห้องประชุมโรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "กิจกรรมพัฒนาทักษะกระบวนการวิจัย การตั้งโจทย์ และการออกแบบโครงงานนวัตกรรมสำหรับนักเรียนประจำปีการศึกษา 2569",
      imageUrl: "/images/gallery/research-innovation-workshop.jpg",
    },
    {
      id: "gal-05",
      title: "นิทรรศการเฉลิมพระเกียรติฯ และศูนย์การเรียนรู้ตามแนวพระราชดำริ",
      category: "กิจกรรมโรงเรียน",
      date: "2569",
      location: "โรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "คณะผู้บริหาร ครู และนักเรียนร่วมจัดแสดงนิทรรศการเฉลิมพระเกียรติฯ และเผยแพร่ผลการดำเนินงานศูนย์การเรียนรู้ของโรงเรียน",
      imageUrl: "/images/gallery/royal-exhibition-team.jpg",
    },
    {
      id: "gal-06",
      title: "การร่วมลงนามและปฏิบัติหน้าที่ในพิธีราชการสำคัญ",
      category: "กิจกรรมโรงเรียน",
      date: "2569",
      location: "ศาลา/ห้องรับรองพิธีการ",
      description:
        "ปฏิบัติหน้าที่ข้าราชการครูในเครื่องแบบปกติขาว ร่วมลงนามในเอกสารและพิธีการสำคัญ",
      imageUrl: "/images/gallery/official-signing.jpg",
    },
    {
      id: "gal-07",
      title: "กิจกรรมปลูกต้นไม้และอนุรักษ์สิ่งแวดล้อมในโรงเรียน",
      category: "กิจกรรมโรงเรียน",
      date: "2569",
      location: "บริเวณโรงเรียนเฉลิมพระเกียรติฯ สกลนคร",
      description:
        "ร่วมกิจกรรมจิตอาสาปลูกต้นไม้เพื่อเพิ่มพื้นที่สีเขียวและปลูกฝังจิตสำนึกด้านสิ่งแวดล้อมให้แก่นักเรียน",
      imageUrl: "/images/gallery/tree-planting.jpg",
    },
  ] satisfies GalleryItem[],

  footer: {
    pdpaNotice:
      "ข้อมูล ภาพถ่าย และเอกสารบนเว็บไซต์นี้เผยแพร่เพื่อประโยชน์ทางการศึกษาและการประเมินวิทยฐานะ/ผลการปฏิบัติงานเท่านั้น ตามหลักเกณฑ์พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA) พ.ศ. 2562 โดยคำนึงถึงสิทธิและความเป็นส่วนตัวของผู้เรียนเป็นสำคัญ",
    copyrightYear: "2569",
  },
};
