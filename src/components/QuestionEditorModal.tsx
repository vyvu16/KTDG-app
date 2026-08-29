import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  Eye, 
  HelpCircle, 
  Check, 
  Plus, 
  Trash2 
} from 'lucide-react';
import { 
  Part1Question, 
  Part2Question, 
  Part3Question,
  Part4Question,
  CognitiveLevel 
} from '../types';
import { MathRenderer } from './MathRenderer';

interface QuestionEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionType: 'Part1' | 'Part2' | 'Part3' | 'Part4' | null;
  question: any;
  onSave: (type: 'Part1' | 'Part2' | 'Part3' | 'Part4', updatedQuestion: any) => void;
}

export const QuestionEditorModal: React.FC<QuestionEditorModalProps> = ({
  isOpen,
  onClose,
  questionType,
  question,
  onSave,
}) => {
  const [formData, setFormData] = useState<any>(null);
  const [previewTab, setPreviewTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    if (question) {
      setFormData(JSON.parse(JSON.stringify(question)));
    }
  }, [question]);

  if (!isOpen || !formData || !questionType) return null;

  const handleSave = () => {
    onSave(questionType, formData);
    onClose();
  };

  const getHeaderTitle = () => {
    switch (questionType) {
      case 'Part1':
        return `Chỉnh Sửa Câu ${formData.questionNumber} (Phần I - Trắc nghiệm 4 lựa chọn • 0.25đ)`;
      case 'Part2':
        return `Chỉnh Sửa Câu ${formData.questionNumber} (Phần II - Đúng / Sai 4 ý • 1.0đ)`;
      case 'Part3':
        return `Chỉnh Sửa Câu ${formData.questionNumber} (Phần III - Tự luận ngắn • 0.4đ)`;
      case 'Part4':
        return `Chỉnh Sửa Task ${formData.questionNumber} (Phần IV - Viết / Tự luận • ${formData.score || 1.5}đ)`;
      default:
        return `Chỉnh Sửa Câu Hỏi`;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print font-sans">
      <div className="bg-white border-2 border-black w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-black text-white flex items-center justify-between border-b-2 border-black">
          <div className="flex items-center space-x-2">
            <span className="font-black text-base uppercase tracking-wider">
              {getHeaderTitle()}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex bg-neutral-900 border border-neutral-700 text-xs">
              <button
                onClick={() => setPreviewTab('edit')}
                className={`px-3 py-1 font-black uppercase text-[11px] ${previewTab === 'edit' ? 'bg-[#FFE500] text-black' : 'text-neutral-300 hover:text-white'}`}
              >
                Soạn thảo
              </button>
              <button
                onClick={() => setPreviewTab('preview')}
                className={`px-3 py-1 font-black uppercase text-[11px] ${previewTab === 'preview' ? 'bg-[#FFE500] text-black' : 'text-neutral-300 hover:text-white'}`}
              >
                Xem trước
              </button>
            </div>
            <button onClick={onClose} className="p-1.5 text-white hover:bg-neutral-800 border border-transparent hover:border-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs bg-white">
          {previewTab === 'preview' ? (
            <div className="p-5 bg-[#F5F5F5] border-2 border-black space-y-4">
              <div className="font-black text-black text-sm uppercase">
                {questionType === 'Part4' ? `Task ${formData.questionNumber}: ${formData.taskTitle || 'Writing Task'}` : `Câu ${formData.questionNumber}:`}
              </div>
              <div className="text-black text-sm leading-relaxed">
                <MathRenderer content={questionType === 'Part2' ? formData.introPrompt : formData.prompt} />
              </div>

              {questionType === 'Part1' && (
                <div className="grid grid-cols-2 gap-3">
                  {formData.options.map((opt: any) => (
                    <div key={opt.key} className={`p-3 border-2 ${formData.correctAnswer === opt.key ? 'bg-[#FFE500] border-black font-black' : 'bg-white border-black font-bold'}`}>
                      {opt.key}. <MathRenderer content={opt.text} />
                    </div>
                  ))}
                </div>
              )}

              {questionType === 'Part2' && (
                <div className="space-y-2">
                  {formData.subItems.map((item: any) => (
                    <div key={item.id} className="p-3 bg-white border-2 border-black flex justify-between items-center">
                      <div><strong className="font-black">{item.subLabel})</strong> <MathRenderer content={item.content} /></div>
                      <span className={`px-2.5 py-1 border border-black text-[10px] font-black uppercase ${item.isCorrect ? 'bg-black text-white' : 'bg-[#F5F5F5] text-black'}`}>
                        {item.isCorrect ? 'ĐÚNG' : 'SAI'}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {questionType === 'Part3' && (
                <div className="p-3 bg-[#FFE500] border-2 border-black font-black text-black text-sm">
                  Đáp án ngắn: <MathRenderer content={formData.shortAnswer} />
                </div>
              )}

              {questionType === 'Part4' && (
                <div className="space-y-3">
                  <div className="p-3 bg-white border-2 border-black">
                    <div className="font-black uppercase text-black text-xs mb-1">Gợi ý bài làm mẫu:</div>
                    <div className="text-black leading-relaxed whitespace-pre-line font-serif italic text-sm">
                      {formData.sampleAnswer || 'Chưa có bài mẫu.'}
                    </div>
                  </div>

                  {formData.rubric && formData.rubric.length > 0 && (
                    <div className="p-3 bg-[#F9F9F9] border border-black">
                      <div className="font-black uppercase text-black text-[11px] mb-1">Tiêu chí chấm điểm (Rubric):</div>
                      <div className="space-y-1">
                        {formData.rubric.map((r: any, idx: number) => (
                          <div key={idx} className="flex justify-between items-center text-xs font-bold text-neutral-800">
                            <span>• {r.criteria} {r.description ? `(${r.description})` : ''}</span>
                            <span className="font-mono bg-black text-white px-1.5 py-0.2">{r.points}đ</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 pt-4 border-t-2 border-black">
                <div className="font-black uppercase text-black mb-1">Giải thích / Ghi chú sư phạm:</div>
                <div className="text-neutral-800 leading-relaxed font-bold">
                  <MathRenderer content={formData.explanation || 'Không có ghi chú thêm.'} />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Part 4 Specific Task Title */}
              {questionType === 'Part4' && (
                <div>
                  <label className="block font-black uppercase text-black mb-1">
                    Tiêu đề Task (ví dụ: Task 1: Sentence Transformation / Task 2: Writing a paragraph)
                  </label>
                  <input
                    type="text"
                    value={formData.taskTitle || ''}
                    onChange={(e) => setFormData({ ...formData, taskTitle: e.target.value })}
                    className="w-full font-bold text-xs border-2 border-black p-2 bg-white"
                    placeholder="Nhập tên nhiệm vụ viết..."
                  />
                </div>
              )}

              {/* Prompt */}
              <div>
                <label className="block font-black uppercase text-black mb-1">
                  {questionType === 'Part2' ? 'Đoạn văn đọc hiểu (Reading Passage)' : 'Nội dung câu hỏi / Yêu cầu đề bài'}
                </label>
                <textarea
                  rows={4}
                  value={questionType === 'Part2' ? formData.introPrompt : formData.prompt}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (questionType === 'Part2') {
                      setFormData({ ...formData, introPrompt: val });
                    } else {
                      setFormData({ ...formData, prompt: val });
                    }
                  }}
                  className="w-full font-mono text-xs border-2 border-black p-2.5 bg-white focus:outline-hidden"
                />
              </div>

              {/* Part 1 Options */}
              {questionType === 'Part1' && (
                <div className="space-y-2">
                  <label className="block font-black uppercase text-black">4 Phương án trắc nghiệm:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {formData.options.map((opt: any, idx: number) => (
                      <div key={opt.key} className="flex items-center space-x-2 bg-[#F5F5F5] p-2.5 border-2 border-black">
                        <span className="font-black text-black w-4">{opt.key}.</span>
                        <input
                          type="text"
                          value={opt.text}
                          onChange={(e) => {
                            const newOpts = [...formData.options];
                            newOpts[idx].text = e.target.value;
                            setFormData({ ...formData, options: newOpts });
                          }}
                          className="flex-1 border border-black px-2 py-1 bg-white font-bold"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, correctAnswer: opt.key })}
                          className={`px-2.5 py-1 border border-black text-[10px] font-black uppercase ${formData.correctAnswer === opt.key ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-200'}`}
                        >
                          {formData.correctAnswer === opt.key ? 'ĐÚNG' : 'Chọn đúng'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Part 2 Sub-items */}
              {questionType === 'Part2' && (
                <div className="space-y-2">
                  <label className="block font-black uppercase text-black">4 Ý hỏi a, b, c, d:</label>
                  {formData.subItems.map((item: any, idx: number) => (
                    <div key={item.id} className="p-3 bg-[#F5F5F5] border-2 border-black space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-black w-8">Ý {item.subLabel})</span>
                        <input
                          type="text"
                          value={item.content}
                          onChange={(e) => {
                            const newItems = [...formData.subItems];
                            newItems[idx].content = e.target.value;
                            setFormData({ ...formData, subItems: newItems });
                          }}
                          className="flex-1 border border-black px-2 py-1 bg-white font-bold"
                          placeholder="Nội dung mệnh đề..."
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newItems = [...formData.subItems];
                            newItems[idx].isCorrect = !newItems[idx].isCorrect;
                            setFormData({ ...formData, subItems: newItems });
                          }}
                          className={`px-3 py-1 border border-black text-[10px] font-black uppercase ${item.isCorrect ? 'bg-black text-white' : 'bg-white text-black'}`}
                        >
                          {item.isCorrect ? 'ĐÚNG' : 'SAI'}
                        </button>
                      </div>
                      <input
                        type="text"
                        value={item.explanation || ''}
                        onChange={(e) => {
                          const newItems = [...formData.subItems];
                          newItems[idx].explanation = e.target.value;
                          setFormData({ ...formData, subItems: newItems });
                        }}
                        className="w-full text-[11px] border border-black px-2 py-1 bg-white font-bold"
                        placeholder="Giải thích vì sao đúng/sai & trích dẫn dẫn chứng..."
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Part 3 Short answer */}
              {questionType === 'Part3' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-black uppercase text-black mb-1">Đáp án chuẩn</label>
                    <input
                      type="text"
                      value={formData.shortAnswer || ''}
                      onChange={(e) => setFormData({ ...formData, shortAnswer: e.target.value })}
                      className="w-full border-2 border-black p-2 bg-white font-mono font-black text-black text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-black uppercase text-black mb-1">Hướng dẫn định dạng</label>
                    <input
                      type="text"
                      value={formData.formatGuide || ''}
                      onChange={(e) => setFormData({ ...formData, formatGuide: e.target.value })}
                      className="w-full border-2 border-black p-2 bg-white text-neutral-700 font-bold"
                      placeholder="e.g. Điền 1 từ thích hợp..."
                    />
                  </div>
                </div>
              )}

              {/* Part 4 Sample answer & Rubric */}
              {questionType === 'Part4' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-black uppercase text-black mb-1">
                      Bài viết mẫu / Đáp án gợi ý
                    </label>
                    <textarea
                      rows={4}
                      value={formData.sampleAnswer || ''}
                      onChange={(e) => setFormData({ ...formData, sampleAnswer: e.target.value })}
                      className="w-full font-serif text-sm border-2 border-black p-2.5 bg-white focus:outline-hidden leading-relaxed"
                      placeholder="Nhập bài viết mẫu hoặc hướng dẫn hoàn thành câu..."
                    />
                  </div>

                  <div>
                    <label className="block font-black uppercase text-black mb-1">
                      Điểm số cho Task này (Điểm)
                    </label>
                    <input
                      type="number"
                      step={0.25}
                      value={formData.score || 1.5}
                      onChange={(e) => setFormData({ ...formData, score: parseFloat(e.target.value) || 1.5 })}
                      className="w-32 border-2 border-black p-2 bg-white font-mono font-black text-black"
                    />
                  </div>
                </div>
              )}

              {/* Common: Cognitive level and Topic */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-black uppercase text-black mb-1">Mức độ nhận thức</label>
                  <select
                    value={formData.cognitiveLevel || 'NB'}
                    onChange={(e) => setFormData({ ...formData, cognitiveLevel: e.target.value })}
                    className="w-full border-2 border-black p-2 bg-white font-bold"
                  >
                    <option value="NB">Nhận biết (NB)</option>
                    <option value="TH">Thông hiểu (TH)</option>
                    <option value="VD">Vận dụng (VD)</option>
                    <option value="VDC">Vận dụng cao (VDC)</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block font-black uppercase text-black mb-1">Chủ đề / Đơn vị bài học (Unit)</label>
                  <input
                    type="text"
                    value={formData.topic || ''}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full border-2 border-black p-2 bg-white font-bold"
                  />
                </div>
              </div>

              {/* Explanation */}
              <div>
                <label className="block font-black uppercase text-black mb-1">Lời giải chi tiết / Hướng dẫn sư phạm</label>
                <textarea
                  rows={3}
                  value={formData.explanation || ''}
                  onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                  className="w-full font-mono text-xs border-2 border-black p-2.5 bg-white focus:outline-hidden"
                  placeholder="Giải thích ngữ pháp, từ vựng hoặc cấu trúc câu..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t-2 border-black flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border-2 border-black text-xs font-black uppercase tracking-wider text-black hover:bg-[#F5F5F5] transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center space-x-1.5 px-6 py-2.5 border-2 border-black text-xs font-black uppercase tracking-wider text-white bg-black hover:bg-neutral-800 transition-colors"
          >
            <Save className="w-4 h-4 text-[#FFE500]" />
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
