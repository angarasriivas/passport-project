// import React from 'react';

// const Input = React.forwardRef(({ label, error, className = '', ...props }, ref) => {
//   return (
//     <div className={`flex flex-col gap-1.5 ${className}`}>
//       {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
//       <input
//         ref={ref}
//         className={`px-3 py-2 bg-white border shadow-sm rounded-lg focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-500 transition-shadow ${
//           error 
//             ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
//             : 'border-slate-300 focus:border-brand-500 focus:ring-brand-200'
//         }`}
//         {...props}
//       />
//       {error && <span className="text-sm text-red-500">{error}</span>}
//     </div>
//   );
// });

// Input.displayName = 'Input';

// export default Input;
import React from 'react';

const Input = React.forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <input
        ref={ref}
        className={`px-3 py-2 bg-white border shadow-sm rounded-lg focus:outline-none focus:ring-2 ${
          error 
            ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
            : 'border-slate-300 focus:border-brand-500 focus:ring-brand-200'
        }`}
        {...props}
      />
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;