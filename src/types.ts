/**
 * Types and Interfaces for Secondary School English (Tiếng Anh 6 THCS) Exam Matrix, Specification, and Exam Paper Generator
 * According to Vietnam MOET GDPT 2018 & Standard Format
 */

export type GradeLevel = 6 | 7 | 8 | 9;

export type Semester = 
  | 'mid_term_1' // Giữa Học kì 1
  | 'final_term_1' // Cuối Học kì 1
  | 'mid_term_2' // Giữa Học kì 2
  | 'final_term_2' // Cuối Học kì 2
  | 'practice_test'; // Khảo sát chất lượng / Ôn tập

export type TextbookSeries = 
  | 'GlobalSuccess' // Global Success (Kết nối tri thức với cuộc sống)
  | 'FriendsPlus' // Friends Plus (Chân trời sáng tạo)
  | 'ExploreEnglish' // Explore English (Cánh Diều)
  | 'SmartWorld' // i-Learn Smart World
  | 'ChuanGDPT2018'; // Chuẩn chung chương trình GDPT 2018

export type CognitiveLevel = 'NB' | 'TH' | 'VD' | 'VDC'; // Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao

export interface CognitiveDistribution {
  nbPercent: number; // e.g. 40
  thPercent: number; // e.g. 30
  vdPercent: number; // e.g. 20
  vdcPercent: number; // e.g. 10
}

export interface MatrixCellBreakdown {
  nb: number; // Số câu Nhận biết
  th: number; // Số câu Thông hiểu
  vd: number; // Số câu Vận dụng
  vdc: number; // Số câu Vận dụng cao
}

export interface MatrixRow {
  id: string;
  topicGroup: string; // e.g. "Pronunciation & Phonetics", "Language Focus (Vocab & Grammar)", "Reading Comprehension", "Writing"
  unitName: string; // e.g. "Unit 1: My New School", "Unit 2: My House"
  part1: MatrixCellBreakdown; // Phần I: Trắc nghiệm 4 lựa chọn (12 câu - 3.0đ / 30% - 0.25đ/câu)
  part2: MatrixCellBreakdown; // Phần II: Trắc nghiệm Đúng/Sai (2 câu × 4 ý = 8 ý - 2.0đ / 20% - 0.25đ/ý)
  part3: MatrixCellBreakdown; // Phần III: Câu trả lời ngắn (5 câu - 2.0đ / 20% - 0.4đ/câu)
  part4?: MatrixCellBreakdown; // Phần IV: Tự luận / Viết (2-3 tasks - 3.0đ / 30%)
  totalQuestions: number;
  totalScore: number;
  scorePercentage: number;
}

export interface SpecificationRow {
  id: string;
  topicGroup: string; // Chủ đề
  unitName: string; // Đơn vị kiến thức (Unit/Chuyên đề)
  requirementContent: string; // Yêu cầu cần đạt (YCCĐ theo CT GDPT 2018 Tiếng Anh)
  cognitiveLevel: CognitiveLevel; // Mức độ nhận thức
  questionType: 'Part1' | 'Part2' | 'Part3' | 'Part4'; // Loại câu hỏi
  questionCode: string; // Mã câu trong đề (ví dụ: Câu 1, Câu 13.a, Câu 15, Task 1...)
  pointsPerItem: number; // Điểm số
}

export interface ExamOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface ExamQuestionPart1 {
  id: string;
  questionNumber: number;
  prompt: string; // Câu hỏi (Phát âm, Trọng âm, Từ vựng, Ngữ pháp, Giao tiếp)
  options: ExamOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string; // Lời giải chi tiết & dịch nghĩa tiếng Việt
  cognitiveLevel: CognitiveLevel;
  topic: string;
  unit: string;
  score: number; // 0.25 (12 câu = 3.0 điểm)
}

export interface ExamQuestionPart2SubItem {
  id: string;
  subLabel: 'a' | 'b' | 'c' | 'd';
  content: string; // Nội dung mệnh đề đọc hiểu
  isCorrect: boolean; // Đúng (True) hoặc Sai (False)
  explanation: string; // Lời giải và trích dẫn dẫn chứng từ bài đọc
  cognitiveLevel: CognitiveLevel;
}

