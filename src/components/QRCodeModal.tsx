import React, { useState, useRef } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import { 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  Headphones, 
  FileText, 
  CheckCircle2, 
  Link2, 
  Printer, 
  Share2, 
  X, 
  Smartphone, 
  Sparkles,
  ExternalLink,
  Sliders,
  Image as ImageIcon
} from 'lucide-react';
import { ExamProject } from '../types';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: ExamProject;
}

type QRPresetType = 'exam_link' | 'listening_audio' | 'answer_key' | 'custom';

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  isOpen,
  onClose,
  exam,
}) => {
  // Active Preset
  const [preset, setPreset] = useState<QRPresetType>('listening_audio');
  
  // Custom links and content
  const defaultAppUrl = 'https://aistudio.google.com/apps/7fb88d42-e187-4ce1-bae5-0df05f811454?project=gen-lang-client-0633645498&showAssistant=true&showPreview=true';
  const currentUrl = typeof window !== 'undefined' && window.location.href.startsWith('http') ? window.location.href : defaultAppUrl;
  const [customUrl, setCustomUrl] = useState<string>(defaultAppUrl);
  const [audioUrl, setAudioUrl] = useState<string>(
    'https://drive.google.com/drive/folders/tieng-anh-6-listening-tracks'
  );
  const [answerUrl, setAnswerUrl] = useState<string>(
    `${defaultAppUrl}#answers`
  );
  const [customNote, setCustomNote] = useState<string>(
    `QUÉT MÃ QR ĐỂ MỞ ỨNG DỤNG MA TRẬN & ĐỀ THI TIẾNG ANH ${exam.grade}`
  );

  // Styling options
  const [fgColor, setFgColor] = useState<string>('#000000');
  const [bgColor, setBgColor] = useState<string>('#FFFFFF');
  const [includeMargin, setIncludeMargin] = useState<boolean>(true);
  const [size, setSize] = useState<number>(240);
  const [showLogo, setShowLogo] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  // Hidden canvas for downloading PNG
  const canvasRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  // Determine the actual payload to encode in the QR code
  const getQRValue = () => {
    switch (preset) {
      case 'exam_link':
        return currentUrl;
      case 'listening_audio':
        return audioUrl || currentUrl;
      case 'answer_key':
        return answerUrl || `${currentUrl}#answers`;
      case 'custom':
        return customUrl || currentUrl;
      default:
        return currentUrl;
    }
  };

  const qrValue = getQRValue();

  // Copy Link handler
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(qrValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  // Download QR Code as PNG
  const handleDownloadPNG = () => {
    const canvas = document.getElementById('qr-code-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    // Create a higher resolution export canvas with frame and label
    const exportCanvas = document.createElement('canvas');
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    const padding = 32;
    const headerHeight = 50;
    const footerHeight = customNote ? 60 : 20;
    exportCanvas.width = canvas.width + padding * 2;
    exportCanvas.height = canvas.height + headerHeight + footerHeight + padding;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    // Border Frame (Neo-brutalist style)
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(8, 8, exportCanvas.width - 16, exportCanvas.height - 16);

    // Header bar
    ctx.fillStyle = '#FFE500';
    ctx.fillRect(8, 8, exportCanvas.width - 16, 40);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `MÔN TIẾNG ANH ${exam.grade} - MÃ ĐỀ: ${exam.examCode}`,
      exportCanvas.width / 2,
      32
    );

    // Draw QR image
    ctx.drawImage(canvas, padding, headerHeight + 10);

    // Footer text note
    if (customNote) {
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        customNote,
        exportCanvas.width / 2,
        exportCanvas.height - 24
      );
    }

    const pngUrl = exportCanvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `QRCode_TiengAnh_${exam.grade}_MaDe_${exam.examCode}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  // Print QR Code card
  const handlePrintQR = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const canvas = document.getElementById('qr-code-canvas') as HTMLCanvasElement;
    const qrDataUrl = canvas ? canvas.toDataURL('image/png') : '';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Mã QR - Tiếng Anh ${exam.grade} - Mã đề ${exam.examCode}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              margin: 0;
              background-color: #f4f4f4;
            }
            .card {
              border: 4px solid #000;
              padding: 30px;
              background: #fff;
              text-align: center;
              max-width: 420px;
              box-shadow: 8px 8px 0px #000;
            }
            .header-badge {
              background: #FFE500;
              border: 2px solid #000;
              padding: 8px 16px;
              font-weight: 900;
              font-size: 16px;
              text-transform: uppercase;
              margin-bottom: 20px;
              display: inline-block;
            }
            .school-name {
              font-size: 13px;
              font-weight: bold;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .exam-title {
              font-size: 16px;
              font-weight: 900;
              text-transform: uppercase;
              margin-bottom: 16px;
            }
            .qr-wrapper {
              border: 3px solid #000;
              padding: 16px;
              background: #fff;
              display: inline-block;
              margin-bottom: 16px;
            }
            .qr-img {
              width: 260px;
              height: 260px;
              display: block;
            }
            .note {
              font-size: 13px;
              font-weight: bold;
              line-height: 1.5;
              color: #111;
              background: #f0f0f0;
              padding: 10px;
              border: 1px dashed #000;
            }
            .guide {
              font-size: 11px;
              color: #555;
              margin-top: 12px;
            }
            @media print {
              body { background: transparent; }
              .card { box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="school-name">${exam.schoolName || 'TRƯỜNG THCS'}</div>
            <div class="exam-title">${exam.title || 'ĐỀ KIỂM TRA ĐỊNH KỲ'} - MÔN TIẾNG ANH ${exam.grade}</div>
            <div class="header-badge">MÃ ĐỀ THI: ${exam.examCode}</div>
            
            <div class="qr-wrapper">
              <img class="qr-img" src="${qrDataUrl}" alt="QR Code" />
            </div>

            <div class="note">
              📱 ${customNote}
            </div>

            <div class="guide">
              Thí sinh / Giám thị dùng Camera điện thoại hoặc Zalo quét mã để truy cập
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] w-full max-w-4xl max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-black text-white flex items-center justify-between border-b-2 border-black shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#FFE500] text-black border border-black">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base uppercase tracking-wider text-white">
                Tạo Mã QR Quét Thông Minh (Môn Tiếng Anh {exam.grade})
              </h3>
              <p className="text-xs text-neutral-300">
                Tạo mã QR cho Bài Nghe Listening, Đề thi trực tuyến, Phiếu nộp bài hoặc Tài liệu ôn tập
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Preset Options & Configuration */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Presets Selection */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
                1. Chọn Mục Đích Quét Mã QR
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                
                {/* Listening Audio Preset */}
                <button
                  type="button"
                  onClick={() => {
                    setPreset('listening_audio');
                    setCustomNote(`QUÉT ĐỂ NGHE BÀI THI LISTENING (TIẾNG ANH ${exam.grade} - MÃ ĐỀ ${exam.examCode})`);
                  }}
                  className={`p-3 text-left border-2 transition-all ${
                    preset === 'listening_audio'
                      ? 'border-black bg-[#FFE500] text-black font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'border-black bg-white hover:bg-neutral-50 text-black'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Headphones className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black uppercase">Bài Nghe Listening</span>
                  </div>
                  <p className="text-[11px] text-neutral-700 mt-1">
                    Liên kết file âm thanh / Google Drive cho phòng thi
                  </p>
                </button>

                {/* Exam Link Preset */}
                <button
                  type="button"
                  onClick={() => {
                    setPreset('exam_link');
                    setCustomNote(`QUÉT ĐỂ MỞ ĐỀ KIỂM TRA TIẾNG ANH ${exam.grade} TRỰC TUYẾN`);
                  }}
                  className={`p-3 text-left border-2 transition-all ${
                    preset === 'exam_link'
                      ? 'border-black bg-[#FFE500] text-black font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'border-black bg-white hover:bg-neutral-50 text-black'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black uppercase">Xem Đề Thi Online</span>
                  </div>
                  <p className="text-[11px] text-neutral-700 mt-1">
                    Mở đề thi trực tiếp trên điện thoại / máy tính bảng
                  </p>
                </button>

                {/* Answer Key & Form Preset */}
                <button
                  type="button"
                  onClick={() => {
                    setPreset('answer_key');
                    setCustomNote(`QUÉT ĐỂ XEM ĐÁP ÁN & HƯỚNG DẪN CHẤM CHI TIẾT`);
                  }}
                  className={`p-3 text-left border-2 transition-all ${
                    preset === 'answer_key'
                      ? 'border-black bg-[#FFE500] text-black font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'border-black bg-white hover:bg-neutral-50 text-black'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black uppercase">Đáp Án & Nộp Bài</span>
                  </div>
                  <p className="text-[11px] text-neutral-700 mt-1">
                    Tra cứu đáp án hoặc link form nộp bài kiểm tra
                  </p>
                </button>

                {/* Custom Preset */}
                <button
                  type="button"
                  onClick={() => {
                    setPreset('custom');
                    setCustomNote(`QUÉT MÃ QR ĐỂ TRUY CẬP TÀI LIỆU ÔN TẬP`);
                  }}
                  className={`p-3 text-left border-2 transition-all ${
                    preset === 'custom'
                      ? 'border-black bg-[#FFE500] text-black font-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                      : 'border-black bg-white hover:bg-neutral-50 text-black'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Link2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-black uppercase">Liên Kết Tùy Chỉnh</span>
                  </div>
                  <p className="text-[11px] text-neutral-700 mt-1">
                    Nhập bất kỳ đường link URL (Azota, Quizizz, Google Form)
                  </p>
                </button>
              </div>
            </div>

            {/* Target URL input */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
                2. Đường Dẫn Liên Kết (URL / Nội dung khi quét)
              </label>
              
              {preset === 'listening_audio' && (
                <div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="url"
                      value={audioUrl}
                      onChange={(e) => setAudioUrl(e.target.value)}
                      placeholder="https://drive.google.com/... hoặc link file mp3 bài nghe"
                      className="w-full text-xs font-mono font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                    />
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-1">
                    💡 Thầy/Cô dán link file audio Google Drive, Youtube hoặc link lưu trữ bài nghe của trường.
                  </p>
                </div>
              )}

              {preset === 'exam_link' && (
                <div>
                  <input
                    type="text"
                    value={currentUrl}
                    readOnly
                    className="w-full text-xs font-mono font-bold border-2 border-black p-2.5 bg-neutral-100 focus:outline-hidden cursor-not-allowed"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    💡 Quét mã này sẽ mở trực tiếp trang web và bộ đề thi hiện tại trên thiết bị di động.
                  </p>
                </div>
              )}

              {preset === 'answer_key' && (
                <div>
                  <input
                    type="url"
                    value={answerUrl}
                    onChange={(e) => setAnswerUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full text-xs font-mono font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    💡 Dẫn đến bảng đáp án hoặc biểu mẫu Google Form chấm điểm trực tuyến.
                  </p>
                </div>
              )}

              {preset === 'custom' && (
                <div>
                  <input
                    type="text"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="Nhập URL (https://...) hoặc văn bản bất kỳ"
                    className="w-full text-xs font-mono font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    💡 Hỗ trợ mọi định dạng đường dẫn web, bài tập Azota, Quizizz, Padlet, v.v.
                  </p>
                </div>
              )}
            </div>

            {/* Label / Note text */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-1.5">
                3. Chú Thích Dưới Mã QR (In trên đề thi / Thẻ quét)
              </label>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="VD: Quét mã QR để nghe bài Listening..."
                className="w-full text-xs font-bold border-2 border-black p-2.5 bg-white focus:outline-hidden"
              />
            </div>

            {/* Customization Options */}
            <div className="border-2 border-black p-3.5 bg-[#F9F9F9] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-black flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Tùy chỉnh giao diện mã QR</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {/* Color Schemes */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">Màu sắc:</label>
                  <select
                    value={`${fgColor}|${bgColor}`}
                    onChange={(e) => {
                      const [fg, bg] = e.target.value.split('|');
                      setFgColor(fg);
                      setBgColor(bg);
                    }}
                    className="w-full text-xs font-bold border-2 border-black p-1.5 bg-white"
                  >
                    <option value="#000000|#FFFFFF">Đen / Trắng (Chuẩn in ấn)</option>
                    <option value="#000000|#FFE500">Vàng EduMatrix</option>
                    <option value="#0A369D|#FFFFFF">Xanh Dương Giáo Dục</option>
                    <option value="#1A1A1A|#F0F0F0">Xám Hiện Đại</option>
                  </select>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">Kích thước:</label>
                  <select
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full text-xs font-bold border-2 border-black p-1.5 bg-white"
                  >
                    <option value={180}>Nhỏ (180px - Đề thi)</option>
                    <option value={240}>Tiêu chuẩn (240px)</option>
                    <option value={320}>Lớn (320px - Dán bảng)</option>
                  </select>
                </div>

                {/* Logo Center */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 mb-1">Biểu tượng tâm:</label>
                  <button
                    type="button"
                    onClick={() => setShowLogo(!showLogo)}
                    className={`w-full py-1.5 px-2 border-2 border-black text-xs font-bold transition-all ${
                      showLogo ? 'bg-[#FFE500] text-black font-black' : 'bg-white text-neutral-600'
                    }`}
                  >
                    {showLogo ? '✓ Có Icon Logo' : 'Không có Icon'}
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live QR Preview & Download Actions */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between border-2 border-black p-6 bg-[#FAFAFA]">
            
            <div className="w-full text-center">
              <div className="inline-block px-3 py-1 bg-black text-white text-[11px] font-black uppercase tracking-wider mb-4 border border-black">
                MÃ ĐỀ: {exam.examCode} • TIẾNG ANH {exam.grade}
              </div>

              {/* QR Code Container */}
              <div className="bg-white p-4 border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] inline-block mx-auto mb-4">
                <QRCodeSVG
                  value={qrValue}
                  size={size}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  level="H"
                  includeMargin={includeMargin}
                  imageSettings={
                    showLogo
                      ? {
                          src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>',
                          height: 36,
                          width: 36,
                          excavate: true,
                        }
                      : undefined
                  }
                />
              </div>

              {/* Hidden Canvas for High-Res PNG Export */}
              <div style={{ display: 'none' }} ref={canvasRef}>
                <QRCodeCanvas
                  id="qr-code-canvas"
                  value={qrValue}
                  size={size * 2}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  level="H"
                  includeMargin={includeMargin}
                />
              </div>

              {/* Note below preview */}
              <div className="max-w-xs mx-auto p-2.5 bg-white border-2 border-black text-xs font-bold text-black text-center mb-4">
                <div className="flex items-center justify-center space-x-1.5 text-neutral-800">
                  <Smartphone className="w-4 h-4 text-black shrink-0" />
                  <span className="line-clamp-2">{customNote}</span>
                </div>
              </div>

              {/* Link value snippet */}
              <div className="flex items-center justify-center space-x-1 max-w-xs mx-auto text-[11px] font-mono text-neutral-600 truncate bg-neutral-100 p-1.5 border border-black mb-4">
                <span className="truncate">{qrValue}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPNG}
                  className="flex items-center justify-center space-x-1.5 p-2.5 bg-black text-white text-xs font-black uppercase tracking-wider hover:bg-neutral-800 border-2 border-black transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải ảnh PNG</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintQR}
                  className="flex items-center justify-center space-x-1.5 p-2.5 bg-[#FFE500] text-black text-xs font-black uppercase tracking-wider hover:bg-black hover:text-[#FFE500] border-2 border-black transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>In Thẻ QR</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full flex items-center justify-center space-x-1.5 p-2 bg-white text-black text-xs font-black uppercase tracking-wider hover:bg-neutral-100 border-2 border-black transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã sao chép link!' : 'Sao chép đường dẫn (Copy Link)'}</span>
              </button>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#F5F5F5] border-t-2 border-black flex items-center justify-between text-xs font-bold text-neutral-600 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            <span>Mã QR tương thích với mọi camera iPhone, Android, Zalo, ứng dụng QR</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 border-2 border-black bg-white text-black font-black uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
