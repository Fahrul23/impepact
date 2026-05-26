import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Navbar, Footer, Stepper } from '@/components';
import { BOX_TYPES, getVisibleSteps, NEXT_BUTTON_TEXT } from './constants';
import ModelStep from './components/ModelStep';
import SizeStep from './components/SizeStep';
import MaterialStep from './components/MaterialStep';
import ColorStep from './components/ColorStep';
import FinishingStep from './components/FinishingStep';
import UploadStep from './components/UploadStep';
import QuantityStep from './components/QuantityStep';

const CustomOrderPage = () => {
  const { boxType } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState(null);
  const [sizes, setSizes] = useState({
    panjang: '',
    lebar: '',
    tinggi: '',
  });
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [selectedThickness, setSelectedThickness] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedFinishing, setSelectedFinishing] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState('');

  const boxData = BOX_TYPES[boxType];

  if (!boxData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-color-black mb-4">Tipe Box Tidak Ditemukan</h2>
          <button
            onClick={() => navigate('/custom-packaging')}
            className="text-color-primary hover:underline"
          >
            Kembali ke Custom Packaging
          </button>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    // Total step yang sebenarnya adalah 8
    if (currentStep < 8) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSizeChange = (field, value) => {
    setSizes(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Check if current step is valid to proceed
  const isStepValid = () => {
    if (currentStep === 1) {
      return selectedModel !== null;
    }
    if (currentStep === 2) {
      // Check if all size fields have values and are greater than 0
      return sizes.panjang > 0 && sizes.lebar > 0 && sizes.tinggi > 0;
    }
    if (currentStep === 3) {
      // Check if material and thickness are selected
      return selectedMaterial !== null && selectedThickness !== null;
    }
    if (currentStep === 4) {
      // Check if color is selected
      return selectedColor !== null;
    }
    if (currentStep === 5) {
      // Check if finishing is selected
      return selectedFinishing !== null;
    }
    if (currentStep === 6) {
      // Check if file is uploaded (note is optional)
      return uploadedFile !== null;
    }
    if (currentStep === 7) {
      // Check if quantity is selected
      return quantity !== '';
    }
    // For other steps, allow to proceed (will be implemented later)
    return true;
  };

  return (
    <div className="min-h-screen flex flex-col bg-color-white">
      <Navbar />

      <main className="flex-1 px-6 md:px-10 lg:px-16 py-8 md:py-12">
        {/* Stepper */}
        <div className="w-full max-w-7xl mx-auto mb-8">
          <Stepper steps={getVisibleSteps(currentStep)} currentStep={currentStep} />
        </div>

        {/* Navigation Buttons - Below Stepper, Floating Right */}
        <div className="w-full max-w-7xl mx-auto mb-12">
          <div className="flex items-center justify-end gap-4">
            {/* Back Button - Circle */}
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="w-[28px] h-[28px] md:w-[34px] md:h-[34px] rounded-full border-2 border-color-secondary flex items-center justify-center text-color-secondary hover:bg-color-secondary hover:text-white hover:scale-110 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-color-secondary disabled:hover:scale-100 flex-shrink-0"
            >
              <ChevronLeft size={16} className="md:w-5 md:h-5" />
            </button>

            {/* Next Button - Rounded Rectangle */}
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex items-center gap-2 md:gap-3 pl-6 md:pl-8 pr-0 h-[28px] md:h-[34px] rounded-full bg-color-secondary text-white font-semibold text-xs md:text-sm hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-sm hover:shadow-md"
            >
              <span>{NEXT_BUTTON_TEXT[currentStep]}</span>
              <div className="w-[28px] h-[28px] md:w-[34px] md:h-[34px] rounded-full bg-white border-2 border-color-secondary flex items-center justify-center flex-shrink-0">
                <ChevronRight size={14} className="md:w-4 md:h-4 text-color-secondary" />
              </div>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left Side - Info (2 columns = 40%) */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="text-color-black">Custom</span>
                <br />
                <span className="text-color-secondary">{boxData.title}</span>
              </h1>
              <div className="border-l-4 border-color-secondary pl-4 py-2 my-6">
                <p className="text-color-gray text-sm leading-relaxed">
                  {boxData.description}
                </p>
              </div>

              {/* WhatsApp Consultation Box */}
              <div className="bg-color-secondary rounded-xl p-6 mt-8">
                <p className="text-white text-sm mb-4">
                  Jika masih ada yang ingin ditanyakan seputar custom packaging Box ini bisa langsung hubungi kami via whatsapp
                </p>
                <button className="bg-white hover:bg-gray-50 text-color-primary font-semibold px-6 py-3 rounded-lg transition-colors duration-300">
                  Konsultasikan sekarang
                </button>
              </div>
            </div>

            {/* Right Side - Step Content (3 columns = 60%) */}
            <div className="lg:col-span-3">
              {/* Step 1: Model Selection */}
              {currentStep === 1 && (
                <ModelStep
                  models={boxData.models}
                  selectedModel={selectedModel}
                  onModelSelect={setSelectedModel}
                />
              )}

              {/* Step 2: Size Input */}
              {currentStep === 2 && (
                <SizeStep
                  sizes={sizes}
                  onSizeChange={handleSizeChange}
                />
              )}

              {/* Step 3: Material Selection */}
              {currentStep === 3 && (
                <MaterialStep
                  selectedMaterial={selectedMaterial}
                  selectedThickness={selectedThickness}
                  onMaterialSelect={setSelectedMaterial}
                  onThicknessSelect={setSelectedThickness}
                />
              )}

              {/* Step 4: Color Selection */}
              {currentStep === 4 && (
                <ColorStep
                  selectedColor={selectedColor}
                  onColorSelect={setSelectedColor}
                />
              )}

              {/* Step 5: Finishing Selection */}
              {currentStep === 5 && (
                <FinishingStep
                  selectedFinishing={selectedFinishing}
                  onFinishingSelect={setSelectedFinishing}
                />
              )}

              {/* Step 6: Upload File */}
              {currentStep === 6 && (
                <UploadStep
                  uploadedFile={uploadedFile}
                  note={note}
                  onFileUpload={setUploadedFile}
                  onNoteChange={setNote}
                />
              )}

              {/* Step 7: Quantity Selection */}
              {currentStep === 7 && (
                <QuantityStep
                  quantity={quantity}
                  onQuantityChange={(e) => setQuantity(e.target.value)}
                />
              )}

              {/* Step 8: Placeholder for future step */}
              {currentStep > 7 && (
                <div className="text-center py-12">
                  <p className="text-color-gray">Step {currentStep} - Belum diimplementasi</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CustomOrderPage;
