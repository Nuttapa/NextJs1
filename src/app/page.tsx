'use client';

import Link from 'next/link';
import { usePortfolioStore } from '@/store/portfolioStore';
import { useState, useEffect } from 'react';

export default function Home() {
  const { getAllPortfolios } = usePortfolioStore();
  const portfolios = getAllPortfolios();
  const [mounted, setMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const stats = {
    totalApplicants: portfolios.length,
    avgGPA: portfolios.length > 0 ? (portfolios.reduce((sum, p) => sum + p.gpa, 0) / portfolios.length).toFixed(2) : '0.00',
    topUniversities: [...new Set(portfolios.map(p => p.university))].length
  };

  const slides = [
    {
      title: "Advanced Portfolio System",
      subtitle: "Next Generation Application Platform",
      gradient: "from-pink-500 via-purple-500 to-indigo-600"
    },
    {
      title: "TCAS69 Admission Portal",
      subtitle: "Seamless University Application Experience", 
      gradient: "from-purple-600 via-pink-500 to-rose-500"
    },
    {
      title: "Future-Ready Education",
      subtitle: "Transforming Academic Excellence",
      gradient: "from-indigo-500 via-purple-600 to-pink-500"
    }
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 flex items-center justify-center">
        <div className="decade-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Hero Illustration */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-500">
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
                {/* Floating particles around the image */}
                <div className="absolute top-0 left-0 w-4 h-4 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                <div className="absolute top-4 right-2 w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute bottom-2 left-4 w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
                <div className="absolute bottom-4 right-0 w-3 h-3 bg-pink-300 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
              </div>
            </div>

            {/* Dynamic Title Carousel */}
            <div className="h-32 overflow-hidden mb-6">
              <div 
                className="transition-transform duration-1000 ease-in-out"
                style={{ transform: `translateY(-${currentSlide * 128}px)` }}
              >
                {slides.map((slide, index) => (
                  <div key={index} className="h-32 flex flex-col justify-center">
                    <h1 className={`cute-title text-4xl md:text-6xl font-bold bg-gradient-to-r ${slide.gradient} bg-clip-text text-transparent mb-2`}>
                      {slide.title}
                    </h1>
                    <p className="cute-text text-lg md:text-xl text-purple-200">
                      {slide.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="cute-body text-xl md:text-2xl text-purple-200 mb-8 max-w-3xl mx-auto">
              ระบบสมัครเข้าเรียนด้วย Portfolio สำหรับปีการศึกษา 2569
              <br />
              <span className="text-lg text-purple-300">Advanced University Application Platform</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/portfolio"
                className="cute-button group relative bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 transform hover:scale-105 focus:ring-4 focus:ring-pink-400/50 overflow-hidden"
              >
                <span className="relative z-10">สมัครเลย!</span>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </Link>
              <Link
                href="/students"
                className="cute-button group relative bg-black/30 backdrop-blur-sm border-2 border-purple-400/30 hover:border-purple-400/60 hover:bg-black/40 text-purple-200 hover:text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-500 transform hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">ดูรายชื่อผู้สมัคร</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </Link>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-pink-500 w-8' 
                      : 'bg-purple-300/50 hover:bg-purple-300/80'
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 text-center hover:bg-black/30 transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative">
                <div className="text-5xl font-bold text-pink-400 mb-2 group-hover:scale-110 transition-transform duration-300">{stats.totalApplicants}</div>
                <div className="absolute inset-0 bg-pink-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-purple-200 font-medium cute-text">ผู้สมัครทั้งหมด</div>
              <div className="mt-4 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
            <div className="group bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 text-center hover:bg-black/30 transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative">
                <div className="text-5xl font-bold text-purple-400 mb-2 group-hover:scale-110 transition-transform duration-300">{stats.avgGPA}</div>
                <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-purple-200 font-medium cute-text">GPA เฉลี่ย</div>
              <div className="mt-4 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
            <div className="group bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 text-center hover:bg-black/30 transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative">
                <div className="text-5xl font-bold text-indigo-400 mb-2 group-hover:scale-110 transition-transform duration-300">{stats.topUniversities}</div>
                <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-purple-200 font-medium cute-text">มหาวิทยาลัยที่เลือก</div>
              <div className="mt-4 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Features Section */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header with Decorative Elements */}
          <div className="text-center mb-16 relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
              <div className="flex space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl rotate-12 opacity-20 animate-pulse"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl -rotate-12 opacity-30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-lg rotate-45 opacity-25 animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
            <h2 className="cute-title text-4xl font-bold text-white relative z-10">
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                คุณสมบัติของระบบ
              </span>
            </h2>
            {/* Decorative underline */}
            <div className="flex justify-center mt-4">
              <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center hover:border-pink-400/50 transition-all duration-500 transform hover:-translate-y-4 hover:rotate-2">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="cute-text text-xl font-semibold text-white mb-3 group-hover:text-pink-300 transition-colors duration-300">แบบฟอร์มครบถ้วน</h3>
                <p className="cute-body text-purple-200 text-sm group-hover:text-purple-100 transition-colors duration-300">กรอกข้อมูลส่วนตัว การศึกษา และความสามารถ</p>
              </div>
            </div>
            <div className="group relative bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center hover:border-pink-400/50 transition-all duration-500 transform hover:-translate-y-4 hover:-rotate-2">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="cute-text text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">อัปโหลดรูปภาพ</h3>
                <p className="cute-body text-purple-200 text-sm group-hover:text-purple-100 transition-colors duration-300">แนบรูปกิจกรรม รางวัล และผลงาน</p>
              </div>
            </div>
            <div className="group relative bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center hover:border-pink-400/50 transition-all duration-500 transform hover:-translate-y-4 hover:rotate-2">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="cute-text text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors duration-300">ตรวจสอบข้อมูล</h3>
                <p className="cute-body text-purple-200 text-sm group-hover:text-purple-100 transition-colors duration-300">ระบบตรวจสอบความถูกต้องแบบเรียลไทม์</p>
              </div>
            </div>
            <div className="group relative bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 text-center hover:border-pink-400/50 transition-all duration-500 transform hover:-translate-y-4 hover:-rotate-2">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="cute-text text-xl font-semibold text-white mb-3 group-hover:text-pink-300 transition-colors duration-300">จัดการข้อมูล</h3>
                <p className="cute-body text-purple-200 text-sm group-hover:text-purple-100 transition-colors duration-300">อาจารย์สามารถดูและจัดเรียงข้อมูลได้</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Footer */}
      <footer className="relative z-10 bg-black/40 backdrop-blur-sm border-t border-purple-500/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-purple-200 text-lg mb-2">
              © 2025 TCAS69 Portfolio System | Powered by Next.js & React
            </p>
            <p className="text-purple-300">
              Advanced University Application Platform
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
