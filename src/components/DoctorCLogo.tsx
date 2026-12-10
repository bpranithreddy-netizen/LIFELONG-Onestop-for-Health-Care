interface DoctorCLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function DoctorCLogo({ size = 'md' }: DoctorCLogoProps) {
  const iconSizeClass =
    size === 'lg' ? 'w-12 h-12' : size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSizeClass =
    size === 'lg'
      ? 'text-2xl'
      : size === 'sm'
      ? 'text-lg'
      : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div
        className={`${iconSizeClass} rounded-2xl bg-gradient-to-br from-teal-700 to-sky-600 flex items-center justify-center shadow-sm shadow-teal-900/10`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
        >
          <path
            d="M18 27.5C18 27.5 9.5 22.1 9.5 15.2C9.5 11.9 12.1 9.5 15.1 9.5C16.8 9.5 17.6 10.4 18 11.1C18.4 10.4 19.2 9.5 20.9 9.5C23.9 9.5 26.5 11.9 26.5 15.2C26.5 22.1 18 27.5 18 27.5Z"
            stroke="white"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M13 17.5H15.5L17 14.8L19 20.2L20.5 17.5H23"
            stroke="#BAE6FD"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className={`${textSizeClass} font-bold tracking-tight text-slate-900 whitespace-nowrap`}
      >
        LIFE<span className="text-teal-700">LONG</span>
      </span>
    </div>
  );
}
