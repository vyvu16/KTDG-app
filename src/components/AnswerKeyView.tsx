import React from 'react';
import { ExamProject } from '../types';
import { MathRenderer } from './MathRenderer';
import { CheckCircle2, FileText, Check, X, PenTool, Award, Info } from 'lucide-react';

interface AnswerKeyViewProps {
  exam: ExamProject;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({ exam }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24 font-sans">
      {/* Answer Key Overview Header */}
      <div className="bg-white border-2 border-black p-8 font-sans print:p-0 print:border-none print:shadow-none">
        <div className="text-center border-b-2 border-black pb-5 mb-8">
          <div className="text-xs font-bold uppercase text-neutral-700">
            {exam.departmentName} - {exam.schoolName}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase text-black mt-2 tracking-tight">
            ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM ĐỀ KIỂM TRA ĐỊNH KỲ
          </h1>
          <div className="text-xs text-neutral-800 mt-1 font-bold">
            Môn: <strong>TIẾNG ANH {exam.grade}</strong> | Năm học: {exam.schoolYear} | Mã đề: <strong>{exam.examCode}</strong>
          </div>
          <div className="inline-block mt-2 px-3 py-1 bg-[#FFE500] border-2 border-black text-xs font-black text-black">
            THANG ĐIỂM CHUẨN 4 PHẦN: 10.0 ĐIỂM (100%)
          </div>
        </div>

        {/* 1. BẢNG ĐÁP ÁN NHANH */}
        <div className="space-y-6 mb-10">
          <div className="bg-black text-white p-3 border-2 border-black flex justify-between items-center">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              I. BẢNG ĐÁP ÁN NHANH TOÀN BÀI
            </h3>
            <span className="text-[10px] font-mono text-neutral-300 uppercase">Chuẩn 10.0 Điểm</span>
          </div>

          {/* Phần 1: Bảng 12 câu */}
          <div>
            <div className="text-xs font-black uppercase text-black mb-2 flex justify-between items-center">
              <span>1. PHẦN I: Trắc nghiệm 4 lựa chọn (12 câu • 0,25đ/câu • 3,0 điểm - 30%)</span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 text-center text-xs">
              {exam.part1Questions.map((q) => (
                <div key={q.id} className="border-2 border-black overflow-hidden bg-white">
                  <div className="bg-neutral-900 py-1 font-bold text-white text-[10px] uppercase">
                    C{q.questionNumber}
                  </div>
                  <div className="bg-[#FFE500] py-1.5 font-black text-black text-sm">
                    {q.correctAnswer}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phần 2: Bảng Đúng / Sai 2 câu x 4 ý */}
          <div>
            <div className="text-xs font-black uppercase text-black mb-2 flex justify-between items-center">
              <span>2. PHẦN II: Trắc nghiệm Đúng / Sai (2 câu × 4 ý • 0,25đ/ý • 2,0 điểm - 20%)</span>
            </div>
            <div className="border-2 border-black overflow-hidden text-xs">
              <table className="w-full text-center">
                <thead>
                  <tr className="bg-neutral-900 font-black uppercase text-[10px] tracking-wider text-white border-b border-black">
                    <th className="py-2.5 px-3 text-left">Câu hỏi</th>
                    <th className="py-2.5 px-3">Lệnh hỏi a)</th>
                    <th className="py-2.5 px-3">Lệnh hỏi b)</th>
                    <th className="py-2.5 px-3">Lệnh hỏi c)</th>
                    <th className="py-2.5 px-3">Lệnh hỏi d)</th>
                    <th className="py-2.5 px-3 text-right">Tổng điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black font-bold">
                  {exam.part2Questions.map((q) => {
                    const itemA = q.subItems.find((i) => i.subLabel === 'a');
                    const itemB = q.subItems.find((i) => i.subLabel === 'b');
                    const itemC = q.subItems.find((i) => i.subLabel === 'c');
                    const itemD = q.subItems.find((i) => i.subLabel === 'd');

                    return (
                      <tr key={q.id} className="hover:bg-[#FFF9CC]/30">
                        <td className="py-2.5 px-3 text-left font-black text-black border-r border-black">
                          Câu {q.questionNumber}
                        </td>
                        <td className="py-2.5 px-3 border-r border-black">
                          <span
                            className={`px-2.5 py-0.5 border text-xs font-black uppercase ${
                              itemA?.isCorrect
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-black'
                            }`}
                          >
                            {itemA?.isCorrect ? 'Đúng' : 'Sai'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 border-r border-black">
                          <span
                            className={`px-2.5 py-0.5 border text-xs font-black uppercase ${
                              itemB?.isCorrect
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-black'
                            }`}
                          >
                            {itemB?.isCorrect ? 'Đúng' : 'Sai'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 border-r border-black">
                          <span
                            className={`px-2.5 py-0.5 border text-xs font-black uppercase ${
                              itemC?.isCorrect
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-black'
                            }`}
                          >
                            {itemC?.isCorrect ? 'Đúng' : 'Sai'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 border-r border-black">
                          <span
                            className={`px-2.5 py-0.5 border text-xs font-black uppercase ${
                              itemD?.isCorrect
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-black'
                            }`}
                          >
                            {itemD?.isCorrect ? 'Đúng' : 'Sai'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-black text-black">
                          1,0 đ
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Phần 3: Bảng trả lời ngắn 5 câu */}
          <div>
            <div className="text-xs font-black uppercase text-black mb-2 flex justify-between items-center">
              <span>3. PHẦN III: Câu trả lời ngắn / Điền từ / Dạng đúng của từ (5 câu • 0,4đ/câu • 2,0 điểm - 20%)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs">
              {exam.part3Questions.map((q) => (
                <div key={q.id} className="border-2 border-black overflow-hidden bg-white">
                  <div className="bg-neutral-900 py-1 font-bold text-white text-[10px] uppercase border-b border-black">
                    Câu {q.questionNumber} (0,4đ)
                  </div>
                  <div className="py-2.5 px-2 font-black text-black text-xs bg-[#FFE500]">
                    <MathRenderer content={q.shortAnswer} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phần 4: Bảng Tự luận / Viết 2-3 tasks */}
          <div>
            <div className="text-xs font-black uppercase text-black mb-2 flex justify-between items-center">
              <span>4. PHẦN IV: Tự luận / Viết đoạn văn (2–3 tasks • 3,0 điểm - 30%)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {(exam.part4Questions || []).map((q) => (
                <div key={q.id} className="border-2 border-black p-3 bg-[#FAFAFA]">
                  <div className="flex justify-between items-center font-black text-black uppercase mb-1">
                    <span>Task {q.questionNumber}: {q.taskTitle}</span>
                    <span className="bg-black text-white px-2 py-0.5 text-[10px]">{q.score || 1.5} điểm</span>
                  </div>
                  <div className="text-[11px] text-neutral-700 italic">
                    Chấm theo Rubric: Nội dung ({((q.score || 1.5) * 0.4).toFixed(1)}đ), Từ vựng/Ngữ pháp ({((q.score || 1.5) * 0.4).toFixed(1)}đ), Trình bày/Liên kết ({((q.score || 1.5) * 0.2).toFixed(1)}đ).
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. LỜI GIẢI CHI TIẾT TỪNG CÂU & RUBRIC */}
        <div className="space-y-6 pt-6 border-t-2 border-black">
          <div className="bg-black text-white p-3 border-2 border-black">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              II. HƯỚNG DẪN GIẢI CHI TIẾT VÀ TIÊU CHÍ CHẤM (RUBRIC)
            </h3>
          </div>

          {/* Detailed Part 1 */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-black uppercase bg-[#F5F5F5] p-2.5 border-2 border-black">
              Phần I: 12 Câu Trắc Nghiệm Nhiều Lựa Chọn (3.0 Điểm)
            </h4>

            {exam.part1Questions.map((q) => (
              <div key={q.id} className="border-2 border-black p-4 text-xs space-y-2 bg-white">
                <div className="flex items-baseline space-x-2 font-bold text-black">
                  <span className="font-black uppercase shrink-0">Câu {q.questionNumber}:</span>
                  <span className="font-normal text-black">
                    <MathRenderer content={q.prompt} />
                  </span>
                </div>
                <div className="bg-[#F5F5F5] p-3.5 border border-black text-black leading-relaxed">
                  <div className="font-black uppercase text-black mb-1">
                    Đáp án đúng: <span className="bg-[#FFE500] px-1.5 py-0.5 border border-black text-black">{q.correctAnswer}</span> (0,25 điểm)
                  </div>
                  <div className="mt-1.5 font-normal">
                    <MathRenderer content={q.explanation} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Part 2 */}
          <div className="space-y-4 pt-4">
            <h4 className="text-xs font-black text-black uppercase bg-[#F5F5F5] p-2.5 border-2 border-black">
              Phần II: 2 Câu Trắc Nghiệm Đúng / Sai (2.0 Điểm)
            </h4>

            {exam.part2Questions.map((q) => (
              <div key={q.id} className="border-2 border-black p-4 text-xs space-y-3 bg-white">
                <div className="font-bold text-black">
                  <span className="font-black uppercase">Câu {q.questionNumber}:</span>
                  <div className="font-serif text-neutral-800 mt-1 p-3 bg-[#F9F9F9] border border-neutral-300 italic">
                    <MathRenderer content={q.introPrompt} />
                  </div>
                </div>

                <div className="space-y-2">
                  {q.subItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 border border-black leading-relaxed bg-[#F9F9F9]"
                    >
                      <div className="flex items-center space-x-2 font-bold">
                        <span className="font-black">Ý {item.subLabel})</span>
                        <span className="font-normal">
                          <MathRenderer content={item.content} />
                        </span>
                        <span
                          className={`ml-auto px-2 py-0.5 border text-[10px] uppercase font-black ${
                            item.isCorrect
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-black'
                          }`}
                        >
                          {item.isCorrect ? 'ĐÚNG' : 'SAI'} (0,25đ)
                        </span>
                      </div>
                      <div className="mt-1.5 text-neutral-800 text-[11px] font-normal">
                        <strong>Dẫn chứng & giải thích:</strong> <MathRenderer content={item.explanation} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Part 3 */}
          <div className="space-y-4 pt-4">
            <h4 className="text-xs font-black text-black uppercase bg-[#F5F5F5] p-2.5 border-2 border-black">
              Phần III: 5 Câu Trả Lời Ngắn / Điền Từ (2.0 Điểm)
            </h4>

            {exam.part3Questions.map((q) => (
              <div key={q.id} className="border-2 border-black p-4 text-xs space-y-2 bg-white">
                <div className="flex items-baseline space-x-2 font-bold text-black">
                  <span className="font-black uppercase shrink-0">Câu {q.questionNumber}:</span>
                  <div className="font-normal text-black">
                    <MathRenderer content={q.prompt} />
                  </div>
                </div>

                <div className="bg-[#F5F5F5] p-3.5 border border-black text-black leading-relaxed">
                  <div className="font-black uppercase text-black mb-1">
                    Đáp án chuẩn: <span className="bg-[#FFE500] px-2 py-0.5 border border-black text-black font-mono font-bold"><MathRenderer content={q.shortAnswer} /></span> (0,4 điểm)
                  </div>
                  <div className="mt-1.5 font-normal">
                    <MathRenderer content={q.explanation} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Part 4 */}
          <div className="space-y-4 pt-4">
            <h4 className="text-xs font-black text-black uppercase bg-[#FFE500] p-2.5 border-2 border-black">
              Phần IV: 2–3 Nhiệm Vụ Viết / Tự Luận (3.0 Điểm)
            </h4>

            {(exam.part4Questions || []).map((q) => (
              <div key={q.id} className="border-2 border-black p-4 text-xs space-y-3 bg-white">
                <div className="flex justify-between items-start font-bold text-black">
                  <span className="font-black uppercase text-sm">Task {q.questionNumber}: {q.taskTitle}</span>
                  <span className="px-2 py-0.5 bg-black text-white font-mono text-xs">{q.score || 1.5} điểm</span>
                </div>

                <div className="text-black font-normal leading-relaxed">
                  <MathRenderer content={q.prompt} />
                </div>

                <div className="bg-[#F5F5F5] p-3.5 border border-black space-y-2">
                  <div className="font-black uppercase text-black flex items-center space-x-1.5">
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Bài viết mẫu / Đáp án gợi ý:</span>
                  </div>
                  <div className="p-3 bg-white border border-black font-serif italic text-sm text-black whitespace-pre-line leading-relaxed">
                    <MathRenderer content={q.sampleAnswer || 'Chưa có bài mẫu.'} />
                  </div>

                  {q.rubric && q.rubric.length > 0 && (
                    <div className="pt-2">
                      <div className="font-black uppercase text-black text-[11px] mb-1">
                        Tiêu chí chấm điểm (Rubric):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {q.rubric.map((r, rIdx) => (
                          <div key={rIdx} className="p-2 bg-white border border-black">
                            <div className="flex justify-between items-center font-bold">
                              <span>{r.criteria}</span>
                              <span className="font-mono bg-black text-white px-1">{r.points}đ</span>
                            </div>
                            {r.description && <p className="text-[10px] text-neutral-600 mt-0.5">{r.description}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
