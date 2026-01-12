// import React, { useState } from "react";
// import "./NavToggle.css"; // Create a CSS file or use global styles

// const NavToggle = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

//   return (
//     <>
//       {/* Hamburger icon */}
//       <div className="nav-toggle" onClick={toggleSidebar}>
//         <i className="uil uil-bars"></i>
//       </div>

//       {/* Sidebar */}
//       <aside className={`sidebar ${sidebarOpen ? "show-sidebar" : ""}`}>
//         <nav className="nav">
//           <div className="nav-logo">
//             <a href="#" className="nav-logo-text">M</a>
//           </div>

//           <div className="nav-menu">
//             <ul className="nav-list">
//               <li className="nav-item">
//                 <a href="#home" className="nav-link">Home</a>
//               </li>
//               <li className="nav-item">
//                 <a href="#about" className="nav-link">About</a>
//               </li>
//               <li className="nav-item">
//                 <a href="#skills" className="nav-link">Skills</a>
//               </li>
//               <li className="nav-item">
//                 <a href="#work" className="nav-link">Work</a>
//               </li>
//               <li className="nav-item">
//                 <a href="#services" className="nav-link">Services</a>
//               </li>
//               <li className="nav-item">
//                 <a href="#contact" className="nav-link">Contact</a>
//               </li>
//             </ul>
//           </div>

//           <div className="btn-share">
//             <i className="uil uil-share-alt social-share"></i>
//           </div>

//           <div className="nav-close" onClick={toggleSidebar}>
//             <i className="uil uil-times"></i>
//           </div>
//         </nav>
//       </aside>
//     </>
//   );
// };

// export default NavToggle;
