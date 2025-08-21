const Footer = () => {
  return (
    <footer className="surface-secondary py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-title mb-4">Vamos nos conectar</h3>
            <div className="flex justify-center space-x-6">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-accent-blue text-white rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all duration-200"
              >
                💼
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-text-primary text-white rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all duration-200"
              >
                🐙
              </a>
              <a 
                href="mailto:seu.email@exemplo.com"
                className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center hover:transform hover:scale-110 transition-all duration-200"
              >
                📧
              </a>
            </div>
          </div>
          
          <div className="border-t border-border-light pt-8">
            <p className="text-caption">
              © 2024 Seu Nome. Desenvolvido com React e muito ☕
            </p>
            <p className="text-caption mt-2">
              Feito com 💙 usando tecnologias modernas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;