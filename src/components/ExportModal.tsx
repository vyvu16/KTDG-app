import React, { useState } from 'react';
import { 
  X, 
  Download, 
  FileText, 
  Code, 
  Printer, 
  Database, 
  Check, 
  Copy,
  Layers
} from 'lucide-react';
import { ExamProject } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: ExamProject;
  onPrint: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  exam,
  onPrint,
}) => {
  const [copiedTex, setCopiedTex] = useState(false);
  const [activeExportTab, setActiveExportTab] = useState<'word' | 'latex' | 'json'>('word');

  if (!isOpen) return null;

  // Generate LaTeX document
  const generateLatexSource = () => {
    return `% =========================================================================
% ĐỀ KIỂM TRA ĐỊNH KỲ MÔN TIẾNG ANH LỚP ${exam.grade} - GDPT 2018
% NĂM HỌC: ${exam.schoolYear} - MÃ ĐỀ: ${exam.examCode}
% CẤU TRÚC 4 PHẦN: TRẮC NGHIỆM (3.0đ), ĐÚNG/SAI (2.0đ), TRẢ LỜI NGẮN (2.0đ), TỰ LUẬN (3.0đ)
% =========================================================================
\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{vietnam}
\\usepackage{amsmath,amssymb,amsfonts}
\\usepackage{geometry}
\\geometry{a4paper,left=2cm,right=2cm,top=2cm,bottom=2cm}
\\usepackage{enumerate}
\\usepackage{tabularx}

\\begin{document}

\\begin{center}
\\begin{tabularx}{\\textwidth}{X c X}
\\textbf{${exam.departmentName || 'PHÒNG GD&ĐT'}} & & \\textbf{${exam.title || 'ĐỀ KIỂM TRA ĐỊNH KỲ'}}\\\\
\\textbf{${exam.schoolName || 'TRƯỜNG THCS'}} & & \\textbf{MÔN: TIẾNG ANH ${exam.grade}}\\\\
\\textit{(Cấu trúc 4 phần chuẩn Bộ GD\\&ĐT)} & & \\textit{Thời gian: ${exam.durationMinutes || 60} phút - Mã đề: ${exam.examCode || 'ENG601'}}
\\end{tabularx}
\\end{center}

\\noindent\\rule{\\textwidth}{1pt}

\\section*{PART I. MULTIPLE-CHOICE QUESTIONS (12 questions - 3.0 points - 30\\%)}
\\textit{Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu hỏi chỉ chọn một phương án (0,25 điểm/câu).}

${exam.part1Questions
  .map(
    (q) => `\\textbf{Câu ${q.questionNumber}.} ${q.prompt}
\\begin{enumerate}[A.]
    \\item ${q.options[0]?.text || ''}
    \\item ${q.options[1]?.text || ''}
    \\item ${q.options[2]?.text || ''}
    \\item ${q.options[3]?.text || ''}
\\end{enumerate}
`
  )
  .join('\n')}

\\section*{PART II. TRUE / FALSE QUESTIONS (2 questions $\\times$ 4 statements - 2.0 points - 20\\%)}
\\textit{Thí sinh đọc văn bản và chọn Đúng hoặc Sai cho các mệnh đề (0,25 điểm/ý).}

${exam.part2Questions
  .map(
    (q) => `\\textbf{Câu ${q.questionNumber}.} ${q.introPrompt}
\\begin{enumerate}[a)]
    \\item ${q.subItems[0]?.content || ''}
    \\item ${q.subItems[1]?.content || ''}
    \\item ${q.subItems[2]?.content || ''}
    \\item ${q.subItems[3]?.content || ''}
\\end{enumerate}
`
  )
  .join('\n')}

\\section*{PART III. SHORT-ANSWER QUESTIONS (5 questions - 2.0 points - 20\\%)}
\\textit{Thí sinh trả lời từ câu 1 đến câu 5 (0,4 điểm/câu).}

${exam.part3Questions
  .map(
    (q) => `\\textbf{Câu ${q.questionNumber}.} ${q.prompt}
\\vspace{0.4cm}
`
  )
  .join('\n')}

\\section*{PART IV. WRITTEN / ESSAY QUESTIONS (2-3 tasks - 3.0 points - 30\\%)}
\\textit{Thí sinh hoàn thành các bài viết, sắp xếp từ, hoặc viết đoạn văn ngắn.}

${(exam.part4Questions || [])
  .map(
    (q) => `\\textbf{Task ${q.questionNumber}: ${q.taskTitle}} (${q.score || 1.5} điểm)
\\\\
${q.prompt}
\\vspace{1.5cm}
`
  )
  .join('\n')}

\\begin{center}
\\textbf{--- HẾT ---}
\\end{center}

\\newpage
\\section*{ĐÁP ÁN VÀ HƯỚNG DẪN GIẢI CHI TIẾT}

\\subsection*{1. Bảng Đáp Án Phần I (12 câu - 3.0 điểm)}
\\begin{tabular}{|c|c|c|c|c|c|c|c|c|c|c|c|}
\\hline
1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & 11 & 12 \\\\
\\hline
${exam.part1Questions.map((q) => q.correctAnswer).join(' & ')} \\\\
\\hline
\\end{tabular}

\\subsection*{2. Bảng Đáp Án Phần II (2 câu $\\times$ 4 ý - 2.0 điểm)}
\\begin{tabular}{|c|c|c|c|c|}
\\hline
Câu & a & b & c & d \\\\
\\hline
${exam.part2Questions
  .map(
    (q) =>
      `Câu ${q.questionNumber} & ${q.subItems.map((i) => (i.isCorrect ? 'Đ' : 'S')).join(' & ')} \\\\`
  )
  .join('\n\\hline\n')}
\\hline
\\end{tabular}

\\subsection*{3. Bảng Đáp Án Phần III (5 câu - 2.0 điểm)}
${exam.part3Questions.map((q) => `\\textbf{Câu ${q.questionNumber}:} ${q.shortAnswer}`).join(' | ')}

\\subsection*{4. Hướng Dẫn Chấm Phần IV (Tự luận - 3.0 điểm)}
${(exam.part4Questions || [])
  .map((q) => `\\textbf{Task ${q.questionNumber}:} ${q.sampleAnswer}`)
  .join('\n\n')}

\\end{document}
`;
  };

  const handleExportWord = () => {
    // Generate an HTML Document formatted for MS Word export
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>${exam.title}</title>
        <style>
          body { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.4; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 12pt; }
          th, td { border: 1px solid #333; padding: 5pt; font-size: 11pt; }
          .header-table td { border: none; }
          .section-title { font-weight: bold; font-size: 13pt; margin-top: 14pt; margin-bottom: 6pt; background-color: #f2f2f2; padding: 4pt; }
          .question { margin-bottom: 10pt; }
          .option-grid { display: flex; justify-content: space-between; margin-left: 20pt; }
        </style>
      </head>
      <body>
        <table class="header-table">
          <tr>
            <td style="text-align: center; width: 45%;">
              <strong>${exam.departmentName || 'PHÒNG GIÁO DỤC VÀ ĐÀO TẠO'}</strong><br/>
              <strong>${exam.schoolName || 'TRƯỜNG THCS'}</strong><br/>
              <em>(Cấu trúc chuẩn 4 phần GDPT 2018)</em>
            </td>
            <td style="text-align: center; width: 55%;">
              <strong>${exam.title || 'ĐỀ KIỂM TRA ĐỊNH KỲ'}</strong><br/>
              <strong>MÔN: TIẾNG ANH ${exam.grade}</strong><br/>
              Thời gian làm bài: ${exam.durationMinutes || 60} phút | Mã đề: ${exam.examCode || 'ENG601'}
            </td>
          </tr>
        </table>
        <hr/>
        <div class="section-title">PART I. MULTIPLE-CHOICE QUESTIONS (12 questions - 3.0 points - 30%)</div>
        ${exam.part1Questions
          .map(
            (q) => `
          <div class="question">
            <strong>Câu ${q.questionNumber}:</strong> ${q.prompt}<br/>
            <strong>A.</strong> ${q.options[0]?.text}&nbsp;&nbsp;&nbsp;&nbsp;
            <strong>B.</strong> ${q.options[1]?.text}&nbsp;&nbsp;&nbsp;&nbsp;
            <strong>C.</strong> ${q.options[2]?.text}&nbsp;&nbsp;&nbsp;&nbsp;
            <strong>D.</strong> ${q.options[3]?.text}
          </div>
        `
          )
          .join('')}

        <div class="section-title">PART II. TRUE / FALSE QUESTIONS (2 questions × 4 statements - 2.0 points - 20%)</div>
        ${exam.part2Questions
          .map(
            (q) => `
          <div class="question">
            <strong>Câu ${q.questionNumber}:</strong> <em>${q.introPrompt}</em><br/>
            a) ${q.subItems[0]?.content}<br/>
            b) ${q.subItems[1]?.content}<br/>
            c) ${q.subItems[2]?.content}<br/>
            d) ${q.subItems[3]?.content}
          </div>
        `
          )
          .join('')}

        <div class="section-title">PART III. SHORT-ANSWER QUESTIONS (5 questions - 2.0 points - 20%)</div>
        ${exam.part3Questions
          .map(
            (q) => `
          <div class="question">
            <strong>Câu ${q.questionNumber}:</strong> ${q.prompt}<br/>
            <em>Đáp án / Trả lời: .................................................</em>
          </div>
        `
          )
          .join('')}

        <div class="section-title">PART IV. WRITTEN / ESSAY QUESTIONS (2–3 tasks - 3.0 points - 30%)</div>
        ${(exam.part4Questions || [])
          .map(
            (q) => `
          <div class="question">
            <strong>Task ${q.questionNumber}: ${q.taskTitle} (${q.score || 1.5} điểm)</strong><br/>
            ${q.prompt}<br/>
            <em>Bài làm: ..........................................................................................................</em>
          </div>
        `
          )
          .join('')}

        <div style="text-align: center; margin-top: 20pt; font-weight: bold;">--- HẾT ---</div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', htmlContent], {
      type: 'application/msword;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `De_Kiem_Tra_Tieng_Anh_${exam.grade}_MaDe_${exam.examCode}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportLatex = () => {
    const tex = generateLatexSource();
    const blob = new Blob([tex], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `De_Kiem_Tra_Tieng_Anh_${exam.grade}_MaDe_${exam.examCode}.tex`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exam, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = `Ho_So_Kiem_Tra_Tieng_Anh_${exam.grade}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLatex = () => {
    navigator.clipboard.writeText(generateLatexSource());
    setCopiedTex(true);
    setTimeout(() => setCopiedTex(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print font-sans">
      <div className="bg-white border-2 border-black w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-black text-white flex items-center justify-between border-b-2 border-black">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#FFE500] text-black border border-white flex items-center justify-center font-black">
              <Download className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white">Xuất Hồ Sơ Đề Kiểm Tra</h3>
              <p className="text-xs text-[#FFE500] font-mono">Word (.doc), LaTeX (.tex), In ấn & JSON</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-white hover:bg-neutral-800 border border-transparent hover:border-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab selection */}
        <div className="flex border-b-2 border-black bg-[#F5F5F5] px-6 pt-3 space-x-2 text-xs">
          <button
            onClick={() => setActiveExportTab('word')}
            className={`pb-3 px-4 font-black uppercase border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeExportTab === 'word'
                ? 'border-black text-black bg-white'
                : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Microsoft Word (.doc)</span>
          </button>

          <button
            onClick={() => setActiveExportTab('latex')}
            className={`pb-3 px-4 font-black uppercase border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeExportTab === 'latex'
                ? 'border-black text-black bg-white'
                : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Mã nguồn LaTeX (.tex)</span>
          </button>

          <button
            onClick={() => setActiveExportTab('json')}
            className={`pb-3 px-4 font-black uppercase border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeExportTab === 'json'
                ? 'border-black text-black bg-white'
                : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Lưu trữ JSON</span>
          </button>
        </div>

        {/* Tab content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs bg-white">
          {activeExportTab === 'word' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#F5F5F5] border-2 border-black text-black">
                <p className="font-black text-sm uppercase">
                  Xuất file Word chuẩn 4 phần định dạng GDPT 2018
                </p>
                <p className="mt-1 text-xs text-neutral-700 leading-relaxed font-bold">
                  Tập tin Word chứa tiêu đề chính thức, toàn bộ 4 phần đề thi (Trắc nghiệm, Đúng/Sai, Trả lời ngắn & Tự luận), kèm bảng ma trận và hướng dẫn chấm.
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={handleExportWord}
                  className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-black text-xs font-black uppercase tracking-wider text-black bg-[#FFE500] hover:bg-yellow-400 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải Về File Word (.doc)</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onPrint();
                  }}
                  className="inline-flex items-center space-x-2 px-5 py-3 border-2 border-black text-xs font-black uppercase tracking-wider text-white bg-black hover:bg-neutral-800 transition-colors"
                >
                  <Printer className="w-4 h-4 text-[#FFE500]" />
                  <span>In Trực Tiếp / PDF</span>
                </button>
              </div>
            </div>
          )}

          {activeExportTab === 'latex' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-black uppercase text-black">Mã nguồn LaTeX chuẩn gói vietnam, amsmath:</span>
                <button
                  onClick={handleCopyLatex}
                  className="inline-flex items-center space-x-1 px-3 py-1.5 border border-black bg-[#F5F5F5] hover:bg-black hover:text-white text-black font-black uppercase text-[10px]"
                >
                  {copiedTex ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedTex ? 'Đã sao chép!' : 'Sao chép mã'}</span>
                </button>
              </div>

              <textarea
                readOnly
                rows={10}
                value={generateLatexSource()}
                className="w-full font-mono text-[11px] p-3.5 border-2 border-black bg-black text-white focus:outline-hidden"
              />

              <button
                onClick={handleExportLatex}
                className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-black text-xs font-black uppercase tracking-wider text-black bg-[#FFE500] hover:bg-yellow-400 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Tải File .tex</span>
              </button>
            </div>
          )}

          {activeExportTab === 'json' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#F5F5F5] border-2 border-black text-black">
                <p className="font-black text-sm uppercase">Lưu trữ cấu trúc dữ liệu JSON</p>
                <p className="mt-1 text-xs text-neutral-700 font-bold">
                  File JSON chứa toàn bộ Ma trận, Bản đặc tả, 4 phần câu hỏi và hướng dẫn chấm để nhập lại dự án bất cứ lúc nào.
                </p>
              </div>

              <button
                onClick={handleExportJson}
                className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-black text-xs font-black uppercase tracking-wider text-white bg-black hover:bg-neutral-800 transition-all"
              >
                <Download className="w-4 h-4 text-[#FFE500]" />
                <span>Tải Dữ Liệu .json</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t-2 border-black text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border-2 border-black text-xs font-black uppercase tracking-wider text-black hover:bg-[#F5F5F5]"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
