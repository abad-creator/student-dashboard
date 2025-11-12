
import React, { useState, useEffect } from 'react';
import type { Student } from './types';
import { DollarSignIcon } from './components/icons/DollarSignIcon';
import { UsersIcon } from './components/icons/UsersIcon';
import { PlusIcon } from './components/icons/PlusIcon';
import { TrashIcon } from './components/icons/TrashIcon';
import { CalculatorIcon } from './components/icons/CalculatorIcon';


const initialStudents: Student[] = [
  { id: 1, name: 'Alice Johnson', attendance: 8 },
  { id: 2, name: 'Bob Williams', attendance: 10 },
  { id: 3, name: 'Charlie Brown', attendance: 7 },
  { id: 4, name: 'Diana Miller', attendance: 9 },
];

const STUDENTS_STORAGE_KEY = 'student_manager_app_students';
const PRICE_STORAGE_KEY = 'student_manager_app_price';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const savedStudents = window.localStorage.getItem(STUDENTS_STORAGE_KEY);
      return savedStudents ? JSON.parse(savedStudents) : initialStudents;
    } catch (error) {
      console.error("Error loading students from localStorage:", error);
      return initialStudents;
    }
  });

  const [pricePerUnit, setPricePerUnit] = useState<number>(() => {
    try {
      const savedPrice = window.localStorage.getItem(PRICE_STORAGE_KEY);
      const price = savedPrice ? parseFloat(savedPrice) : 25;
      return isNaN(price) ? 25 : price;
    } catch (error) {
      console.error("Error loading price from localStorage:", error);
      return 25;
    }
  });

  const [grandTotal, setGrandTotal] = useState<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
      window.localStorage.setItem(PRICE_STORAGE_KEY, String(pricePerUnit));
    } catch (error) {
      console.error("Error saving data to localStorage:", error);
    }
  }, [students, pricePerUnit]);


  const handleUpdateStudent = (id: number, updatedStudent: Partial<Student>) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
    setGrandTotal(null); // Reset grand total when data changes
  };

  const handleAddStudent = () => {
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    setStudents([...students, { id: newId, name: 'New Student', attendance: 0 }]);
  };

  const handleRemoveStudent = (id: number) => {
    setStudents(students.filter(s => s.id !== id));
    setGrandTotal(null); // Reset grand total when a student is removed
  };


  const handleCalculateGrandTotal = () => {
    const total = students.reduce((sum, student) => {
      return sum + (student.attendance * pricePerUnit);
    }, 0);
    setGrandTotal(total);
  };
  
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPrice = Number(e.target.value);
    if (!isNaN(newPrice)) {
      setPricePerUnit(newPrice);
      setGrandTotal(null); // Reset grand total when price changes
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Student Payment Dashboard
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-slate-600">
            Manage student attendance and calculate payments with ease.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4">
                <div className="bg-cyan-100 p-3 rounded-full">
                    <DollarSignIcon className="h-6 w-6 text-cyan-700" />
                </div>
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-slate-500">
                        Price per Class/Hour
                    </label>
                    <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                            <span className="text-slate-500 sm:text-sm">$</span>
                        </div>
                        <input
                            type="number"
                            name="price"
                            id="price"
                            className="block w-full rounded-md border-slate-300 pl-7 pr-12 focus:border-cyan-500 focus:ring-cyan-500 sm:text-lg"
                            value={pricePerUnit}
                            onChange={handlePriceChange}
                            aria-describedby="price-currency"
                            min="0"
                        />
                         <div className="pointer-events-none absolute inset-y-0 right-0 pr-3 flex items-center">
                            <span className="text-slate-500 sm:text-sm" id="price-currency">USD</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
                <div className="flex items-center space-x-4">
                     <div className="bg-cyan-100 p-3 rounded-full">
                        <UsersIcon className="h-6 w-6 text-cyan-700" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Students</p>
                        <p className="text-2xl font-bold text-slate-900">{students.length}</p>
                    </div>
                </div>
                <button
                    onClick={handleAddStudent}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-colors"
                >
                    <PlusIcon className="h-5 w-5" />
                    Add Student
                </button>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium tracking-wider">Student Name</th>
                  <th scope="col" className="px-6 py-3 font-medium tracking-wider text-center">Classes / Hours Attended</th>
                  <th scope="col" className="px-6 py-3 font-medium tracking-wider text-right">Total Due</th>
                  <th scope="col" className="px-6 py-3 font-medium tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="bg-white border-b hover:bg-slate-50">
                    <td className="px-6 py-4">
                        <input
                            type="text"
                            value={student.name}
                            onChange={(e) => handleUpdateStudent(student.id, { name: e.target.value })}
                            className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-slate-900 font-medium"
                        />
                    </td>
                    <td className="px-6 py-4 text-center">
                        <input
                            type="number"
                            min="0"
                            value={student.attendance}
                            onChange={(e) => handleUpdateStudent(student.id, { attendance: parseInt(e.target.value, 10) || 0 })}
                            className="w-24 text-center bg-slate-100 border border-slate-300 rounded-md py-1 focus:ring-cyan-500 focus:border-cyan-500"
                        />
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-900">
                      ${(student.attendance * pricePerUnit).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => handleRemoveStudent(student.id)} 
                        className="text-red-500 hover:text-red-700 transition-colors"
                        aria-label={`Remove ${student.name}`}
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-end">
            <div className="bg-white p-6 rounded-xl shadow-md w-full sm:w-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                     <button
                        onClick={handleCalculateGrandTotal}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-colors"
                     >
                        <CalculatorIcon className="h-5 w-5" />
                        Calculate Grand Total
                    </button>
                    <div className="text-center sm:text-right">
                        <p className="text-sm font-medium text-slate-500">Grand Total</p>
                        <p className="text-3xl font-bold text-slate-900">
                           {grandTotal !== null ? `$${grandTotal.toFixed(2)}` : '$--.--'}
                        </p>
                    </div>
                </div>
            </div>
        </div>

      </main>
    </div>
  );
};

export default App;
