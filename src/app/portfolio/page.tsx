'use client';

import { useForm } from 'react-hook-form';
import { usePortfolioStore } from '@/store/portfolioStore';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface PortfolioFormData {
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  school: string;
  gpa: number;
  specialAbilities: string;
  applicationReason: string;
  selectedMajor: string;
  university: string;
}

export default function PortfolioForm() {
  const { addPortfolio } = usePortfolioStore();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [studentImage, setStudentImage] = useState<string>('');
  const [activityImages, setActivityImages] = useState<string[]>([]);
  const [awardImages, setAwardImages] = useState<string[]>([]);
  const [portfolioImages, setPortfolioImages] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PortfolioFormData>();

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    setImage: (image: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMultipleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    setImages: (images: string[]) => void,
    currentImages: string[]
  ) => {
    const files = event.target.files;
    if (files) {
      const newImages: string[] = [];
      let processedFiles = 0;

      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          processedFiles++;
          if (processedFiles === files.length) {
            setImages([...currentImages, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const onSubmit = async (data: PortfolioFormData) => {
    setIsSubmitting(true);
    try {
      addPortfolio({
        ...data,
        studentImage,
        activityImages,
        awardImages,
        portfolioImages,
      });
      
      alert('สมัครสำเร็จ! ข้อมูลของคุณถูกบันทึกแล้ว');
      reset();
      setStudentImage('');
      setActivityImages([]);
      setAwardImages([]);
      setPortfolioImages([]);
      router.push('/');
    } catch (error) {
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-black/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
              TCAS69 Portfolio Application
            </h1>
            <p className="text-purple-200">แบบฟอร์มสมัครเข้าเรียนด้วย Portfolio</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information Section */}
            <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
              <h2 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลส่วนตัว</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    ชื่อ *
                  </label>
                  <input
                    type="text"
                    {...register('firstName', { 
                      required: 'กรุณากรอกชื่อ',
                      minLength: { value: 2, message: 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร' }
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="กรอกชื่อ"
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    นามสกุล *
                  </label>
                  <input
                    type="text"
                    {...register('lastName', { 
                      required: 'กรุณากรอกนามสกุล',
                      minLength: { value: 2, message: 'นามสกุลต้องมีอย่างน้อย 2 ตัวอักษร' }
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="กรอกนามสกุล"
                  />
                  {errors.lastName && (
                    <p className="text-red-400 text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-purple-200 text-sm font-medium mb-2">
                  ที่อยู่ *
                </label>
                <textarea
                  {...register('address', { 
                    required: 'กรุณากรอกที่อยู่',
                    minLength: { value: 10, message: 'ที่อยู่ต้องมีอย่างน้อย 10 ตัวอักษร' }
                  })}
                  rows={3}
                  className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                  placeholder="กรอกที่อยู่ของคุณ"
                />
                {errors.address && (
                  <p className="text-red-400 text-sm mt-1">{errors.address.message}</p>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-purple-200 text-sm font-medium mb-2">
                  หมายเลขโทรศัพท์ *
                </label>
                <input
                  type="tel"
                  {...register('phoneNumber', { 
                    required: 'กรุณากรอกหมายเลขโทรศัพท์',
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: 'หมายเลขโทรศัพท์ต้องเป็นตัวเลข 10 หลัก'
                    }
                  })}
                  className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                  placeholder="0812345678"
                />
                {errors.phoneNumber && (
                  <p className="text-red-400 text-sm mt-1">{errors.phoneNumber.message}</p>
                )}
              </div>
            </div>

            {/* Education Information Section */}
            <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
              <h2 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลการศึกษา</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    โรงเรียน *
                  </label>
                  <input
                    type="text"
                    {...register('school', { 
                      required: 'กรุณากรอกชื่อโรงเรียน'
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="กรอกชื่อโรงเรียน"
                  />
                  {errors.school && (
                    <p className="text-red-400 text-sm mt-1">{errors.school.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    GPA *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('gpa', { 
                      required: 'กรุณากรอก GPA',
                      min: { value: 0, message: 'GPA ต้องมากกว่าหรือเท่ากับ 0' },
                      max: { value: 4, message: 'GPA ต้องไม่เกิน 4.00' }
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="3.50"
                  />
                  {errors.gpa && (
                    <p className="text-red-400 text-sm mt-1">{errors.gpa.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Application Information Section */}
            <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
              <h2 className="text-2xl font-semibold text-pink-300 mb-4">ข้อมูลการสมัคร</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    สาขาที่เลือก *
                  </label>
                  <input
                    type="text"
                    {...register('selectedMajor', { 
                      required: 'กรุณากรอกสาขาที่เลือก'
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="เช่น วิทยาการคอมพิวเตอร์"
                  />
                  {errors.selectedMajor && (
                    <p className="text-red-400 text-sm mt-1">{errors.selectedMajor.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    มหาวิทยาลัย *
                  </label>
                  <input
                    type="text"
                    {...register('university', { 
                      required: 'กรุณากรอกชื่อมหาวิทยาลัย'
                    })}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                    placeholder="กรอกชื่อมหาวิทยาลัย"
                  />
                  {errors.university && (
                    <p className="text-red-400 text-sm mt-1">{errors.university.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-purple-200 text-sm font-medium mb-2">
                  ความสามารถพิเศษ *
                </label>
                <textarea
                  {...register('specialAbilities', { 
                    required: 'กรุณากรอกความสามารถพิเศษ',
                    minLength: { value: 20, message: 'ความสามารถพิเศษต้องมีอย่างน้อย 20 ตัวอักษร' }
                  })}
                  rows={3}
                  className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                  placeholder="อธิบายความสามารถพิเศษของคุณ"
                />
                {errors.specialAbilities && (
                  <p className="text-red-400 text-sm mt-1">{errors.specialAbilities.message}</p>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-purple-200 text-sm font-medium mb-2">
                  เหตุผลในการสมัครเข้าเรียน *
                </label>
                <textarea
                  {...register('applicationReason', { 
                    required: 'กรุณากรอกเหตุผลในการสมัครเข้าเรียน',
                    minLength: { value: 50, message: 'เหตุผลในการสมัครต้องมีอย่างน้อย 50 ตัวอักษร' }
                  })}
                  rows={4}
                  className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white placeholder-purple-300/60 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                  placeholder="อธิบายเหตุผลที่คุณต้องการสมัครเข้าเรียนในสาขานี้"
                />
                {errors.applicationReason && (
                  <p className="text-red-400 text-sm mt-1">{errors.applicationReason.message}</p>
                )}
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="bg-black/30 rounded-xl p-6 border border-purple-400/20">
              <h2 className="text-2xl font-semibold text-pink-300 mb-4">รูปภาพ Portfolio</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    รูปภาพนักเรียน
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setStudentImage)}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-pink-500 file:text-white"
                  />
                  {studentImage && (
                    <img src={studentImage} alt="Student" className="mt-2 w-32 h-32 object-cover rounded-lg" />
                  )}
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    รูปภาพกิจกรรม
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleMultipleImageUpload(e, setActivityImages, activityImages)}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-pink-500 file:text-white"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {activityImages.map((img, index) => (
                      <img key={index} src={img} alt={`Activity ${index + 1}`} className="w-20 h-20 object-cover rounded-lg" />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    รูปภาพรางวัล
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleMultipleImageUpload(e, setAwardImages, awardImages)}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-pink-500 file:text-white"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {awardImages.map((img, index) => (
                      <img key={index} src={img} alt={`Award ${index + 1}`} className="w-20 h-20 object-cover rounded-lg" />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-purple-200 text-sm font-medium mb-2">
                    รูปภาพผลงาน
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleMultipleImageUpload(e, setPortfolioImages, portfolioImages)}
                    className="w-full px-4 py-2 bg-black/40 border border-purple-400/30 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-pink-500 file:text-white"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {portfolioImages.map((img, index) => (
                      <img key={index} src={img} alt={`Portfolio ${index + 1}`} className="w-20 h-20 object-cover rounded-lg" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 focus:ring-4 focus:ring-pink-400/50"
              >
                {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ส่งใบสมัคร'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}