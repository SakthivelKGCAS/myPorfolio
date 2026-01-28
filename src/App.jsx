import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#achievements", label: "Achievements" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experiences" },
  { href: "#research", label: "Research" },
  { href: "#seminar", label: "Seminar & Workshop" },
  { href: "#contact", label: "Contact" },
];

const StylishNavbar = () => {
  const [activeLink, setActiveLink] = React.useState("#home");
  const [expanded, setExpanded] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.querySelector(NAV_LINKS[i].href);
        if (section && section.offsetTop <= scrollPos) {
          setActiveLink(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
    }
    setActiveLink(href);
    setExpanded(false);
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-gradient sticky-top ${expanded ? "expanded" : ""}`}>
      <div className="container">
        <a href="#home" className="navbar-brand navbar-brand-orange">Dr.D.Sakthivel</a>
        <button className="navbar-toggler navbar-toggler-custom" onClick={() => setExpanded(prev => !prev)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {NAV_LINKS.map(({ href, label }) => (
              <li className="nav-item" key={href}>
                <a
                  href={href}
                  className={`nav-link nav-link-animated ${activeLink === href ? "active-nav-link" : ""}`}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                  <span className="underline"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <>
      <Style />
      <StylishNavbar />

      {/* Hero / Home Section */}
      <section id="home" className="section-container">
        <div className="mb-4 text-center">
          <h3 className="display-2 fw-bold text-dark">Welcome to My Page!</h3>
         
          <h1 className="display-5 fw-bold text-primary">Dr. D. Sakthivel</h1>
          <p className="lead text-dark fw-italic">M.Sc(CS)., MBA., M.Phil., Ph.D.</p>
          <p className="fw-semibold text-danger">Full Stack MERN & Java Trainer | Cybersecurity Innovation Mentor | Author | Researcher | Head & Assistant Professor</p>
        </div>
        <div id="carouselExampleIndicators" className="carousel slide shadow-sm rounded" data-bs-ride="carousel">
          <div className="carousel-indicators">
            {[0, 1, 2,3,4].map((i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
                aria-label={`Slide ${i + 1}`}
              ></button>
            ))}
          </div>
          <div className="carousel-inner">
            {["m2.jpg", "m1.jpg", "m3.JPG","m4.jpg","m5.jpg"].map((img, idx) => (
              <div className={`carousel-item ${idx === 0 ? "active" : ""}`} key={img}>
                <img src={img} className="d-block w-100 rounded" alt={`Slide ${idx + 1}`} />
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* Dynamic Sections */}
      {[
        {
  id: "about",
  title: "About",
  content: (
    <div style={{ textAlign: "justify", whiteSpace: "pre-line" }}>
      I am a passionate educator, technologist, and author with over 15+ years of experience in teaching,
      training, and technological innovation. Currently serving as a Full Stack Trainer at KGiSL Microcollege
      Science, Coimbatore, I mentor students and professionals in industry-aligned technologies and empower
      them to become the next generation of software engineers and cybersecurity specialists.

      I hold a Ph.D. in Data Mining and Cybersecurity from Bharathiar University and specialize in a wide range
      of modern technologies including MERN Stack, Java, Python, C/C++, Spring Boot, R, MySQL, and Cloud
      Computing. I strive to bridge the gap between academic learning and real-world application through
      hands-on, learner-centric teaching methodologies.

      As an author of five internationally published books and over 30 research publications, my work focuses
      on Web Information Extraction, Blockchain, Data Mining, and Cybersecurity. I’m also a patent holder for
      Blockchain applications in IoT Security—an innovation that underscores my commitment to research-driven
      problem-solving.

      🛡️ Certified by IBM, Google, Meta, NPTEL, and HackerRank, I’ve been recognized with the Excellence Award
      in Technical Training and the Google Smart User Award for my contributions to digital learning and IT education.

      In addition to being a reviewer for reputed international journals, I have delivered keynote sessions and
      workshops on topics like AI, Industry 4.0, Full Stack Development, and Cybersecurity, helping professionals
      and students alike build future-ready skills.

      My vision is simple: To inspire, equip, and empower learners to become innovative, ethical, and impactful technologists.
    </div>
  ),
},

        {
          id: "achievements",
          title: "Achievements",
          content: (
            <ul>
              <li> Best Performer Award from KGiSL Microcollege.</li>
              <li>Published 30+ research papers</li>
              <li>Appreciation Award for the Coursera Content Creation "A fun way to Learn DeepRacer"</li>
              <li>NPTEL certifications, Reviewer for JETIR and IJCRT, Member of IAENG and ICSES</li>
              <li>5 International books authored</li>
              <li>Organizer of multiple international and national conferences and workshops</li>
              <li>Member of International Association of Engineers(IAENG), Membership No: 225002.</li>
              <li>Member in International Computer Science and Engineering Society(ICSES), Membership No: 2779</li>
              <li>Certified Microsoft Innovative Educator program </li>
              <li>Key Role in creating MoU with Industry</li>
              <li>Smart User Award, Google Application by EduSculpt Google Partner.</li>
              <li>Reviewer for International Journal of Creative Research Thoughts - IJCRT, Ahmedabad, India</li>
              <li> Acted as Resource Person for the multiple Seminars and Workshops </li>
          </ul>
          ),
        },
        {
          id: "skills",
          title: "Skills",
          content: (
            <ul>
              <li>MERN Full Stack Development,Java Full Stack Development, Python, C++, C and R</li>
              <li>Research Area: Cybersecurity, Machine Learning , Cloud</li>
              <li>Databases: MongoDB, MySQL, PostgreSQL and Oracle</li>
              <li> Frameworks: Bootstrap,Tailwind and Spring Boot</li>
              <li>Data Structures and Algorithms</li>
              <li>Data Analysis using Python, PowerBi and Advanced Excel</li>
            </ul>
          ),
        },
        {
          id: "education",
          title: "Educational Qualifications",
          content: (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr><th>Degree</th><th>Institution</th><th>Year</th></tr>
              </thead>
              <tbody>
                <tr><td>Ph.D in Computer Science</td><td>Bharathiar University,Coimbatore</td><td>2025</td></tr>
                <tr><td>M.Phil in Computer Science</td><td>Bharathiar University,Coimbatore</td><td>2013</td></tr>
                <tr><td>MBA(HR)</td><td>Bharathiar University,Coimbatore</td><td>2011</td></tr>
                <tr><td>M.Sc(CS)</td><td>PSG College of Arts and Science,Coimbatore</td><td>2008</td></tr>
                <tr><td>BCA</td><td>NGM College</td><td>2006</td></tr>
              </tbody>
            </table>
          ),
        },
        {
          id: "experience",
          title: "Experiences",
          content: (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr><th>Role</th><th>Institution</th><th>Duration</th></tr>
              </thead>
              <tbody>
                <tr><td>Full Stack Trainer & Team Lead</td><td>KGiSL Microcollege</td><td>2021 - Present</td></tr>
                <tr><td> HoD & Assistant Professor </td><td>Nehru College of Arts and Science</td><td>2019 - 2021</td></tr>
                <tr><td>Assistant Professor</td><td>Sree Saraswathi Thyagaraja College</td><td>2014 - 2019</td></tr>
                <tr><td>HoD & Assistant Professor</td><td>KG College of Arts & Science</td><td>2009 - 2014</td></tr>
                <tr><td>Assistant Professor</td><td>Sree Ramu Arts & Science College</td><td>2008 - 2009</td></tr>
              </tbody>
            </table>
          ),
        },
      {
  id: "research",
  title: "Research",
  content: (
    <>
      <h5>Field of Research:</h5>
      <ul>
        <li>Intrusion Detection and Prevention in Cloud Servers</li>
        <li>Information Retrieval, Content Filtering, and Web Ranking</li>
        <li>Cybersecurity: Malware Analysis, Pentesting, Threat Hunting</li>
        <li>Machine Learning Applications in Security</li>
      </ul>

      <h5 className="mt-4">Book Publications (5):</h5>
      <ul>
         <li><strong>Dr. Sakthivel Duraisamy</strong>, <em>"Appatha's Story - The Grandmother Child Stories"</em>, Amazon Kindle Publishing, ASIN: B0GHDKQ1CN, January 2026.</li>
        <li><strong>Dr. D. Sakthivel</strong>, <em>"MERN IN ACTION: Full Stack Development for Students and Beginners"</em>, Amazon Kindle Publishing, ASIN: B0FCMY92S4, June 2025.</li>
        <li><strong>D. Sakthivel</strong>, <em>"A Beginner's Guide to Cyber Security"</em>, LAP LAMBERT Academic Publishing, ISBN: 978-620-7-80773-4, 2024.</li>
        <li><strong>D. Sakthivel</strong>, <em>"Intrusion Detection and Prevention: Concepts and Techniques"</em>, LAP LAMBERT Academic Publishing, ISBN: 978-620-3-86206-5, 2021.</li>
        <li><strong>D. Sakthivel</strong>, <em>"Web Design using Dreamweaver"</em>, Amazon Kindle Publishing, ASIN: B095Z1C9T9, May 2021.</li>
      </ul>

      <h5 className="mt-4">Journal Publications (15):</h5>
      <ol>
        <li>Network Traffic Analysis of Anomaly Detected Attacks Using Random Forest Algorithm in Cloud Environment, NATURALISTA CAMPANO Journal, 2024.</li>
        <li>Detection of Signature-Based Attacks in Cloud Infrastructure Using Support Vector Machine, Springer Nature Singapore, 2022.</li>
        <li>6G-Secure Data Cluster Approach with Blockchain, IEEE Publication, 2022.</li>
        <li>Network Anomaly Detection using Data Mining Algorithms, NVEO Journal, Nov 2021.</li>
        <li>ICT Tools for Modern Education, IJMRE, Sept 2021.</li>
        <li>Adaptive Model to Detect Anomaly and Real-Time Attacks in Cloud Environment, IJPE, 2021.</li>
        <li>Machine Learning Algorithms for Cloud Security, Journal of Critical Reviews, 2020.</li>
        <li>A Survey on Heart Disease Prediction Using Data Mining Techniques, IC-IRISH, 2019.</li>
        <li>Fault Diagnosis of Wind Turbine Using Data Mining, JETIR, 2018.</li>
        <li>SNORT: Network and Host Monitoring IDS, IJRASET, 2018.</li>
        <li>Black Hole Attacks in MANET, IJEDR, 2018.</li>
        <li>Security Issues in Cloud IaaS, IJRASET, 2018.</li>
        <li>Motivating Buyer Habits using WhatsApp Data, IJCTT, 2016.</li>
        <li>Earthquake Mining using SVM, IJCTT, 2016.</li>
        <li>Web Information Extraction with Intelligent Agent, IJCTT, 2013.</li>
      </ol>

      <h5 className="mt-4">Conference Presentations (18):</h5>
      <ol>
        <li>Advancing Intrusion Detection Systems for Cloud Malware Threats: A Comprehensive Approach to Enhanced Monitoring and Behavioral Analysis, Manipal University & STC College, Nov 2024.</li>
        <li>AI: Trends and Prospects, Thiruvalluvar University, Aug 2021.</li>
        <li>Social Distance Monitoring via ML, ICCIS’21, SKACAS, 2021.</li>
        <li>Signature Attack Detection in Cloud, MRCN-2021, UIET, 2021.</li>
        <li>SQL Injection Detection using ML, IVCIST-2021, NASC, 2021.</li>
        <li>Network Anomaly Detection, ICNAMR–2021, SKASC, 2021.</li>
        <li>Augmented Reality in Education, IC-IRISH’20, NASC, 2020.</li>
        <li>Intrusion Detection using Data Mining, NCMLST’20, SKASC, 2020.</li>
        <li>Heart Disease Prediction using DM, IC-IRISH’19, NASC, 2019.</li>
        <li>ML Algorithms for Cloud Security, ICNAMR–2019, SKASC, 2019.</li>
        <li>Industry 4.0 Study, NCILC’19, SKASC, 2019.</li>
        <li>IoT: Applications, NCERTCST’19, SNMV College, 2019.</li>
        <li>IoT Security Challenges, CAIT’19, HICAS, 2019.</li>
        <li>WhatsApp Data Mining, NCCC’17, Vasavi College, 2017.</li>
        <li>Earthquake Mining using SVM, NCITIT–2K16, Park's College, 2016.</li>
        <li>Information Extraction using Supervised Learning, NCLTCA’13, Info Institute, 2013.</li>
        <li>Stock Prediction using Neural Networks, NCATIT’13, Dr.NGP College, 2013.</li>
        <li>Diabetes Detection using Classification, State Level Conference, 2012.</li>
      </ol>

      <h5 className="mt-4">Patent:</h5>
      <ol>
        <li>Blockchain for IoT security and privacy of Violation Records , Patent No: 20224000473, 2022.</li>
      </ol>

      <h5 className="mt-4">Upskilling and Certifications(50+):</h5>
      <table className="table table-striped table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Date</th>
            <th>Certification Title</th>
            <th>Certified By</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>01/12/2025</td><td>Web Development Fundamentals</td><td>IBM</td></tr>
          <tr><td>28/11/2025</td><td>React 18/19 Course 2025 – Learn React JS the Fast Way</td><td>Udemy</td></tr>
          <tr><td>03/10/2025</td><td>Design Thinking for Innovation</td><td>University of Virginia</td></tr>
          <tr><td>27/09/2025</td><td>Programming with JavaScript</td><td>Meta</td></tr>
          <tr><td>26/09/2025</td><td>Build a Product Landing Page with Stripe Integration</td><td>Packt - Coursera</td></tr>
          <tr><td>23/09/2025</td><td>Jenkins Pipeline: Declarative and IaC approaches for DevOps</td><td>Coursera</td></tr>
          <tr><td>03/09/2025</td><td>Google Prompting Essentials</td><td>Google</td></tr>
          <tr><td>28/08/2025</td><td>Developing with GitHub Copilot and VS Code</td><td>Microsoft</td></tr>
          <tr><td>25/08/2025</td><td>Build a mobile app with Google Sheets on Glide and no coding</td><td>Coursera</td></tr>
          <tr><td>13/08/2025</td><td>Gen AI for developers: Web development with Python & Copilot</td><td>Coursera</td></tr>
          <tr><td>12/08/2025</td><td>Build a website using Wix Artificial Design Intelligence</td><td>Coursera</td></tr>
          <tr><td>05/08/2025</td><td>Harnessing the Power of Data with Power BI</td><td>Microsoft</td></tr> 
          <tr><td>21/07/2025</td><td>Promptly for Beginners:Build a Generative AI APP</td><td>Coursera</td></tr>
          <tr><td>14/07/2025</td><td>Introduction to Data Analysis using Microsoft Excel</td><td>Coursera</td></tr>
          <tr><td>20/06/2025</td><td>Programming in Python</td><td>Meta</td></tr>
          <tr><td>29/04/2025</td><td>Front-End Development with React V2</td><td>IBM</td></tr>
          <tr><td>13/04/2025</td><td>Crash Course on Python</td><td>Google</td></tr>
          <tr><td>13/02/2025</td><td>Introduction to Mobile Development</td><td>Meta</td></tr>
          <tr><td>11/02/2025</td><td>Data Manipulation in RPA</td><td>UiPath</td></tr>
          <tr><td>08/02/2025</td><td>RPA Basics and Introduction to UiPath</td><td>UiPath</td></tr>
          <tr><td>03/02/2025</td><td>Introduction to Databases</td><td>Meta</td></tr>
          <tr><td>16/01/2025</td><td>Preparing Data for Analysis with Microsoft Excel</td><td>Microsoft</td></tr>
          <tr><td>11/01/2025</td><td>Generative AI: Prompt Engineering Basics</td><td>IBM</td></tr>
          <tr><td>28/11/2024</td><td>Learn Tailwind CSS</td><td>Scrimba</td></tr>
          <tr><td>23/11/2024</td><td>Database Design and Basic SQL in PostgreSQL</td><td>University of Michigan</td></tr>
          <tr><td>16/09/2024</td><td>React Basics</td><td>Meta</td></tr>
          <tr><td>06/07/2024</td><td>Ethical Hacking Fundamentals</td><td>LearnKarts</td></tr> 
          <tr><td>27/06/2024</td><td>Design and Simulate Smart Home Networks in Packet Tracer</td><td>Coursera Project Work</td></tr> 
          <tr><td>05/06/2024</td><td>Burp Suite for Beginners: Intro to Penetration Testing</td><td>Coursera Project Work</td></tr>
          <tr><td>20/05/2024</td><td>Vulnerability Scanning with Nmap: Network Scanning</td><td>Coursera Project Work</td></tr>
          <tr><td>20/05/2024</td><td>Wireshark for Beginners: TCP IP Protocol Fundamentals</td><td>Coursera Project Work</td></tr>
          <tr><td>20/04/2024</td><td>Static Routing Configuration Using Packet Tracer</td><td>Coursera Project Work</td></tr>
          <tr><td>04/04/2024</td><td>Wireshark for Basic Network Security Analysis</td><td>Coursera Project Work</td></tr>
          <tr><td>03/04/2024</td><td>Metasploit for Beginners Ethical Penetration Testing</td><td>Coursera Project Work</td></tr>
          <tr><td>20/03/2024</td><td>Routing Protocols Fundamentals using Cisco Packet Tracer</td><td>Coursera Project Work</td></tr>
          <tr><td>26/02/2024</td><td>Introduction to Networks and Cisco Devices</td><td>Coursera Project Work</td></tr>
          <tr><td>26/02/2024</td><td>Wireshark for Beginners: Capture Packets</td><td>Coursera Project Work</td></tr>
          <tr><td>19/02/2024</td><td>Programming for Everybody (Getting Started with Python)</td><td>University of Michigan</td></tr>
          <tr><td>14/02/2024</td><td>Introduction to SIEM (Splunk)</td><td>EDUCBA - Coursera</td></tr>
          <tr><td>09/12/2023</td><td>HTML5</td><td>University of Michigan</td></tr>
          <tr><td>07/12/2023</td><td>Introduction to MongoDB</td><td>MongoDB Inc.</td></tr>
          <tr><td>28/10/2023</td><td>Data Structures & Backend with Java</td><td>Board Infinity - Coursera</td></tr>
          <tr><td>27/10/2023</td><td>RESTful Microservices Performance Monitoring with Actuators</td><td>Board Infinity - Coursera</td></tr>
          <tr><td>27/10/2023</td><td>Start Your API Testing Journey With Postman Tool</td><td>Coursera</td></tr>
          <tr><td>27/05/2023</td><td>Database Structures and Management with MySQL</td><td>Coursera Project Work</td></tr>
          <tr><td>25/05/2023</td><td>Data Manipulation and Management using MYSQL Workbench</td><td>Coursera Project Work</td></tr>
          <tr><td>28/01/2023</td><td>Introduction to Front-End Development</td><td>Meta</td></tr>
          <tr><td>28/01/2023</td><td>Introduction to Back-End Development</td><td>Meta</td></tr>
          <tr><td>28/01/2023</td><td>CRUD Operations using MongoDB NoSQL</td><td>Coursera</td></tr>
          <tr><td>08/12/2022</td><td>Getting Started with Linux Terminal</td><td>Coursera Project Work</td></tr>
          <tr><td>07/12/2022</td><td>Java Classes and Objects</td><td>Coursera Project Work</td></tr>
          <tr><td>07/12/2022</td><td>Introduction to Relational Database and SQL</td><td>Coursera Project Work</td></tr>
          <tr><td>19/11/2022</td><td>Learn Java with no prior programming experience</td><td>Coursera</td></tr>
          <tr><td>16/11/2022</td><td>Programming with Scratch</td><td>The Hong Kong Univeristy of Science and Technology</td></tr>
          <tr><td>29/10/2022</td><td>Fundamentals of Java Programming</td><td>Board Infinity - Coursera</td></tr>
          
        </tbody>
      </table>

      <h5 className="mt-4">Additional Certifications:</h5>
      <ul>
        <li>NPTEL Online Certification, “Introduction to R Software”, Indian Institute of Technology–IIT Kanpur, September 2021</li>
        <li>NPTEL Online Certification, “Python for Data Science”, Indian Institute of Technology–IIT Madras, October 2019</li>
        <li>NPTEL Online Certification, “Cloud Computing”, Indian Institute of Technology–IIT Kharagpur, October 2017</li>
        <li>“IP Addressing and Subnetting - Zero to Hero”, UDEMY, May 2021</li>
        <li>“Computational Thinking and its importance in education”, Microsoft Education Centre, May 2020</li>
        <li>“Accessibility, Special Education, and online learning”, Microsoft Education Centre, May 2020</li>
        <li>“PHP Programming” – SoloLearn, 26-10-2018</li>
        <li>“Java Programming” – SoloLearn, 31-07-2018</li>
      </ul>

      <p className="mt-3"><strong>Coursera Courses Certification Completed:50+ Nos</strong> </p>
    </>
  )
},
{
  id: "seminar",
  title: "Seminar & Workshop Delivered",
  content: (
    <div className="mt-3">
      <h5>Workshops & Seminars Delivered</h5>
      <ul>
        <li>Full Stack Application Development</li>
        <li>AI & Industry 4.0 Workshop</li>
        <li>Ethical Hacking Hands-on</li>
        <li>Website with API Integration</li>        
      </ul>

      <h5 className="mt-4">Industry-Academia Collaboration:</h5>
      <p>Actively participated in knowledge transfer and skilling workshops across various institutions to strengthen industry-academic collaboration:</p>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-primary">
            <tr>
              <th>Institution</th>
              <th>Duration</th>
              <th>Training Type</th>
            </tr>
          </thead>
          <tbody>
             <tr>
              <td>Karpagam Academy of Higher Education, Coimbatore</td>
              <td>10 December to 14 December 2025, 17 December 2025 to 21 December 2025, 05 January 2026 to 09 January 2026</td>
              <td>Modern Web Application Development with "MERN Stack"</td>
            </tr>
            <tr>
              <td>Akshaya College of  Engineering and Technology, Kinathukkadavu</td>
              <td>11 October to 16 October 2025</td>
              <td>Workshop on "Front-End Development with ReactJS"</td>
            </tr>
            <tr>
              <td>Bannari Amman Institute of Technology, Sathyamangalam</td>
              <td>20 September 2025</td>
              <td>Seminar on "The Future of Web Apps: AI-Powered Full Stack Development"</td>
            </tr>
            <tr>
              <td>Kongunadu College of Engineering and Technology, Trichy</td>
              <td>16 September 2025</td>
              <td>Workshop on "Full Stack Development: Agile & MERN Building Modern Application in the Industry Way"</td>
            </tr>
             <tr>
              <td>Sri Krishna Polytechnic College, Coimbatore</td>
              <td>10 September 2025</td>
              <td>Seminar on "Full Stack Development"</td>
            </tr>
            <tr>
              <td>Adithya Institute of Technology, Coimbatore</td>
              <td>04 September 2025</td>
              <td>Seminar on "Future of Full Stack: MERN with AI, GraphQL and Microservices"</td>
            </tr>
            <tr>
              <td>KSG College of Arts and Science,Coimbatore</td>
              <td>02 September 2025</td>
              <td>Seminar on "Full Stack Development"</td>
            </tr>
             <tr>
              <td>Sri Ramakrishna College of Arts and Science,Coimbatore</td>
              <td>26 August 2025</td>
              <td>Seminar on "Hands-on with Full Stack Development: End-to-End Application Building"</td>
            </tr>
            <tr>
              <td>PSGR Krishnammal College for Women,Coimbatore</td>
              <td>18 August 2025</td>
              <td>Seminar on "MERN STACK & API"</td>
            </tr>
            <tr>
              <td>SMS Arts and Science College,Coimbatore</td>
              <td>31 Jul 2025</td>
              <td>Seminar on "MERN STACK & API"</td>
            </tr>
            <tr>
              <td>Sri Krishna Arts and Science College,Coimbatore</td>
              <td>19 Jul 2025</td>
              <td>Seminar on "How Linux Took Over the Tech World"</td>
            </tr>
            <tr>
              <td>Akshaya Arts and Science College</td>
              <td>14 Jul 2025</td>
              <td>Seminar on "Seamless Synergy: Supercharge your Website with API Integration"</td>
            </tr>
             <tr>
              <td>Angappa College of Arts and Science</td>
              <td>10 Jul 2025</td>
              <td>Seminar on "Full Stack Development and its Applications"</td>
            </tr>
            <tr>
              <td>Jyothi Engineering College, Thrissur</td>
              <td>23–26, 30 Jun & 01 Jul 2025</td>
              <td>Workshop on "Front-End Development"</td>
            </tr>
            <tr>
              <td>Sri Sakthi Engineering College</td>
              <td>22–27 Jan 2025</td>
              <td>Workshop on "Front-End Development"</td>
            </tr>
             <tr>
              <td>AVP Arts and Science College, Tirupur</td>
              <td>16,17,21,27,28,30 Dec 2024</td>
              <td>Workshop on "Front-End Development"</td>
            </tr>
             <tr>
              <td>Bishop Heber College, Trichy</td>
              <td>12 Dec 2024</td>
              <td>Workshop on "Bootstrap"</td>
            </tr>
            <tr>
              <td>Akshaya College of Engineering and Technology</td>
              <td>04–09 Nov 2024</td>
              <td>Workshop on "Full Stack Development"</td>
            </tr>
            <tr>
              <td>Centhuran College of Engineering and Technology</td>
              <td>15–19 Oct 2024</td>
              <td>Workshop on "Full Stack Development"</td>
            </tr>       
           
            <tr>
              <td>Sri Krishna Arts and Science College, Coimbatore</td>
              <td>05 March 2024</td>
              <td>Seminar on NO-SQL</td>
            </tr>  

             <tr>
              <td>Kamalam College of Arts and Science, Udumalpet</td>
              <td>17 August 2022</td>
              <td>Webinar on Data Science and Analytics</td>
            </tr>  

            <tr>
              <td>Nehru Institute of Information Technology and Management, Coimbatore</td>
              <td>26 May 2022</td>
              <td>Webinar on Process of Innovation Development</td>
            </tr>  

             <tr>
              <td>PPG College of Arts and Science, Coimbatore</td>
              <td>01 June 2021</td>
              <td> Skill Development Programme on Web Page Design using Dreamweaver</td>
            </tr>  
            
            <tr>
              <td> Nehru Arts and Science College, Coimbatore</td>
              <td> 25 April 2020 to 29 April 2020</td>
              <td> Webinar on Interactive Online Course: Photoshop</td>
            </tr> 
          
          </tbody>
        </table>
      </div>

      <h5 className="mt-4">Government Initiatives – Nan Mudhalvan FDP & Training</h5>
      <p>Contributed to the Nan Mudhalvan project, aligning with state-level educational goals for skill enhancement:</p>

      <h6>Faculty Development Programme</h6>
      <ul>
        <li>KPR Engineering College – MERN FDP on 14/02/2025</li>
      </ul>

      <h6>Students Training</h6>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-primary">
            <tr>
              <th>Date / Duration</th>
              <th>Institution</th>
              <th>Training Type</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>18/02/2025</td>
              <td>Anna University, Guindy</td>
              <td>MERN Stack</td>
            </tr>
            <tr>
              <td>19/02/2025</td>
              <td>Madras Institute of Technology, Chromepet</td>
              <td>MERN Stack</td>
            </tr>
            <tr>
              <td>Feb – May 2025</td>
              <td>PSG iTech, Coimbatore</td>
              <td>MERN Stack</td>
            </tr>
            <tr>
              <td>Feb – May 2025</td>
              <td>PPG Institute of Technology, Coimbatore</td>
              <td>MERN Stack</td>
            </tr>
            <tr>
              <td>Feb – May 2025</td>
              <td>Asian Engineering College, Coimbatore</td>
              <td>MERN Stack</td>
            </tr>
            <tr>
              <td>Feb – May 2025</td>
              <td>CSI Engineering College, Ooty</td>
              <td>MERN Stack</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h6>Leadership in Events and Bootcamps</h6>
      <ul>
        <li>
          <strong>Nan Mudhalvan Hackathon</strong><br />
          Dates: 13/09/2025 <br />
          Venue: KGiSL Microcollege<br />
          Served as Jury Member for the Nan Mudhalvan Hackathon, evaluating innovative projects and guiding participants with constructive feedback, fostering creativity, problem-solving, and industry-relevant skills among aspiring innovators.
        </li>
        <li>
          <strong>DeepRacer 3.0 Bootcamp</strong><br />
          Dates: 23/08/2024 – 25/08/2024<br />
          Venue: KGiSL Institute of Technology<br />
          Activities: Hands-on training on AWS DeepRacer, Reinforcement Learning models, and Autonomous Vehicle simulation.
        </li>
      </ul>
    </div>
  ),
}
,
        {
          id: "contact",
          title: "Contact",
          content: (
            <>
              <p>Email: sakthivel.d@kgcas.com</p>
              <p>  LinkedIn: 
                <a href="https://www.linkedin.com/in/dr-sakthivel-duraisamy-67b098284/" target="_blank">
                Dr. Sakthivel Duraisamy
                </a>
              </p>
              <p>Location: KGiSL Microcollege, Coimbatore, Tamil Nadu</p>
            </>
          ),
        },
      ].map(({ id, title, content }) => (
        <section key={id} id={id} className="section-container">
          <div className="section-header">{title}</div>
          <div className="section-content bg-white shadow-sm rounded">{content}</div>
        </section>
      ))}
    </>
  );
}

const Style = () => (
  <style>{`
    body {
      background-color: #ebe6e6ff;
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    }

    /* Navbar */
    .navbar-gradient {
      background: linear-gradient(90deg, #002df5ff, rgb(32, 86, 203));
    }
    .navbar-brand-orange {
      color: white !important;
      font-weight: 700;
      font-size: 1.5rem;
    }
    .nav-link-animated {
      position: relative;
      color: white !important;
      font-weight: 500;
      margin: 0 10px;
      transition: color 0.3s ease;
    }
    .nav-link-animated:hover {
      color: #fff3e0 !important;
    }
    .underline {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0%;
      height: 2px;
      background: #fff3e0;
      transition: width 0.3s;
    }
    .nav-link-animated:hover .underline {
      width: 100%;
    }
    .active-nav-link .underline {
      width: 100%;
    }

    /* Sections */
    .section-container {
      margin: 3rem auto;
      max-width: 1300px;
      padding: 0 1rem;
    }
    .section-header {
      background: #279ffcff;
      color: white;
      padding: 1rem;
      font-weight: bold;
      font-size: 1.5rem;
      border-top-left-radius: 5px;
      border-top-right-radius: 5px;
    }
    .section-content {
      padding: 1.5rem;
      background:white ;
      border: 1px solid #ddd;
      border-bottom-left-radius: 5px;
      border-bottom-right-radius: 5px;
    }

    
    /* Tables */
    table th {
      background: #f57c00;
      color: white;
    }
    table td, table th {
      padding: 0.75rem;
    }
  `}</style>
);

export default App;
