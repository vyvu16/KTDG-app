import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Initialize Google GenAI client with User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helper function to extract JSON cleanly from model responses
function extractCleanJson(rawText: string): any {
  let cleaned = rawText.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.replace(/^```json\s*/, "").replace(/\s*```$/, "");
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```\s*/, "").replace(/\s*```$/, "");
  }
  return JSON.parse(cleaned);
}

// -------------------------------------------------------------
// 1. Health check endpoint
// -------------------------------------------------------------
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// -------------------------------------------------------------
// 2. Generate Full Exam Package (Matrix + Specification + Exam Paper)
// -------------------------------------------------------------
app.post("/api/gemini/generate-full-exam", async (req, res) => {
  try {
    const {
      grade = 6,
      semester = "final_term_1",
      textbookSeries = "GlobalSuccess",
      durationMinutes = 60,
      schoolName = "TRƯỜNG THCS NGUYỄN DU",
      departmentName = "PHÒNG GIÁO DỤC VÀ ĐÀO TẠO",
      examCode = "ENG601",
      schoolYear = "2024 - 2025",
      cognitiveDistribution = { nbPercent: 40, thPercent: 30, vdPercent: 20, vdcPercent: 10 },
      selectedTopics = [],
      customRequirements = "",
    } = req.body;

    const prompt = `
Bạn là Chuyên gia Khảo thí và Giáo viên giỏi môn Tiếng Anh THCS Việt Nam (Bộ GD&ĐT).
Hãy thiết kế BỘ BA HỒ SƠ ĐỀ KIỂM TRA ĐỊNH KỲ MÔN TIẾNG ANH LỚP ${grade} (THCS) hoàn chỉnh, chuẩn xác tuyệt đối theo Chương trình Giáo dục Phổ thông 2018 (GDPT 2018) và định dạng chuẩn khảo thí mới nhất của Bộ GD&ĐT.

THÔNG TIN BÀI KIỂM TRA:
- Môn học & Khối lớp: Tiếng Anh ${grade} (THCS)
- Loại bài kiểm tra: ${semester} (Thời gian làm bài: ${durationMinutes} phút)
- Bộ sách giáo khoa: ${textbookSeries} (Global Success / Friends Plus / Explore English / Smart World)
- Năm học: ${schoolYear} | Mã đề: ${examCode}
- Tỉ lệ phân bố mức độ nhận thức mục tiêu:
  + Nhận biết (NB): ${cognitiveDistribution.nbPercent}% (khoảng ${cognitiveDistribution.nbPercent / 10} điểm)
  + Thông hiểu (TH): ${cognitiveDistribution.thPercent}% (khoảng ${cognitiveDistribution.thPercent / 10} điểm)
  + Vận dụng (VD): ${cognitiveDistribution.vdPercent}% (khoảng ${cognitiveDistribution.vdPercent / 10} điểm)
  + Vận dụng cao (VDC): ${cognitiveDistribution.vdcPercent}% (khoảng ${cognitiveDistribution.vdcPercent / 10} điểm)
- Các chủ đề / Unit trọng tâm cần kiểm tra: ${selectedTopics.length > 0 ? selectedTopics.join(", ") : "Theo chuẩn phân phối chương trình GDPT 2018 môn Tiếng Anh " + grade}
- Yêu cầu bổ sung của giáo viên: ${customRequirements || "Đảm bảo tính chính xác ngữ pháp, ngữ âm IPA chuẩn, ngữ cảnh giao tiếp tự nhiên và gần gũi với học sinh THCS, có lời giải thích chi tiết kèm dịch nghĩa tiếng Việt."}

QUY CHUẨN CẤU TRÚC ĐỀ KIỂM TRA ĐỊNH KỲ TIẾNG ANH 6 (10.0 ĐIỂM):
1. PHẦN I: Gồm 12 câu hỏi trắc nghiệm khách quan nhiều phương án lựa chọn (Từ Câu 1 đến Câu 12).
   - Mỗi câu có 4 phương án A, B, C, D (chỉ có 1 phương án đúng).
   - Điểm số: Mỗi câu đúng được 0.25 điểm. Tổng Phần I = 3.0 điểm.
   - Nội dung bao quát:
     + 2 câu Ngữ âm (Phonetics: Phát âm nguyên âm, phụ âm hoặc âm đuôi -s/es, -ed).
     + 4 câu Từ vựng (Vocabulary & Collocations thuộc các Unit đã học).
     + 4 câu Ngữ pháp (Grammar: Thì động từ, cấu trúc câu, liên từ, giới từ, so sánh...).
     + 2 câu Giao tiếp hàng ngày (Everyday English / Situational dialogues).

2. PHẦN II: Gồm 4 câu hỏi trắc nghiệm Đúng / Sai dựa trên 1 Đoạn văn Đọc hiểu (Reading Passage) (Từ Câu 1 đến Câu 4 hoặc 1 câu lớn gồm 4 ý a, b, c, d).
   - Đoạn văn đọc hiểu khoảng 120-180 từ về chủ đề phù hợp với lứa tuổi học sinh lớp 6 (Trường học, Nhà cửa, Bạn bè, Danh lam thắng cảnh, Ngày Tết, Thể thao, Thành phố, Môi trường, Robot...).
   - Gồm 4 mệnh đề độc lập a), b), c), d).
   - Thí sinh trả lời Đúng (isCorrect = true) hoặc Sai (isCorrect = false) cho từng mệnh đề dựa trên bài đọc.
   - Điểm số chuẩn: Mỗi ý đúng được tính lũy tiến hoặc 0.25 - 1.0đ. Tổng Phần II = 4.0 điểm.
   - Mức độ trải từ NB, TH đến VD (suy luận chi tiết).

3. PHẦN III: Gồm 6 câu hỏi Trắc nghiệm trả lời ngắn / Viết tự luận ngắn (Từ Câu 1 đến Câu 6).
   - Nội dung bao gồm:
     + Viết lại câu giữ nguyên nghĩa (Sentence transformation: There is/are <-> has/have; So sánh hơn <-> So sánh nhất; Should/shouldn't; Because <-> So; Câu điều kiện If loại 1).
     + Sắp xếp từ xáo trộn thành câu hoàn chỉnh (Word ordering).
     + Cho dạng đúng của từ trong ngoặc (Word formation) hoặc chia thì động từ.
   - Điểm số: Mỗi câu đúng được 0.5 điểm. Tổng Phần III = 3.0 điểm.
   - Mức độ từ TH, VD đến VDC.

YÊU CẦU ĐẦU RA JSON:
Trả về duy nhất 1 JSON Object hợp lệ (không kèm markdown ngoài json) có cấu trúc chính xác như sau:
{
  "title": "Tên bài kiểm tra (ví dụ: Đề kiểm tra Cuối Học Kì I - Tiếng Anh 6)",
  "schoolName": "${schoolName}",
  "departmentName": "${departmentName}",
  "examName": "ĐỀ KIỂM TRA ĐỊNH KỲ",
  "subject": "MÔN: TIẾNG ANH",
  "grade": ${grade},
  "semester": "${semester}",
  "textbookSeries": "${textbookSeries}",
  "durationMinutes": ${durationMinutes},
  "examCode": "${examCode}",
  "schoolYear": "${schoolYear}",
  "matrix": [
    {
      "id": "m-1",
      "topicGroup": "Ngữ âm (Phonetics)",
      "unitName": "Phát âm /s/, /z/, /ɑː/, /ʌ/",
      "part1": { "nb": 2, "th": 0, "vd": 0, "vdc": 0 },
      "part2": { "nb": 0, "th": 0, "vd": 0, "vdc": 0 },
      "part3": { "nb": 0, "th": 0, "vd": 0, "vdc": 0 },
      "totalQuestions": 2,
      "totalScore": 0.5,
      "scorePercentage": 5.0
    }
  ],
  "specification": [
    {
      "id": "spec-1",
      "topicGroup": "Ngữ âm",
      "unitName": "Unit 1: My New School",
      "requirementContent": "Nhận biết quy tắc phát âm...",
      "cognitiveLevel": "NB",
      "questionType": "Part1",
      "questionCode": "Câu 1",
      "pointsPerItem": 0.25
    }
  ],
  "part1Questions": [
    {
      "id": "p1-1",
      "questionNumber": 1,
      "prompt": "Choose the word whose underlined part is pronounced differently from that of the others:\nA. lamps   B. sinks   C. flats   D. beds",
      "options": [
        { "key": "A", "text": "lamps" },
        { "key": "B", "text": "sinks" },
        { "key": "C", "text": "flats" },
        { "key": "D", "text": "beds" }
      ],
      "correctAnswer": "D",
      "explanation": "Giải thích chi tiết kèm phiên âm IPA và dịch nghĩa tiếng Việt",
      "cognitiveLevel": "NB",
      "topic": "Ngữ âm",
      "unit": "Unit 2: My House",
      "score": 0.25
    }
  ],
  "part2Questions": [
    {
      "id": "p2-1",
      "questionNumber": 1,
      "introPrompt": "Đoạn văn đọc hiểu hoàn chỉnh khoảng 120-180 từ...",
      "subItems": [
        {
          "id": "p2-1-a",
          "subLabel": "a",
          "content": "Nội dung mệnh đề a",
          "isCorrect": true,
          "explanation": "Dẫn chứng từ bài đọc và giải thích",
          "cognitiveLevel": "NB"
        },
        {
          "id": "p2-1-b",
          "subLabel": "b",
          "content": "Nội dung mệnh đề b",
          "isCorrect": false,
          "explanation": "Dẫn chứng từ bài đọc và giải thích",
          "cognitiveLevel": "TH"
        },
        {
          "id": "p2-1-c",
          "subLabel": "c",
          "content": "Nội dung mệnh đề c",
          "isCorrect": true,
          "explanation": "Dẫn chứng từ bài đọc",
          "cognitiveLevel": "TH"
        },
        {
          "id": "p2-1-d",
          "subLabel": "d",
          "content": "Nội dung mệnh đề d",
          "isCorrect": false,
          "explanation": "Dẫn chứng từ bài đọc",
          "cognitiveLevel": "VD"
        }
      ],
      "topic": "Kỹ năng Đọc hiểu (Reading)",
      "unit": "Unit 1: My New School",
      "score": 1.0
    }
  ],
  "part3Questions": [
    {
      "id": "p3-1",
      "questionNumber": 1,
      "prompt": "Rewrite the sentence so that it has the same meaning...",
      "shortAnswer": "Đáp án viết lại câu chuẩn xác",
      "formatGuide": "Bắt đầu bằng...",
      "explanation": "Giải thích cấu trúc ngữ pháp tương đương chi tiết",
      "cognitiveLevel": "TH",
      "topic": "Viết lại câu",
      "unit": "Unit 2: My House",
      "score": 0.5
    }
  ]
}

LƯU Ý QUAN TRỌNG:
- Đảm bảo đủ chính xác 12 câu ở part1Questions, đủ 1 câu đọc hiểu với 4 ý a,b,c,d ở part2Questions (hoặc 4 câu), và đủ 6 câu ở part3Questions.
- Ma trận và Bản đặc tả phải khớp nối 100% về số lượng câu và nội dung bài kiểm tra.
- Tiếng Anh tự nhiên, chuẩn mực quốc tế, độ khó chuẩn lứa tuổi lớp 6 THCS Việt Nam.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "Bạn là chuyên gia ra đề thi và thẩm định đề kiểm tra môn Tiếng Anh THCS Việt Nam (Bộ Giáo dục & Đào tạo). Bạn luôn trả về kết quả dưới dạng JSON thuần túy, hợp lệ, chuẩn xác ngữ pháp tiếng Anh, phát âm IPA và dịch nghĩa sư phạm chuẩn mực.",
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    });

    const rawText = response.text || "{}";
    const examData = extractCleanJson(rawText);

    // Enrich with unique IDs and timestamps if missing
    examData.id = "exam-" + Date.now();
    examData.createdAt = new Date().toISOString();
    examData.updatedAt = new Date().toISOString();

    res.json({ success: true, exam: examData });
  } catch (error: any) {
    console.error("Error generating full exam:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to generate exam" });
  }
});

// -------------------------------------------------------------
// 3. Regenerate a Single Question (Similar / Easier / Harder / Fix)
// -------------------------------------------------------------
app.post("/api/gemini/regenerate-question", async (req, res) => {
  try {
    const {
      currentQuestion,
      partType = "Part1", // "Part1" | "Part2" | "Part3"
      action = "similar", // "similar" | "easier" | "harder" | "fix"
      grade = 6,
      topic = "",
      unit = "",
      additionalNotes = "",
    } = req.body;

    const actionDescription = {
      similar: "Tạo một câu hỏi mới TƯƠNG TỰ về cấu trúc, dạng bài (Phonetics/Vocab/Grammar/Writing) và mức độ nhận thức nhưng thay đổi từ vựng hoặc ngữ cảnh",
      easier: "Tạo một câu hỏi DỄ HƠN, hạ mức độ nhận thức xuống 1 bậc, dùng từ vựng cơ bản và cấu trúc quen thuộc hơn",
      harder: "Tạo một câu hỏi NÂNG CAO HƠN, tăng mức độ tư duy (Vận dụng / Vận dụng cao), ngữ cảnh phong phú và đòi hỏi kết hợp kiến thức",
      fix: "Kiểm tra, sửa lỗi ngữ pháp, chính tả tiếng Anh, chuẩn hóa phiên âm IPA và tối ưu hóa lời giải chi tiết kèm dịch nghĩa tiếng Việt",
    }[action as "similar" | "easier" | "harder" | "fix"] || "Tạo câu hỏi tương đương";

    const prompt = `
Bạn là giáo viên Tiếng Anh THCS xuất sắc. Hãy ${actionDescription} cho câu hỏi thuộc ${partType} môn Tiếng Anh lớp ${grade}.

THÔNG TIN CÂU HỎI HIỆN TẠI:
- Chủ đề: ${topic || currentQuestion.topic || "Tiếng Anh 6"}
- Đơn vị kiến thức (Unit): ${unit || currentQuestion.unit || ""}
- Dữ liệu câu hỏi gốc: ${JSON.stringify(currentQuestion, null, 2)}
- Ghi chú bổ sung: ${additionalNotes || "Không có"}

YÊU CẦU:
Trả về 1 JSON Object duy nhất tương ứng với cấu trúc của ${partType}:
${
  partType === "Part1"
    ? `{
  "id": "${currentQuestion.id || "p1-new"}",
  "questionNumber": ${currentQuestion.questionNumber || 1},
  "prompt": "Nội dung câu hỏi mới (ví dụ: Choose the best answer to complete the sentence:...)",
  "options": [
    { "key": "A", "text": "Phương án A" },
    { "key": "B", "text": "Phương án B" },
    { "key": "C", "text": "Phương án C" },
    { "key": "D", "text": "Phương án D" }
  ],
  "correctAnswer": "A",
  "explanation": "Lời giải chi tiết và dịch nghĩa câu",
  "cognitiveLevel": "${currentQuestion.cognitiveLevel || "NB"}",
  "topic": "${topic || currentQuestion.topic || ""}",
  "unit": "${unit || currentQuestion.unit || ""}",
  "score": 0.25
}`
    : partType === "Part2"
    ? `{
  "id": "${currentQuestion.id || "p2-new"}",
  "questionNumber": ${currentQuestion.questionNumber || 1},
  "introPrompt": "Đoạn văn đọc hiểu tiếng Anh mới (120-180 từ)...",
  "subItems": [
    { "id": "sub-a", "subLabel": "a", "content": "Mệnh đề a", "isCorrect": true, "explanation": "Dẫn chứng từ bài đọc", "cognitiveLevel": "NB" },
    { "id": "sub-b", "subLabel": "b", "content": "Mệnh đề b", "isCorrect": false, "explanation": "Dẫn chứng từ bài đọc", "cognitiveLevel": "TH" },
    { "id": "sub-c", "subLabel": "c", "content": "Mệnh đề c", "isCorrect": true, "explanation": "Dẫn chứng", "cognitiveLevel": "TH" },
    { "id": "sub-d", "subLabel": "d", "content": "Mệnh đề d", "isCorrect": false, "explanation": "Dẫn chứng", "cognitiveLevel": "VD" }
  ],
  "topic": "${topic || currentQuestion.topic || ""}",
  "unit": "${unit || currentQuestion.unit || ""}",
  "score": 1.0
}`
    : `{
  "id": "${currentQuestion.id || "p3-new"}",
  "questionNumber": ${currentQuestion.questionNumber || 1},
  "prompt": "Đề bài viết lại câu, sắp xếp từ hoặc chia dạng từ...",
  "shortAnswer": "Đáp án chuẩn xác",
  "formatGuide": "Hướng dẫn làm bài",
  "explanation": "Lời giải thích cấu trúc ngữ pháp",
  "cognitiveLevel": "${currentQuestion.cognitiveLevel || "TH"}",
  "topic": "${topic || currentQuestion.topic || ""}",
  "unit": "${unit || currentQuestion.unit || ""}",
  "score": 0.5
}`
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5,
      },
    });

    const rawText = response.text || "{}";
    const newQuestion = extractCleanJson(rawText);
    res.json({ success: true, question: newQuestion });
  } catch (error: any) {
    console.error("Error regenerating question:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// -------------------------------------------------------------
// 4. AI Audit Exam & Pedagogical Advice
// -------------------------------------------------------------
app.post("/api/gemini/audit-exam", async (req, res) => {
  try {
    const { exam } = req.body;

    const prompt = `
Bạn là Trưởng ban Khảo thí và Kiểm định chất lượng đề thi môn Tiếng Anh THCS.
Hãy thẩm định và đánh giá toàn diện đề kiểm tra định kỳ sau đây theo chuẩn Chương trình GDPT 2018:

TIÊU ĐỀ ĐỀ THI: ${exam.title || "Đề kiểm tra định kỳ Tiếng Anh 6"}
KHỐI LỚP: Tiếng Anh ${exam.grade} | THỜI GIAN: ${exam.durationMinutes} phút | BỘ SÁCH: ${exam.textbookSeries || "Global Success"}

DỮ LIỆU ĐỀ THI (MA TRẬN, ĐẶC TẢ, CÂU HỎI):
${JSON.stringify(
  {
    matrix: exam.matrix,
    specificationSummary: exam.specification?.length || 0,
    part1Count: exam.part1Questions?.length || 0,
    part2Count: exam.part2Questions?.length || 0,
    part3Count: exam.part3Questions?.length || 0,
    samplePart1: exam.part1Questions?.slice(0, 3),
    samplePart2: exam.part2Questions?.slice(0, 1),
    samplePart3: exam.part3Questions?.slice(0, 2),
  },
  null,
  2
)}

HÃY ĐÁNH GIÁ CÁC TIÊU CHÍ VÀ TRẢ VỀ JSON:
{
  "overallScore": 9.5, // Thang điểm 10 về độ hoàn thiện sư phạm tiếng Anh
  "verdict": "Đạt chuẩn xuất sắc / Đạt yêu cầu cần chỉnh sửa / Chưa đạt",
  "strengths": [
    "Điểm mạnh 1 (tính đa dạng ngữ âm, từ vựng, ngữ pháp...)",
    "Điểm mạnh 2"
  ],
  "improvements": [
    "Gợi ý cải tiến 1",
    "Gợi ý cải tiến 2"
  ],
  "cognitiveBalanceAnalysis": "Phân tích chi tiết về tỉ lệ Nhận biết - Thông hiểu - Vận dụng - Vận dụng cao trong bài thi Tiếng Anh 6",
  "pedagogicalAdvice": "Lời khuyên thực tế cho giáo viên khi tổ chức ôn tập, kiểm tra và chấm điểm học sinh lớp 6"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const auditResult = extractCleanJson(response.text || "{}");
    res.json({ success: true, audit: auditResult });
  } catch (error: any) {
    console.error("Error auditing exam:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// -------------------------------------------------------------
// 5. Pedagogical English Assistant Chat
// -------------------------------------------------------------
app.post("/api/gemini/chat-assistant", async (req, res) => {
  try {
    const { message, examContext, chatHistory = [] } = req.body;

    const formattedHistory = chatHistory.map((item: { role: string; content: string }) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    }));

    const chat = ai.chats.create({
      model: "gemini-3.7-flash",
      history: formattedHistory,
      config: {
        systemInstruction: `Bạn là "Trợ Lý Thiết Kế Kiểm Tra Tiếng Anh 6 THCS" chuyên nghiệp, tận tâm và am hiểu sâu sắc Chương trình GDPT 2018 và cấu trúc đề thi khảo thí của Bộ GD&ĐT Việt Nam (sách Global Success, Friends Plus, Explore English, Smart World).
Nhiệm vụ của bạn là giải đáp thắc mắc của giáo viên, hướng dẫn xây dựng ma trận ma trận 4 mức độ nhận thức (NB, TH, VD, VDC), tư vấn bản đặc tả YCCĐ môn Tiếng Anh 6, gợi ý các dạng bài tập hay (Phonetics, Vocabulary, Grammar, Reading Comprehension, Sentence Transformation), hướng dẫn biểu điểm và phương pháp giảng dạy.
Luôn xưng hô trang trọng, lịch thiệp ("Thầy/Cô" và "Em" hoặc "Trợ lý").
Ngữ cảnh đề thi đang làm việc: ${
          examContext ? `Lớp ${examContext.grade} - ${examContext.title || "Đề kiểm tra Tiếng Anh 6"}` : "Chưa chọn đề"
        }.`,
        temperature: 0.6,
      },
    });

    const response = await chat.sendMessage({
      message: message,
    });

    res.json({ success: true, reply: response.text });
  } catch (error: any) {
    console.error("Error in chat assistant:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// -------------------------------------------------------------
// 6. Vite middleware for development & static serving for prod
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
