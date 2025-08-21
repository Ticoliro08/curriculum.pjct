const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "HTML/CSS", level: 98 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Next.js", level: 85 }
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 90 },
        { name: "Figma", level: 80 },
        { name: "Node.js", level: 75 },
        { name: "Jest", level: 80 },
        { name: "Vite", level: 85 },
        { name: "REST APIs", level: 88 }
      ]
    }
  ];

  return (
    <section id="habilidades" className="section">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-6">Habilidades Técnicas</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Tecnologias e ferramentas que domino
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="card-elevated">
                <h3 className="text-title mb-8 text-center">{category.title}</h3>
                <div className="space-y-6">
                  {category.skills.map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-text-primary">{skill.name}</span>
                        <span className="text-caption">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-surface-secondary rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-accent-blue to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <div className="text-2xl">⚡</div>
                <div className="font-medium text-text-primary">Performance</div>
                <div className="text-caption">Otimização avançada</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl">📱</div>
                <div className="font-medium text-text-primary">Responsivo</div>
                <div className="text-caption">Mobile-first approach</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl">♿</div>
                <div className="font-medium text-text-primary">Acessibilidade</div>
                <div className="text-caption">WCAG compliant</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl">🔍</div>
                <div className="font-medium text-text-primary">SEO</div>
                <div className="text-caption">Otimização para busca</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;