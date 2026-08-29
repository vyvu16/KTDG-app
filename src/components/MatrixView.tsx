import React, { useState } from 'react';
import { 
  MatrixRow, 
  CognitiveLevel, 
  ExamProject 
} from '../types';
import { 
  Plus, 
  Trash2, 
  Calculator, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  Edit3,
  Layers,
  Award
} from 'lucide-react';
import { COGNITIVE_LEVEL_LABELS } from '../data/curriculumData';

interface MatrixViewProps {
  exam: ExamProject;
  onUpdateMatrix: (updatedMatrix: MatrixRow[]) => void;
}

export const MatrixView: React.FC<MatrixViewProps> = ({ exam, onUpdateMatrix }) => {
  const [rows, setRows] = useState<MatrixRow[]>(exam.matrix || []);

  // Sync state when exam prop changes
  React.useEffect(() => {
    setRows(exam.matrix || []);
  }, [exam.matrix]);

  // Recalculate row totals and overall totals
  const calculateRowTotalScore = (row: MatrixRow) => {
    const p1Count = (row.part1?.nb || 0) + (row.part1?.th || 0) + (row.part1?.vd || 0) + (row.part1?.vdc || 0);
    const p2SubItems = (row.part2?.nb || 0) + (row.part2?.th || 0) + (row.part2?.vd || 0) + (row.part2?.vdc || 0);
    const p3Count = (row.part3?.nb || 0) + (row.part3?.th || 0) + (row.part3?.vd || 0) + (row.part3?.vdc || 0);
    const p4Tasks = (row.part4?.nb || 0) + (row.part4?.th || 0) + (row.part4?.vd || 0) + (row.part4?.vdc || 0);

    // Scoring:
    // Part I = 0.25đ / câu (12 câu = 3.0đ)
    // Part II = 0.25đ / ý (2 câu × 4 ý = 8 ý = 2.0đ)
    // Part III = 0.4đ / câu (5 câu = 2.0đ)
    // Part IV = 1.5đ / task (2 tasks = 3.0đ) hoặc 1.0đ/task (3 tasks = 3.0đ)
    const p4Score = (row.part4?.nb || 0) * 1.0 + (row.part4?.th || 0) * 1.0 + (row.part4?.vd || 0) * 1.5 + (row.part4?.vdc || 0) * 1.5;
    const score = p1Count * 0.25 + p2SubItems * 0.25 + p3Count * 0.4 + p4Score;
    const totalQuestions = p1Count + Math.ceil(p2SubItems / 4) + p3Count + p4Tasks;

    return {
      totalQuestions,
      totalScore: Number(score.toFixed(2)),
      scorePercentage: Number((score * 10).toFixed(1)),
    };
  };

  const handleCellChange = (
    rowId: string,
    part: 'part1' | 'part2' | 'part3' | 'part4',
    level: 'nb' | 'th' | 'vd' | 'vdc',
    value: number
  ) => {
    const val = Math.max(0, isNaN(value) ? 0 : value);
    const updated = rows.map((r) => {
      if (r.id === rowId) {
        const currentPart = r[part] || { nb: 0, th: 0, vd: 0, vdc: 0 };
        const updatedRow: MatrixRow = {
          ...r,
          [part]: {
            ...currentPart,
            [level]: val,
          },
        };
        const totals = calculateRowTotalScore(updatedRow);
        return {
          ...updatedRow,
          ...totals,
        };
      }
      return r;
    });

    setRows(updated);
    onUpdateMatrix(updated);
  };

  const handleAddRow = () => {
    const newRow: MatrixRow = {
      id: 'm-' + Date.now(),
      topicGroup: 'Chủ đề mới',
      unitName: 'Đơn vị kiến thức mới',
      part1: { nb: 1, th: 0, vd: 0, vdc: 0 },
      part2: { nb: 0, th: 0, vd: 0, vdc: 0 },
      part3: { nb: 0, th: 0, vd: 0, vdc: 0 },
      part4: { nb: 0, th: 0, vd: 0, vdc: 0 },
      totalQuestions: 1,
      totalScore: 0.25,
      scorePercentage: 2.5,
    };
    const updated = [...rows, newRow];
    setRows(updated);
    onUpdateMatrix(updated);
  };

  const handleDeleteRow = (id: string) => {
    const updated = rows.filter((r) => r.id !== id);
    setRows(updated);
    onUpdateMatrix(updated);
  };

  const handleTextChange = (id: string, field: 'topicGroup' | 'unitName', value: string) => {
    const updated = rows.map((r) => (r.id === id ? { ...r, [field]: value } : r));
    setRows(updated);
    onUpdateMatrix(updated);
  };

  // Grand Totals
  const totalPart1 = rows.reduce(
    (acc, r) => ({
      nb: acc.nb + (r.part1?.nb || 0),
      th: acc.th + (r.part1?.th || 0),
      vd: acc.vd + (r.part1?.vd || 0),
      vdc: acc.vdc + (r.part1?.vdc || 0),
      total: acc.total + (r.part1?.nb || 0) + (r.part1?.th || 0) + (r.part1?.vd || 0) + (r.part1?.vdc || 0),
    }),
    { nb: 0, th: 0, vd: 0, vdc: 0, total: 0 }
  );

  const totalPart2 = rows.reduce(
    (acc, r) => ({
      nb: acc.nb + (r.part2?.nb || 0),
      th: acc.th + (r.part2?.th || 0),
      vd: acc.vd + (r.part2?.vd || 0),
      vdc: acc.vdc + (r.part2?.vdc || 0),
      total: acc.total + (r.part2?.nb || 0) + (r.part2?.th || 0) + (r.part2?.vd || 0) + (r.part2?.vdc || 0),
    }),
    { nb: 0, th: 0, vd: 0, vdc: 0, total: 0 }
  );

  const totalPart3 = rows.reduce(
    (acc, r) => ({
      nb: acc.nb + (r.part3?.nb || 0),
      th: acc.th + (r.part3?.th || 0),
      vd: acc.vd + (r.part3?.vd || 0),
      vdc: acc.vdc + (r.part3?.vdc || 0),
      total: acc.total + (r.part3?.nb || 0) + (r.part3?.th || 0) + (r.part3?.vd || 0) + (r.part3?.vdc || 0),
    }),
    { nb: 0, th: 0, vd: 0, vdc: 0, total: 0 }
  );

  const totalPart4 = rows.reduce(
    (acc, r) => ({
      nb: acc.nb + (r.part4?.nb || 0),
      th: acc.th + (r.part4?.th || 0),
      vd: acc.vd + (r.part4?.vd || 0),
      vdc: acc.vdc + (r.part4?.vdc || 0),
      total: acc.total + (r.part4?.nb || 0) + (r.part4?.th || 0) + (r.part4?.vd || 0) + (r.part4?.vdc || 0),
    }),
    { nb: 0, th: 0, vd: 0, vdc: 0, total: 0 }
  );

  // Score points by cognitive level:
  // Part I: 0.25đ / câu
  // Part II: 0.25đ / ý
  // Part III: 0.4đ / câu
  // Part IV: 1.5đ / task
  const nbPoints = totalPart1.nb * 0.25 + totalPart2.nb * 0.25 + totalPart3.nb * 0.4 + totalPart4.nb * 1.0;
  const thPoints = totalPart1.th * 0.25 + totalPart2.th * 0.25 + totalPart3.th * 0.4 + totalPart4.th * 1.0;
  const vdPoints = totalPart1.vd * 0.25 + totalPart2.vd * 0.25 + totalPart3.vd * 0.4 + totalPart4.vd * 1.5;
  const vdcPoints = totalPart1.vdc * 0.25 + totalPart2.vdc * 0.25 + totalPart3.vdc * 0.4 + totalPart4.vdc * 1.5;
  const grandTotalPoints = Number((nbPoints + thPoints + vdPoints + vdcPoints).toFixed(2));

  const nbPercent = Number(((nbPoints / (grandTotalPoints || 10)) * 100).toFixed(1));
  const thPercent = Number(((thPoints / (grandTotalPoints || 10)) * 100).toFixed(1));
  const vdPercent = Number(((vdPoints / (grandTotalPoints || 10)) * 100).toFixed(1));
  const vdcPercent = Number(((vdcPoints / (grandTotalPoints || 10)) * 100).toFixed(1));

  const isExactTenPoints = Math.abs(grandTotalPoints - 10.0) < 0.05;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Top Banner & Heading */}
      <div className="bg-white p-6 sm:p-8 border-2 border-black">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-black">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 border border-black bg-black text-white text-[10px] font-black uppercase tracking-widest mb-3">
              MÔN TIẾNG ANH {exam.grade} • CHUẨN ĐỊNH DẠNG BỘ GD&ĐT
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none uppercase text-black">
              Ma Trận Đề <br className="hidden sm:inline" />Kiểm Tra
            </h1>
            <p className="mt-2 text-neutral-600 font-serif italic text-base sm:text-lg">
              Cấu trúc chuẩn 4 phần: Trắc nghiệm (3.0đ), Đúng/Sai (2.0đ), Trả lời ngắn (2.0đ), Tự luận (3.0đ)
            </p>
          </div>

          <div className="flex items-end justify-between md:justify-end gap-6 sm:gap-10">
            <div className="text-left md:text-right">
              <div
                className={`text-5xl sm:text-7xl font-black leading-none tracking-tighter ${
                  isExactTenPoints ? 'text-black' : 'text-amber-600'
                }`}
              >
                {grandTotalPoints.toFixed(1)}
              </div>
              <div className="text-xs font-black uppercase tracking-widest text-neutral-500 mt-1">
                Tổng điểm toàn bài
              </div>
            </div>

            <button
              onClick={handleAddRow}
              className="px-5 py-3 border-2 border-black bg-black text-white font-black uppercase text-xs tracking-wider hover:bg-neutral-800 transition-all flex items-center space-x-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Chủ Đề / Unit</span>
            </button>
          </div>
        </div>

        {/* 4 Parts Specification Overview Summary Banner */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 border-2 border-black bg-[#F5F5F5]">
            <div className="text-[10px] font-black uppercase tracking-wider text-neutral-600">Part I: Multiple-choice</div>
            <div className="text-lg font-black text-black mt-1">12 câu • 3.0 Điểm</div>
            <div className="text-[11px] font-bold text-neutral-700 mt-0.5">Tỉ lệ: 30% (0.25đ/câu)</div>
          </div>

          <div className="p-3 border-2 border-black bg-[#F5F5F5]">
            <div className="text-[10px] font-black uppercase tracking-wider text-neutral-600">Part II: True / False</div>
            <div className="text-lg font-black text-black mt-1">2 câu × 4 ý • 2.0 Điểm</div>
            <div className="text-[11px] font-bold text-neutral-700 mt-0.5">Tỉ lệ: 20% (0.25đ/ý)</div>
          </div>

          <div className="p-3 border-2 border-black bg-[#F5F5F5]">
            <div className="text-[10px] font-black uppercase tracking-wider text-neutral-600">Part III: Short-answer</div>
            <div className="text-lg font-black text-black mt-1">5 câu • 2.0 Điểm</div>
            <div className="text-[11px] font-bold text-neutral-700 mt-0.5">Tỉ lệ: 20% (0.4đ/câu)</div>
          </div>

          <div className="p-3 border-2 border-black bg-[#FFE500]">
            <div className="text-[10px] font-black uppercase tracking-wider text-black">Part IV: Written / Essay</div>
            <div className="text-lg font-black text-black mt-1">2–3 tasks • 3.0 Điểm</div>
            <div className="text-[11px] font-black text-black mt-0.5">Tỉ lệ: 30% (1.0đ - 1.5đ/task)</div>
          </div>
        </div>

        {/* Cognitive Balance Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          <div className="p-4 border-2 border-black bg-white">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-neutral-500">
              <span>Nhận biết (NB)</span>
              <span className="font-mono px-1.5 py-0.5 bg-black text-white">{nbPercent}%</span>
            </div>
            <div className="text-3xl font-black text-black mt-2 tracking-tight">{nbPoints.toFixed(2)} đ</div>
            <div className="text-[11px] font-bold text-neutral-600 mt-1 uppercase tracking-wider">
              {totalPart1.nb} câu P1 • {totalPart2.nb} ý P2
            </div>
          </div>

          <div className="p-4 border-2 border-black bg-white">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-neutral-500">
              <span>Thông hiểu (TH)</span>
              <span className="font-mono px-1.5 py-0.5 bg-black text-white">{thPercent}%</span>
            </div>
            <div className="text-3xl font-black text-black mt-2 tracking-tight">{thPoints.toFixed(2)} đ</div>
            <div className="text-[11px] font-bold text-neutral-600 mt-1 uppercase tracking-wider">
              {totalPart1.th} câu P1 • {totalPart2.th} ý P2 • {totalPart3.th} câu P3
            </div>
          </div>

          <div className="p-4 border-2 border-black bg-white">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-neutral-500">
              <span>Vận dụng (VD)</span>
              <span className="font-mono px-1.5 py-0.5 bg-black text-white">{vdPercent}%</span>
            </div>
            <div className="text-3xl font-black text-black mt-2 tracking-tight">{vdPoints.toFixed(2)} đ</div>
            <div className="text-[11px] font-bold text-neutral-600 mt-1 uppercase tracking-wider">
              {totalPart3.vd} câu P3 • {totalPart4.vd} task P4
            </div>
          </div>

          <div className="p-4 border-2 border-black bg-[#FFE500]">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-black">
              <span>Vận dụng cao (VDC)</span>
              <span className="font-mono px-1.5 py-0.5 bg-black text-[#FFE500]">{vdcPercent}%</span>
            </div>
            <div className="text-3xl font-black text-black mt-2 tracking-tight">{vdcPoints.toFixed(2)} đ</div>
            <div className="text-[11px] font-black text-black mt-1 uppercase tracking-wider">
              {totalPart4.vdc} task P4 (Viết đoạn văn phân hóa)
            </div>
          </div>
        </div>
      </div>

      {/* Main MOET Matrix Table in 4-Part Layout */}
      <div className="border-2 border-black bg-white overflow-hidden">
        <div className="p-4 bg-black text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-black uppercase tracking-widest">
              Bảng Ma Trận Đề Kiểm Tra Môn Tiếng Anh (Chuẩn Thang Điểm 4 Phần)
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFE500]">
            Tổng: Part I (3.0đ) + Part II (2.0đ) + Part III (2.0đ) + Part IV (3.0đ) = 10.0 Điểm
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse font-sans">
            <thead>
              {/* Group headers */}
              <tr className="bg-neutral-900 text-white text-center font-black uppercase text-[10px] tracking-wider">
                <th rowSpan={2} className="py-3 px-2 border-r border-b border-black w-10">STT</th>
                <th rowSpan={2} className="py-3 px-3 border-r border-b border-black min-w-[130px] text-left">
                  Chủ đề / Kỹ năng
                </th>
                <th rowSpan={2} className="py-3 px-3 border-r border-b border-black min-w-[160px] text-left">
                  Đơn vị bài học (Unit)
                </th>
                <th colSpan={2} className="py-2 px-1 border-r border-b border-black bg-neutral-800">
                  PART I (3.0đ / 30%)<br/><span className="text-[9px] text-neutral-300 font-normal">Trắc nghiệm (0.25đ/câu)</span>
                </th>
                <th colSpan={3} className="py-2 px-1 border-r border-b border-black bg-neutral-700">
                  PART II (2.0đ / 20%)<br/><span className="text-[9px] text-neutral-300 font-normal">Đúng/Sai (0.25đ/ý)</span>
                </th>
                <th colSpan={2} className="py-2 px-1 border-r border-b border-black bg-neutral-800">
                  PART III (2.0đ / 20%)<br/><span className="text-[9px] text-neutral-300 font-normal">Trả lời ngắn (0.4đ/câu)</span>
                </th>
                <th colSpan={2} className="py-2 px-1 border-r border-b border-black bg-neutral-900">
                  PART IV (3.0đ / 30%)<br/><span className="text-[9px] text-[#FFE500] font-normal">Viết/Tự luận (1.5đ/task)</span>
                </th>
                <th rowSpan={2} className="py-3 px-2 border-r border-b border-black w-14 bg-black">
                  Tổng câu
                </th>
                <th rowSpan={2} className="py-3 px-2 border-r border-b border-black w-14 bg-black">
                  Tổng điểm
                </th>
                <th rowSpan={2} className="py-3 px-2 border-r border-b border-black w-14 bg-black">
                  Tỉ lệ %
                </th>
                <th rowSpan={2} className="py-3 px-1 border-b border-black w-8 no-print"></th>
              </tr>
              {/* Sub-level headers */}
              <tr className="bg-neutral-800 text-white text-center font-bold text-[10px] tracking-wider uppercase">
                {/* Part 1 */}
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-800">NB</th>
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-800">TH</th>

                {/* Part 2 */}
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-700">NB</th>
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-700">TH</th>
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-700">VD</th>

                {/* Part 3 */}
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-800">TH</th>
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-800">VD</th>

                {/* Part 4 */}
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-900 text-[#FFE500]">VD</th>
                <th className="py-1.5 px-1.5 border-r border-b border-black w-10 bg-neutral-900 text-[#FFE500]">VDC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black font-mono text-xs">
              {rows.map((row, idx) => (
                <tr key={row.id} className="hover:bg-[#FFF9CC]/40 transition-colors">
                  <td className="py-2.5 px-2 text-center font-bold text-black border-r border-black bg-[#F5F5F5]">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-2.5 border-r border-black font-sans font-bold text-black uppercase text-xs">
                    <input
                      type="text"
                      value={row.topicGroup}
                      onChange={(e) => handleTextChange(row.id, 'topicGroup', e.target.value)}
                      className="w-full bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white focus:outline-hidden px-1 py-0.5"
                    />
                  </td>
                  <td className="py-2.5 px-2.5 border-r border-black font-sans text-neutral-800">
                    <input
                      type="text"
                      value={row.unitName}
                      onChange={(e) => handleTextChange(row.id, 'unitName', e.target.value)}
                      className="w-full bg-transparent border-b border-transparent hover:border-black focus:border-black focus:bg-white focus:outline-hidden px-1 py-0.5"
                    />
                  </td>

                  {/* Part 1 NB */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#F9F9F9]">
                    <input
                      type="number"
                      min={0}
                      value={row.part1?.nb || 0}
                      onChange={(e) => handleCellChange(row.id, 'part1', 'nb', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>
                  {/* Part 1 TH */}
                  <td className="py-2 px-1 text-center border-r border-black">
                    <input
                      type="number"
                      min={0}
                      value={row.part1?.th || 0}
                      onChange={(e) => handleCellChange(row.id, 'part1', 'th', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>

                  {/* Part 2 NB */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#F9F9F9]">
                    <input
                      type="number"
                      min={0}
                      value={row.part2?.nb || 0}
                      onChange={(e) => handleCellChange(row.id, 'part2', 'nb', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>
                  {/* Part 2 TH */}
                  <td className="py-2 px-1 text-center border-r border-black">
                    <input
                      type="number"
                      min={0}
                      value={row.part2?.th || 0}
                      onChange={(e) => handleCellChange(row.id, 'part2', 'th', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>
                  {/* Part 2 VD */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#F9F9F9]">
                    <input
                      type="number"
                      min={0}
                      value={row.part2?.vd || 0}
                      onChange={(e) => handleCellChange(row.id, 'part2', 'vd', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>

                  {/* Part 3 TH */}
                  <td className="py-2 px-1 text-center border-r border-black">
                    <input
                      type="number"
                      min={0}
                      value={row.part3?.th || 0}
                      onChange={(e) => handleCellChange(row.id, 'part3', 'th', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>
                  {/* Part 3 VD */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#F9F9F9]">
                    <input
                      type="number"
                      min={0}
                      value={row.part3?.vd || 0}
                      onChange={(e) => handleCellChange(row.id, 'part3', 'vd', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>

                  {/* Part 4 VD */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#FFF9CC]/40">
                    <input
                      type="number"
                      min={0}
                      value={row.part4?.vd || 0}
                      onChange={(e) => handleCellChange(row.id, 'part4', 'vd', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>
                  {/* Part 4 VDC */}
                  <td className="py-2 px-1 text-center border-r border-black bg-[#FFE500]/60">
                    <input
                      type="number"
                      min={0}
                      value={row.part4?.vdc || 0}
                      onChange={(e) => handleCellChange(row.id, 'part4', 'vdc', parseInt(e.target.value))}
                      className="w-7 text-center font-black text-black bg-transparent hover:bg-white focus:bg-white focus:ring-2 focus:ring-black p-0.5"
                    />
                  </td>

                  {/* Totals */}
                  <td className="py-2 px-2 text-center font-black text-black border-r border-black bg-[#F5F5F5]">
                    {row.totalQuestions}
                  </td>
                  <td className="py-2 px-2 text-center font-black text-black border-r border-black bg-white">
                    {row.totalScore.toFixed(2)}
                  </td>
                  <td className="py-2 px-2 text-center font-bold text-neutral-600 border-r border-black">
                    {row.scorePercentage}%
                  </td>

                  {/* Delete row */}
                  <td className="py-1 px-1 text-center border-black no-print">
                    <button
                      onClick={() => handleDeleteRow(row.id)}
                      className="p-1 text-neutral-400 hover:text-black hover:bg-black/10 transition-colors"
                      title="Xóa dòng"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}

              {/* Grand Summary Row */}
              <tr className="bg-[#EEE] font-black text-black text-center border-t-2 border-black">
                <td colSpan={3} className="py-3 px-4 text-left uppercase tracking-widest text-[11px] border-r border-black font-sans">
                  TỔNG CỘNG TOÀN BÀI (10.0 ĐIỂM - 100%)
                </td>

                {/* Part 1 sums */}
                <td className="py-2 px-1 border-r border-black bg-[#E2E2E2] text-black font-black">
                  {totalPart1.nb}
                </td>
                <td className="py-2 px-1 border-r border-black bg-[#E2E2E2] text-black font-black">
                  {totalPart1.th}
                </td>

                {/* Part 2 sums */}
                <td className="py-2 px-1 border-r border-black bg-[#D8D8D8] text-black font-black">
                  {totalPart2.nb}
                </td>
                <td className="py-2 px-1 border-r border-black bg-[#D8D8D8] text-black font-black">
                  {totalPart2.th}
                </td>
                <td className="py-2 px-1 border-r border-black bg-[#D8D8D8] text-black font-black">
                  {totalPart2.vd}
                </td>

                {/* Part 3 sums */}
                <td className="py-2 px-1 border-r border-black bg-[#E2E2E2] text-black font-black">
                  {totalPart3.th}
                </td>
                <td className="py-2 px-1 border-r border-black bg-[#E2E2E2] text-black font-black">
                  {totalPart3.vd}
                </td>

                {/* Part 4 sums */}
                <td className="py-2 px-1 border-r border-black bg-[#FFE500]/60 text-black font-black">
                  {totalPart4.vd}
                </td>
                <td className="py-2 px-1 border-r border-black bg-[#FFE500] text-black font-black">
                  {totalPart4.vdc}
                </td>

                {/* Overall sums */}
                <td className="py-2 px-2 border-r border-black bg-black text-white font-black">
                  {totalPart1.total + Math.ceil(totalPart2.total / 4) + totalPart3.total + totalPart4.total}
                </td>
                <td className="py-2 px-2 border-r border-black bg-[#FFE500] text-black font-black text-sm">
                  {grandTotalPoints.toFixed(2)} đ
                </td>
                <td className="py-2 px-2 border-r border-black bg-black text-white font-black">
                  100%
                </td>
                <td className="no-print"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Structure notes below table */}
        <div className="p-4 bg-[#F5F5F5] border-t-2 border-black text-xs text-neutral-800 space-y-2 font-sans">
          <div className="font-black uppercase tracking-wider text-[11px] text-black flex items-center space-x-1.5">
            <Info className="w-4 h-4 text-black" />
            <span>Quy định cấu trúc & thang điểm chuẩn 10 điểm môn Tiếng Anh:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3 bg-white border border-black">
              <div className="font-black uppercase text-black text-[11px]">Part I: Multiple-choice</div>
              <div className="font-bold text-neutral-900 mt-1">12 câu • 3.0 Điểm (30%)</div>
              <p className="text-[11px] text-neutral-600 mt-0.5">0.25đ / câu. Trắc nghiệm 4 lựa chọn (Phát âm, Trọng âm, Từ vựng, Ngữ pháp, Giao tiếp).</p>
            </div>
            <div className="p-3 bg-white border border-black">
              <div className="font-black uppercase text-black text-[11px]">Part II: True / False</div>
              <div className="font-bold text-neutral-900 mt-1">2 câu × 4 ý • 2.0 Điểm (20%)</div>
              <p className="text-[11px] text-neutral-600 mt-0.5">0.25đ / ý đúng (1.0đ / câu). Đọc hiểu văn bản và xác định tính Đúng/Sai của 4 mệnh đề.</p>
            </div>
            <div className="p-3 bg-white border border-black">
              <div className="font-black uppercase text-black text-[11px]">Part III: Short-answer</div>
              <div className="font-bold text-neutral-900 mt-1">5 câu • 2.0 Điểm (20%)</div>
              <p className="text-[11px] text-neutral-600 mt-0.5">0.4đ / câu. Trả lời câu hỏi ngắn, điền từ vào chỗ trống hoặc cho dạng đúng của từ.</p>
            </div>
            <div className="p-3 bg-white border border-black">
              <div className="font-black uppercase text-black text-[11px]">Part IV: Written / Essay</div>
              <div className="font-bold text-neutral-900 mt-1">2–3 tasks • 3.0 Điểm (30%)</div>
              <p className="text-[11px] text-neutral-600 mt-0.5">1.0đ – 1.5đ / task. Viết lại câu giữ nguyên nghĩa, sắp xếp từ và viết đoạn văn 50–60 từ.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
