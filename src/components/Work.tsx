import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AI Resume Screening Chatbot",
    category: "RAG & LLMs",
    tools: "Python, RAG, FAISS, LangChain, LLMs",
    image: "/images/Solidx.png",
  },
  {
    title: "Generative Signature Synthesis",
    category: "Generative AI",
    tools: "Python, GAN, VAE, PyTorch",
    image: "/images/radix.png",
  },
  {
    title: "Amazon Reviews Dashboard",
    category: "Data Visualization",
    tools: "Tableau, Python",
    image: "/images/bond.png",
  },
  {
    title: "GenFlex Examination System",
    category: "AI & Full-Stack",
    tools: "Python, LLMs, FAISS, Sentence-BERT",
    image: "/images/sapphire.png",
  },
  {
    title: "FYP Management System",
    category: "Enterprise System",
    tools: "C#, .NET WinForms, SQL Server",
    image: "/images/Solidx.png",
  },
  {
    title: "Dynamic D3 Analytics",
    category: "Data Visualization",
    tools: "D3.js, JavaScript",
    image: "/images/radix.png",
  }
];

const Work = () => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const handleNext = useCallback(() => {
    setDirection("forward");
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection("backward");
    setCurrentProjectIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-content">
          <div className="work-box">
            <div className="work-text">
              <div className="work-info">
                <div className="work-title">
                  <h3 data-cursor="hover">
                    {projects[currentProjectIndex].title}
                  </h3>
                  <div className="work-tags">
                    <span className="work-tag">
                      {projects[currentProjectIndex].category}
                    </span>
                    <span className="work-tag">
                      {projects[currentProjectIndex].tools}
                    </span>
                  </div>
                </div>
              </div>

              <div className="work-navigation">
                <button
                  className="nav-btn prev-btn"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  data-cursor="hover"
                >
                  <MdArrowBack />
                </button>
                <div className="nav-indicators">
                  {projects.map((_, index) => (
                    <div
                      key={index}
                      className={`nav-dot ${
                        index === currentProjectIndex ? "active" : ""
                      }`}
                      onClick={() => {
                        setDirection(
                          index > currentProjectIndex ? "forward" : "backward"
                        );
                        setCurrentProjectIndex(index);
                      }}
                      data-cursor="hover"
                    />
                  ))}
                </div>
                <button
                  className="nav-btn next-btn"
                  onClick={handleNext}
                  aria-label="Next project"
                  data-cursor="hover"
                >
                  <MdArrowForward />
                </button>
              </div>
            </div>

            <WorkImage
              image={projects[currentProjectIndex].image}
              
              
              
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
