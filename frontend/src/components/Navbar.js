// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FileText, LogOut, User } from 'lucide-react';

// const Navbar = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem('token');

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/');
//   };

//   return (
//     <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <Link to={token ? "/dashboard" : "/"} className="flex items-center gap-2">
//             <FileText className="text-brand-600 w-6 h-6" />
//             <span className="font-semibold text-lg tracking-tight text-slate-900">Passport Portal</span>
//           </Link>
          
//           <div className="flex items-center gap-4">
//             {token ? (
//               <>
//                 <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
//                   Dashboard
//                 </Link>
//                 <button 
//                   onClick={handleLogout}
//                   className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
//                 <User className="w-4 h-4" /> 
//                 Welcome
//               </span>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b">
      <div className="flex justify-between items-center h-16 px-4">
        <Link to={token ? "/dashboard" : "/"}>Passport Portal</Link>
        
        {token ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <span>Welcome</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;