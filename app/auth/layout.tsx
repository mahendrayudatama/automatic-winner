"use client"
import { ThemeProvider, useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { Button } from "@/components/ui/button"
import { Session } from "inspector"

const AuthLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {

  const { resolvedTheme, setTheme } = useTheme()
  return (
    
    <div className="grid">
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
        className="absolute mt-4 mr-4 justify-self-end ">
        <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>
      <div className="flex items-center justify-center h-screen">
        {children}
      </div>
    </div>
    
  );
}

export default AuthLayout;