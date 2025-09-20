'use client';

import { usePortfolioStore } from '@/store/portfolioStore';

export default function SampleDataPage() {
  const { addPortfolio, getAllPortfolios } = usePortfolioStore();
  const portfolios = getAllPortfolios();

  const addSampleData = () => {
    const samples = [
      {
        firstName: 'สมชาย', lastName: 'ใจดี',
        address: '123 ถนนรามคำแหง กรุงเทพฯ',
        phoneNumber: '0812345678', school: 'โรงเรียนเตรียมอุดมศึกษา', gpa: 3.75,
        specialAbilities: 'เก่งคณิตศาสตร์และฟิสิกส์',
        applicationReason: 'ต้องการเรียนวิทยาการคอมพิวเตอร์',
        selectedMajor: 'วิทยาการคอมพิวเตอร์', university: 'จุฬาลงกรณ์มหาวิทยาลัย'
      },
      {
        firstName: 'สุดา', lastName: 'เรียนดี', 
        address: '456 ถนนพหลโยธิน กรุงเทพฯ',
        phoneNumber: '0898765432', school: 'โรงเรียนกรุงเทพคริสเตียน', gpa: 3.95,
        specialAbilities: 'เก่งภาษาอังกฤษและญี่ปุ่น',
        applicationReason: 'สนใจเป็นล่ามและนักแปล',
        selectedMajor: 'ภาษาอังกฤษ', university: 'มหาวิทยาลัยธรรมศาสตร์'
      }
    ];

    samples.forEach(student => addPortfolio(student));
    alert('เพิ่มข้อมูลตัวอย่างเรียบร้อยแล้ว!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-2xl text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
            จัดการข้อมูลตัวอย่าง
          </h1>
          
          <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20 mb-6">
            <div className="text-white text-2xl font-bold">
              จำนวนผู้สมัครทั้งหมด: <span className="text-pink-400">{portfolios.length}</span> คน
            </div>
          </div>

          <button
            onClick={addSampleData}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            เพิ่มข้อมูลตัวอย่าง (2 คน)
          </button>
        </div>
      </div>
    </div>
  );
}