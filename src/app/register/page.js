"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext"; 
import Link from "next/link";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css'; 
import { Check, X, ShieldAlert, Eye, EyeOff, Loader2 } from "lucide-react";

export default function RegisterPage() {
  let languageContext;
  try {
    languageContext = useLanguage();
  } catch (e) {
    languageContext = { language: 'ar' }; 
  }

  const { language } = languageContext;
  const [showPassword, setShowPassword] = useState(false);
  const isRtl = language === 'ar';

  const [formData, setFormData] = useState({
    companyName: "",
    employees: "",
    sector: "",
    email: ""
  });
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [strength, setStrength] = useState({ length: false, upper: false, number: false, symbol: false });
  const [isLoading, setIsLoading] = useState(false);
  
  // --- نظام التنبيهات (Toast) ---
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 4000);
  };

  // --- فلاتر الإدخال الصارمة لكل خانة (Strict Validation) ---
  const handleCompanyNameChange = (e) => {
    const val = e.target.value.replace(/[^a-zA-Z\u0600-\u06FF0-9\s]/g, '');
    setFormData({ ...formData, companyName: val });
  };

  const handleEmployeesChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, employees: val });
  };

  const handleSectorChange = (e) => {
    const val = e.target.value.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '');
    setFormData({ ...formData, sector: val });
  };

  const handleEmailChange = (e) => {
    const val = e.target.value.replace(/[^a-zA-Z0-9@._-]/g, '');
    setFormData({ ...formData, email: val });
  };

  useEffect(() => {
    setStrength({
      length: password.length >= 8,
      upper: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    });
  }, [password]);

  const isMatching = password === confirmPassword && confirmPassword !== "";
  const isFormValid = isMatching && Object.values(strength).every(Boolean) && formData.email.includes("@") && formData.companyName.length > 2;

  // --- دالة الفاتش (Backend Ready + Local Storage للتجربة) ---
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);

    const payload = {
      companyName: formData.companyName,
      employees: Number(formData.employees),
      sector: formData.sector,
      phone: phone,
      email: formData.email,
      password: password
    };

    try {
      // 1. حفظ البيانات مؤقتاً
      localStorage.setItem("ather_test_email", formData.email);
      localStorage.setItem("ather_test_password", password);

      // 2. إرسال البيانات للباك إند
      try {
        await fetch("https://api.ather.com/v1/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch(e) {
        console.log("Backend not fully linked yet, continuing with local test mode.");
      }

      // إشعار نجاح بدلاً من التوجيه المباشر
      showToast(isRtl ? "تم إنشاء الحساب بنجاح!" : "Account created successfully!", "success");
      
      setTimeout(() => {
        window.location.href = "/login?registered=true";
      }, 1500);
      
    } catch (error) {
      console.error("Error:", error);
      showToast(isRtl ? "حدث خطأ أثناء التسجيل" : "Registration error", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = "w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 text-black bg-white placeholder-gray-400 focus:bg-white focus:ring-4 focus:ring-[#10b981]/20 focus:border-[#10b981] outline-none transition-all duration-300 shadow-sm font-bold text-sm md:text-base";
  const focusAnimation = { scale: 1.01, borderColor: "#10b981" };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4 md:px-6 font-cairo overflow-x-hidden relative" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* مكون التنبيه (Toast) */}
      <AnimatePresence>
        {toast.show && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className={`fixed top-10 left-1/2 z-[100] px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 font-bold text-white text-sm md:text-base w-[90%] max-w-sm justify-center ${toast.type === "error" ? "bg-rose-500 shadow-rose-500/20" : "bg-[#10b981] shadow-emerald-500/20"}`}
          >
            {toast.type === "error" ? <ShieldAlert size={24} /> : <Check size={24} />}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => window.history.back()}
        className={`absolute top-4 md:top-8 ${isRtl ? 'left-4 md:left-12' : 'right-4 md:right-12'} flex items-center gap-2 text-gray-400 hover:text-[#10b981] transition-all font-bold group z-50`}
      >
        <span className="text-xs md:text-sm">{isRtl ? 'السابق' : 'Back'}</span>
        <span className={`group-hover:${isRtl ? '-translate-x-1' : 'translate-x-1'} transition-transform`}>
          {isRtl ? '←' : '→'}
        </span>
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[500px] bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-green-900/10 border border-white my-8 relative z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-900 mb-2">
            {isRtl ? 'إنشاء حساب جديد' : 'Create New Account'}
          </h1>
          <p className="text-gray-400 text-sm font-medium">
            {isRtl ? 'سجل بيانات شركتك وابدأ رحلة الاستدامة الآن' : 'Register your company and start sustainability now'}
          </p>
        </div>

        <form className="space-y-8" onSubmit={handleRegister}>
          <div className="space-y-5">
            <h2 className="text-center font-black text-gray-800 text-lg tracking-tight">
              {isRtl ? 'معلومات الشركة' : 'Company Information'}
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'اسم الشركة' : 'Company Name'}</label>
              <motion.input 
                whileFocus={focusAnimation} 
                type="text" 
                value={formData.companyName}
                onChange={handleCompanyNameChange}
                placeholder={isRtl ? 'ادخل اسم شركتك' : 'Enter company name'} 
                className={inputStyle} 
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'عدد الموظفين' : 'Employees'}</label>
                <motion.input 
                  whileFocus={focusAnimation} 
                  type="text" 
                  value={formData.employees}
                  onChange={handleEmployeesChange}
                  placeholder="0" 
                  className={inputStyle} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'مجال العمل' : 'Sector'}</label>
                <motion.input 
                  whileFocus={focusAnimation} 
                  type="text" 
                  value={formData.sector}
                  onChange={handleSectorChange}
                  placeholder={isRtl ? 'مثال: تصنيع' : 'Ex: Industry'} 
                  className={inputStyle} 
                />
              </div>
            </div>

             <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'رقم الهاتف الدولي' : 'International Phone'}</label>
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="phone-container-custom group"
                dir="ltr"
              >
                <PhoneInput
                  placeholder={isRtl ? 'رقم الهاتف' : 'Phone number'}
                  value={phone}
                  onChange={setPhone}
                  defaultCountry="EG"
                  className={inputStyle + " flex items-center group-hover:border-[#10b981]"}
                />
              </motion.div>
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-gray-50">
            <h2 className="text-center font-black text-gray-800 text-lg pt-2">
              {isRtl ? 'بيانات الاعتماد' : 'Credentials'}
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'البريد الإلكتروني للعمل' : 'Work Email'}</label>
              <motion.input 
                whileFocus={focusAnimation} 
                type="email" 
                value={formData.email}
                onChange={handleEmailChange}
                placeholder="name@company.com" 
                className={inputStyle} 
                required
              />
            </div>

            <div className="space-y-2 relative">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'كلمة المرور' : 'Password'}</label>
              <div className="relative">
                <motion.input 
                  whileFocus={focusAnimation} 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********" 
                  className={inputStyle} 
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className={`absolute top-1/2 -translate-y-1/2 text-gray-400 ${isRtl ? 'left-4' : 'right-4'}`}
                >
                  {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                </button>
              </div>
            </div>

            <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
              <div className="flex justify-between items-center mb-3 px-1">
                <span className={`text-[10px] font-bold uppercase ${Object.values(strength).filter(Boolean).length > 2 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {isRtl ? (Object.values(strength).filter(Boolean).length > 2 ? 'القوة: جيدة' : 'القوة: ضعيفة') : (Object.values(strength).filter(Boolean).length > 2 ? 'Strength: Good' : 'Strength: Weak')}
                </span>
                <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(Object.values(strength).filter(Boolean).length / 4) * 100}%` }}
                    className={`h-full ${Object.values(strength).filter(Boolean).length > 2 ? 'bg-[#10b981]' : 'bg-rose-500'}`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-[10px] font-bold text-gray-400">
                <div className={`flex items-center gap-1 ${strength.upper ? 'text-emerald-600' : ''}`}>{strength.upper ? '✅' : '❌'} {isRtl ? 'حرف كبير' : 'Uppercase'}</div>
                <div className={`flex items-center gap-1 ${strength.length ? 'text-emerald-600' : ''}`}>{strength.length ? '✅' : '❌'} {isRtl ? '8 أحرف' : '8 Chars'}</div>
                <div className={`flex items-center gap-1 ${strength.symbol ? 'text-emerald-600' : ''}`}>{strength.symbol ? '✅' : '❌'} {isRtl ? 'رمز خاص' : 'One symbol'}</div>
                <div className={`flex items-center gap-1 ${strength.number ? 'text-emerald-600' : ''}`}>{strength.number ? '✅' : '❌'} {isRtl ? 'رقم واحد' : 'One number'}</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 mx-1">{isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password'}</label>
              <motion.input 
                whileFocus={focusAnimation} 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="********" 
                className={`${inputStyle} ${confirmPassword !== "" && (isMatching ? "border-emerald-500 bg-emerald-50/10" : "border-rose-400 bg-rose-50/10")}`} 
                required
              />
              {confirmPassword !== "" && !isMatching && (
                <p className="text-[10px] text-rose-500 font-bold px-2 flex items-center gap-1">
                  <ShieldAlert size={12}/> {isRtl ? 'كلمات المرور غير متطابقة' : 'Passwords do not match'}
                </p>
              )}
            </div>
          </div>

          <div className="pt-7 space-y-6"> 
            <div className="flex items-start gap-2 px-1">
              <input 
                type="checkbox" 
                required 
                className="mt-1 w-4 h-4 rounded border-gray-300 text-[#10b981] accent-[#10b981] cursor-pointer" 
              />
              <p className="text-[11px] text-gray-500 font-medium leading-tight">
                {isRtl ? (
                  <>أوافق على <Link href="/Privacy" className="text-[#10b981] font-bold hover:underline transition-all">سياسة الخصوصية</Link> و <Link href="/Terms" className="text-[#10b981] font-bold hover:underline transition-all">شروط الخدمة</Link></>
                ) : (
                  <>I agree to <Link href="/Privacy" className="text-[#10b981] font-bold hover:underline transition-all">Privacy Policy</Link> & <Link href="/Terms" className="text-[#10b981] font-bold hover:underline transition-all">Terms of Service</Link></>
                )}
              </p>
            </div> 

            <div className="mt-10">
              <motion.button 
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={!isFormValid || isLoading}
                className={`w-full py-4 rounded-xl font-black text-lg shadow-lg transition-all mb-4 flex items-center justify-center gap-2
                  ${isFormValid && !isLoading ? 'bg-[#10b981] text-white shadow-green-100 hover:bg-[#0da371]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                {isLoading ? <Loader2 className="animate-spin" /> : (isRtl ? 'إنشاء حساب' : 'Create Account')}
              </motion.button>
            </div>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-gray-50 pt-6">
          <Link href="/login" className="text-sm text-[#10b981] font-bold hover:underline">
            {isRtl ? 'لديك حساب بالفعل؟ تسجيل الدخول' : 'Already have an account? Login'}
          </Link>
        </div>
      </motion.div>

      <style jsx global>{`
        .phone-container-custom .PhoneInputInput {
          border: none !important;
          outline: none !important;
          background: transparent !important;
          font-weight: bold;
          font-family: 'Cairo', sans-serif;
        }
        .phone-container-custom .PhoneInputCountry {
          border-right: 2px solid #f3f4f6;
          padding-right: 10px;
          margin-right: 10px;
        }
        .phone-container-custom:hover .PhoneInputCountryIcon {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
      `}</style>
    </div>
  );
}
