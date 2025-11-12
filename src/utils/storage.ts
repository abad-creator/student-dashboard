// src/utils/storage.ts
export type Student = {
  id: string;
  name: string;
  phone?: string;
  classHours?: number;
  fee?: number;
  attendance?: number;
};

const STORAGE_KEY = "students_data_v1";

export function loadStudents(): Student[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Student[]) : [];
  } catch (err) {
    console.error("loadStudents error:", err);
    return [];
  }
}

export function saveStudents(students: Student[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (err) {
    console.error("saveStudents error:", err);
  }
}

export function clearStudents() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("clearStudents error:", err);
  }
}