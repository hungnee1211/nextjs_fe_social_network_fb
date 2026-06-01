"use client"

import { useState } from "react"
import Link from "next/link"
import axios from "axios" 
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { User, AtSign, Mail, Lock, Loader2, AlertCircle } from "lucide-react"
import { motion, Variants } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [focusedInput, setFocusedInput] = useState<string | null>(null)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await axios.post(
        "http://localhost:3001/auth/register", 
        formData
      )
      
      console.log("Đăng ký thành công:", response.data)
      toast.success("Đăng ký tài khoản thành công!")
      router.push("/login")
    } catch (err: any) {
      const errMsg = err.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại"
      setError(errMsg)
      toast.error(errMsg)
    } finally {
      setLoading(false)
    }
  }

  // Khai báo cấu hình Animation Variants chuẩn TypeScript
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 }
    }
  }

  const itemVariants: Variants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 120, damping: 18 }
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-between items-center p-6 bg-slate-50/60 dark:bg-slate-950 font-sans selection:bg-blue-500/30 relative overflow-hidden">
      

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[20%] right-[15%] w-[450px] h-[450px] rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="absolute -bottom-[25%] left-[15%] w-[450px] h-[450px] rounded-full bg-indigo-400/10 blur-[100px]" />
      </div>

      
      {/* Thẻ Card nội dung chính */}
      <main className="w-full max-w-[440px] mx-auto my-auto z-10 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Card className="w-full border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none bg-white dark:bg-slate-900 overflow-hidden">
            <CardHeader className="space-y-1.5 text-center sm:text-left pb-5">
              <motion.div variants={itemVariants}>
                <CardTitle className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Tạo tài khoản mới
                </CardTitle>
              </motion.div>
              <motion.div variants={itemVariants}>
                <CardDescription className="text-slate-400 dark:text-slate-500 font-medium">
                  Điền đầy đủ thông tin bên dưới để kết nối cùng thế giới mới.
                </CardDescription>
              </motion.div>
            </CardHeader>
            
            <CardContent className="pb-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Thông báo lỗi động kèm Animation mượt */}
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="p-3 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-100 dark:border-red-900/30 flex items-center gap-2 font-medium"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {/* Hàng: Họ và Tên */}
                <div className="grid grid-cols-2 gap-3.5">
                  <motion.div variants={itemVariants} className="space-y-1.5">
                    <Label htmlFor="firstName" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">Họ</Label>
                    <div className="relative">
                      <Input
                        id="firstName"
                        name="firstName"
                        required
                        placeholder="Nguyễn"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="h-11.5 focus-visible:ring-2 focus-visible:ring-blue-500/10 focus-visible:border-blue-500 border-slate-200 dark:border-slate-800 shadow-none rounded-xl bg-slate-50/40 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 transition-all duration-200 text-sm"
                      />
                    </div>
                  </motion.div>
                  <motion.div variants={itemVariants} className="space-y-1.5">
                    <Label htmlFor="lastName" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">Tên</Label>
                    <div className="relative">
                      <Input
                        id="lastName"
                        name="lastName"
                        required
                        placeholder="An"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="h-11.5 focus-visible:ring-2 focus-visible:ring-blue-500/10 focus-visible:border-blue-500 border-slate-200 dark:border-slate-800 shadow-none rounded-xl bg-slate-50/40 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 transition-all duration-200 text-sm"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Ô nhập: Username */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <Label htmlFor="username" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">Username</Label>
                  <div className="relative group">
                    <AtSign className={`absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors duration-200 ${focusedInput === 'username' ? 'text-blue-500' : 'text-slate-400'}`} />
                    <Input
                      id="username"
                      name="username"
                      required
                      placeholder="annguyen99"
                      value={formData.username}
                      onChange={handleChange}
                      onFocus={() => setFocusedInput('username')}
                      onBlur={() => setFocusedInput(null)}
                      className="pl-10.5 h-11.5 focus-visible:ring-2 focus-visible:ring-blue-500/10 focus-visible:border-blue-500 border-slate-200 dark:border-slate-800 shadow-none rounded-xl placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-slate-50/40 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-950 transition-all duration-200 text-sm"
                    />
                  </div>
                </motion.div>

                {/* Ô nhập: Email */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <Label htmlFor="email" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">Email</Label>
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

                {/* Ô nhập: Mật khẩu */}
                <motion.div variants={itemVariants} className="space-y-1.5">
                  <Label htmlFor="password" className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 pl-0.5">Mật khẩu</Label>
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

                {/* Nút hành động Submit */}
                <motion.div variants={itemVariants} className="pt-2">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-full shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Đang khởi tạo tài khoản...</span>
                      </>
                    ) : (
                      <span>Đăng ký tài khoản</span>
                    )}
                  </Button>
                </motion.div>
              </form>
            </CardContent>

            {/* Chân trang Điều hướng quay lại */}
            <CardFooter className="flex items-center justify-center gap-1.5 border-t border-slate-100 dark:border-slate-800/80 p-5 bg-slate-50/40 dark:bg-slate-950/40 rounded-b-2xl">
              <span className="text-xs sm:text-sm text-slate-400 font-medium">Đã có tài khoản?</span>
              <Link
                href="/login"
                className="text-xs sm:text-sm font-bold text-blue-500 hover:text-blue-600 underline-offset-4 hover:underline transition-colors"
              >
                Đăng nhập ngay
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </main>

      {/* Footer bản quyền */}
      <footer className="w-full py-2 text-center z-10">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-slate-400 dark:text-slate-600 font-medium"
        >
          &copy; {new Date().getFullYear()} Trải nghiệm kết nối tối giản mới.
        </motion.p>
      </footer>

    </div>
  )
}