import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      {/* Speech bubble */}
      <path
        d="M4 8C4 5.79086 5.79086 4 8 4H32C34.2091 4 36 5.79086 36 8V26C36 28.2091 34.2091 30 32 30H22L14 36V30H8C5.79086 30 4 28.2091 4 26V8Z"
        fill="currentColor"
        className="text-indigo-600"
      />
      {/* Heart inside */}
      <path
        d="M20 22.5C20 22.5 12 17.5 12 13C12 10.7909 13.7909 9 16 9C17.3 9 18.4 9.65 19.15 10.65C19.6 11.2 20.4 11.2 20.85 10.65C21.6 9.65 22.7 9 24 9C26.2091 9 28 10.7909 28 13C28 17.5 20 22.5 20 22.5Z"
        fill="white"
      />
    </svg>
  );
}
