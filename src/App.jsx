import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from '@emailjs/browser';

const projects = [
  { 
    title: "AZRIELI\nSPIRAL", 
    location: "TEL AVIV", 
    year: "2026", 
    desc: "Advanced load-bearing analysis for complex spiral geometry. Optimized reinforced concrete core for maximum stability.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
  },
  { 
    title: "NEGEV\nBRIDGE", 
    location: "BEER SHEVA", 
    year: "2025", 
    desc: "Long-span infrastructure engineering using pre-stressed concrete systems. Designed for extreme thermal expansion loads.",
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2144&auto=format&fit=crop" 
  },
  { 
    title: "SARONA\nTOWER", 
    location: "TEL AVIV", 
    year: "2024", 
    desc: "Deep foundation systems and structural retrofitting. Integrating modern high-rise loads within a historic site.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
  },
  { 
    title: "OCEAN\nVILLA", 
    location: "HERZLIYA", 
    year: "2024", 
    desc: "Massive cantilevered elements engineering. Precise static calculations for floating architectural concrete.",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
  }
];

// אנימציות
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
};
const itemVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 80, damping: 20 } }
};

function App() {
  const contactRef = useRef(null);
  const form = useRef();
  const [status, setStatus] = useState("idle");
  const [isExpanded, setIsExpanded] = useState(false);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      .then(() => { setStatus("success"); alert("נשלח בהצלחה!"); }, 
            () => { setStatus("error"); alert("שגיאה בשליחה"); });
  };

  return (
    <div>
      
      {/* HEADER */}
      <nav style={{ position: "fixed", top: 0, left: 0, width: "100%", padding: "40px 60px", display: "flex", justifyContent: "space-between", zIndex: 100, mixBlendMode: "difference", color: "white" }}>
        <div style={{ fontFamily: "Syne", fontWeight: "800", fontSize: "1.5rem" }}>AMIT ENG.</div>
        <button 
          onClick={scrollToContact}
          style={{ background: "transparent", border: "1px solid white", color: "white", padding: "12px 30px", borderRadius: "50px", cursor: "pointer", fontWeight: "600", letterSpacing: "1px" }}
        >
          CONTACT
        </button>
      </nav>

      {/* 1. HERO SECTION */}
      <div className="sticky-section" style={{ background: "#050505", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", zIndex: 2 }}>
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }}>
            <p style={{ letterSpacing: "5px", color: "#888", marginBottom: "20px", fontWeight: "bold" }}>CIVIL ENGINEERING</p>
            <h1 style={{ fontSize: "clamp(4rem, 13vw, 11rem)", lineHeight: 0.9, margin: 0 }}>
              STRUCTURAL<br/>MASTERY.
            </h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            style={{ marginTop: "50px", color: "#ccc", letterSpacing: "2px", fontSize: "1.1rem" }}
          >
            PRECISION • STABILITY • INNOVATION
          </motion.div>
        </div>
      </div>

      {/* 2. ABOUT SECTION */}
      <div className="sticky-section" style={{ background: "#FFFFFF", color: "#000" }}>
        <div className="about-grid">
           
           {/* צד שמאל: טקסט */}
           <div style={{ paddingRight: "40px" }}>
              <p style={{ color: "#002147", fontWeight: "bold", marginBottom: "20px", letterSpacing: "2px", fontSize: "0.9rem" }}>THE FIRM</p>
              
              <h2 style={{ fontSize: "3.5rem", marginBottom: "30px", lineHeight: 0.95, color: "#000" }}>
                ENGINEERING<br/>EXCELLENCE.
              </h2>
              
              <p style={{ fontSize: "1.1rem", color: "#333", lineHeight: "1.7" }}>
                 Amit Engineering specializes in delivering complex structural solutions for high-rise residential and commercial projects.
                 We combine rigorous analytical methods with practical field experience.
              </p>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="extra-content"
                  >
                    <p>
                      Utilizing advanced FEM analysis, we predict structural behavior under extreme conditions. From retrofitting historic buildings to engineering skyscrapers, we ensure absolute precision.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button className="read-more-btn" onClick={() => setIsExpanded(!isExpanded)}>
                 {isExpanded ? "READ LESS ↑" : "READ MORE ↓"}
              </button>
           </div>

           {/* צד ימין: רשימה אדריכלית */}
           <div className="stat-list">
              {[
                { label: "High-Rise Systems", id: "01" },
                { label: "Infrastructure", id: "02" },
                { label: "Urban Retrofitting", id: "03" },
                { label: "Seismic Analysis", id: "04" }
              ].map((item) => (
                <div key={item.id} className="stat-item">
                   <div className="stat-number">{item.id}</div>
                   <div className="stat-label">{item.label}</div>
                </div>
              ))}
           </div>

        </div>
      </div>

      {/* 3. PROJECTS LOOP */}
      {projects.map((project, index) => (
        <div key={index} className="sticky-section">
          <div className="overlay"></div>
          <img src={project.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <motion.div 
            className="project-content-container"
            variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div variants={itemVariants}>
              <div className="project-details">
                <span style={{ color: "#002147", background: "white", padding: "2px 8px", fontWeight: "bold" }}>0{index + 1}</span>
                <span>{project.location}</span>
                <span>// {project.year}</span>
              </div>
            </motion.div>
            <motion.h2 className="project-title" variants={itemVariants} style={{ whiteSpace: "pre-wrap" }}>{project.title}</motion.h2>
            <motion.p className="project-description" variants={itemVariants}>{project.desc}</motion.p>
          </motion.div>
        </div>
      ))}

      {/* 4. CONTACT SECTION - העיצוב החדש והמפוצל */}
      <div ref={contactRef} className="sticky-section" style={{ background: "#111" }}>
        
        {/* קונטיינר ברוחב תואם לעמוד האודות */}
        <div className="contact-container">
           
           {/* צד שמאל: טופס */}
           <div className="contact-left">
              <h2 style={{ fontSize: "5rem", color: "white", lineHeight: 0.9, marginBottom: "40px" }}>START A<br/>PROJECT.</h2>
              <form ref={form} onSubmit={sendEmail} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                 <input type="text" name="user_name" placeholder="NAME" className="giant-input" required />
                 <input type="email" name="user_email" placeholder="EMAIL" className="giant-input" required />
                 <textarea name="message" placeholder="PROJECT DETAILS" className="giant-input" style={{ minHeight: "100px", resize: "none" }} />
                 <button type="submit" className="btn-white" style={{ alignSelf: "start", marginTop: "20px" }}>
                   {status === "sending" ? "SENDING..." : "SEND INQUIRY"}
                 </button>
              </form>
           </div>

           {/* צד ימין: פרטים וקרדיט */}
           <div className="contact-right">
              
              <div className="contact-info-block">
                 <div className="contact-label">HEADQUARTERS</div>
                 <div className="contact-value">
                   HaGefen 5, Office 7<br/>
                   Kiryat Gat, Israel
                 </div>
              </div>

              <div className="contact-info-block">
                 <div className="contact-label">DIRECT LINE</div>
                 <a href="tel:0509111898" className="contact-phone">
                   050-911-1898
                 </a>
              </div>

              <div className="contact-credit">
                 © 2026 AMIT ENGINEERING LTD.<br/>
                 CREATED BY <span style={{color:"white"}}>NOA PAHIMA</span> • <a href="mailto:noap937@gmail.com">noap937@gmail.com</a>
              </div>

           </div>

        </div>

      </div>

    </div>
  );
}

export default App;