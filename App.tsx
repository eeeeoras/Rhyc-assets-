import React, { useState, useMemo } from 'react';
import {
  AssetType,
  Perspective,
  ArtStyle,
  Resolution,
  assetTypeOptions,
  perspectiveOptions,
  artStyleOptions,
  resolutionOptions,
  STRUCTURE_LEVELS,
} from './constants';
import { FormState, GeneratedImage } from './types';
import { generateImage, evolveImage } from './services/geminiService';
import SectionCard from './components/SectionCard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [formState, setFormState] = useState<FormState>({
    assetType: AssetType.Object,
    perspective: Perspective.FlatTopDown,
    artStyle: ArtStyle.StylizedCartoon,
    specificStyle: '',
    assetName: 'Forja del Rinoceronte Místico',
    description:
      'La forja maestra donde se imbuyen de magia las herramientas y armas sagradas. Debe tener un yunque de granito grabado y un estante para herramientas.',
    isSeamless: false,
    colorPalette: '',
    resolution: Resolution.R256,
    isTransparent: true,
    structureLevel: '0',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([]);

  const isStructureMode = useMemo(() => formState.structureLevel !== '0', [formState.structureLevel]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormState((prevState) => ({ ...prevState, [name]: checked }));
    } else {
      setFormState((prevState) => ({ ...prevState, [name]: value }));
    }
  };
  
  const validateImageResolution = (base64Image: string, expected: number): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve(img.width === expected && img.height === expected);
      };
      img.onerror = () => {
        resolve(false);
      };
      img.src = base64Image;
    });
  };

  const buildPromptForLevel = (level: number) => {
    const template = JSON.parse(JSON.stringify(STRUCTURE_LEVELS[level]));
    template.subject.asset_name = formState.assetName || `Estructura Nivel ${level}`;
    template.subject.description = formState.description || 'Una estructura para un videojuego.';
    return JSON.stringify(template, null, 2);
  };
  
  const buildStandardPrompt = () => {
    let prompt = `Genera un asset para un videojuego 2D.`;
    prompt += `\n- **Tipo de Asset:** ${formState.assetType}.`;
    prompt += `\n- **Descripción detallada:** ${formState.description}.`;
    prompt += `\n- **Estilo de Arte:** ${formState.artStyle}.`;
    if (formState.specificStyle) prompt += `\n- **Estilo Específico (inspiración):** ${formState.specificStyle}.`;
    prompt += `\n- **Perspectiva:** ${formState.perspective}.`;
    prompt += `\n- **Resolución:** ${formState.resolution === Resolution.Free ? 'Libre' : formState.resolution}.`;
    if (formState.isSeamless && formState.assetType === AssetType.Tile) prompt += `\n- **Seamless/Tilable:** Sí, debe ser un tile repetible.`;
    if (formState.isTransparent) prompt += `\n- **Fondo:** Transparente, asset aislado.`;
    if (formState.colorPalette) prompt += `\n- **Paleta de Colores:** ${formState.colorPalette}.`;
    return prompt;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setGeneratedImages([]);
    setGeneratedPrompts([]);
    setIsLoading(true);
  
    try {
      if (formState.structureLevel === 'all') {
        const allPrompts = Array.from({ length: 6 }, (_, i) => buildPromptForLevel(i + 1));
        setGeneratedPrompts(allPrompts);
  
        let currentImageSrc = '';
        const results: GeneratedImage[] = [];
  
        // Nivel 1 - Generación inicial
        const firstPrompt = allPrompts[0];
        currentImageSrc = await generateImage(firstPrompt);
        const firstIsValid = await validateImageResolution(currentImageSrc, 256);
        results.push({ src: currentImageSrc, level: 1, resolutionValid: firstIsValid });
        setGeneratedImages([...results]); // Muestra la primera imagen
  
        // Niveles 2-6 - Evolución
        for (let i = 1; i < 6; i++) {
          const nextPrompt = allPrompts[i];
          currentImageSrc = await evolveImage(currentImageSrc, nextPrompt);
          const nextIsValid = await validateImageResolution(currentImageSrc, 256);
          results.push({ src: currentImageSrc, level: i + 1, resolutionValid: nextIsValid });
          setGeneratedImages([...results]); // Muestra la nueva imagen junto a las anteriores
        }
  
      } else {
        const targets: { level: number; prompt: string }[] = [];
        if (isStructureMode) {
          const level = parseInt(formState.structureLevel, 10);
          targets.push({ level, prompt: buildPromptForLevel(level) });
        } else {
          targets.push({ level: 0, prompt: buildStandardPrompt() });
        }
  
        setGeneratedPrompts(targets.map(t => t.prompt));
  
        const imagePromises = targets.map(async (target) => {
          const imageUrl = await generateImage(target.prompt);
          const isValid = isStructureMode ? await validateImageResolution(imageUrl, 256) : null;
          return { src: imageUrl, level: target.level, resolutionValid: isValid };
        });
  
        const results = await Promise.all(imagePromises);
        setGeneratedImages(results);
      }
  
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocurrió un error desconocido al generar la imagen.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const renderSelect = (name: keyof FormState, label: string, options: string[], disabled: boolean = false) => (
    <div className={disabled ? 'opacity-50' : ''}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <select
        id={name} name={name} value={formState[name] as string} onChange={handleChange} disabled={disabled}
        className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed"
      >
        {options.map((option) => ( <option key={option} value={option}>{option}</option>))}
      </select>
    </div>
  );
  
  const renderStructureLevelSelector = () => {
    if (formState.assetType !== AssetType.Object) return null;
    return (
       <SectionCard title="Nivel de Estructura (Opcional)" step={3} tooltipText="Elige un nivel para usar plantillas de prompt predefinidas y muy detalladas. Esto desactiva otras opciones.">
          <div>
            <label htmlFor="structureLevel" className="block text-sm font-medium text-gray-300 mb-2">Selecciona un Nivel</label>
            <select id="structureLevel" name="structureLevel" value={formState.structureLevel} onChange={handleChange} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <option value="0">Ninguno (Modo Manual)</option>
              <option value="1">Nivel 1 - Sitio Improvisado</option>
              <option value="2">Nivel 2 - Campamento Básico</option>
              <option value="3">Nivel 3 - Refugio Consolidado</option>
              <option value="4">Nivel 4 - Estructura Funcional</option>
              <option value="5">Nivel 5 - Estructura Avanzada</option>
              <option value="6">Nivel 6 - Santuario Místico</option>
              <option value="all">Todos (Genera los 6 niveles)</option>
            </select>
          </div>
          {isStructureMode && (
             <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="assetName" className="block text-sm font-medium text-gray-300 mb-2">Nombre del Asset</label>
                  <input type="text" id="assetName" name="assetName" value={formState.assetName} onChange={handleChange} placeholder="Ej: Forja del Rinoceronte" required className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Descripción Breve</label>
                  <textarea id="description" name="description" value={formState.description} onChange={handleChange} rows={3} required placeholder="Añade 1 o 2 detalles clave para la plantilla. Ej: 'Tiene un yunque de obsidiana y un fuelle mágico.'" className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                </div>
            </div>
          )}
       </SectionCard>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-purple-500 selection:text-white">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            RHYCO generador ASSETS y TAIL
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Construye el prompt perfecto para tus assets de videojuego.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <SectionCard title="Configuración Principal" step={1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderSelect('assetType', 'Tipo de Asset', assetTypeOptions)}
                {renderSelect('perspective', 'Perspectiva', perspectiveOptions, isStructureMode)}
              </div>
            </SectionCard>

            <SectionCard title="Estilo Artístico" step={2} tooltipText="Define la apariencia visual de tu asset.">
               <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isStructureMode ? 'opacity-50' : ''}`}>
                {renderSelect('artStyle', 'Estilo de Arte Principal', artStyleOptions, isStructureMode)}
                <div>
                  <label htmlFor="specificStyle" className="block text-sm font-medium text-gray-300 mb-2">Estilo Específico (Opcional)</label>
                  <input type="text" id="specificStyle" name="specificStyle" value={formState.specificStyle} onChange={handleChange} placeholder="Ej: 'Studio Ghibli'" disabled={isStructureMode} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed"/>
                </div>
              </div>
            </SectionCard>
            
            {renderStructureLevelSelector()}

            {!isStructureMode && (
              <SectionCard title="Descripción del Asset" step={3}>
                <textarea id="description" name="description" value={formState.description} onChange={handleChange} rows={4} required placeholder="Ej: 'Una espada mágica brillante clavada en una roca'" className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
              </SectionCard>
            )}

            <SectionCard title="Detalles Técnicos" step={4}>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${isStructureMode ? 'opacity-50' : ''}`}>
                {renderSelect('resolution', 'Resolución (para Pixel Art)', resolutionOptions, isStructureMode)}
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input id="isSeamless" name="isSeamless" type="checkbox" checked={formState.isSeamless} onChange={handleChange} disabled={isStructureMode || formState.assetType !== AssetType.Tile} className="h-4 w-4 text-indigo-600 bg-gray-700 border-gray-500 rounded focus:ring-indigo-500 disabled:cursor-not-allowed"/>
                    <label htmlFor="isSeamless" className={`ml-3 block text-sm font-medium ${(isStructureMode || formState.assetType !== AssetType.Tile) ? 'text-gray-500' : 'text-gray-300'}`}>
                      Seamless / Tilable
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input id="isTransparent" name="isTransparent" type="checkbox" checked={formState.isTransparent} onChange={handleChange} disabled={isStructureMode} className="h-4 w-4 text-indigo-600 bg-gray-700 border-gray-500 rounded focus:ring-indigo-500 disabled:cursor-not-allowed"/>
                    <label htmlFor="isTransparent" className={`ml-3 block text-sm font-medium ${isStructureMode ? 'text-gray-500' : 'text-gray-300'}`}>
                      Fondo Transparente
                    </label>
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="sticky top-8">
              <SectionCard title="Resultado" step={5}>
                <div className="bg-gray-900/70 border border-gray-700 rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                  {isLoading && <div className="flex flex-col items-center"><Spinner /><p className="mt-2 text-sm text-gray-400">Generando, esto puede tardar...</p></div>}
                  {error && <div className="text-red-400 text-center">{error}</div>}
                  {generatedImages.length > 0 && !isLoading && !error && (
                    <div className={`grid gap-4 ${generatedImages.length > 1 ? 'grid-cols-3' : 'grid-cols-1'}`}>
                      {generatedImages.map((img) => (
                        <div key={img.level} className="relative">
                          <img src={img.src} alt={`Generated asset level ${img.level}`} className="rounded-lg max-w-full h-auto" />
                          {img.level > 0 && <div className="absolute top-1 left-1 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">Nivel {img.level}</div>}
                          {isStructureMode && img.resolutionValid !== null && (
                             <div className={`absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-white ${img.resolutionValid ? 'bg-green-600' : 'bg-red-600'}`} title={img.resolutionValid ? 'Resolución 256x256 OK' : 'Error de Resolución'}>
                               {img.resolutionValid ? '✓' : '⚠️'}
                             </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {!isLoading && !error && generatedImages.length === 0 && (
                    <div className="text-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <p className="mt-2 text-sm">La imagen generada aparecerá aquí.</p>
                    </div>
                  )}
                </div>
                <button type="submit" disabled={isLoading} className="mt-6 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                  {isLoading ? <><Spinner /> Generando...</> : 'Generar Asset'}
                </button>
              </SectionCard>

              {generatedPrompts.length > 0 && (
                <SectionCard title="Prompt Utilizado" step={6}>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {generatedPrompts.map((prompt, index) => (
                      <pre key={index} className="text-gray-300 text-xs whitespace-pre-wrap bg-gray-900/70 p-3 rounded-md border border-gray-700 font-mono">
                        {prompt}
                      </pre>
                    ))}
                  </div>
                </SectionCard>
              )}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default App;