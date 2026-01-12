// import React, { useState } from "react";
// import "./PortfolioPopup.css"; // Optional for styling

// const PortfolioPopup = ({ portfolioItems }) => {
//   const [activeItem, setActiveItem] = useState(null);

//   const openPopup = (item) => setActiveItem(item);
//   const closePopup = () => setActiveItem(null);

//   return (
//     <>
//       {/* Portfolio Grid */}
//       <div className="work-container container grid">
//         {portfolioItems.map((item, index) => (
//           <div key={index} className={`work-card mix ${item.category}`}>
//             <img src={item.img} alt={item.title} className="work-img" />
//             <h3 className="work-title">{item.title}</h3>
//             <span className="work-button" onClick={() => openPopup(item)}>
//               Demo <i className="uil uil-arrow-right work-button-icon"></i>
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Popup */}
//       {activeItem && (
//         <div className="portfolio-popup">
//           <div className="portfolio-popup-inner">
//             <div className="portfolio-popup-content grid">
//               <span className="portfolio-popup-close" onClick={closePopup}>
//                 <i className="uil uil-times"></i>
//               </span>

//               <div className="pp-thumbnail">
//                 <img
//                   src={activeItem.img}
//                   alt={activeItem.title}
//                   className="portfolio-popup-img"
//                 />
//               </div>

//               <div className="portfolio-popup-info">
//                 <div className="portfolio-popup-subtitle">
//                   Featured - <span>{activeItem.category}</span>
//                 </div>

//                 <div className="portfolio-popup-body">
//                   <h3 className="details-title">{activeItem.title}</h3>
//                   <p className="details-description">{activeItem.description}</p>

//                   <ul className="details-info">
//                     <li>
//                       Created - <span>{activeItem.created}</span>
//                     </li>
//                     <li>
//                       Technologies - <span>{activeItem.technologies}</span>
//                     </li>
//                     <li>
//                       Role - <span>{activeItem.role}</span>
//                     </li>
//                     <li>
//                       View - <span><a href={activeItem.view}>www.domain.com</a></span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default PortfolioPopup;
