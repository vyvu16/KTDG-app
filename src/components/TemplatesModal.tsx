import React from 'react';
import { X, BookOpen, Check, ArrowRight, Sparkles } from 'lucide-react';
import { ExamProject, GradeLevel } from '../types';
import { SAMPLE_EXAMS } from '../data/sampleExams';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectExam: (exam: ExamProject) => void;
  currentGrade: GradeLevel;
}

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  onSelectExam,
  currentGrade,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print font-sans">
      <div className="bg-white border-2 border-black w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-black text-white flex items-center justify-between border-b-2 border-black">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#FFE500] text-black border border-white flex items-center justify-center font-black">
              <BookOpen className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-wider text-white">Thư Viện Bộ Đề Chuẩn GDPT 2018</h3>
              <p className="text-xs text-[#FFE500] font-mono">
                Các bộ đề Tiếng Anh định kỳ đã được thẩm định chuẩn cấu trúc 4 phần 2025
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-white hover:bg-neutral-800 border border-transparent hover:border-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Templates list */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 bg-[#F5F5F5]">
          <div className="grid grid-cols-1 gap-4">
            {SAMPLE_EXAMS.map((item) => {
              const isGradeMatch = item.grade === currentGrade;
              return (
                <div
                  key={item.id}
                  className={`p-5 border-2 border-black transition-all ${
                    isGradeMatch
                      ? 'bg-[#FFE500]/20 border-black'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 border border-black text-xs font-black uppercase bg-black text-white">
                          Lớp {item.grade}
                        </span>
                        <span className="text-xs font-black uppercase text-black">
                          {item.semester === 'final_term_1' ? 'Cuối Học Kì 1' : 'Định kỳ'}
                        </span>
                        <span className="text-xs font-mono font-bold text-neutral-600">| Mã: {item.examCode}</span>
                      </div>
                      <h4 className="text-base font-black uppercase text-black mt-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-neutral-700 mt-1 font-bold">
                        Thời gian: <strong>{item.durationMinutes} phút</strong> • 12 câu trắc nghiệm (3.0đ), 2 câu Đúng/Sai (2.0đ), 5 câu trả lời ngắn (2.0đ), 2–3 bài tự luận/viết (3.0đ).
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onSelectExam(item);
                        onClose();
                      }}
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 border-2 border-black text-xs font-black uppercase tracking-wider text-white bg-black hover:bg-neutral-800 transition-all shrink-0 self-start sm:self-auto"
                    >
                      <span>Chọn Đề Mẫu</span>
                      <ArrowRight className="w-4 h-4 text-[#FFE500]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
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
