const Contact = () => {
  return (
    <section id="contato" className="section">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-headline mb-6">Vamos Trabalhar Juntos</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Estou sempre aberto a novas oportunidades e projetos interessantes
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-title mb-6">Entre em Contato</h3>
                <p className="text-body text-lg leading-relaxed mb-8">
                  Interessado em colaborar? Tenho uma ideia para um projeto? 
                  Ou simplesmente quer bater um papo sobre tecnologia? 
                  Vou adorar ouvir de você!
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-blue-light rounded-full flex items-center justify-center">
                    <span className="text-accent-blue text-xl">📧</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">Email</div>
                    <a href="mailto:seu.email@exemplo.com" className="text-accent-blue hover:underline">
                      seu.email@exemplo.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-blue-light rounded-full flex items-center justify-center">
                    <span className="text-accent-blue text-xl">💼</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">LinkedIn</div>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
                      /in/seu-perfil
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-blue-light rounded-full flex items-center justify-center">
                    <span className="text-accent-blue text-xl">🐙</span>
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">GitHub</div>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
                      github.com/seu-usuario
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card-elevated">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-border-light rounded-xl focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200 bg-surface"
                    placeholder="Seu nome"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-border-light rounded-xl focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200 bg-surface"
                    placeholder="seu@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-border-light rounded-xl focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all duration-200 bg-surface resize-none"
                    placeholder="Conte-me sobre seu projeto..."
                  ></textarea>
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;