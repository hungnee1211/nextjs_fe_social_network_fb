import LeftSidebar from '@/components/page/left-sidebar'
import MainFeed from '@/components/page/main-feed'
import NavBar from '@/components/page/nav-bar'
import { UserProvider } from '@/contexts/userContext'
import React from 'react'

const HomePage = () => {
  return (

    <UserProvider>
    <div className="min-h-screen bg-[#F0F2F5] text-black antialiased">
      {/* 1. Thanh điều hướng trên cùng cố định */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <NavBar />
      </div>

      <div className="flex pt-14 w-full min-h-[calc(100vh-56px)]">
        
        <div className="hidden xl:block w-[360px] flex-shrink-0">
          <LeftSidebar />
        </div>

        <main className="flex-1 flex justify-center px-4 md:px-8 py-4">
          <MainFeed />
        </main>

        <div className="hidden lg:block w-[360px] flex-shrink-0" />

      </div>
    </div>
    </UserProvider>
  )
}

export default HomePage