// import SectionShell from "./SectionShell";

// export default function Home({ currentPage, transition, changePage }) {
//   return (
//     <SectionShell
//       id="home"
//       className="home-page"
//       currentPage={currentPage}
//       transition={transition}
//     >
//       <div className="home-container">
//         <div className="home-content">
//           <span className="home-label"><span className="eyebrow-line" /> HELLO, I'M SAURABH</span>
//           <h1>
//             Full Stack
//             <span>Developer.</span>
//           </h1>
//           <p className="home-description">
//             MERN Stack Developer with 4+ years of experience building
//             scalable, production-ready web and mobile applications using
//             React.js, React Native, Node.js, Express.js and modern backend
//             technologies.
//           </p>
//           <div className="home-buttons">
//             <button className="primary-button" onClick={() => changePage("projects")}>
//               VIEW PROJECTS <span aria-hidden="true">↗</span>
//             </button>
//             <button className="secondary-button" onClick={() => changePage("contact")}>
//               CONTACT ME <span aria-hidden="true">→</span>
//             </button>
//           </div>
//           <div className="home-meta">
//             <span><i /> React · Node · MongoDB</span>
//             <span>Web & Mobile</span>
//           </div>
//         </div>

//         <div className="home-image-wrapper" aria-label="Developer profile illustration">
//           <div className="orbit orbit-one" />
//           <div className="orbit orbit-two" />
//           <div className="floating-tag tag-react"><span>◈</span> React</div>
//           <div className="floating-tag tag-node"><span>⌘</span> Node.js</div>
//           <div className="home-image">
//             <div className="portrait-glow" />
//             <div className="portrait-head" />
//             <div className="portrait-neck" />
//             <div className="portrait-body"><span>ST</span></div>
//             <div className="portrait-caption">
//               <strong>SAURABH TYAGI</strong>
//               <span>FULL STACK DEVELOPER</span>
//             </div>
//           </div>
//           <div className="image-index">01 <span>/ 07</span></div>
//         </div>
//       </div>
//       <div className="home-bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
//     </SectionShell>
//   );
// }


import SectionShell from "./SectionShell";
import MyImage from "../assets/pic.png"

export default function Home({ currentPage, transition, changePage }) {
  return (
    <SectionShell
      id="home"
      className="home-page"
      currentPage={currentPage}
      transition={transition}
    >
      <div className="home-container">
        <div className="home-content">
          <span className="home-label">
            <span className="eyebrow-line" /> HELLO, I'M SAURABH
          </span>

          <h1>
            Full Stack
            <span>Developer.</span>
          </h1>

          <p className="home-description">
            MERN Stack Developer with 4+ years of experience building
            scalable, production-ready web and mobile applications using
            React.js, React Native, Node.js, Express.js and modern backend
            technologies.
          </p>

          <div className="home-buttons">
            <button
              className="primary-button"
              onClick={() => changePage("projects")}
            >
              VIEW PROJECTS <span aria-hidden="true">↗</span>
            </button>

            <button
              className="secondary-button"
              onClick={() => changePage("contact")}
            >
              CONTACT ME <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="home-meta">
            <span><i /> React · Node · MongoDB</span>
            <span>Web & Mobile</span>
          </div>
        </div>

        {/* Profile Image */}

        
<div className="home-image-wrapper">
  <div className="image-glow" />

  <img
    src={MyImage}
    alt="Saurabh Tyagi"
    className="profile-image"
  />

  <div className="image-index">01 <span>/ 07</span></div>
</div>


      </div>

      <div className="home-bottom-note">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </div>
    </SectionShell>
  );
}
