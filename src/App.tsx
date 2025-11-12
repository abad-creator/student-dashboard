// src/App.tsx
import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { loadStudents, saveStudents, clearStudents, Student } from "./utils/storage";

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const saved = loadStudents();
    setStudents(saved);
  }, []);

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  function addStudent() {
    if (!name.trim()) return;
    const newStudent: Student = {
      id: uuidv4(),
      name: name.trim(),
      phone: phone.trim(),
      classHours: 0,
      fee: 0,
      attendance: 0,
    };
    setStudents(prev => [newStudent, ...prev]);
    setName("");
    setPhone("");
  }

  function removeStudent(id: string) {
    setStudents(prev => prev.filter(s => s.id !== id));
  }

  function updateStudent(id: string, changes: Partial<Student>) {
    setStudents(prev => prev.map(s => (s.id === id ? { ...s, ...changes } : s)));
  }

  function exportJSON() {
    const data = JSON.stringify(students, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJSON(file: File | null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Student[];
        setStudents(parsed);
      } catch {
        alert("ملف غير صالح");
      }
    };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!confirm("هل تود حذف كل البيانات محليًا؟")) return;
    clearStudents();
    setStudents([]);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>لوحة الطلاب (محلي)</h2>

      <div style={{ marginBottom: 12 }}>
        <input placeholder="الاسم" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="التليفون" value={phone} onChange={e => setPhone(e.target.value)} style={{ marginLeft: 8 }} />
        <button onClick={addStudent} style={{ marginLeft: 8 }}>أضف</button>
      </div>

      <div style={{ marginBottom: 12 }}>
        <button onClick={exportJSON}>تحميل نسخة احتياطية</button>

        <label style={{ marginLeft: 12 }}>
          استيراد JSON:
          <input type="file" accept=".json" onChange={e => importJSON(e.target.files?.[0] ?? null)} />
        </label>

        <button onClick={resetAll} style={{ marginLeft: 12, color: "red" }}>حذف الكل</button>
      </div>

      <ul>
        {students.map(s => (
          <li key={s.id} style={{ marginBottom: 10 }}>
            <div><b>{s.name}</b> — {s.phone} — حضور: {s.attendance}</div>
            <div style={{ marginTop: 6 }}>
              <button onClick={() => updateStudent(s.id, { attendance: (s.attendance ?? 0) + 1 })}>+ حضور</button>
              <button onClick={() => updateStudent(s.id, { attendance: Math.max(0, (s.attendance ?? 0) - 1) })} style={{ marginLeft: 6 }}>- حضور</button>
              <button onClick={() => removeStudent(s.id)} style={{ marginLeft: 12, color: "red" }}>حذف</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
