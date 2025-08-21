const Projects = () => {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "Plataforma completa de e-commerce com React, TypeScript e integração com APIs de pagamento. Interface moderna e responsiva com foco na experiência do usuário.",
      image: "🛒",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Stripe API"],
      link: "#",
      github: "#"
    },
    {
      title: "Dashboard Analytics",
      description: "Dashboard interativo para análise de dados com gráficos dinâmicos, filtros avançados e visualizações em tempo real.",
      image: "📊",
      technologies: ["React", "Chart.js", "Node.js", "MongoDB"],
      link: "#",
      github: "#"
    },
    {
      title: "Task Management App",
      description: "Aplicativo de gerenciamento de tarefas com drag & drop, notificações em tempo real e colaboração em equipe.",
      image: "✅",
      technologies: ["React", "TypeScript", "Socket.io", "Express"],
      link: "#",
      github: "#"
    },
    {
      title: "Portfolio Website",
      description: "Site portfolio responsivo com animações suaves, otimizado para performance e SEO, desenvolvido com as melhores práticas.",
      image: "🎨",
      technologies: ["React", "Framer Motion", "Tailwind CSS", "Vite"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projetos" className="section section-alt">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-6">Projetos em Destaque</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Alguns dos meus trabalhos mais recentes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="card-elevated group">
                <div className="text-6xl text-center mb-6">{project.image}</div>
                
                <h3 className="text-title mb-4">{project.title}</h3>
                <p className="text-body mb-6">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-accent-blue-light text-accent-blue text-sm font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a 
                    href={project.link} 
                    className="btn-primary flex-1 text-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver Projeto
                  </a>
                  <a 
                    href={project.github} 
                    className="btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Ver Todos os Projetos no GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;