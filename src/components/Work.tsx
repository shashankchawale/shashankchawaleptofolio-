import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowOutward } from "react-icons/md";

interface Project {
  title: string;
  category: string;
  tools: string;
  image: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "Guna Pharma",
    category: "E-Commerce Web Application",
    tools: "JavaScript, Next.js, Tailwind CSS, Node.js, MongoDB, Supabase, JWT",
    image: "/images/guna-pharma.jpg",
  },
  {
    title: "Cotton Mitra",
    category: "AI-Powered Agricultural Platform",
    tools: "HTML, CSS, JavaScript, Node.js, MongoDB, Python, Scikit-Learn, Google OAuth",
    image: "/images/cotton-mitra.png",
    link: "https://cotton-mitra-pkyq.vercel.app/",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-list">
          {projects.map((project, index) => (
            <article className="work-item" key={project.title}>
              <div className="carousel-content">
                <div className="carousel-info">
                  <div className="carousel-number">
                    <h3>0{index + 1}</h3>
                  </div>
                  <div className="carousel-details">
                    <h4>{project.title}</h4>
                    <p className="carousel-category">{project.category}</p>
                    <div className="carousel-tools">
                      <span className="tools-label">Tools & Features</span>
                      <p>{project.tools}</p>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="carousel-live-link"
                        data-cursor="disable"
                      >
                        Live Link <MdArrowOutward />
                      </a>
                    )}
                  </div>
                </div>
                <div className="carousel-image-wrapper">
                  <WorkImage
                    image={project.image}
                    alt={project.title}
                    link={project.link}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
