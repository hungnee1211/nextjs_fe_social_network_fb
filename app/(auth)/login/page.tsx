"use client"

import { useState } from "react"
import Link from "next/link"
import axios from "axios"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Mail, Lock, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [loading, setLoading] = useState(false)
  const [focusedInput, setFocusedInput] = useState<string | null>(null)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post(
        "http://localhost:3001/auth/login",
        formData,
        { withCredentials: true }
      )

      console.log("Đăng nhập thành công:", response.data)
      toast.success("Chào mừng bạn quay trở lại!")
      router.replace("/")
    } catch (err: any) {
      const errMsg = err.response?.data?.message || "Sai email hoặc mật khẩu"
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 120, damping: 18 }
    }
  } as const

  return (
    <div className="min-h-screen w-full flex flex-col justify-between items-center p-6 bg-slate-50/60 dark:bg-slate-950 font-sans selection:bg-blue-500/30 relative overflow-hidden">
      
      {/* Khối decor nền mờ nhẹ nhàng ở phía sau phía xa */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[30%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="absolute -bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-400/10 blur-[90px]" />
      </div>

      {/* Header tối giản chứa Logo */}
      <header className="w-full max-w-md mx-auto pt-6 flex justify-center z-10">
       
      </header>

      {/* Form Card chính nằm giữa màn hình */}
      <main className="w-full max-w-[420px] mx-auto my-auto z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-8 sm:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-7"
        >
          {/* Tiêu đề */}
          <motion.div variants={itemVariants} className="space-y-1.5 text-center sm:text-left">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Đăng nhập vào Twister
            </h1>
            <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">
              Chào mừng bạn trở lại với cộng đồng của mình.
            </p>
          </motion.div>

          {/* Form nhập liệu */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div variants={itemVariants} className="space-y-1.5">
              <Label htmlFor="email" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">
                Địa chỉ Email
              </Label>
              <div className="relative group">
                <Mail className={`absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors duration-200 ${focusedInput === 'email' ? 'text-blue-500' : 'text-slate-400'}`} />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  className="pl-10.5 h-11.5 focus-visible:ring-2 focus-visible:ring-blue-500/10 focus-visible:border-blue-500 border-slate-200 dark:border-slate-800 shadow-none rounded-xl placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-slate-50/40 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 transition-all duration-200 text-sm"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-1.5">
              <div className="flex items-center justify-between pl-0.5">
                <Label htmlFor="password" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Mật khẩu
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-bold text-blue-500 hover:text-blue-600 transition-colors underline-offset-4 hover:underline"
                >
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="relative group">
                <Lock className={`absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors duration-200 ${focusedInput === 'password' ? 'text-blue-500' : 'text-slate-400'}`} />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                  className="pl-10.5 h-11.5 focus-visible:ring-2 focus-visible:ring-blue-500/10 focus-visible:border-blue-500 border-slate-200 dark:border-slate-800 shadow-none rounded-xl placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-slate-50/40 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 transition-all duration-200 text-sm"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Đang xử lý...</span>
                  </>
                ) : (
                  <span>Đăng nhập</span>
                )}
              </Button>
            </motion.div>
          </form>

  
          <motion.div variants={itemVariants} className="relative flex py-1 items-center text-[11px] text-slate-300 dark:text-slate-800 uppercase font-bold tracking-widest">
            <div className="flex-grow border-t border-slate-100 dark:border-slate-800/80"></div>
            <span className="flex-shrink mx-4 text-slate-400 dark:text-slate-500 select-none">Hoặc</span>
            <div className="flex-grow border-t border-slate-100 dark:border-slate-800/80"></div>
          </motion.div>

          {/* Nút Tạo tài khoản */}
          <motion.div variants={itemVariants}>
            <Link href="/register" className="block">
              <Button
                type="button"
                variant="outline"
                className="w-full h-11.5 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-bold rounded-full transition-all duration-200"
              >
                Tạo tài khoản mới
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer bản quyền */}
      <footer className="w-full py-4 text-center z-10">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-slate-400 dark:text-slate-600 font-medium"
        >
          &copy; {new Date().getFullYear()}  Trải nghiệm kết nối tối giản mới.
        </motion.p>
      </footer>

    </div>
  )
}