import React, { useState } from 'react';
import { 
  GradeLevel, 
  ExamProject, 
  MatrixRow, 
  SpecificationRow 
} from './types';
import { SAMPLE_EXAMS } from './data/sampleExams';
import { Navbar } from './components/Navbar';
import { MatrixView } from './components/MatrixView';
import { SpecificationView } from './components/SpecificationView';
import { ExamPaperView } from './components/ExamPaperView';
import { AnswerKeyView } from './components/AnswerKeyView';
import { AuditView } from './components/AuditView';
import { ExamWizardModal } from './components/ExamWizardModal';
import { TemplatesModal } from './components/TemplatesModal';
import { QuestionEditorModal } from './components/QuestionEditorModal';
import { ExportModal } from './components/ExportModal';
import { QRCodeModal } from './components/QRCodeModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';

export function App() {
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>(6);
  const [currentExam, setCurrentExam] = useState<ExamProject>(SAMPLE_EXAMS[0]);
  const [activeTab, setActiveTab] = useState<'matrix' | 'spec' | 'exam' | 'answers' | 'audit'>('matrix');

  // Modals & Drawers state
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  // Question editing state
  const [editingQuestionState, setEditingQuestionState] = useState<{
    isOpen: boolean;
    type: 'Part1' | 'Part2' | 'Part3' | null;
    question: any;
  }>({
    isOpen: false,
    type: null,
    question: null,
  });

  // AI loading indicator for individual question regeneration
  const [loadingQuestionId, setLoadingQuestionId] = useState<string | null>(null);

  // Handle grade switch
  const handleSelectGrade = (grade: GradeLevel) => {
    setCurrentGrade(grade);
    const matched = SAMPLE_EXAMS.find((e) => e.grade === grade);
    if (matched) {
      setCurrentExam(matched);
    }
  };

  // Update Matrix
  const handleUpdateMatrix = (updatedMatrix: MatrixRow[]) => {
    setCurrentExam((prev) => ({
      ...prev,
      matrix: updatedMatrix,
      updatedAt: new Date().toISOString(),
    }));
  };

  // Update Specification
  const handleUpdateSpecification = (updatedSpec: SpecificationRow[]) => {
    setCurrentExam((prev) => ({
      ...prev,
      specification: updatedSpec,
      updatedAt: new Date().toISOString(),
    }));
  };

  // Edit Question Modal handler
  const handleOpenEditQuestion = (type: 'Part1' | 'Part2' | 'Part3', question: any) => {
    setEditingQuestionState({
      isOpen: true,
      type,
      question,
    });
  };

  const handleSaveEditedQuestion = (type: 'Part1' | 'Part2' | 'Part3', updatedQuestion: any) => {
    setCurrentExam((prev) => {
      if (type === 'Part1') {
        const updated = prev.part1Questions.map((q) =>
          q.id === updatedQuestion.id ? updatedQuestion : q
        );
        return { ...prev, part1Questions: updated };
      }
      if (type === 'Part2') {
        const updated = prev.part2Questions.map((q) =>
          q.id === updatedQuestion.id ? updatedQuestion : q
        );
        return { ...prev, part2Questions: updated };
      }
      if (type === 'Part3') {
        const updated = prev.part3Questions.map((q) =>
          q.id === updatedQuestion.id ? updatedQuestion : q
        );
        return { ...prev, part3Questions: updated };
      }
      return prev;
    });
  };

  // Regenerate Single Question with Gemini AI
  const handleRegenerateQuestion = async (
    type: 'Part1' | 'Part2' | 'Part3',
    question: any,
    action: 'similar' | 'easier' | 'harder' | 'fix'
  ) => {
    setLoadingQuestionId(question.id);
    try {
      const response = await fetch('/api/gemini/regenerate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentQuestion: question,
          partType: type,
          action,
          grade: currentExam.grade,
          topic: question.topic,
          unit: question.unit,
        }),
      });

      const data = await response.json();
      if (data.success && data.question) {
        handleSaveEditedQuestion(type, data.question);
      } else {
        alert('Không thể đổi câu hỏi: ' + (data.error || 'Lỗi server'));
      }
    } catch (err: any) {
      console.error(err);
      alert('Đã xảy ra lỗi khi tạo câu hỏi mới');
    } finally {
      setLoadingQuestionId(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentGrade={currentGrade}
        onSelectGrade={handleSelectGrade}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenWizard={() => setIsWizardOpen(true)}
        onOpenTemplates={() => setIsTemplatesOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenQR={() => setIsQROpen(true)}
        onOpenPrint={handlePrint}
        onToggleAiChat={() => setIsAiChatOpen(!isAiChatOpen)}
        isAiChatOpen={isAiChatOpen}
        examTitle={currentExam.title}
      />

      {/* Main Workspace Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'matrix' && (
          <MatrixView exam={currentExam} onUpdateMatrix={handleUpdateMatrix} />
        )}

        {activeTab === 'spec' && (
          <SpecificationView
            exam={currentExam}
            onUpdateSpecification={handleUpdateSpecification}
          />
        )}

        {activeTab === 'exam' && (
          <ExamPaperView
            exam={currentExam}
            onEditQuestion={handleOpenEditQuestion}
            onRegenerateQuestion={handleRegenerateQuestion}
            loadingQuestionId={loadingQuestionId}
            onOpenQR={() => setIsQROpen(true)}
          />
        )}

        {activeTab === 'answers' && <AnswerKeyView exam={currentExam} />}

        {activeTab === 'audit' && <AuditView exam={currentExam} />}
      </main>

      {/* Floating AI Chat Drawer */}
      <AiAssistantDrawer
        isOpen={isAiChatOpen}
        onClose={() => setIsAiChatOpen(false)}
        exam={currentExam}
      />

      {/* AI Wizard Modal */}
      <ExamWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        currentGrade={currentGrade}
        onExamGenerated={(exam) => {
          setCurrentExam(exam);
          setCurrentGrade(exam.grade);
          setActiveTab('exam');
        }}
      />

      {/* Templates Modal */}
      <TemplatesModal
        isOpen={isTemplatesOpen}
        onClose={() => setIsTemplatesOpen(false)}
        currentGrade={currentGrade}
        onSelectExam={(exam) => {
          setCurrentExam(exam);
          setCurrentGrade(exam.grade);
        }}
      />

      {/* Question Editor Modal */}
      <QuestionEditorModal
        isOpen={editingQuestionState.isOpen}
        onClose={() =>
          setEditingQuestionState({ isOpen: false, type: null, question: null })
        }
        questionType={editingQuestionState.type}
        question={editingQuestionState.question}
        onSave={handleSaveEditedQuestion}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        exam={currentExam}
        onPrint={handlePrint}
      />

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        exam={currentExam}
      />
    </div>
  );
}

export default App;
