"use client";

import { useEffect, useState } from "react";

const months = [
  "1월",
  "2월",
  "3월",
  "4월",
  "5월",
  "6월",
  "7월",
  "8월",
  "9월",
  "10월",
  "11월",
  "12월",
];

const levelOptions = [
  "중3",
  "중2",
  "중1",
  "초6 월수목CK",
  "초6 화수금CK(1)",
  "초6 화수금CK",
  "GR202",
  "GR201",
  "GR105",
  "GR104(1)",
  "GR104",
  "GR103(1)",
  "GR103",
  "GR102",
  "GR101(1)",
  "GR101",
  "GK005(1)",
  "GK005",
  "GK004",
  "GK003",
  "GK002(B)",
  "GK002(A)",
  "GK001(B)",
  "GK001(A)",
  "GK001",
];

const gradeOptions = ["초등저학년", "초등고학년", "중등부"];
const statusOptions = ["재원중", "휴원", "퇴원"];

// 연도별 노션 저장·조회 API 연결 완료 버전입니다.
// 서버의 report/reports route.ts 두 파일을 먼저 배포한 뒤 사용해 주세요.
const LEGACY_YEAR = 2026;
const YEAR_AWARE_API_READY = true;
const STUDENT_ICON = "data:image/webp;base64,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";
const yearOptions = [2026, 2027, 2028];

type Student = {
  id: string;
  name: string;
  grade?: string;
  level?: string;
  status?: string;
};

type LocalDraft = {
  content: string;
  savedAt: string;
};

