'use client';

import { usePortfolioStore } from '@/store/portfolioStore';
import { useState, useMemo } from 'react';
import Link from 'next/link';

type SortField = 'firstName' | 'lastName' | 'gpa' | 'university' | 'selectedMajor' | 'createdAt';
type SortDirection = 'asc' | 'desc';

export default function StudentListPage() {
  const { getAllPortfolios } = usePortfolioStore();
  const portfolios = getAllPortfolios();
  
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const sortedAndFilteredPortfolios = useMemo(() => {
    const filtered = portfolios.filter(
      (portfolio) =>
        portfolio.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.selectedMajor.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === 'createdAt') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [portfolios, sortField, sortDirection, searchTerm]);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (field !== sortField) {
      return '↕️';
    }
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
              รายชื่อผู้สมัคร TCAS69
            </h1>
            <p className="text-purple-200">หน้าสำหรับอาจารย์ดูรายชื่อผู้สมัคร</p>
          </div>

          {/* Search and Stats */}
          <div className="mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-black/30 px-4 py-2 rounded-lg border border-purple-400/20">
                <span className="text-pink-300 font-semibold">ผู้สมัครทั้งหมด: </span>
                <span className="text-white text-xl">{portfolios.length}</span>
              </div>
              <div className="bg-black/30 px-4 py-2 rounded-lg border border-purple-400/20">
                <span className="text-pink-300 font-semibold">ผลการค้นหา: </span>
                <span className="text-white text-xl">{sortedAndFilteredPortfolios.length}</span>
              </div>
            </div>
            
            <div className="w-full md:w-96">
              <input
                type="text"
                placeholder="ค้นหาด้วยชื่อ, มหาวิทยาลัย, หรือสาขา..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black/40 border-b border-purple-400/30">
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('firstName')}
                  >
                    ชื่อ {getSortIcon('firstName')}
                  </th>
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('lastName')}
                  >
                    นามสกุล {getSortIcon('lastName')}
                  </th>
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('gpa')}
                  >
                    GPA {getSortIcon('gpa')}
                  </th>
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('university')}
                  >
                    มหาวิทยาลัย {getSortIcon('university')}
                  </th>
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('selectedMajor')}
                  >
                    สาขา {getSortIcon('selectedMajor')}
                  </th>
                  <th 
                    className="text-left p-4 text-pink-300 font-semibold cursor-pointer hover:text-pink-200 transition-colors"
                    onClick={() => handleSort('createdAt')}
                  >
                    วันที่สมัคร {getSortIcon('createdAt')}
                  </th>
                  <th className="text-center p-4 text-pink-300 font-semibold">
                    การดำเนินการ
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedAndFilteredPortfolios.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center p-8 text-purple-300">
                      {portfolios.length === 0 ? 'ยังไม่มีผู้สมัคร' : 'ไม่พบผลการค้นหา'}
                    </td>
                  </tr>
                ) : (
                  sortedAndFilteredPortfolios.map((portfolio, index) => (
                    <tr 
                      key={portfolio.id} 
                      className={`border-b border-purple-400/20 hover:bg-black/20 transition-colors ${
                        index % 2 === 0 ? 'bg-black/10' : 'bg-transparent'
                      }`}
                    >
                      <td className="p-4 text-white">
                        <div className="flex items-center gap-3">
                          {portfolio.studentImage && (
                            <img 
                              src={portfolio.studentImage} 
                              alt={portfolio.firstName}
                              className="w-10 h-10 rounded-full object-cover border-2 border-pink-400/30"
                            />
                          )}
                          <span>{portfolio.firstName}</span>
                        </div>
                      </td>
                      <td className="p-4 text-white">{portfolio.lastName}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          portfolio.gpa >= 3.5 
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                            : portfolio.gpa >= 3.0 
                            ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}>
                          {portfolio.gpa.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-4 text-purple-200">{portfolio.university}</td>
                      <td className="p-4 text-purple-200">{portfolio.selectedMajor}</td>
                      <td className="p-4 text-purple-300 text-sm">
                        {formatDate(portfolio.createdAt)}
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          href={`/student/${portfolio.id}`}
                          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 focus:ring-2 focus:ring-pink-400/50"
                        >
                          ดูรายละเอียด
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {sortedAndFilteredPortfolios.length > 0 && (
            <div className="mt-6 text-center">
              <div className="bg-black/30 inline-block px-6 py-3 rounded-lg border border-purple-400/20">
                <p className="text-purple-200">
                  แสดง {sortedAndFilteredPortfolios.length} จาก {portfolios.length} รายการ
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}