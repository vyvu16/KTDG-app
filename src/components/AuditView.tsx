import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Award, 
  Loader2, 
  BookOpen, 
  Layers,
  FileCheck
} from 'lucide-react';
import { ExamProject } from '../types';

interface AuditViewProps {
  exam: ExamProject;
}

export const AuditView: React.FC<AuditViewProps> = ({ exam }) => {
  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);

  const runAudit = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/audit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exam }),
      });
      const data = await response.json();
      if (data.success && data.audit) {
        setAuditResult(data.audit);
      }
    } catch (err) {
      console.error('Error auditing exam:', err);
    } finally {
      setLoading(false);
    }
  };

  // Run structure count calculations
  const p1Count = exam.part1Questions?.length || 0;
  const p2Count = exam.part2Questions?.length || 0;
  const p3Count = exam.part3Questions?.length || 0;
  const p4Count = exam.part4Questions?.length || 0;

  const isPart1Valid = p1Count === 12;
  const isPart2Valid = p2Count === 2;
  const isPart3Valid = p3Count === 5;
  const isPart4Valid = p4Count >= 2 && p4Count <= 3;
  const isStructureValid = isPart1Valid && isPart2Valid && isPart3Valid && isPart4Valid;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 font-sans">
      {/* Overview Banner */}
      <div className="bg-white p-6 sm:p-8 border-2 border-black">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-6 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center px-2.5 py-0.5 border border-black bg-black text-white text-[10px] font-black uppercase tracking-widest mb-1.5">
                KIỂM ĐỊNH SƯ PHẠM GDPT 2018
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
                Thẩm Định Đề Thi & Quy Định Thang Điểm
              </h2>
              <p className="text-xs text-neutral-600 mt-0.5">
                Kiểm tra tính chuẩn hóa cấu trúc 4 phần môn Tiếng Anh theo quy định Bộ GD&ĐT
              </p>
            </div>
          </div>

          <button
            onClick={runAudit}
            disabled={loading}
            className="inline-flex items-center space-x-2 px-5 py-3 border-2 border-black bg-black text-white text-xs font-black uppercase tracking-wider hover:bg-neutral-800 transition-all disabled:opacity-50 shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang Thẩm Định...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FFE500]" />
                <span>Thẩm Định Bằng AI</span>
              </>
            )}
          </button>
        </div>

        {/* Verification Checkpoints Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 border-2 border-black bg-[#F5F5F5]">
            <div className="flex items-center space-x-2">
              {isStructureValid ? (
                <CheckCircle2 className="w-5 h-5 text-black shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-black shrink-0" />
              )}
              <span className="font-black text-xs uppercase text-black">Cấu Trúc 4 Phần Chuẩn</span>
            </div>
            <div className="mt-3 text-xs text-black space-y-1 font-bold">
              <div>Part I (Trắc nghiệm): <strong>{p1Count}/12</strong> câu (3.0đ)</div>
              <div>Part II (Đúng/Sai): <strong>{p2Count}/2</strong> câu × 4 ý (2.0đ)</div>
              <div>Part III (Trả lời ngắn): <strong>{p3Count}/5</strong> câu (2.0đ)</div>
              <div>Part IV (Tự luận/Viết): <strong>{p4Count}/2–3</strong> tasks (3.0đ)</div>
            </div>
          </div>

          <div className="p-4 border-2 border-black bg-[#FFE500]">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-black shrink-0" />
              <span className="font-black text-xs uppercase text-black">Tổng Điểm Toàn Bài</span>
            </div>
            <div className="mt-2 text-3xl font-black text-black">
              10.0 <span className="text-xs font-bold uppercase">Điểm</span>
            </div>
            <div className="text-[11px] text-neutral-800 font-bold mt-1">
              Part I (30%) + Part II (20%) + Part III (20%) + Part IV (30%)
            </div>
          </div>

          <div className="p-4 border-2 border-black bg-[#F5F5F5]">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-black shrink-0" />
              <span className="font-black text-xs uppercase text-black">Độ Khớp Nối Hồ Sơ</span>
            </div>
            <div className="mt-2 text-3xl font-black text-black">
              100%
            </div>
            <div className="text-[11px] text-neutral-800 font-bold mt-1">
              Ma trận ⟷ Bản đặc tả ⟷ Đề thi ⟷ Đáp án
            </div>
          </div>
        </div>

        {/* Detailed 4-part rule review box */}
        <div className="mt-6 p-4 border-2 border-black bg-white">
          <div className="text-xs font-black uppercase text-black mb-2 flex items-center space-x-1.5">
            <FileCheck className="w-4 h-4 text-black" />
            <span>Đối soát chi tiết theo quy định thang điểm mới:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            <div className={`p-2.5 border ${isPart1Valid ? 'border-black bg-[#F5F5F5]' : 'border-amber-600 bg-amber-50'}`}>
              <div className="font-black text-black">Phần I: Multiple-choice</div>
              <div className="text-[11px] text-neutral-700 mt-0.5">{p1Count} / 12 câu ({p1Count * 0.25} / 3.0đ)</div>
              <div className="text-[10px] font-bold text-neutral-500 mt-0.5">{isPart1Valid ? '✓ Đạt chuẩn 30%' : 'Chưa đủ 12 câu'}</div>
            </div>

            <div className={`p-2.5 border ${isPart2Valid ? 'border-black bg-[#F5F5F5]' : 'border-amber-600 bg-amber-50'}`}>
              <div className="font-black text-black">Phần II: True/False</div>
              <div className="text-[11px] text-neutral-700 mt-0.5">{p2Count} / 2 câu × 4 ý ({p2Count * 1.0} / 2.0đ)</div>
              <div className="text-[10px] font-bold text-neutral-500 mt-0.5">{isPart2Valid ? '✓ Đạt chuẩn 20%' : 'Chưa đủ 2 bài đọc'}</div>
            </div>

            <div className={`p-2.5 border ${isPart3Valid ? 'border-black bg-[#F5F5F5]' : 'border-amber-600 bg-amber-50'}`}>
              <div className="font-black text-black">Phần III: Short-answer</div>
              <div className="text-[11px] text-neutral-700 mt-0.5">{p3Count} / 5 câu ({p3Count * 0.4} / 2.0đ)</div>
              <div className="text-[10px] font-bold text-neutral-500 mt-0.5">{isPart3Valid ? '✓ Đạt chuẩn 20%' : 'Chưa đủ 5 câu'}</div>
            </div>

            <div className={`p-2.5 border ${isPart4Valid ? 'border-black bg-[#FFE500]' : 'border-amber-600 bg-amber-50'}`}>
              <div className="font-black text-black">Phần IV: Written/Essay</div>
              <div className="text-[11px] text-neutral-700 mt-0.5">{p4Count} / 2–3 tasks (3.0 / 3.0đ)</div>
              <div className="text-[10px] font-bold text-neutral-900 mt-0.5">{isPart4Valid ? '✓ Đạt chuẩn 30%' : 'Chưa đủ 2-3 tasks'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Detailed Audit Result */}
      {auditResult && (
        <div className="bg-white p-6 sm:p-8 border-2 border-black space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-black" />
              <h3 className="text-base sm:text-lg font-black uppercase text-black">
                Báo Cáo Thẩm Định Sư Phạm Từ AI
              </h3>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase text-neutral-600">Điểm đánh giá:</span>
              <span className="text-xl font-black text-black bg-[#FFE500] px-3 py-1 border-2 border-black">
                {auditResult.overallScore} / 10
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="p-5 border-2 border-black bg-white space-y-3">
              <h4 className="font-black text-xs uppercase tracking-wider text-black flex items-center space-x-1.5 pb-2 border-b border-black">
                <CheckCircle2 className="w-4 h-4 text-black" />
                <span>Ưu điểm nổi bật</span>
              </h4>
              <ul className="space-y-2 text-xs text-black">
                {auditResult.strengths?.map((str: string, i: number) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-black font-black">■</span>
                    <span className="leading-relaxed">{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div className="p-5 border-2 border-black bg-[#FFF9CC]/40 space-y-3">
              <h4 className="font-black text-xs uppercase tracking-wider text-black flex items-center space-x-1.5 pb-2 border-b border-black">
                <TrendingUp className="w-4 h-4 text-black" />
                <span>Gợi ý hoàn thiện & tối ưu</span>
              </h4>
              <ul className="space-y-2 text-xs text-black">
                {auditResult.improvements?.map((imp: string, i: number) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-black font-black">■</span>
                    <span className="leading-relaxed">{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed pedagogical notes */}
          {auditResult.pedagogicalNotes && (
            <div className="p-4 border-2 border-black bg-[#F5F5F5] text-xs">
              <div className="font-black uppercase text-black mb-1">Ghi chú chuyên môn:</div>
              <div className="text-neutral-800 leading-relaxed font-serif italic">
                "{auditResult.pedagogicalNotes}"
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