export interface ExamQuestionPart2 {
  id: string;
  questionNumber: number;
  introPrompt: string; // Đoạn văn bản đọc hiểu (Reading passage)
  subItems: ExamQuestionPart2SubItem[]; // 4 mệnh đề (a, b, c, d)
  topic: string;
  unit: string;
  score: number; // 1.0 điểm/câu (2 câu × 4 ý = 2.0 điểm)
}

export interface ExamQuestionPart3 {
  id: string;
  questionNumber: number;
  prompt: string; // Đề bài điền từ, dạng từ, trả lời câu hỏi đọc hiểu ngắn
  shortAnswer: string; // Đáp án ngắn chuẩn xác
  formatGuide?: string; // Hướng dẫn (e.g. Điền 1 từ thích hợp / Cho dạng đúng của từ)
  explanation: string; // Lời giải chi tiết, giải thích ngữ pháp
  cognitiveLevel: CognitiveLevel;
  topic: string;
  unit: string;
  score: number; // 0.4 (5 câu = 2.0 điểm)
}

export interface ExamRubricItem {
  criteria: string; // e.g. Content & Task Fulfillment / Vocabulary & Grammar / Coherence & Mechanics
  points: number; // e.g. 0.5 - 1.0
  description?: string;
}

export interface ExamQuestionPart4 {
  id: string;
  questionNumber: number; // 1, 2 (Task 1, Task 2)
  taskTitle: string; // e.g. "Task 1: Sentence Transformation / Rewriting" hoặc "Task 2: Paragraph Writing"
  prompt: string; // Yêu cầu đề bài viết (Viết lại câu, Sắp xếp từ, Viết đoạn văn 50-60 từ...)
  sampleAnswer: string; // Bài viết mẫu / Đáp án gợi ý hoàn chỉnh
  rubric: ExamRubricItem[]; // Tiêu chí chấm điểm chi tiết
  cognitiveLevel: CognitiveLevel;
  topic: string;
  unit: string;
  score: number; // e.g. 1.5 (2 tasks = 3.0 điểm) hoặc 1.0 (3 tasks = 3.0 điểm)
}

export type Part1Question = ExamQuestionPart1;
export type Part2Question = ExamQuestionPart2;
export type Part3Question = ExamQuestionPart3;
export type Part4Question = ExamQuestionPart4;

export interface ExamProject {
  id: string;
  title: string;
  schoolName: string;
  departmentName: string; // Phòng GD&ĐT / Trường THCS
  examName: string; // ĐỀ KIỂM TRA ĐỊNH KỲ TIẾNG ANH 6
  subject: string; // MÔN: TIẾNG ANH 6
  grade: GradeLevel;
  semester: Semester;
  textbookSeries: TextbookSeries;
  durationMinutes: number; // 60 hoặc 45 hoặc 90
  examCode: string; // Mã đề (101, 102...)
  schoolYear: string; // 2024 - 2025
  cognitiveDistribution: CognitiveDistribution;
  selectedTopics: string[];
  customPromptNotes?: string;
  matrix: MatrixRow[];
  specification: SpecificationRow[];
  part1Questions: ExamQuestionPart1[]; // 12 questions (3.0 pts - 30%)
  part2Questions: ExamQuestionPart2[]; // 2 questions x 4 statements (2.0 pts - 20%)
  part3Questions: ExamQuestionPart3[]; // 5 questions (2.0 pts - 20%)
  part4Questions?: ExamQuestionPart4[]; // 2-3 tasks (3.0 pts - 30%)
  createdAt: string;
  updatedAt: string;
}

export interface GenerateExamRequest {
  grade: GradeLevel;
  semester: Semester;
  textbookSeries: TextbookSeries;
  durationMinutes: number;
  schoolYear?: string;
  schoolName?: string;
  departmentName?: string;
  examCode?: string;
  cognitiveDistribution?: CognitiveDistribution;
  selectedTopics?: string[];
  customRequirements?: string;
}

export interface CurriculumTopic {
  id: string;
  grade: GradeLevel;
  semester: 'semester_1' | 'semester_2' | 'both';
  name: string;
  category: 'Ngữ âm (Phonetics)' | 'Từ vựng & Ngữ pháp (Language Focus)' | 'Đọc hiểu (Reading)' | 'Viết & Biến đổi câu (Writing)' | 'Giao tiếp hàng ngày (Everyday English)';
  units: {
    name: string;
    learningOutcomes: {
      nb: string[];
      th: string[];
      vd: string[];
      vdc: string[];
    };
  }[];
}
