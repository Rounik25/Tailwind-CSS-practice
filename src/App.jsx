import { useState } from "react"

function App() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  return (
    <div className={`${theme} min-h-screen bg-slate-100 dark:bg-slate-900 dark:text-slate-100 text-slate-900`} >
      <div className="flex items-center justify-between bg-slate-100 dark:bg-background dark:text-slate-100 text-slate-900 p-5">
        <div className="font-bold">Logo</div>

        {/* Desktop nav */}
        <div className="hidden sm:flex gap-3 ">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl cursor-pointer"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>

        <button
          className="text-xl cursor-pointer sm:hidden"
          onClick={() => setOpen(!open)}
        >
          {'>>'}
        </button>


      </div>

      {/* Mobile nav */}
      {open && (
        <div className="flex flex-col gap-3 bg-slate-100 text-slate-900 dark:bg-background dark:text-slate-100 items-center justify-between p-5 sm:hidden">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl cursor-pointer sm:hidden"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 p-5 gap-5 text-center dark:bg-slate-900 dark:text-slate-100 font-semibold text-2xl sm:text-sm ">
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature One</div>
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature Two</div>
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature Three</div>
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature Four</div>
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature Five</div>
        <div className="bg-slate-400 p-5 rounded-xl hover:bg-slate-500">Feature Six</div>
      </div>
    </div>
  )
}

export default App
