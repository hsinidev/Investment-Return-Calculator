import React, { useState, useEffect, useRef } from 'react';

// Modal Component defined within ThemeLayout to keep it self-contained
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6 m-4 border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-cyan-400">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
        </div>
        <div className="prose prose-invert max-w-none prose-p:text-gray-300 prose-headings:text-gray-100">
            {children}
        </div>
      </div>
    </div>
  );
};


const ThemeLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (modalName: string) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let rotation = 0;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const stars: { x: number; y: number; z: number }[] = [];
    const numStars = 1500;
    
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            z: Math.random() * canvas.width
        });
    }

    const draw = () => {
        ctx.fillStyle = "rgba(10, 10, 25, 1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        
        // Nebula effect
        rotation += 0.0005;
        ctx.rotate(rotation);
        
        const grad1 = ctx.createRadialGradient(0, 0, 0, 0, 0, canvas.width * 0.7);
        grad1.addColorStop(0, 'rgba(100, 150, 255, 0.1)');
        grad1.addColorStop(1, 'rgba(100, 150, 255, 0)');
        ctx.fillStyle = grad1;
        ctx.fillRect(-canvas.width, -canvas.height, canvas.width * 2, canvas.height * 2);

        const grad2 = ctx.createRadialGradient(canvas.width * 0.3, canvas.height * 0.2, 0, canvas.width * 0.3, canvas.height * 0.2, canvas.width * 0.5);
        grad2.addColorStop(0, 'rgba(200, 100, 255, 0.08)');
        grad2.addColorStop(1, 'rgba(200, 100, 255, 0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(-canvas.width, -canvas.height, canvas.width * 2, canvas.height * 2);
        
        ctx.restore();

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);

        // Starfield
        stars.forEach(star => {
            star.z -= 0.7;
            if (star.z <= 0) {
                star.x = (Math.random() - 0.5) * canvas.width * 2;
                star.y = (Math.random() - 0.5) * canvas.height * 2;
                star.z = canvas.width;
            }

            const k = 128 / star.z;
            const px = star.x * k;
            const py = star.y * k;
            const size = (1 - star.z / canvas.width) * 3;

            const shade = parseInt((1 - star.z / canvas.width) * 255 as any);
            ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.restore();
        animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
        window.removeEventListener('resize', resizeCanvas);
        cancelAnimationFrame(animationFrameId);
    };
}, []);

  const modalContent: { [key: string]: { title: string, content: React.ReactNode } } = {
    about: { title: 'About Us', content: <p>We provide top-tier financial calculation tools to empower individuals to make informed decisions about their financial future.</p> },
    contact: { title: 'Contact', content: <p>For inquiries, please reach out to us at <a href="mailto:hsini.web@gmail.com" className="text-cyan-400">hsini.web@gmail.com</a> or visit <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400">doodax.com</a>.</p> },
    guide: { title: 'User Guide', content: <p>Enter your initial investment, annual interest rate, the number of years you plan to invest, and how often the interest is compounded. Click "Calculate Future Value" to see your potential growth.</p> },
    privacy: { title: 'Privacy Policy', content: <p>We respect your privacy. This application does not collect or store any personal data entered into the calculator. All calculations are performed locally in your browser.</p> },
    terms: { title: 'Terms of Service', content: <p>This tool is for informational purposes only and should not be considered financial advice. We are not liable for any decisions made based on the results provided.</p> },
    dmca: { title: 'DMCA', content: <p>If you believe your copyrighted work has been infringed, please contact us with the necessary information at <a href="mailto:hsini.web@gmail.com" className="text-cyan-400">hsini.web@gmail.com</a>.</p> },
  };

  const navLinks = [
    { name: 'About', key: 'about' },
    { name: 'Contact', key: 'contact' },
    { name: 'Guide', key: 'guide' },
    { name: 'Privacy', key: 'privacy' },
    { name: 'Terms', key: 'terms' },
    { name: 'DMCA', key: 'dmca' },
  ];

  return (
    <div className="relative min-h-screen text-white font-sans">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0"></canvas>
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="py-4 px-4 sm:px-6 lg:px-8 bg-black bg-opacity-30 backdrop-blur-md sticky top-0 border-b border-gray-800">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl md:text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              Investment Return Calculator
            </h1>
            <nav className="hidden md:flex space-x-4">
              {navLinks.map(link => (
                 <button key={link.key} onClick={() => openModal(link.key)} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                    {link.name}
                 </button>
              ))}
            </nav>
            <div className="md:hidden">
              <select onChange={(e) => openModal(e.target.value)} className="bg-gray-800 border border-gray-700 rounded px-2 py-1">
                <option>Menu</option>
                 {navLinks.map(link => (
                    <option key={link.key} value={link.key}>{link.name}</option>
                 ))}
              </select>
            </div>
          </div>
        </header>

        <div className="flex-grow">
          {children}
        </div>

        <footer className="py-4 px-4 sm:px-6 lg:px-8 bg-black bg-opacity-30 backdrop-blur-md border-t border-gray-800">
          <div className="container mx-auto text-center text-gray-400 text-sm">
            <p className="mb-1">
              <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold transition-colors" style={{color: '#FFD700', textShadow: '0 0 5px #FFD700'}}>
                Powered by HSINI MOHAMED
              </a>
            </p>
            <p>
              <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">doodax.com</a> | <a href="mailto:hsini.web@gmail.com" className="hover:text-cyan-400 transition-colors">hsini.web@gmail.com</a>
            </p>
          </div>
        </footer>

        {activeModal && (
          <Modal isOpen={!!activeModal} onClose={closeModal} title={modalContent[activeModal].title}>
            {modalContent[activeModal].content}
          </Modal>
        )}
      </div>
    </div>
  );
};

export default ThemeLayout;