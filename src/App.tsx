import React, { useState, useEffect } from 'react';

export default function App() {
  const [isEditMode, setIsEditMode] = useState(true);
  const [heroImage, setHeroImage] = useState('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=90');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');

  // Synchronize document.body classes with the editor mode for correct style rules
  useEffect(() => {
    if (isEditMode) {
      document.body.classList.remove('preview-mode');
      document.body.classList.add('edit-mode');
    } else {
      document.body.classList.remove('edit-mode');
      document.body.classList.add('preview-mode');
    }
  }, [isEditMode]);

  const toggleEditorMode = () => {
    setIsEditMode(!isEditMode);
  };

  const openImageModal = () => {
    if (!isEditMode) return;
    setIsModalOpen(true);
  };

  const closeImageModal = () => {
    setIsModalOpen(false);
  };

  const applyPreset = (url: string) => {
    setHeroImage(url);
    closeImageModal();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result && typeof e.target.result === 'string') {
          setHeroImage(e.target.result);
          closeImageModal();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const applyUrlImage = () => {
    const url = imageUrlInput.trim();
    if (url) {
      setHeroImage(url);
      closeImageModal();
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 flex flex-col items-center">
      
      {/* HEADER CONTROL BAR */}
      <header className="editor-ui-element fixed top-0 left-0 right-0 h-16 bg-slate-955/95 backdrop-blur-md border-b border-slate-800 z-50 px-6 flex items-center justify-between text-white shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#839BB0] animate-pulse"></div>
          <h1 className="font-tech font-bold text-xs tracking-widest uppercase text-slate-300">
            JAE'S SOURCING &bull; Estúdio Industrial Block (Capa)
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button 
            id="modeToggleBtn" 
            onClick={toggleEditorMode} 
            className={`px-4 py-2 rounded-full text-xs font-tech font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer border ${
              isEditMode 
                ? 'bg-slate-900 hover:bg-slate-800 text-[#839BB0] border-[#839BB0]/40' 
                : 'bg-green-900/30 border-green-500/50 text-green-400'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            <span>{isEditMode ? 'Modo de Edição' : 'Modo de Visualização'}</span>
          </button>

          <button 
            onClick={() => window.print()} 
            className="bg-[#022B3A] hover:bg-slate-900 text-white font-tech font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-full transition-all shadow-lg flex items-center gap-2 cursor-pointer border border-slate-700"
          >
            <svg className="w-4 h-4 text-[#839BB0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 0 1-2-2V5a2 2 0 0 1-2-2H5a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h2m2 4h6a2 2 0 0 1 2-2v-4a2 2 0 0 1-2-2H9a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2zm8-12V5a2 2 0 0 1-2-2H9a2 2 0 0 1-2 2v4h10z"/>
            </svg>
            <span>Imprimir / Salvar PDF</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main id="pagesContainer" className="flex flex-col items-center">
        
        {/* PAGE 1: COVER PAGE */}
        <div className="a4-page p-[14mm_18mm_12mm_18mm] flex flex-col justify-between" id="page_1">
          
          {/* ZONE 1: SMALL BRAND IDENTIFICATION AT THE TOP */}
          <div className="text-center pt-2 pb-5">
            <h2 
              contentEditable={isEditMode}
              suppressContentEditableWarning={true}
              className="font-tech text-xl tracking-[0.22em] font-extrabold uppercase text-jae-ink focus:outline-none"
            >
              JAE'S SOURCING
            </h2>
            <span 
              contentEditable={isEditMode}
              suppressContentEditableWarning={true}
              className="font-tech text-[8px] font-bold tracking-[0.35em] text-jae-steel uppercase block mt-1 focus:outline-none"
            >
              AQUISIÇÃO INDUSTRIAL &bull; ÁFRICA AUSTRAL
            </span>
          </div>

          {/* ZONE 2: LARGE HERO PHOTOGRAPH */}
          <div className="relative w-full h-[52%] hero-photo-container my-1 border border-jae-ink/10">
            
            {/* Industrial Supply Hero Photograph */}
            <img 
              id="heroImage" 
              src={heroImage} 
              alt="Logística e Maquinário Industrial" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            
            {/* Subtle Neutral Lighting Overlay */}
            <div className="absolute inset-0 bg-[#022B3A]/10 pointer-events-none"></div>

            {/* Hover Image Replacement Trigger */}
            {isEditMode && (
              <div 
                className="photo-hover-overlay absolute inset-0 bg-[#022B3A]/60 backdrop-blur-xs opacity-0 transition-opacity flex items-center justify-center cursor-pointer z-30" 
                onClick={openImageModal}
              >
                <div className="bg-white text-jae-ink font-tech text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2">
                  <svg className="w-4 h-4 text-jae-steel" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 0 1 2-2h0.93a2 2 0 0 0 1.664-.89l0.812-1.22A2 2 0 0 1 10.07 4h3.86a2 2 0 0 1 1.664.89l0.812 1.22A2 2 0 0 0 18.07 7H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/>
                    <circle cx="12" cy="13" r="3"/>
                  </svg>
                  <span>Substituir Foto Industrial</span>
                </div>
              </div>
            )}

          </div>

          {/* ZONE 3: LARGE BLOCK INDUSTRIAL TITLE */}
          <div className="pt-5 pb-3">
            <h1 
              contentEditable={isEditMode}
              suppressContentEditableWarning={true}
              className="hero-block-title focus:outline-none"
            >
              AQUISIÇÃO
            </h1>
          </div>

          {/* BOTTOM INFORMATION STRIP & METADATA */}
          <div className="pt-3 border-t-2 border-jae-ink space-y-4">
            
            {/* 4 Small Block Metadata Columns */}
            <div className="grid grid-cols-4 gap-4 text-jae-ink font-sans">
              
              {/* Block 1 */}
              <div className="space-y-0.5">
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[10px] font-extrabold uppercase font-tech block text-jae-ink focus:outline-none"
                >
                  Suprimentos Industriais
                </span>
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[9.5px] font-semibold text-jae-steel block focus:outline-none"
                >
                  Catálogo 2026
                </span>
              </div>

              {/* Block 2 */}
              <div className="space-y-0.5">
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[10px] font-extrabold uppercase font-tech block text-jae-ink focus:outline-none"
                >
                  África Austral
                </span>
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[9.5px] font-semibold text-jae-steel block focus:outline-none"
                >
                  Soluções de Aquisição
                </span>
              </div>

              {/* Block 3 */}
              <div className="space-y-0.5">
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[10px] font-extrabold uppercase font-tech block text-jae-ink focus:outline-none"
                >
                  Equipamentos, Peças
                </span>
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[9.5px] font-semibold text-jae-steel block focus:outline-none"
                >
                  & Suprimentos Industriais
                </span>
              </div>

              {/* Block 4 */}
              <div className="space-y-0.5">
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[10px] font-extrabold uppercase font-tech block text-jae-ink focus:outline-none"
                >
                  +27 84 828 7341
                </span>
                <span 
                  contentEditable={isEditMode} 
                  suppressContentEditableWarning={true}
                  className="text-[9.5px] font-semibold text-jae-steel block focus:outline-none"
                >
                  sourcing@jaesautoparts.co.za
                </span>
              </div>

            </div>

            {/* Corporate Registration Footnote */}
            <div className="flex justify-between items-center text-[8px] font-tech font-bold tracking-wider text-jae-steel border-t border-jae-line pt-2 uppercase">
              <span 
                contentEditable={isEditMode}
                suppressContentEditableWarning={true}
                className="focus:outline-none"
              >
                JAES AUTO PARTS AND MORE (PTY) LTD
              </span>
              <span 
                contentEditable={isEditMode}
                suppressContentEditableWarning={true}
                className="focus:outline-none"
              >
                Reg No: 2025/792576/07
              </span>
              <span>PÁGINA 01</span>
            </div>

          </div>

        </div>

      </main>

      {/* IMAGE SELECTION MODAL */}
      {isModalOpen && (
        <div className="editor-ui-element fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4">
          <div className="bg-[#022B3A] text-white w-full max-w-lg rounded-2xl p-6 border border-slate-700 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 class="font-tech font-bold text-lg text-[#839BB0] uppercase tracking-wider">
                Substituir Foto Principal
              </h3>
              <button onClick={closeImageModal} className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Quick Preset Selector */}
            <div className="space-y-2">
              <label className="font-tech text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Opção 1: Selecionar Predefinição Industrial de Alta Resolução
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => applyPreset('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=90')} 
                  className="h-16 rounded-lg overflow-hidden border border-slate-700 hover:border-[#839BB0] cursor-pointer"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=80" 
                    alt="Logística de Contêineres" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                    title="Logística de Contêineres"
                  />
                </button>
                <button 
                  onClick={() => applyPreset('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=90')} 
                  className="h-16 rounded-lg overflow-hidden border border-slate-700 hover:border-[#839BB0] cursor-pointer"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80" 
                    alt="Maquinário Industrial" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                    title="Maquinário Industrial"
                  />
                </button>
                <button 
                  onClick={() => applyPreset('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=90')} 
                  className="h-16 rounded-lg overflow-hidden border border-slate-700 hover:border-[#839BB0] cursor-pointer"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=300&q=80" 
                    alt="Frete & Transporte" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                    title="Frete & Transporte"
                  />
                </button>
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-2 pt-2 border-t border-slate-700">
              <label className="font-tech text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Opção 2: Carregar Arquivo Local
              </label>
              <input 
                type="file" 
                id="localFileInput" 
                accept="image/*" 
                onChange={handleFileUpload} 
                className="text-xs text-slate-300 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-tech file:font-bold file:bg-white file:text-[#022B3A] hover:file:bg-slate-200 cursor-pointer"
              />
            </div>

            {/* URL Input */}
            <div className="space-y-2 pt-2 border-t border-slate-700">
              <label className="font-tech text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Opção 3: Colar URL da Imagem
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  id="imageUrlInput" 
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-white flex-1 focus:outline-none focus:border-[#839BB0]" 
                  placeholder="https://images.unsplash.com/..."
                />
                <button 
                  onClick={applyUrlImage} 
                  className="bg-white hover:bg-slate-200 text-[#022B3A] font-tech text-xs px-4 py-2 rounded-lg font-bold cursor-pointer"
                >
                  Aplicar
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button 
                onClick={closeImageModal} 
                className="bg-slate-800 hover:bg-slate-700 text-xs px-4 py-2 rounded-full font-bold cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
