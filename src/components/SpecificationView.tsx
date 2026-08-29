import React, { useState } from 'react';
import { SpecificationRow, CognitiveLevel, ExamProject } from '../types';
import { 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Layers, 
  CheckCircle2, 
  Tag, 
  Edit2 
} from 'lucide-react';
import { COGNITIVE_LEVEL_LABELS } from '../data/curriculumData';
import { MathRenderer } from './MathRenderer';

interface SpecificationViewProps {
  exam: ExamProject;
  onUpdateSpecification: (updatedSpec: SpecificationRow[]) => void;
}

export const SpecificationView: React.FC<SpecificationViewProps> = ({
  exam,
  onUpdateSpecification,
}) => {
  const [specs, setSpecs] = useState<SpecificationRow[]>(exam.specification || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedPart, setSelectedPart] = useState<string>('all');

  React.useEffect(() => {
    setSpecs(exam.specification || []);
  }, [exam.specification]);

  const handleUpdateRow = (id: string, field: keyof SpecificationRow, value: any) => {
    const updated = specs.map((s) => (s.id === id ? { ...s, [field]: value } : s));
    setSpecs(updated);
    onUpdateSpecification(updated);
  };

  const handleAddRow = () => {
    const newRow: SpecificationRow = {
      id: 'spec-' + Date.now(),
      topicGroup: 'Chủ đề mới',
      unitName: 'Đơn vị kiến thức',
      requirementContent: 'Mô tả Yêu cầu cần đạt (YCCĐ) theo chuẩn chương trình GDPT 2018...',
      cognitiveLevel: 'NB',
      questionType: 'Part1',
      questionCode: `Câu ${specs.length + 1}`,
      pointsPerItem: 0.25,
    };
    const updated = [...specs, newRow];
    setSpecs(updated);
    onUpdateSpecification(updated);
  };

  const handleDeleteRow = (id: string) => {
    const updated = specs.filter((s) => s.id !== id);
    setSpecs(updated);
    onUpdateSpecification(updated);
  };

  // Filtered rows
  const filteredSpecs = specs.filter((s) => {
    const matchesSearch =
      searchQuery === '' ||
      s.topicGroup.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.unitName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.requirementContent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.questionCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel = selectedLevel === 'all' || s.cognitiveLevel === selectedLevel;
    const matchesPart = selectedPart === 'all' || s.questionType === selectedPart;

    return matchesSearch && matchesLevel && matchesPart;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Header card with bold typography */}
      <div className="bg-white p-6 sm:p-8 border-2 border-black">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-black">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 border border-black bg-black text-white text-[10px] font-black uppercase tracking-widest mb-3">
              YÊU CẦU CẦN ĐẠT • KHỐI {exam.grade}
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none uppercase text-black">
              Bản Đặc Tả <br className="hidden sm:inline" />Đề Kiểm Tra
            </h1>
            <p className="mt-2 text-neutral-600 font-serif italic text-base sm:text-lg">
              Chi tiết Yêu cầu cần đạt (YCCĐ) theo Chương trình GDPT 2018
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAddRow}
              className="px-5 py-3 border-2 border-black bg-black text-white font-black uppercase text-xs tracking-wider hover:bg-neutral-800 transition-all flex items-center space-x-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Mục Đặc Tả</span>
            </button>
          </div>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-black absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Tìm kiếm YCCĐ, chủ đề, mã câu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 text-xs font-bold border-2 border-black bg-[#F5F5F5] focus:bg-white focus:outline-hidden"
            />
          </div>

          {/* Level Filter */}
          <div className="flex items-center space-x-1 bg-[#F5F5F5] p-1 border-2 border-black">
            <span className="text-[10px] font-black uppercase tracking-wider text-black px-2">Mức độ:</span>
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'NB', label: 'NB' },
              { id: 'TH', label: 'TH' },
              { id: 'VD', label: 'VD' },
              { id: 'VDC', label: 'VDC' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-2.5 py-1 text-xs font-black uppercase tracking-wider transition-all ${
                  selectedLevel === lvl.id
                    ? 'bg-black text-white'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* Part Filter */}
          <div className="flex items-center space-x-1 bg-[#F5F5F5] p-1 border-2 border-black">
            <span className="text-[10px] font-black uppercase tracking-wider text-black px-2">Phần:</span>
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'Part1', label: 'Phần I' },
              { id: 'Part2', label: 'Phần II' },
              { id: 'Part3', label: 'Phần III' },
              { id: 'Part4', label: 'Phần IV' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPart(p.id)}
                className={`px-2.5 py-1 text-xs font-black uppercase tracking-wider transition-all ${
                  selectedPart === p.id
                    ? 'bg-black text-white'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Specification Table */}
      <div className="border-2 border-black bg-white overflow-hidden">
        <div className="p-4 bg-black text-white flex items-center justify-between text-xs font-black uppercase tracking-widest">
          <span>Bảng Đặc Tả Chi Tiết ({filteredSpecs.length} mục)</span>
          <span className="text-[10px] font-mono text-neutral-300">
            Khớp nối 100% Ma trận và Đề thi
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse font-sans">
            <thead>
              <tr className="bg-neutral-900 text-white text-center font-black uppercase text-[10px] tracking-wider">
                <th className="py-3 px-2 border-r border-b border-black w-10">STT</th>
                <th className="py-3 px-3 border-r border-b border-black min-w-[130px] text-left">Chủ đề</th>
                <th className="py-3 px-3 border-r border-b border-black min-w-[150px] text-left">Đơn vị kiến thức</th>
                <th className="py-3 px-4 border-r border-b border-black min-w-[280px] text-left">
                  Yêu cầu cần đạt (YCCĐ theo CT GDPT 2018)
                </th>
                <th className="py-3 px-2 border-r border-b border-black w-24">Mức độ</th>
                <th className="py-3 px-2 border-r border-b border-black w-24">Loại câu</th>
                <th className="py-3 px-3 border-r border-b border-black w-28 text-center">Mã câu</th>
                <th className="py-3 px-2 border-r border-b border-black w-16 text-center">Điểm</th>
                <th className="py-3 px-1 border-b border-black w-10 no-print"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {filteredSpecs.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-neutral-500 font-bold uppercase text-xs">
                    Không tìm thấy mục đặc tả phù hợp bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredSpecs.map((row, idx) => {
                  return (
                    <tr key={row.id} className="hover:bg-[#FFF9CC]/40 transition-colors">
                      <td className="py-3 px-2 text-center font-bold text-black border-r border-black bg-[#F5F5F5]">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3 font-bold text-black uppercase text-xs border-r border-black">
                        <input
                          type="text"
                          value={row.topicGroup}
                          onChange={(e) => handleUpdateRow(row.id, 'topicGroup', e.target.value)}
                          className="w-full bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white px-1 py-0.5"
                        />
                      </td>
                      <td className="py-3 px-3 text-neutral-800 border-r border-black">
                        <input
                          type="text"
                          value={row.unitName}
                          onChange={(e) => handleUpdateRow(row.id, 'unitName', e.target.value)}
                          className="w-full bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white px-1 py-0.5"
                        />
                      </td>
                      <td className="py-3 px-3 border-r border-black text-black leading-relaxed">
                        <textarea
                          rows={2}
                          value={row.requirementContent}
                          onChange={(e) => handleUpdateRow(row.id, 'requirementContent', e.target.value)}
                          className="w-full bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white px-1 py-0.5 resize-y text-xs"
                        />
                      </td>
                      <td className="py-3 px-2 text-center border-r border-black">
                        <select
                          value={row.cognitiveLevel}
                          onChange={(e) => handleUpdateRow(row.id, 'cognitiveLevel', e.target.value as CognitiveLevel)}
                          className="text-xs font-black uppercase px-2 py-1 border border-black bg-white text-black"
                        >
                          <option value="NB">NB (Nhận biết)</option>
                          <option value="TH">TH (Thông hiểu)</option>
                          <option value="VD">VD (Vận dụng)</option>
                          <option value="VDC">VDC (Vận dụng cao)</option>
                        </select>
                      </td>
                      <td className="py-3 px-2 text-center border-r border-black">
                        <select
                          value={row.questionType}
                          onChange={(e) => {
                            const newType = e.target.value;
                            const defaultPts = newType === 'Part1' ? 0.25 : newType === 'Part2' ? 0.25 : newType === 'Part3' ? 0.4 : 1.5;
                            handleUpdateRow(row.id, 'questionType', newType);
                            handleUpdateRow(row.id, 'pointsPerItem', defaultPts);
                          }}
                          className="text-xs font-bold uppercase px-2 py-1 border border-black bg-white text-black"
                        >
                          <option value="Part1">Phần I (4 LC - 0.25đ)</option>
                          <option value="Part2">Phần II (Đ/S - 0.25đ)</option>
                          <option value="Part3">Phần III (Ngắn - 0.4đ)</option>
                          <option value="Part4">Phần IV (Viết - 1.5đ)</option>
                        </select>
                      </td>
                      <td className="py-3 px-2 text-center font-black text-black border-r border-black font-mono">
                        <input
                          type="text"
                          value={row.questionCode}
                          onChange={(e) => handleUpdateRow(row.id, 'questionCode', e.target.value)}
                          className="w-full text-center bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white px-1 py-0.5 font-mono font-bold"
                        />
                      </td>
                      <td className="py-3 px-2 text-center font-black text-black border-r border-black font-mono">
                        {row.pointsPerItem} đ
                      </td>
                      <td className="py-2 px-1 text-center border-black no-print">
                        <button
                          onClick={() => handleDeleteRow(row.id)}
                          className="p-1 text-neutral-400 hover:text-black hover:bg-black/10 transition-colors"
                          title="Xóa mục đặc tả"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
