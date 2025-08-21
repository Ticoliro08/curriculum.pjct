const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6" style={{ background: 'var(--gradient-hero)' }}>
      <div className="container mx-auto text-center">
        <div className="animate-fade-up">
          <h1 className="text-display mb-6">
            Olá, eu sou <br />
            <span className="bg-gradient-to-r from-accent-blue to-blue-600 bg-clip-text text-transparent">
              Seu Nome
            </span>
          </h1>
          
          <p className="text-body text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed">
            Desenvolvedor Frontend apaixonado por criar experiências digitais 
            excepcionais com foco em design, performance e usabilidade.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Ver Projetos
            </button>
            <button 
              onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
            >
              Sobre Mim
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;