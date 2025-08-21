const Experience = () => {
  const experiences = [
    {
      title: "Senior Frontend Developer",
      company: "Tech Company",
      period: "2023 - Presente",
      description: "Lidero o desenvolvimento de aplicações React complexas, mentoro desenvolvedores júnior e implemento melhores práticas de código.",
      achievements: [
        "Reduziu tempo de carregamento em 40%",
        "Implementou sistema de design reutilizável",
        "Liderou migração para TypeScript"
      ]
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency",
      period: "2021 - 2023",
      description: "Desenvolvi interfaces responsivas para diversos clientes, focando em performance e experiência do usuário.",
      achievements: [
        "Desenvolveu 25+ projetos web",
        "Implementou testes automatizados",
        "Otimizou SEO e acessibilidade"
      ]
    },
    {
      title: "Junior Developer",
      company: "Startup",
      period: "2020 - 2021",
      description: "Iniciei minha carreira desenvolvendo componentes React e colaborando em projetos ágeis.",
      achievements: [
        "Contribuiu para MVP do produto",
        "Aprendeu metodologias ágeis",
        "Desenvolveu skills em Git/GitHub"
      ]
    }
  ];

  return (
    <section id="experiencia" className="section section-alt">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-6">Experiência Profissional</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Minha jornada no desenvolvimento frontend
            </p>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="card-elevated">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div>
                    <h3 className="text-title mb-2">{exp.title}</h3>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-accent-blue font-medium">{exp.company}</span>
                      <span className="text-caption">{exp.period}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-body mb-6">{exp.description}</p>
                
                <div>
                  <h4 className="font-medium text-text-primary mb-3">Principais Conquistas:</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-blue mt-2 flex-shrink-0"></div>
                        <span className="text-body text-sm">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;