import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      {/* Internship Section */}
      <div className="career-container">
        <h2>
          My <span>Internship</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Sentiment Analysis using NLP</h4>
                <h5>YBI FOUNDATION (Remote)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              June 2026 – July 2026 · Built an NLP-based sentiment analysis system to classify reviews as Positive or Negative.
              Performed text preprocessing using NLTK and extracted features with TF-IDF. Trained and
              evaluated Logistic Regression, Naive Bayes, and SVM models using accuracy, confusion matrix,
              ROC curve, and classification reports.
              <br/><br/>
              <b>Tools:</b> Python, NLTK, Scikit-learn, Google Colab
            </p>
          </div>
        </div>
      </div>

      {/* Education Section */}
      <div className="career-container" style={{ marginTop: '120px' }}>
        <h2>
          My <span>Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech. in Computer Science</h4>
                <h5>Yeshwantrao Chavan College of Engineering, Nagpur</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Bachelor of Technology in Computer Science (Upto 6th Sem).
              <br/>
              CGPA: 7.92 / 10
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HSC</h4>
                <h5>Defence services junior college, Bhandara</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Higher Secondary Certificate.
              <br/>
              Percentage: 74.5%
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SSC</h4>
                <h5>Ramesh chandak english school, Nagpur</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Secondary School Certificate.
              <br/>
              Percentage: 87.6%
            </p>
          </div>
        </div>
      </div>

      {/* Awards & Certifications Section */}
      <div className="career-container" style={{ marginTop: '120px' }}>
        <h2>
          Awards <span>&</span><br /> Certifications
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>GenAI Powered Data Analytics Job Simulation</h4>
                <h5>Tata (Forage)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Completed hands-on projects involving data analysis, AI-driven risk profiling, business reporting, data storytelling, and AI-powered collections.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>C and C++ Certification</h4>
                <h5>Disha Institute</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built responsive webpages, practiced DOM manipulation, and implemented interactive UI components.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Silver Medalist – All India Nau Sainik Camp (AINSC)</h4>
                <h5>NCC</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Represented the state at the national level, earning a silver medal while demonstrating leadership, discipline, teamwork, and high performance under pressure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