export default function Home() {
  const SITE_PASSWORD = "1234"; // 기존 사용자 인증 방식은 변경하지 않았습니다.

  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");

  const [students, setStudents] = useState<Student[]>([]);
  const [selectedLevel, setSelectedLevel] = useState("전체");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [deleteMode, setDeleteMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingLevels, setEditingLevels] = useState<Record<string, string>>(
    {}
  );

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]);
  const [studentSearch, setStudentSearch] = useState("");
  const [content, setContent] = useState("");
  const [lastSavedContent, setLastSavedContent] = useState("");

  const [message, setMessage] = useState("");
  const [studentAddMessage, setStudentAddMessage] = useState("");

  const [loadingReport, setLoadingReport] = useState(false);
  const [savingReport, setSavingReport] = useState(false);

  const [exportMonth, setExportMonth] = useState("1월");
  const [exportLevel, setExportLevel] = useState("전체");
  const [exportMessage, setExportMessage] = useState("");
  const [exportLoading, setExportLoading] = useState(false);

  const [newName, setNewName] = useState("");
  const [newGrade, setNewGrade] = useState("초등저학년");
  const [newLevel, setNewLevel] = useState("");
  const [newStatus, setNewStatus] = useState("재원중");

  function normalizeName(name: string) {
    return String(name || "").replace(/\s+/g, "").trim();
  }

  function getStudentKey(student: Student) {
    return normalizeName(student?.name || "");
  }

  function uniqueStudentList(list: Student[]) {
    const map = new Map<string, Student>();

    (list || []).forEach((student) => {
      if (!student?.name || !student?.level) return;

      const key = getStudentKey(student);
      if (!key) return;

      if (!map.has(key)) {
        map.set(key, student);
      }
    });

    return Array.from(map.values()).sort((a, b) =>
      String(a.name || "").localeCompare(String(b.name || ""), "ko")
    );
  }

  const levels = ["전체", ...levelOptions];

  const uniqueStudents = uniqueStudentList(students);

  const filteredStudents = uniqueStudents.filter((student) => {
    const matchesLevel = selectedLevel === "전체" || student.level === selectedLevel;
    const matchesName = normalizeName(student.name).includes(normalizeName(studentSearch));
    return matchesLevel && matchesName;
  });

  const canUseYear = selectedYear === LEGACY_YEAR || YEAR_AWARE_API_READY;
  const yearWarning = !canUseYear
    ? `${selectedYear}년의 서버 저장·조회 기능은 아직 연결 전입니다. 기존 연도 기록을 보호하기 위해 저장을 차단했습니다.`
    : "";

  function changeYear(nextYear: number) {
    if (!confirmMoveIfUnsaved()) return;
    setSelectedYear(nextYear);
    setSelectedStudent(null);
    setContent("");
    setLastSavedContent("");
    setMessage("");
  }

  async function parseJsonSafely(res: Response) {
    const text = await res.text();

    try {
      return JSON.parse(text);
    } catch {
      throw new Error(
        `API가 JSON이 아니라 다른 화면을 반환했습니다. 상태코드: ${res.status}`
      );
    }
  }

  function getDraftKey(studentName: string, month: string) {
    return `most_report_draft_${selectedYear}_${normalizeName(studentName)}_${month}`;
  }

  function saveLocalDraft(studentName: string, month: string, value: string) {
    if (!studentName || !month) return;

    try {
      localStorage.setItem(
        getDraftKey(studentName, month),
        JSON.stringify({
          content: value,
          savedAt: new Date().toISOString(),
        })
      );
    } catch {}
  }

  function loadLocalDraftData(studentName: string, month: string): LocalDraft | null {
    try {
      // 2026년 예전 임시저장본도 읽을 수 있도록 기존 키로 한 번 더 조회합니다.
      const raw = localStorage.getItem(getDraftKey(studentName, month)) ||
        (selectedYear === LEGACY_YEAR
          ? localStorage.getItem(`most_report_draft_${normalizeName(studentName)}_${month}`)
          : null);
      if (!raw) return null;

      const data = JSON.parse(raw);

      if (!data?.content) return null;

      return {
        content: data.content || "",
        savedAt: data.savedAt || "",
      };
    } catch {
      return null;
    }
  }

  function clearLocalDraft(studentName: string, month: string) {
    try {
      localStorage.removeItem(getDraftKey(studentName, month));
      if (selectedYear === LEGACY_YEAR) {
        localStorage.removeItem(`most_report_draft_${normalizeName(studentName)}_${month}`);
      }
    } catch {}
  }

  function hasUnsavedContent() {
    return !!selectedStudent && !!content.trim() && content !== lastSavedContent;
  }

  function confirmMoveIfUnsaved() {
    if (!hasUnsavedContent()) return true;

    return window.confirm(
      "현재 작성 중인 내용이 저장되지 않았을 수 있습니다.\n\n작성 내용은 브라우저에 임시저장되어 있지만, 안전하게 저장 버튼을 먼저 누르는 것을 권장합니다.\n그래도 이동할까요?"
    );
  }

  function escapeExcelHtml(value: any) {
    const text = String(value ?? "");
    const safeText = /^[=+\-@]/.test(text.trim()) ? `'${text}` : text;

    return safeText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/\n/g, "<br />");
  }

  function safeFilePart(value: string) {
    return String(value || "")
      .replace(/[\\/:*?"<>|]/g, "_")
      .replace(/\s+/g, "_")
      .trim();
  }

  async function refreshStudents() {
    try {
      const res = await fetch(`/api/students?ts=${Date.now()}`, {
        cache: "no-store",
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        setStudentAddMessage(
          "학생 목록 불러오기 실패: " +
            (data.detail || data.error || "알 수 없는 오류")
        );
        return;
      }

      setStudents(uniqueStudentList(data.students || []));
    } catch (error: any) {
      setStudentAddMessage("학생 목록 불러오기 실패: " + error.message);
    }
  }

  useEffect(() => {
    if (authorized) {
      refreshStudents();
    }
  }, [authorized]);

  async function loadReport(studentName: string, month: string) {
    if (!canUseYear) {
      setContent("");
      setLastSavedContent("");
      setMessage(yearWarning);
      return;
    }
    setLoadingReport(true);
    setMessage("불러오는 중...");

    try {
      const res = await fetch(
        `/api/report?studentName=${encodeURIComponent(
          studentName
        )}&month=${encodeURIComponent(month)}&year=${selectedYear}&ts=${Date.now()}`,
        { cache: "no-store" }
      );

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        throw new Error(data.detail || data.error || "불러오기 실패");
      }

      const localDraft = loadLocalDraftData(studentName, month);

      if (data.exists) {
        const serverContent = data.content || "";

        if (localDraft?.content && localDraft.content !== serverContent) {
          setContent(localDraft.content);
          setLastSavedContent(serverContent);

          setMessage(
            "서버 저장본과 다르게 작성 중이던 임시저장본을 복구했습니다. 확인 후 저장 버튼을 눌러주세요."
          );
        } else {
          setContent(serverContent);
          setLastSavedContent(serverContent);
          setMessage("기존 관찰일지를 불러왔습니다.");
        }
      } else {
        if (localDraft?.content) {
          setContent(localDraft.content);
          setLastSavedContent("");

          setMessage(
            "서버 저장본은 없지만, 이 브라우저에 남아 있던 임시저장본을 복구했습니다. 저장 버튼을 눌러주세요."
          );
        } else {
          setContent("");
          setLastSavedContent("");
          setMessage("새 관찰일지를 작성해주세요.");
        }
      }
    } catch (error: any) {
      const localDraft = loadLocalDraftData(studentName, month);

      if (localDraft?.content) {
        setContent(localDraft.content);
        setMessage(
          "서버 불러오기에 실패했지만, 브라우저 임시저장본을 복구했습니다. 저장 버튼을 다시 눌러주세요."
        );
      } else {
        setMessage("불러오기 실패: " + error.message);
      }
    } finally {
      setLoadingReport(false);
    }
  }

  async function saveReport() {
    if (!canUseYear) { setMessage(yearWarning); return; }
    if (!selectedStudent) {
      setMessage("학생을 먼저 선택해주세요.");
      return;
    }

    if (!content.trim()) {
      setMessage("관찰일지를 입력해주세요.");
      return;
    }

    if (savingReport) return;

    setSavingReport(true);
    setMessage("저장 중... 잠시만 기다려주세요.");

    saveLocalDraft(selectedStudent.name, selectedMonth, content);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          month: selectedMonth,
          year: selectedYear,
          content,
        }),
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        throw new Error(data.detail || data.error || "저장 실패");
      }

      setLastSavedContent(content);
      clearLocalDraft(selectedStudent.name, selectedMonth);

      if (data.mode === "updated") {
        setMessage("기존 관찰일지를 수정 완료했습니다.");
      } else {
        setMessage("새 관찰일지를 저장 완료했습니다.");
      }
    } catch (error: any) {
      setMessage(
        "저장 실패: " +
          error.message +
          " / 작성 내용은 이 브라우저에 임시저장되어 있습니다."
      );
    } finally {
      setSavingReport(false);
    }
  }

  async function exportMonthlyReports() {
    if (!canUseYear) { setExportMessage(yearWarning); return; }
    const targetStudents =
      exportLevel === "전체"
        ? uniqueStudents
        : uniqueStudents.filter((student) => student.level === exportLevel);

    if (!targetStudents.length) {
      setExportMessage("내보낼 학생이 없습니다. 레벨을 다시 선택해주세요.");
      return;
    }

    setExportLoading(true);
    setExportMessage("월별 관찰일지 파일을 만드는 중입니다...");

    try {
      const rows = [];

      for (const student of targetStudents) {
        const res = await fetch(
          `/api/report?studentName=${encodeURIComponent(
            student.name
          )}&month=${encodeURIComponent(exportMonth)}&year=${selectedYear}&ts=${Date.now()}`,
          { cache: "no-store" }
        );

        const data = await parseJsonSafely(res);

        rows.push({
          name: student.name || "",
          grade: student.grade || "",
          level: student.level || "",
          status: student.status || "",
          month: exportMonth,
          exists: data.exists ? "저장됨" : "미작성",
          content: data.exists ? data.content || "" : "",
        });
      }

      const year = selectedYear;
      const monthNumber = String(months.indexOf(exportMonth) + 1).padStart(
        2,
        "0"
      );

      const levelPart =
        exportLevel === "전체" ? "전체" : safeFilePart(exportLevel);

      const fileName = `${year}-${monthNumber}_${levelPart}_모스트영어_관찰일지.xls`;

      const tableRows = rows
        .map(
          (row, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeExcelHtml(row.name)}</td>
              <td>${escapeExcelHtml(row.grade)}</td>
              <td>${escapeExcelHtml(row.level)}</td>
              <td>${escapeExcelHtml(row.status)}</td>
              <td>${escapeExcelHtml(row.month)}</td>
              <td>${escapeExcelHtml(row.exists)}</td>
              <td style="mso-number-format:'@'; white-space:normal;">${escapeExcelHtml(
                row.content
              )}</td>
            </tr>`
        )
        .join("");

      const excelHtml = `
        <html>
          <head>
            <meta charset="utf-8" />
            <style>
              body { font-family: Arial, sans-serif; }
              h2 { margin: 0 0 12px; }
              table { border-collapse: collapse; width: 100%; }
              th, td {
                border: 1px solid #999;
                padding: 8px;
                vertical-align: top;
              }
              th {
                background: #f2f2f2;
                font-weight: bold;
                text-align: center;
              }
              td {
                mso-number-format:'@';
              }
            </style>
          </head>
          <body>
            <h2>${year}년 ${escapeExcelHtml(exportMonth)} ${escapeExcelHtml(
        levelPart
      )} 모스트영어 관찰일지</h2>

            <table>
              <thead>
                <tr>
                  <th>번호</th>
                  <th>학생명</th>
                  <th>학년구분</th>
                  <th>레벨/반</th>
                  <th>상태</th>
                  <th>월</th>
                  <th>작성 여부</th>
                  <th>관찰일지 / 학부모 피드백톡</th>
                </tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </body>
        </html>`;

      const blob = new Blob([`\ufeff${excelHtml}`], {
        type: "application/vnd.ms-excel;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportMessage(
        `${exportMonth} ${exportLevel} 관찰일지 ${rows.length}명 파일을 다운로드했습니다.`
      );
    } catch (error: any) {
      setExportMessage("월별 관찰일지 내보내기 실패: " + error.message);
    } finally {
      setExportLoading(false);
    }
  }

  async function addStudent() {
    setStudentAddMessage("학생 추가 중...");

    const cleanName = newName.trim();

    if (!cleanName) {
      setStudentAddMessage("학생 이름을 입력해주세요.");
      return;
    }

    if (!newLevel.trim()) {
      setStudentAddMessage("레벨을 선택해주세요.");
      return;
    }

    const alreadyExists = uniqueStudents.some(
      (student) => normalizeName(student.name) === normalizeName(cleanName)
    );

    if (alreadyExists) {
      setStudentAddMessage("이미 같은 이름의 학생이 목록에 있습니다.");
      return;
    }

    try {
      const addedLevel = newLevel;

      const res = await fetch("/api/students/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          grade: newGrade,
          level: newLevel,
          status: newStatus,
        }),
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        setStudentAddMessage(
          "학생 추가 실패: " + (data.detail || data.error || "알 수 없는 오류")
        );
        return;
      }

      const addedStudent: Student = {
        id: data.id || `temp-${Date.now()}`,
        name: cleanName,
        grade: newGrade,
        level: newLevel,
        status: newStatus,
      };

      setStudents((prev) => uniqueStudentList([...prev, addedStudent]));
      setSelectedLevel(addedLevel);

      setNewName("");
      setNewLevel("");
      setNewGrade("초등저학년");
      setNewStatus("재원중");

      setStudentAddMessage("학생 추가 완료! 목록에 바로 반영했습니다.");
    } catch (error: any) {
      setStudentAddMessage("학생 추가 실패: " + error.message);
    }
  }

  async function deleteStudent(student: Student) {
    const ok = window.confirm(
      `${student.name} 학생을 삭제할까요?\n\n노션에서는 휴지통으로 이동됩니다.`
    );

    if (!ok) return;

    try {
      const res = await fetch("/api/students", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: student.id,
        }),
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        setStudentAddMessage(
          "학생 삭제 실패: " + (data.detail || data.error || "알 수 없는 오류")
        );
        return;
      }

      if (selectedStudent?.id === student.id) {
        setSelectedStudent(null);
        setContent("");
        setLastSavedContent("");
        setMessage("");
      }

      await refreshStudents();

      setStudentAddMessage(`${student.name} 학생을 삭제했습니다.`);
    } catch (error: any) {
      setStudentAddMessage("학생 삭제 실패: " + error.message);
    }
  }

  async function updateStudentLevel(student: Student) {
    const newStudentLevel = editingLevels[student.id] || student.level || "";

    if (!newStudentLevel) {
      setStudentAddMessage("변경할 반을 선택해주세요.");
      return;
    }

    if (newStudentLevel === student.level) {
      setStudentAddMessage(
        `${student.name} 학생은 이미 ${newStudentLevel} 반입니다.`
      );
      return;
    }

    const ok = window.confirm(
      `${student.name} 학생의 반을 변경할까요?\n\n현재: ${
        student.level || "미지정"
      }\n변경: ${newStudentLevel}\n\n저장하면 노션 학생목록 DB에도 반영됩니다.`
    );

    if (!ok) return;

    try {
      setStudentAddMessage(`${student.name} 학생 반 수정 중...`);

      const res = await fetch("/api/students", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: student.id,
          level: newStudentLevel,
        }),
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        setStudentAddMessage(
          "반 수정 실패: " + (data.detail || data.error || "알 수 없는 오류")
        );
        return;
      }

      setStudents((prev) =>
        uniqueStudentList(
          prev.map((item) =>
            item.id === student.id ? { ...item, level: newStudentLevel } : item
          )
        )
      );

      if (selectedStudent?.id === student.id) {
        setSelectedStudent({
          ...selectedStudent,
          level: newStudentLevel,
        });
      }

      setSelectedLevel(newStudentLevel);

      await refreshStudents();

      setStudentAddMessage(
        `${student.name} 학생의 반을 ${newStudentLevel}로 수정했습니다.`
      );
    } catch (error: any) {
      setStudentAddMessage("반 수정 실패: " + error.message);
    }
  }

  async function copyPreviousMonth() {
    if (!canUseYear) { setMessage(yearWarning); return; }
    if (!selectedStudent) {
      setMessage("학생을 먼저 선택해주세요.");
      return;
    }

    const currentIndex = months.indexOf(selectedMonth);

    if (currentIndex <= 0) {
      setMessage("1월은 이전 달이 없습니다.");
      return;
    }

    const previousMonth = months[currentIndex - 1];

    try {
      const res = await fetch(
        `/api/report?studentName=${encodeURIComponent(
          selectedStudent.name
        )}&month=${encodeURIComponent(previousMonth)}&year=${selectedYear}&ts=${Date.now()}`,
        { cache: "no-store" }
      );

      const data = await parseJsonSafely(res);

      if (data.exists) {
        const copiedContent = data.content || "";
        setContent(copiedContent);
        saveLocalDraft(selectedStudent.name, selectedMonth, copiedContent);

        setMessage(
          `${previousMonth} 내용을 ${selectedMonth}에 복사했습니다. 저장하기를 누르면 반영됩니다.`
        );
      } else {
        setMessage(`${previousMonth}에 저장된 관찰일지가 없습니다.`);
      }
    } catch (error: any) {
      setMessage("지난달 복사 실패: " + error.message);
    }
  }

  function generateTemplate() {
    if (!canUseYear) { setMessage(yearWarning); return; }
    if (!selectedStudent) {
      setMessage("학생을 먼저 선택해주세요.");
      return;
    }

    const level = selectedStudent.level || "";

    const isLower =
      level.includes("GK001") ||
      level.includes("GK002") ||
      level.includes("GK003") ||
      level.includes("GK004") ||
      level.includes("GK005");

    let template = "";

    if (isLower) {
      template = `🧭 진도 적응도

- 

🎧 발음 및 읽기 학습

- 

🌱 수업 태도 전반

- 

📌 가정 연계 학습 안내

- 

👩‍👦 마무리 말씀

- `;
    } else {
      template = `📊 진도 및 학습 흐름

- 

📘 단어 및 과제 학습 현황

- 

✏ 문법 및 독해 이해도

- 

🌿 전반적인 수업 태도 및 보완점

- 

💌 마무리 말씀

- `;
    }

    setContent(template);
    saveLocalDraft(selectedStudent.name, selectedMonth, template);
    setMessage("관찰일지 양식을 불러왔습니다.");
  }

  async function generateAiDraft() {
    if (!canUseYear) { setMessage(yearWarning); return; }
    if (!selectedStudent) {
      setMessage("학생을 먼저 선택해주세요.");
      return;
    }

    setMessage("AI 초안 생성 중...");

    try {
      const res = await fetch("/api/ai-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          level: selectedStudent.level,
          grade: selectedStudent.grade,
          month: selectedMonth,
          year: selectedYear,
          currentContent: content,
        }),
      });

      const data = await parseJsonSafely(res);

      if (!res.ok) {
        setMessage(
          "AI 초안 생성 실패: " +
            (data.detail || data.error || "알 수 없는 오류")
        );
        return;
      }

      const draft = data.draft || "";
      setContent(draft);
      saveLocalDraft(selectedStudent.name, selectedMonth, draft);

      setMessage("AI 초안 생성 완료! 내용을 확인 후 수정하고 저장하세요.");
    } catch (error: any) {
      setMessage("AI 초안 생성 실패: " + error.message);
    }
  }

  async function copyReportText() {
    if (!selectedStudent) {
      setMessage("학생을 먼저 선택해주세요.");
      return;
    }

    if (!content.trim()) {
      setMessage("복사할 관찰일지가 없습니다.");
      return;
    }

    const textToCopy = `${selectedStudent.name} - ${selectedYear}년 ${selectedMonth} 관찰일지

${content}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setMessage("관찰일지가 복사되었습니다. 카카오 채팅방에 붙여넣기하세요.");
    } catch {
      setMessage("복사 실패: 브라우저에서 복사를 허용하지 않았습니다.");
    }
  }


  if (!authorized) {
    return (
      <main className="obs-app obs-auth">
        <ObservationStyles />
        <form className="obs-auth-card" onSubmit={(e) => {
          e.preventDefault();
          if (password === SITE_PASSWORD) setAuthorized(true);
          else alert("비밀번호가 틀렸습니다.");
        }}>
          <div className="obs-auth-logo">C</div>
          <div className="obs-eyebrow">CHILDU MOST ENGLISH</div>
          <h1>학생의 성장을<br/>기록하는 공간</h1>
          <p>모스트영어 · 월간 관찰일지 관리 시스템</p>
          <label className="obs-control">
            <span>관리자 비밀번호</span>
            <input className="obs-input" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="비밀번호 입력" />
          </label>
          <button type="submit" className="obs-btn obs-btn-primary" style={{width:"100%",marginTop:5,minHeight:48}}>관찰일지 관리 시작</button>
        </form>
      </main>
    );
  }

  return (
    <main className="obs-app">
      <ObservationStyles />
      <header className="obs-topbar">
        <div className="obs-top-inner">
          <div className="obs-brand">
            <span className="obs-monogram">C</span>
            <div>
              <div className="obs-brand-small">CHILDU MOST ENGLISH</div>
              <div className="obs-brand-title">학생 관찰일지</div>
            </div>
          </div>
          <button className="obs-logout" type="button" onClick={() => {
            if (!confirmMoveIfUnsaved()) return;
            setAuthorized(false);
            setPassword("");
            setSelectedStudent(null);
            setContent("");
          }}>로그아웃</button>
        </div>
      </header>

      <div className="obs-container">
        <section className="obs-hero">
          <div>
            <div className="obs-eyebrow">MONTHLY OBSERVATION REPORT</div>
            <h1>한 달의 성장, 한눈에.</h1>
            <p>학생별 학습 변화와 수업 관찰을 편안하게 기록하고 정리하세요.</p>
          </div>
          <div className="obs-hero-illustration" aria-hidden="true">
            <img className="obs-hero-note" src={STUDENT_ICON} alt="" />
            <span className="obs-stamp">MOST ENGLISH</span>
          </div>
        </section>

        <section className="obs-card">
          <div className="obs-section-head">
            <div>
              <h2>관찰일지 기준 기간</h2>
              <p className="obs-help">연도와 월을 선택해 기록을 관리합니다.</p>
            </div>
            <span className="obs-chip">{selectedYear}년 {selectedMonth}</span>
          </div>
          <div className="obs-toolbar">
            <label className="obs-control"><span>연도</span>
              <select value={selectedYear} onChange={(e) => changeYear(Number(e.target.value))}>
                {yearOptions.map((year) => <option key={year} value={year}>{year}년</option>)}
              </select>
            </label>
            <label className="obs-control"><span>월</span>
              <select value={selectedMonth} onChange={async (e) => {
                if (!confirmMoveIfUnsaved()) return;
                const next = e.target.value;
                setSelectedMonth(next);
                if (selectedStudent) await loadReport(selectedStudent.name, next);
              }}>
                {months.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </label>
            <span className="obs-help" style={{marginBottom:10}}>학생 선택 후 월별 기록을 불러올 수 있어요.</span>
          </div>
          {yearWarning && <div className="obs-alert"><strong>연도별 저장 연결 필요</strong><div>{yearWarning}</div></div>}
        </section>

        <section className="obs-statrow" aria-label="학생 현황">
          <div className="obs-stat"><div><small>전체 학생</small><b>{uniqueStudents.length}<small>명</small></b></div><span className="obs-stat-icon" aria-hidden="true">🧑🏻‍🎓</span></div>
          <div className="obs-stat mint"><div><small>선택 반 학생</small><b>{filteredStudents.length}<small>명</small></b></div><span className="obs-stat-icon" aria-hidden="true">📗</span></div>
          <div className="obs-stat pink"><div><small>선택 학생</small><b>{selectedStudent ? "1" : "0"}<small>명</small></b></div><span className="obs-stat-icon" aria-hidden="true">💌</span></div>
        </section>

        <section className="obs-workspace">
          <aside className="obs-pane obs-card">
            <div className="obs-pane-header"><h2>학생 목록</h2><span className="obs-chip">{filteredStudents.length}명</span></div>
            <div className="obs-chooser">
              <label className="obs-control"><span>반 선택</span>
                <select style={{width:"100%"}} value={selectedLevel} onChange={(e) => {
                  if (!confirmMoveIfUnsaved()) return;
                  setSelectedLevel(e.target.value);
                  setSelectedStudent(null);setContent("");setLastSavedContent("");setMessage("");
                }}>
                  {levels.map((level) => <option key={level} value={level}>{level}</option>)}
                </select>
              </label>
              <label className="obs-control"><span>학생 검색</span>
                <input className="obs-input" value={studentSearch} onChange={(e)=>setStudentSearch(e.target.value)} placeholder="이름 검색" />
              </label>
            </div>
            <div className="obs-list">
              {filteredStudents.length === 0 && <p className="obs-subtle">해당 조건의 학생이 없습니다.</p>}
              {filteredStudents.map((student) => (
                <div key={student.id || getStudentKey(student)}>
                  <button type="button" className={`obs-student ${selectedStudent?.id === student.id ? "active" : ""}`}
                    onClick={async () => {
                      if (!confirmMoveIfUnsaved()) return;
                      setSelectedStudent(student);
                      await loadReport(student.name, selectedMonth);
                    }}>
                    <span className="obs-student-main"><span className="obs-student-avatar" aria-hidden="true"><img src={STUDENT_ICON} alt="" /></span>
                      <span><strong>{student.name || "이름없음"}</strong><small>{student.level || "반 미지정"} · {student.grade || student.status || "학생"}</small></span></span>
                    <span className="obs-student-arrow">›</span>
                  </button>
                  {(deleteMode || editMode) && <div className="obs-student-admin">
                    {editMode && <><select value={editingLevels[student.id] || student.level || ""}
                      onChange={(e)=>setEditingLevels((prev)=>({...prev,[student.id]:e.target.value}))}>
                      {levelOptions.map((level)=><option key={level} value={level}>{level}</option>)}
                    </select><button className="obs-btn obs-btn-soft obs-mini" type="button" onClick={()=>updateStudentLevel(student)}>반 수정</button></>}
                    {deleteMode && <button className="obs-btn obs-btn-danger obs-mini" type="button" onClick={()=>deleteStudent(student)}>학생 삭제</button>}
                  </div>}
                </div>
              ))}
            </div>
            <div className="obs-divider" />
            <div className="obs-inline-actions">
              <button className="obs-btn obs-btn-outline obs-mini" type="button" onClick={()=>{setDeleteMode(p=>!p);setEditMode(false)}}>{deleteMode?"삭제 모드 종료":"삭제 모드"}</button>
              <button className="obs-btn obs-btn-outline obs-mini" type="button" onClick={()=>{setEditMode(p=>!p);setDeleteMode(false)}}>{editMode?"반 수정 종료":"반 수정"}</button>
              <button className="obs-btn obs-btn-outline obs-mini" type="button" onClick={refreshStudents}>목록 새로고침</button>
            </div>
            {studentAddMessage && <p className="obs-status" role="status">{studentAddMessage}</p>}
            <details className="obs-details">
              <summary>새 학생 추가</summary>
              <div className="obs-details-body">
                <label className="obs-control"><span>학생 이름</span><input className="obs-input" value={newName} onChange={(e)=>setNewName(e.target.value)} placeholder="학생 이름" /></label>
                <label className="obs-control"><span>학년</span><select value={newGrade} onChange={(e)=>setNewGrade(e.target.value)}>{gradeOptions.map((g)=><option key={g} value={g}>{g}</option>)}</select></label>
                <label className="obs-control"><span>반</span><select value={newLevel} onChange={(e)=>setNewLevel(e.target.value)}><option value="">반 선택</option>{levelOptions.map((l)=><option key={l} value={l}>{l}</option>)}</select></label>
                <label className="obs-control"><span>상태</span><select value={newStatus} onChange={(e)=>setNewStatus(e.target.value)}>{statusOptions.map((s)=><option key={s} value={s}>{s}</option>)}</select></label>
                <button className="obs-btn obs-btn-primary" type="button" onClick={addStudent}>학생 추가하기</button>
              </div>
            </details>
          </aside>

          <article className="obs-pane obs-card">
            <div className="obs-pane-header">
              <h2>월간 관찰일지 작성</h2>
              <span className="obs-chip">{selectedYear}년 {selectedMonth}</span>
            </div>
            {!selectedStudent ? (
              <div className="obs-placeholder">
                <span className="obs-placeholder-icon" aria-hidden="true">📝</span>
                <strong>학생을 선택해 주세요.</strong>
                <p>왼쪽 학생 목록에서 이름을 누르면<br/>기존 관찰일지를 불러올 수 있어요.</p>
              </div>
            ) : (
              <>
                <div className="obs-editor-head">
                  <div><div className="obs-eyebrow">MONTHLY REPORT</div><h3 className="obs-editor-name">{selectedStudent.name} 학생</h3>
                    <div className="obs-subtle">{selectedStudent.grade} · {selectedStudent.level}</div></div>
                  <span className="obs-chip">{selectedYear}년 {selectedMonth}</span>
                </div>
                <div className="obs-months">
                  {months.map((month)=><button type="button" key={month} className={`obs-month-btn ${selectedMonth===month?"active":""}`}
                    onClick={async ()=>{
                      if (!confirmMoveIfUnsaved())return;
                      setSelectedMonth(month);
                      await loadReport(selectedStudent.name,month);
                    }}>{month}</button>)}
                </div>
                <div className="obs-buttonbar">
                  <button className="obs-btn obs-btn-outline" type="button" disabled={loadingReport||savingReport||!canUseYear} onClick={copyPreviousMonth}>지난달 복사</button>
                  <button className="obs-btn obs-btn-outline" type="button" disabled={loadingReport||savingReport||!canUseYear} onClick={generateTemplate}>양식 자동 입력</button>
                  <button className="obs-btn obs-btn-pink" type="button" disabled={loadingReport||savingReport||!canUseYear} onClick={generateAiDraft}>AI 초안 생성</button>
                  <button className="obs-btn obs-btn-soft" type="button" disabled={loadingReport||savingReport} onClick={copyReportText}>관찰일지 복사</button>
                </div>
                <textarea className="obs-textarea" value={content} placeholder="수업에서 관찰한 학습 변화와 성장 과정을 기록해 주세요."
                  disabled={loadingReport||!canUseYear} onChange={(e)=>{
                    const value=e.target.value;setContent(value);
                    if(selectedStudent)saveLocalDraft(selectedStudent.name,selectedMonth,value);
                  }} />
                <div className="obs-editor-footer">
                  <div className="obs-subtle">{hasUnsavedContent()? <span className="obs-draft-note">● 저장되지 않은 변경 사항이 있습니다.</span> : "관찰일지는 노션에 연결된 서버로 저장됩니다."}</div>
                  <button type="button" className="obs-btn obs-btn-primary" disabled={savingReport||loadingReport||!canUseYear} onClick={saveReport}>
                    {savingReport?"저장 중...":"관찰일지 저장하기"}
                  </button>
                </div>
                {message && <p role="status" className={`obs-status ${message.includes("실패")||message.includes("필요") ? "warn" : "good"}`}>{message}</p>}
              </>
            )}
          </article>
        </section>

        <section className="obs-card obs-export">
          <div className="obs-section-head">
            <div><h2>월별 관찰일지 내보내기</h2><p className="obs-help">연도 · 월 · 반을 선택해 관찰일지 목록을 내보냅니다.</p></div>
            <span className="obs-chip">EXPORT</span>
          </div>
          <div className="obs-export-body">
            <label className="obs-control"><span>연도</span><select value={selectedYear} disabled><option>{selectedYear}</option></select></label>
            <label className="obs-control"><span>월</span><select value={exportMonth} onChange={(e)=>setExportMonth(e.target.value)}>{months.map((m)=><option key={m} value={m}>{m}</option>)}</select></label>
            <label className="obs-control"><span>반 선택</span><select value={exportLevel} onChange={(e)=>setExportLevel(e.target.value)}>{levels.map((l)=><option key={l} value={l}>{l}</option>)}</select></label>
            <button className="obs-btn obs-btn-primary" type="button" disabled={exportLoading||!canUseYear} onClick={exportMonthlyReports}>{exportLoading?"파일 만드는 중...":"월별 관찰일지 내보내기"}</button>
          </div>
          {exportMessage && <p className="obs-status" role="status">{exportMessage}</p>}
        </section>
        <footer className="obs-footer">CHILDU MOST ENGLISH · STUDENT OBSERVATION</footer>
      </div>
    </main>
  );
}

function ObservationStyles() {
  return <style jsx global>{`.obs-app { padding:0;margin:0; --navy:#243659;--navy2:#1b2c4e;--rose:#bd7891;--pink:#f7e0e6;--cream:#fcfaf7;--ink:#273249;--muted:#8390a2;--line:#e8e5e2;--shadow:0 5px 24px rgba(35,47,75,.035); color:var(--ink); background:var(--cream);min-height:100vh;font-family: "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", -apple-system,BlinkMacSystemFont,sans-serif;line-height:1.55;}
.obs-app *{box-sizing:border-box}.obs-app button,.obs-app input,.obs-app textarea,.obs-app select{font:inherit}.obs-app button{cursor:pointer;transition:filter .15s,transform .15s}.obs-app button:hover:not(:disabled){filter:brightness(.97)}.obs-app button:active:not(:disabled){transform:translateY(1px)}.obs-app button:disabled{opacity:.55;cursor:not-allowed}.obs-app :focus-visible{outline:3px solid #e5b0c3;outline-offset:2px}
.obs-topbar{background:#fff;border-bottom:1px solid #eee8e5;position:sticky;top:0;z-index:20}.obs-top-inner{max-width:1170px;margin:auto;padding:13px 22px;display:flex;justify-content:space-between;align-items:center;gap:10px}.obs-brand{display:flex;align-items:center;gap:11px}.obs-monogram{width:36px;height:36px;display:grid;place-items:center;border-radius:12px;color:#fff;background:var(--navy);font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:22px}.obs-brand-small{font-size:10px;color:#b9788e;letter-spacing:.11em;font-weight:850}.obs-brand-title{font-size:15px;font-weight:850;color:var(--navy);letter-spacing:-.045em}.obs-logout{border:1px solid #e9e4e0;background:#fff;border-radius:11px;padding:9px 14px;color:#64708a;font-size:12px;font-weight:700}
.obs-container{max-width:1170px;margin:0 auto;padding:29px 20px 70px}.obs-hero{display:flex;align-items:center;justify-content:space-between;gap:20px;border:1px solid #e8e4e1;background:#fff;border-radius:21px;padding:26px 30px;margin-bottom:18px;overflow:hidden;position:relative}.obs-eyebrow{color:#b9778c;font-size:11px;font-weight:850;letter-spacing:.13em}.obs-hero h1{font-size:clamp(24px,3.6vw,34px);line-height:1.32;letter-spacing:-.055em;margin:5px 0 9px;color:var(--navy)}.obs-hero p{font-size:13px;color:#818a9b;margin:0}.obs-hero-illustration{width:116px;height:116px;flex:0 0 auto;position:relative;background:radial-gradient(circle,#f9e6eb 1%,#fff 70%);border-radius:50%;display:grid;place-items:center}.obs-hero-note{width:100px;height:100px;object-fit:contain;filter:drop-shadow(0 4px 3px rgba(120,78,101,.1));transform:rotate(-8deg)}.obs-stamp{position:absolute;right:1px;top:6px;background:#f8e8ee;color:#bc748c;padding:5px 8px;border-radius:8px;font-size:10px;font-weight:800;transform:rotate(9deg)}
.obs-card{background:#fff;border:1px solid #e9e5e2;border-radius:20px;padding:22px;box-shadow:var(--shadow)}.obs-card h2{font-size:17px;letter-spacing:-.035em;color:var(--navy);margin:0}.obs-card p{margin:0}.obs-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:17px}.obs-help{color:var(--muted);font-size:12px}.obs-toolbar{display:flex;align-items:end;gap:10px;flex-wrap:wrap}.obs-toolbar .obs-control{flex:0 0 auto}.obs-control{display:grid;gap:6px}.obs-control>span{font-size:11px;font-weight:800;color:#68758b}.obs-control input,.obs-control select,.obs-input,.obs-select{height:42px;min-width:0;background:#fff;border:1px solid #e2e5eb;color:var(--navy);border-radius:10px;padding:0 12px;outline:0}.obs-control select{min-width:110px}.obs-input{width:100%}.obs-btn{border:1px solid transparent;border-radius:10px;min-height:40px;padding:10px 14px;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}.obs-btn-primary{background:var(--navy);color:#fff}.obs-btn-soft{background:#f1f3fa;color:var(--navy);border-color:#e2e7f1}.obs-btn-outline{background:#fff;color:#68738a;border-color:#e5e7ed}.obs-btn-pink{background:#fae7ed;color:#985b70;border-color:#f2d5df}.obs-btn-danger{background:#fff3f4;color:#b85969;border-color:#f4d8dc}.obs-alert{background:#fff5ed;border:1px solid #f3dac0;color:#985c2e;border-radius:12px;margin-top:14px;padding:12px 14px;font-size:12px;line-height:1.7}.obs-statrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 18px}.obs-stat{padding:18px 20px;border:1px solid #e7e9f0;border-radius:17px;background:#f4f6fb;display:flex;align-items:center;justify-content:space-between;gap:8px}.obs-stat.pink{background:#fdf2f5;border-color:#f7e2e8}.obs-stat.mint{background:#eff8f3;border-color:#e0eee5}.obs-stat b{display:block;font-size:25px;color:var(--navy);font-weight:850;line-height:1.4}.obs-stat small{color:#7b8598;font-size:11px;font-weight:700}.obs-stat-icon{font-size:24px;filter:saturate(.85)}
.obs-workspace{display:grid;grid-template-columns:325px minmax(0,1fr);align-items:start;gap:16px}.obs-pane{min-width:0}.obs-pane-header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:13px}.obs-chooser{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.obs-list{display:grid;gap:7px;max-height:520px;overflow:auto;padding-right:3px}.obs-student{border:1px solid #ece8e5;background:#fff;border-radius:12px;width:100%;padding:11px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left}.obs-student.active{background:#f6f8fe;border:1.5px solid #7182a4}.obs-student-main{display:flex;align-items:center;gap:9px;min-width:0}.obs-student-avatar img{width:29px;height:29px;object-fit:contain}.obs-student-avatar{width:32px;height:32px;border-radius:11px;flex:0 0 auto;background:#f9e5eb;display:grid;place-items:center;font-size:16px}.obs-student.active .obs-student-avatar{background:#dfe7f6}.obs-student strong{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.obs-student small{font-size:10px;color:#8992a2;display:block}.obs-student-arrow{font-size:16px;color:#b4bac7}.obs-inline-actions{display:flex;flex-wrap:wrap;gap:7px}.obs-mini{font-size:10px;padding:7px 10px;min-height:31px}.obs-subtle{font-size:12px;color:var(--muted);line-height:1.6}.obs-divider{height:1px;background:#eeeae7;margin:18px 0}.obs-details{border:1px solid #eee9e6;border-radius:12px;padding:0 12px;background:#fff;margin-top:10px}.obs-details>summary{padding:12px 0;font-size:12px;font-weight:800;color:var(--navy);cursor:pointer;list-style:none}.obs-details>summary::-webkit-details-marker{display:none}.obs-details>summary::after{content:'+';float:right;font-size:17px;color:#acb2be}.obs-details[open]>summary::after{content:'−'}.obs-details-body{border-top:1px solid #f0ece9;padding:14px 0;display:grid;gap:9px}.obs-student-admin{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-top:7px}.obs-student-admin select{font-size:11px;max-width:116px;padding:6px;border:1px solid #dde1e9;border-radius:8px}.obs-status{font-size:12px;color:#677894;margin-top:10px;white-space:pre-wrap}.obs-status.good{color:#318065}.obs-status.warn{color:#ad6379}
.obs-editor-head{display:flex;align-items:start;justify-content:space-between;gap:10px;margin-bottom:15px}.obs-editor-name{font-size:23px!important;letter-spacing:-.05em;color:var(--navy)!important;margin:1px 0 5px!important}.obs-chip{font-size:11px;display:inline-flex;align-items:center;padding:6px 10px;border:1px solid #e2e7f1;border-radius:999px;background:#f3f6fd;color:#52698b;font-weight:750;white-space:nowrap}.obs-months{display:flex;gap:6px;flex-wrap:wrap;margin:13px 0 18px}.obs-month-btn{padding:7px 10px;min-height:34px;border:1px solid #e2e5ea;border-radius:9px;background:#fff;color:#707d92;font-size:12px;font-weight:750;min-width:45px}.obs-month-btn.active{background:var(--navy);border-color:var(--navy);color:#fff}.obs-textarea{display:block;width:100%;min-height:420px;resize:vertical;background:#fff;border:1px solid #e1e5ed;border-radius:13px;padding:20px;line-height:1.9;font-size:13px;color:#30394b;outline:none}.obs-textarea:focus,.obs-input:focus,.obs-control select:focus{border-color:#a3afcc;box-shadow:0 0 0 3px #eef1fa}.obs-buttonbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.obs-editor-footer{margin-top:13px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}.obs-draft-note{font-size:11px;color:#bd8169}.obs-placeholder{padding:85px 20px;text-align:center;color:#7c8aa0;background:linear-gradient(165deg,#fff,#fff6f8);border:1px dashed #eddee5;border-radius:16px}.obs-placeholder-icon{font-size:50px;display:block;margin-bottom:15px}.obs-placeholder strong{font-size:18px;color:var(--navy)}.obs-placeholder p{font-size:12px;margin-top:8px}.obs-export{margin-top:16px}.obs-export-body{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap}.obs-footer{margin-top:24px;text-align:center;font-size:10px;color:#b5b4bc}
.obs-auth{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 15% 15%,#fff1f5 0%,transparent 35%),#fcfaf7}.obs-auth-card{max-width:390px;width:100%;padding:32px;border:1px solid #eae5e0;border-radius:23px;background:#fff;box-shadow:0 22px 60px rgba(45,49,69,.06)}.obs-auth-logo{width:48px;height:48px;border-radius:16px;background:var(--navy);color:#fff;display:grid;place-items:center;font-family:Georgia,serif;font-size:30px;font-style:italic;margin-bottom:20px}.obs-auth-card h1{font-size:26px;line-height:1.34;color:var(--navy);margin:9px 0}.obs-auth-card p{font-size:13px;color:#8791a0;margin:0 0 25px}.obs-auth-card .obs-input{height:49px;margin:8px 0 12px}
@media(max-width:850px){.obs-workspace{grid-template-columns:1fr}.obs-list{max-height:280px}.obs-stat{padding:14px}.obs-hero{padding:22px}.obs-container{padding:20px 14px 60px}}@media(max-width:480px){.obs-top-inner{padding:11px 14px}.obs-container{padding:14px 12px 45px}.obs-hero{padding:21px 17px;border-radius:18px}.obs-hero-illustration{width:75px;height:75px}.obs-hero-note{width:72px;height:72px}.obs-hero h1{font-size:24px}.obs-card{padding:16px;border-radius:17px}.obs-stat{padding:11px 12px}.obs-stat b{font-size:21px}.obs-stat-icon{font-size:19px}.obs-chooser{grid-template-columns:1fr}.obs-editor-name{font-size:21px!important}.obs-textarea{min-height:360px;padding:15px}.obs-stamp{display:none}}`}</style>;
}
