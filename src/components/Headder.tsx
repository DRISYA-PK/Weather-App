// import { useTheme } from '@/content/ThemeProvider'
// import { Moon, Sun } from 'lucide-react'
// import React from 'react'
// import { Link } from 'react-router-dom'

// const Headder = () => {
//   const {theme,setTheme}=useTheme()
//   const isDark=theme==='dark'?true:false;
//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-2">
//       <div className='container mx-auto flex h-16 items-center justify-between px-4'>
//       <Link to={"/"}>
//       <img src={isDark?"/logo.png":"/logo2.png"} alt='logo' className='h-14'></img>
//       </Link>
   
//     <div>
//     <div onClick={()=>isDark?setTheme('light'):setTheme('dark')}
//       className={`flex items-center cursor-pointer transition-transform
//         ${isDark?"rotate-180":"rotate-0"}
//         `}>
//       {isDark?(<Sun className='h-6 w-6 text-yellow-500 rotate-0 transition-all'/>):
//       (<Moon className='h-6 w-6 text-yellow-500 rotate-0 transition-all'/>)}
//     </div>
//     </div>
//     </div>
//     </header>
//   )
// }

// export default Headder



import { Link } from "react-router-dom";
import { CitySearch } from "./city-search";
import { ThemeToggle } from "./theme-tooggle";

import { useTheme } from '@/content/ThemeProvider'

export function Header() {
  const { theme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-2">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to={"/"}>
          <img
            src={theme === "dark" ? "/logo.png" : "/logo2.png"}
            alt="Klimate logo"
            className="h-14"
          />
        </Link>

        <div className="flex gap-4">
          <CitySearch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}