import { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'surface-glass border-b border-border-light' : ''
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-title font-semibold">
            Seu Nome
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-body hover:text-text-primary transition-colors duration-200"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('experiencia')}
              className="text-body hover:text-text-primary transition-colors duration-200"
            >
              Experiência
            </button>
            <button 
              onClick={() => scrollToSection('habilidades')}
              className="text-body hover:text-text-primary transition-colors duration-200"
            >
              Habilidades
            </button>
            <button 
              onClick={() => scrollToSection('projetos')}
              className="text-body hover:text-text-primary transition-colors duration-200"
            >
              Projetos
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="btn-primary"
            >
              Contato
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;