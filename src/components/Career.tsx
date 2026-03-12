import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Software Engineer</h4>
                <h5>QUEM Systems International</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Developed and deployed LLM-based applications including RAG pipelines and conversational AI systems. Built AI agents and designed scalable backend AI pipelines capable of handling concurrent requests.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analyst</h4>
                <h5>Goal Bytes Private Limited</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Analyzed large datasets to support AI-driven insights and enterprise reporting. Built data pipelines and dashboards. Collaborated with engineering teams to ensure data quality for AI models.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer</h4>
                <h5>NurifyAI</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developed an AI-powered interactive teaching platform with real-time, voice-enabled AI tutors using GPT-4 Realtime API and Gemini. Built dynamic visual teaching tools and personalized learning pathways.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
