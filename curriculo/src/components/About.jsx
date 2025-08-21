const About = () => {
  return (
    <section id="sobre" className="section">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-6">Sobre Mim</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Transformo ideias em experiências digitais memoráveis
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-body text-lg leading-relaxed">
                Sou um desenvolvedor frontend com mais de X anos de experiência, 
                especializado em React, TypeScript e tecnologias modernas de 
                desenvolvimento web. Tenho paixão por criar interfaces intuitivas 
                e funcionais que proporcionam experiências excepcionais aos usuários.
              </p>
              
              <p className="text-body text-lg leading-relaxed">
                Minha abordagem combina design thinking com desenvolvimento técnico 
                robusto, sempre priorizando performance, acessibilidade e melhores 
                práticas de desenvolvimento.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-accent-blue mb-2">50+</div>
                  <div className="text-caption">Projetos Concluídos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent-blue mb-2">X+</div>
                  <div className="text-caption">Anos de Experiência</div>
                </div>
              </div>
            </div>
            
            <div className="card-elevated">
              <div className="space-y-6">
                <h3 className="text-title mb-4">Minha Filosofia</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent-blue mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">Código Limpo</h4>
                      <p className="text-body text-sm">Escrevo código legível, maintível e bem documentado</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent-blue mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">User Experience</h4>
                      <p className="text-body text-sm">Coloco o usuário no centro de cada decisão de design</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent-blue mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-text-primary mb-1">Aprendizado Contínuo</h4>
                      <p className="text-body text-sm">Sempre buscando novas tecnologias e melhores práticas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;