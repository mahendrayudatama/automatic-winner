import { Poppins } from "next/font/google"
import { cn } from "@/lib/utils";


const font = Poppins({
  subsets: ["latin"],
  weight: ["600"]
})

interface HeaderProps {
  label: string
  desc: string | undefined,
  size?: boolean
}

export const Header = ({
  label,
  desc,
  size
}: HeaderProps) => {
  return (
    <div className="flex flex-col items-center justify-center w-full mb-3 gap-y-2">
      {size ? <h1 className={cn("text-3xl font-semibold text-center", font)}>{label}</h1> : <h1 className={cn("text-2xl font-semibold text-center")}>{label}</h1>}
      {/* <h2 className={cn("text-3xl font-semibold text-center")}>
        {label}
      </h2> */}
      <p className={cn("text-sm text-gray-500 gap-y-3 text-center")}>
        {desc}
      </p>
    </div>
  );
}

