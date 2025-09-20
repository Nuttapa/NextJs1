'use client';

import { usePortfolioStore } from '@/store/portfolioStore';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PortfolioData } from '@/store/portfolioStore';

export default function StudentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getPortfolioById } = usePortfolioStore();
  const [student, setStudent] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentId = params.id as string;
    if (studentId) {
      const studentData = getPortfolioById(studentId);
      setStudent(studentData || null);
    }
    setLoading(false);
  }, [params.id, getPortfolioById]);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">กำลังโหลด...</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 flex items-center justify-center">
        <div className="bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-4">ไม่พบข้อมูลนักเรียน</h1>
          <p className="text-purple-200 mb-6">ไม่พบข้อมูลนักเรียนที่คุณต้องการ</p>
          <button
            onClick={() => router.push('/students')}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
          >
            กลับไปรายชื่อ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
              รายละเอียดผู้สมัคร
            </h1>
            <p className="text-purple-200">ข้อมูลเต็มของผู้สมัคร TCAS69</p>
          </div>

          {/* Back Button */}
          <div className="mb-6">
            <button
              onClick={() => router.push('/students')}
              className="bg-black/30 hover:bg-black/40 text-purple-200 px-4 py-2 rounded-lg border border-purple-400/30 transition-all duration-300"
            >
              ← กลับไปรายชื่อ
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Basic Info and Photo */}
            <div className="lg:col-span-1 space-y-6">
              {/* Student Photo */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20 text-center">
                {student.studentImage ? (
                  <img
                    src={student.studentImage}
                    alt={`${student.firstName} ${student.lastName}`}
                    className="w-48 h-48 rounded-full object-cover mx-auto border-4 border-pink-400/30 shadow-lg"
                  />
                ) : (
                  <div className="w-48 h-48 rounded-full bg-purple-500/20 mx-auto flex items-center justify-center border-4 border-pink-400/30">
                    <span className="text-purple-300 text-6xl">👤</span>
                  </div>
                )}
                <h2 className="text-2xl font-bold text-white mt-4">
                  {student.firstName} {student.lastName}
                </h2>
                <p className="text-purple-200">ผู้สมัคร TCAS69</p>
              </div>

              {/* Quick Stats */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
                <h3 className="text-xl font-semibold text-pink-300 mb-4">ข้อมูลสำคัญ</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-purple-200">GPA:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      student.gpa >= 3.5 
                        ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                        : student.gpa >= 3.0 
                        ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                        : 'bg-red-500/20 text-red-300 border border-red-500/30'
                    }`}>
                      {student.gpa.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-200">โรงเรียน:</span>
                    <span className="text-white text-right">{student.school}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-200">วันที่สมัคร:</span>
                    <span className="text-white text-right text-sm">{formatDate(student.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Detailed Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
                <h3 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลส่วนตัว</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">ชื่อ</label>
                    <p className="text-white">{student.firstName}</p>
                  </div>
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">นามสกุล</label>
                    <p className="text-white">{student.lastName}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-purple-200 text-sm font-medium mb-1">ที่อยู่</label>
                    <p className="text-white">{student.address}</p>
                  </div>
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">หมายเลขโทรศัพท์</label>
                    <p className="text-white">{student.phoneNumber}</p>
                  </div>
                </div>
              </div>

              {/* Education Information */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
                <h3 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลการศึกษา</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">โรงเรียน</label>
                    <p className="text-white">{student.school}</p>
                  </div>
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">GPA</label>
                    <p className="text-white text-xl font-bold">{student.gpa.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Application Information */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
                <h3 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลการสมัคร</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">มหาวิทยาลัย</label>
                    <p className="text-white">{student.university}</p>
                  </div>
                  <div>
                    <label className="block text-purple-200 text-sm font-medium mb-1">สาขาที่เลือก</label>
                    <p className="text-white">{student.selectedMajor}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-purple-200 text-sm font-medium mb-1">ความสามารถพิเศษ</label>
                  <p className="text-white bg-black/20 p-3 rounded-lg">{student.specialAbilities}</p>
                </div>
                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-1">เหตุผลในการสมัครเข้าเรียน</label>
                  <p className="text-white bg-black/20 p-3 rounded-lg">{student.applicationReason}</p>
                </div>
              </div>

              {/* Portfolio Images */}
              <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
                <h3 className="text-2xl font-semibold text-pink-300 mb-4">รูปภาพ Portfolio</h3>
                
                {/* Activity Images */}
                {student.activityImages && student.activityImages.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-lg font-medium text-purple-200 mb-3">รูปภาพกิจกรรม</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {student.activityImages.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`Activity ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-purple-400/30 hover:scale-105 transition-transform cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Award Images */}
                {student.awardImages && student.awardImages.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-lg font-medium text-purple-200 mb-3">รูปภาพรางวัล</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {student.awardImages.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`Award ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-purple-400/30 hover:scale-105 transition-transform cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Portfolio Images */}
                {student.portfolioImages && student.portfolioImages.length > 0 && (
                  <div>
                    <h4 className="text-lg font-medium text-purple-200 mb-3">รูปภาพผลงาน</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {student.portfolioImages.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`Portfolio ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-purple-400/30 hover:scale-105 transition-transform cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {(!student.activityImages?.length && !student.awardImages?.length && !student.portfolioImages?.length) && (
                  <p className="text-purple-300 text-center py-8">ไม่มีรูปภาพ Portfolio</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}