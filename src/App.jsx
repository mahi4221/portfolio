import profilePic from "./assets/professional-pic.jpeg";
export default function Portfolio() {
  const projects = [
    {
      title: "Heart Attack Prediction Using Machine Learning",
      desc: "Developed a web-based machine learning system to predict heart attack risk using medical data. Implemented Logistic Regression, Random Forest, and SVM models with preprocessing, feature selection, normalization, hyperparameter tuning, and model evaluation.",
      tech: "Python, Flask, HTML/CSS, Scikit-learn"
    },
    {
      title: "Deepfake Detection System",
      desc: "AI-powered deepfake image and video detection project focused on identifying real and fake media using computer vision and machine learning techniques.",
      tech: "Python, TensorFlow, OpenCV, Flask"
    },
    {
      title: "Disaster Prediction System",
      desc: "Machine learning-based disaster prediction and alert system designed to analyze data, predict risk levels, and support early warning decisions.",
      tech: "Python, FastAPI, Docker, Scikit-learn"
    },
    {
      title: "Waste Classification using YOLOv8",
      desc: "Real-time intelligent waste classification system using computer vision to support smart sorting and environmental sustainability.",
      tech: "YOLOv8, OpenCV, Python"
    },
    {
      title: "Job Recommendation System",
      desc: "Personalized AI-based job recommendation web application with skill-based matching, resume parsing, and user-friendly dashboards.",
      tech: "Flask, Pandas, Machine Learning, HTML/CSS"
    }
  ];

  const skills = [
    "C",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "Machine Learning",
    "Supervised Learning",
    "Unsupervised Learning",
    "Model Evaluation",
    "Deep Learning",
    "NumPy",
    "Pandas",
    "PyTorch",
    "Scikit-learn",
    "Matplotlib",
    "Seaborn",
    "Flask",
    "FastAPI",
    "YOLOv8",
    "OpenCV",
    "Docker",
    "SQL",
    "Excel",
    "Jupyter Notebook"
  ];

  const certifications = [
  "Machine Learning Python 1.1 Programming Essentials – edX (Codio)",
  "NPTEL Certification: Ethical Hacking",
  "CodeChef Java Diamond Badge",
  "AI & ML Internship – Syber Spring Informatics",
  "Certificate of completion 500 problems of codechef",
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-black via-gray-900 to-black">
        <img
          src={profilePic}
          alt="profile"
          className="w-48 h-48 rounded-full border-4 border-cyan-400 shadow-2xl object-cover"
        />

        <h1 className="text-6xl md:text-8xl font-bold mt-6 tracking-wide">
          Bonela Maruthi
        </h1>

        <p className="text-cyan-400 text-xl mt-4">
          B.Tech CSE - AIML Student | AI & ML Developer
        </p>

        <p className="max-w-4xl text-gray-300 mt-6 text-2xl leading-relaxed">
          Undergraduate B.Tech student in Computer Science Engineering with specialization in Artificial Intelligence and Machine Learning. Strong foundation in machine learning, data analysis, software development, and real-world AI project development.
        </p>

        <div className="flex gap-4 mt-8 flex-wrap justify-center">
         <a
  href="https://github.com/mahi4221"
   target="_self"
  rel="noreferrer"
  className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition text-lg"
>
  GitHub
</a>

          <a
            href="https://www.linkedin.com/in/maruthi-bonela-9961b7294"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 rounded-2xl border border-cyan-400 hover:bg-cyan-500 hover:text-black transition text-lg"
          >
            LinkedIn
          </a>

          <a
            href="#contact"
           className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition text-lg"
          >
            Contact
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">About Me</h2>

        <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800">
          <p className="text-lg text-gray-300 leading-8">
            I am a B.Tech CSE-AIML student at GMR Institute of Technology with strong interest in Artificial Intelligence, Machine Learning, Deep Learning, and Full Stack Development. I have worked on AI and ML projects such as Heart Attack Prediction, Deepfake Detection, Disaster Prediction System, Waste Classification using YOLOv8, and Job Recommendation System. I enjoy solving real-world problems using intelligent technologies and continuously learning modern tools and frameworks.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-6 md:px-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Technical Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-4 text-center hover:scale-105 transition shadow-lg border border-gray-800"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-3xl p-8 shadow-xl hover:scale-[1.02] transition border border-gray-800"
            >
              <h3 className="text-2xl font-semibold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-4">
                {project.desc}
              </p>

              <div className="text-cyan-400 font-medium mb-6">
                {project.tech}
              </div>

              <a
                href="https://github.com/mahi4221"
                target="_blank"
                rel="noreferrer"
                className="inline-block px-5 py-2 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="py-20 px-6 md:px-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Education</h2>

        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold">
              GMR Institute of Technology, Rajam, India
            </h3>
            <p className="text-gray-300 mt-3 text-lg">
              B.Tech - Computer Science Engineering (AI & ML)
            </p>
            <p className="text-cyan-400 mt-2">
              2023 - 2027 | CGPA: 8.0
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold">
              Dr. B. R. Ambedkar Gurukulam, Vepada, India
            </h3>
            <p className="text-gray-300 mt-3 text-lg">
              Intermediate - MPC
            </p>
            <p className="text-cyan-400 mt-2">
              2021 - 2023 | Percentage: 91.7%
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold">
              ZPHS Government School, Nemalam
            </h3>
            <p className="text-gray-300 mt-3 text-lg">
              Secondary School Certificate (SSC) - English Medium
            </p>
            <p className="text-cyan-400 mt-2">
              Percentage: 98%
            </p>
          </div>
        </div>
      </section>

      {/* Internship */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Internship Experience</h2>

        <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800">
          <h3 className="text-2xl font-semibold">
            AI & ML Intern – Syber Spring Informatics
          </h3>
          <p className="text-cyan-400 mt-2">Duration: 1 Month</p>
          <ul className="list-disc list-inside text-gray-300 mt-5 space-y-3 leading-7">
            <li>Gained hands-on experience in machine learning concepts and Python-based model development.</li>
            <li>Worked on real-time datasets and applied machine learning algorithms for prediction tasks.</li>
            <li>Improved practical knowledge in data preprocessing, model building, and evaluation.</li>
          </ul>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-6 md:px-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Certifications</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:scale-[1.02] transition"
            >
              {cert}
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Interests & Activities</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            Competitive programming and algorithmic problem-solving
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            Writing technical blogs on AI, ML, and web development
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            Learning modern AI tools and real-world project development
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            Interested in hackathons and technical events
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="py-20 px-6 md:px-20 bg-gray-950">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Soft Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Communication", "Time Management", "Problem Solving", "Critical Thinking"].map((skill, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-4 text-center shadow-lg border border-gray-800"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 md:px-20">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">Contact</h2>

        <div className="bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-800 space-y-4 text-lg">
          <p>📧 Email: bonelamarathi@gmail.com</p>
          <p>📞 Phone: 8885212709</p>
          <p>🔗 GitHub: https://github.com/mahi4221</p>
          <p>💼 LinkedIn: https://www.linkedin.com/in/marathi-bonela-877404379</p>
          <p>📍 Vizianagaram, Andhra Pradesh, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 border-t border-gray-800">
        © 2026 Bonela Maruthi | AI & ML Portfolio
      </footer>
    </div>
  );
}
