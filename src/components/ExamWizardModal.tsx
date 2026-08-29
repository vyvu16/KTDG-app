import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  BookOpen, 
  Sliders, 
  Building2, 
  Clock, 
  AlertCircle,
  HelpCircle,
  Loader2
} from 'lucide-react';
import { 
  GradeLevel, 
  Semester, 
  TextbookSeries, 
  CognitiveDistribution, 
  ExamProject 
} from '../types';
import { CURRICULUM_DATA, SEMESTER_LABELS, TEXTBOOK_LABELS } from '../data/curriculumData';

interface ExamWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExamGenerated: (exam: ExamProject) => void;
  currentGrade: GradeLevel;
}

export const ExamWizardModal: React.FC<ExamWizardModalProps> = ({
  isOpen,
  onClose,
  onExamGenerated,
  currentGrade: initialGrade,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Form states
  const [grade, setGrade] = useState<GradeLevel>(initialGrade || 6);
  const [semester, setSemester] = useState<Semester>('final_term_1');
  const [textbookSeries, setTextbookSeries] = useState<TextbookSeries>('GlobalSuccess');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [schoolName, setSchoolName] = useState<string>('TRƯỜNG THCS NGUYỄN DU');
  const [departmentName, setDepartmentName] = useState<string>('PHÒNG GIÁO DỤC VÀ ĐÀO TẠO');
  const [examCode, setExamCode] = useState<string>('ENG601');
  const [schoolYear, setSchoolYear] = useState<string>('2024 - 2025');
  const [customRequirements, setCustomRequirements] = useState<string>('');

  // Cognitive distribution
  const [distributionPreset, setDistributionPreset] = useState<'4-3-2-1' | '3-4-2-1' | '5-3-2-0' | 'custom'>('4-3-2-1');
  const [distribution, setDistribution] = useState<CognitiveDistribution>({
    nbPercent: 40,
    thPercent: 30,
    vdPercent: 20,
    vdcPercent: 10,
  });

  // Selected topics
  const availableTopics = CURRICULUM_DATA.filter((t) => t.grade === grade);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  useEffect(() => {
    setGrade(initialGrade);
  }, [initialGrade]);

  useEffect(() => {
    // Reset selected topics when grade changes
    const defaultSelected = availableTopics
      .filter((t) => {
        if (semester === 'mid_term_1' || semester === 'final_term_1') {
          return t.semester === 'semester_1' || t.semester === 'both';
        }
        if (semester === 'mid_term_2' || semester === 'final_term_2') {
          return t.semester === 'semester_2' || t.semester === 'both';
        }
        return true;
      })
      .map((t) => t.name);
    
    setSelectedTopics(defaultSelected.length > 0 ? defaultSelected : availableTopics.map((t) => t.name));
  }, [grade, semester]);

  const handlePresetChange = (preset: '4-3-2-1' | '3-4-2-1' | '5-3-2-0' | 'custom') => {
    setDistributionPreset(preset);
    if (preset === '4-3-2-1') {
      setDistribution({ nbPercent: 40, thPercent: 30, vdPercent: 20, vdcPercent: 10 });
    } else if (preset === '3-4-2-1') {
      setDistribution({ nbPercent: 30, thPercent: 40, vdPercent: 20, vdcPercent: 10 });
    } else if (preset === '5-3-2-0') {
      setDistribution({ nbPercent: 50, thPercent: 30, vdPercent: 20, vdcPercent: 0 });
    }
  };

  const toggleTopic = (topicName: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicName)
        ? prev.filter((t) => t !== topicName)
        : [...prev, topicName]
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    setErrorMessage('');
    setLoadingMessage('Đang phân tích cấu trúc ma trận & đặc tả GDPT 2018...');

    try {
      // Progress simulation message updates
      const timer1 = setTimeout(() => {
        setLoadingMessage('AI đang thiết kế 12 câu trắc nghiệm nhiều lựa chọn (Phần I - 3.0đ)...');
      }, 2500);

      const timer2 = setTimeout(() => {
        setLoadingMessage('AI đang xây dựng 2 bài đọc Đúng/Sai và 5 câu trả lời ngắn (Phần II & III - 4.0đ)...');
      }, 5500);

      const timer3 = setTimeout(() => {
        setLoadingMessage('AI đang tạo 2-3 nhiệm vụ viết tự luận và tiêu chí chấm Rubric (Phần IV - 3.0đ)...');
      }, 9000);

      const response = await fetch('/api/gemini/generate-full-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          semester,
          textbookSeries,
          durationMinutes,
          schoolName,
          departmentName,
          examCode,
          schoolYear,
          cognitiveDistribution: distribution,
          selectedTopics,
          customRequirements,
        }),
      });

      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);

      const data = await response.json();

      if (data.success && data.exam) {
        onExamGenerated(data.exam);
        onClose();
      } else {
        throw new Error(data.error || 'Không thể tạo đề thi bằng AI');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        err.message || 'Có lỗi xảy ra khi tạo đề thi. Vui lòng thử lại hoặc chọn bộ đề mẫu chuẩn sẵn có.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print font-sans">
      <div className="bg-white border-2 border-black w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-black text-white flex items-center justify-between border-b-2 border-black">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 border border-white bg-[#FFE500] text-black flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="text-lg font-black uppercase tracking-wider text-white">Khởi Tạo Đề Kiểm Tra Bằng AI</h2>
              <p className="text-xs text-[#FFE500] font-mono">
                Tự động sinh Ma trận, Bản đặc tả & Đề thi 4 phần chuẩn Bộ GD&ĐT 2025
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="p-1.5 text-white hover:bg-neutral-800 border border-transparent hover:border-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-6 py-3 bg-[#F5F5F5] border-b-2 border-black flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span
              className={`w-6 h-6 border border-black flex items-center justify-center font-black text-xs ${
                step >= 1 ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              1
            </span>
            <span className={step === 1 ? 'font-black uppercase text-black' : 'text-neutral-500 font-bold'}>
              Cơ bản & Bộ sách
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-black" />
          <div className="flex items-center space-x-2">
            <span
              className={`w-6 h-6 border border-black flex items-center justify-center font-black text-xs ${
                step >= 2 ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              2
            </span>
            <span className={step === 2 ? 'font-black uppercase text-black' : 'text-neutral-500 font-bold'}>
              Chuyên đề & Ma trận
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-black" />
          <div className="flex items-center space-x-2">
            <span
              className={`w-6 h-6 border border-black flex items-center justify-center font-black text-xs ${
                step >= 3 ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              3
            </span>
            <span className={step === 3 ? 'font-black uppercase text-black' : 'text-neutral-500 font-bold'}>
              Hành chính & Khởi tạo
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 bg-white">
          {errorMessage && (
            <div className="p-4 bg-white border-2 border-black text-black text-xs flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-black" />
              <div>
                <p className="font-black uppercase">Lỗi tạo đề thi</p>
                <p className="font-bold">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* STEP 1: Basic Grade & Textbook */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black text-black uppercase tracking-wider mb-2">
                  1. Chọn Khối lớp (THCS)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGrade(g)}
                      className={`p-3 border-2 text-left transition-all ${
                        grade === g
                          ? 'border-black bg-[#FFE500] text-black font-black'
                          : 'border-black bg-white hover:bg-[#F5F5F5] text-black'
                      }`}
                    >
                      <div className="text-base font-black uppercase">Tiếng Anh {g}</div>
                      <div className="text-[11px] text-neutral-700 mt-1 font-bold">
                        {g === 6
                          ? 'Trọng tâm Units 1-12'
                          : g === 7
                          ? 'Hobbies, Health, Music'
                          : g === 8
                          ? 'Life, Custom, Science'
                          : 'World Englishes, Teen'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-black uppercase tracking-wider mb-2">
                  2. Loại bài kiểm tra
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(SEMESTER_LABELS) as Semester[]).map((sem) => (
                    <button
                      key={sem}
                      type="button"
                      onClick={() => setSemester(sem)}
                      className={`p-2.5 border-2 text-left text-xs transition-all ${
                        semester === sem
                          ? 'border-black bg-black text-white font-black'
                          : 'border-black hover:bg-[#F5F5F5] text-black bg-white font-bold'
                      }`}
                    >
                      {SEMESTER_LABELS[sem]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-2">
                    3. Bộ Sách Giáo Khoa
                  </label>
                  <select
                    value={textbookSeries}
                    onChange={(e) => setTextbookSeries(e.target.value as TextbookSeries)}
                    className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                  >
                    {Object.entries(TEXTBOOK_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-2">
                    4. Thời Gian Làm Bài
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[45, 60, 90].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setDurationMinutes(mins)}
                        className={`py-2 border-2 text-xs font-black transition-all ${
                          durationMinutes === mins
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-black border-black hover:bg-[#F5F5F5]'
                        }`}
                      >
                        {mins} Phút
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Topics and Cognitive Distribution */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Selected Topics */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-black text-black uppercase tracking-wider">
                    1. Chọn Mạch Kiến Thức / Chuyên Đề Kiểm Tra ({selectedTopics.length} đã chọn)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedTopics.length === availableTopics.length) {
                        setSelectedTopics([]);
                      } else {
                        setSelectedTopics(availableTopics.map((t) => t.name));
                      }
                    }}
                    className="text-xs text-black underline font-black uppercase"
                  >
                    {selectedTopics.length === availableTopics.length ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 border-2 border-black p-3 bg-[#F5F5F5]">
                  {availableTopics.map((topic) => {
                    const isChecked = selectedTopics.includes(topic.name);
                    return (
                      <label
                        key={topic.id}
                        className={`flex items-start space-x-2.5 p-2.5 border cursor-pointer transition-colors ${
                          isChecked ? 'bg-[#FFE500] border-black text-black' : 'bg-white border-neutral-300 hover:border-black'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleTopic(topic.name)}
                          className="mt-0.5 accent-black"
                        />
                        <div className="text-xs">
                          <span className="font-black text-black">{topic.name}</span>
                          <span className="ml-2 text-neutral-700 text-[11px] font-mono">({topic.category})</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Cognitive Distribution */}
              <div>
                <label className="block text-xs font-black text-black uppercase tracking-wider mb-2">
                  2. Tỉ lệ Phân Bố Mức Độ Nhận Thức (% Điểm Số)
                </label>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[
                    { id: '4-3-2-1', label: '40% - 30% - 20% - 10%', desc: 'Chuẩn Bộ GD&ĐT' },
                    { id: '3-4-2-1', label: '30% - 40% - 20% - 10%', desc: 'Tăng Thông hiểu' },
                    { id: '5-3-2-0', label: '50% - 30% - 20% - 0%', desc: 'Cơ bản / 45 phút' },
                    { id: 'custom', label: 'Tùy chỉnh %', desc: 'Nhập tự do' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handlePresetChange(p.id as any)}
                      className={`p-2.5 border-2 text-center text-xs transition-all ${
                        distributionPreset === p.id
                          ? 'border-black bg-black text-white font-black'
                          : 'border-black text-black bg-white hover:bg-[#F5F5F5] font-bold'
                      }`}
                    >
                      <div>{p.label}</div>
                      <div className="text-[10px] font-normal">{p.desc}</div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-2 p-3 bg-white border-2 border-black text-center">
                  <div className="bg-[#F5F5F5] border border-black p-2">
                    <div className="text-[11px] font-black uppercase text-black">Nhận biết</div>
                    <div className="text-xl font-black text-black">{distribution.nbPercent}%</div>
                    <div className="text-[10px] font-bold text-neutral-600">{distribution.nbPercent / 10} Điểm</div>
                  </div>
                  <div className="bg-[#F5F5F5] border border-black p-2">
                    <div className="text-[11px] font-black uppercase text-black">Thông hiểu</div>
                    <div className="text-xl font-black text-black">{distribution.thPercent}%</div>
                    <div className="text-[10px] font-bold text-neutral-600">{distribution.thPercent / 10} Điểm</div>
                  </div>
                  <div className="bg-[#F5F5F5] border border-black p-2">
                    <div className="text-[11px] font-black uppercase text-black">Vận dụng</div>
                    <div className="text-xl font-black text-black">{distribution.vdPercent}%</div>
                    <div className="text-[10px] font-bold text-neutral-600">{distribution.vdPercent / 10} Điểm</div>
                  </div>
                  <div className="bg-[#FFE500] border border-black p-2">
                    <div className="text-[11px] font-black uppercase text-black">Vận dụng cao</div>
                    <div className="text-xl font-black text-black">{distribution.vdcPercent}%</div>
                    <div className="text-[10px] font-bold text-black">{distribution.vdcPercent / 10} Điểm</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Administrative Info & Generation */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-1">
                    Tên Sở / Phòng GD&ĐT
                  </label>
                  <input
                    type="text"
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                    className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                    placeholder="SỞ GIÁO DỤC VÀ ĐÀO TẠO..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-1">
                    Tên Trường THCS
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                    placeholder="TRƯỜNG THCS..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-1">
                    Năm học
                  </label>
                  <input
                    type="text"
                    value={schoolYear}
                    onChange={(e) => setSchoolYear(e.target.value)}
                    className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-black uppercase tracking-wider mb-1">
                    Mã đề thi
                  </label>
                  <input
                    type="text"
                    value={examCode}
                    onChange={(e) => setExamCode(e.target.value)}
                    className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                    placeholder="ENG601"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-black uppercase tracking-wider mb-1">
                  Yêu Cầu Bổ Sung / Ghi Chú Sư Phạm (Tùy chọn)
                </label>
                <textarea
                  rows={3}
                  value={customRequirements}
                  onChange={(e) => setCustomRequirements(e.target.value)}
                  placeholder="Ví dụ: Tập trung kiểm tra phát âm đuôi -s/es và nguyên âm; các dạng bài viết lại câu so sánh và thì Hiện tại tiếp diễn; chủ đề bài đọc về Lễ hội và Trường học mới..."
                  className="w-full text-xs border-2 border-black p-2.5 bg-white focus:outline-hidden"
                />
              </div>

              <div className="p-4 bg-[#F5F5F5] border-2 border-black text-black text-xs flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-black mt-0.5 shrink-0" />
                <div>
                  <p className="font-black uppercase">Đề thi sẽ được tạo tự động đồng bộ gồm 4 cấu phần chuẩn 10.0 điểm:</p>
                  <p className="text-neutral-700 mt-1 font-bold">
                    • <strong>Ma trận đề & Bản đặc tả</strong> (Phân bổ 4 mức độ nhận thức NB - TH - VD - VDC)
                    <br />
                    • <strong>Đề kiểm tra 4 Phần</strong> (Part I: 12 câu MCQs 3.0đ + Part II: 2 câu Đúng/Sai 2.0đ + Part III: 5 câu Trả lời ngắn 2.0đ + Part IV: 2–3 bài Tự luận/Viết 3.0đ) kèm đáp án & tiêu chí chấm Rubric.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t-2 border-black flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as any)}
              disabled={loading}
              className="inline-flex items-center space-x-1 px-4 py-2.5 border-2 border-black text-xs font-black uppercase text-black hover:bg-[#F5F5F5] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as any)}
              className="inline-flex items-center space-x-1 px-6 py-2.5 border-2 border-black text-xs font-black uppercase text-white bg-black hover:bg-neutral-800 transition-colors"
            >
              <span>Tiếp tục</span>
              <ChevronRight className="w-4 h-4 text-[#FFE500]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading || selectedTopics.length === 0}
              className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-black text-xs font-black uppercase tracking-wider text-black bg-[#FFE500] hover:bg-yellow-400 transition-all disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>{loadingMessage || 'AI Đang Khởi Tạo Đề Thi...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Khởi Tạo Toàn Bộ Bộ Đề (AI)</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
