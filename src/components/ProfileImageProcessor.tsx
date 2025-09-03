import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { removeBackground, loadImage } from '@/utils/backgroundRemoval';
import { Download, Upload, Loader } from 'lucide-react';

interface ProcessedImage {
  original: string;
  processed: string;
}

const ProfileImageProcessor = () => {
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processUploadedImage = async (file: File) => {
    try {
      setIsProcessing(true);
      setError(null);
      
      // Load the original image
      const originalUrl = URL.createObjectURL(file);
      const imageElement = await loadImage(file);
      
      // Remove background
      const processedBlob = await removeBackground(imageElement);
      const processedUrl = URL.createObjectURL(processedBlob);
      
      setProcessedImage({
        original: originalUrl,
        processed: processedUrl
      });
    } catch (err) {
      console.error('Error processing image:', err);
      setError('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const processExistingImage = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      
      // Process the uploaded profile image
      const imageUrl = '/lovable-uploads/aab9703c-e0bf-40f9-8193-2dbf75a6e2c4.png';
      const imageElement = await loadImage(imageUrl);
      
      // Remove background
      const processedBlob = await removeBackground(imageElement);
      const processedUrl = URL.createObjectURL(processedBlob);
      
      setProcessedImage({
        original: imageUrl,
        processed: processedUrl
      });
    } catch (err) {
      console.error('Error processing image:', err);
      setError('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processUploadedImage(file);
    }
  };

  const downloadProcessedImage = () => {
    if (processedImage?.processed) {
      const link = document.createElement('a');
      link.href = processedImage.processed;
      link.download = 'ansh-profile-no-bg.png';
      link.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-card rounded-lg border">
      <h2 className="text-2xl font-bold mb-6 text-center">Profile Image Background Remover</h2>
      
      <div className="space-y-6">
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={processExistingImage}
            disabled={isProcessing}
            className="flex items-center gap-2"
          >
            {isProcessing ? <Loader className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Process Uploaded Image
          </Button>
          
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload New Image
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="text-center p-8">
            <Loader className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Processing image... This may take a few moments.</p>
          </div>
        )}

        {/* Results */}
        {processedImage && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="font-semibold mb-2">Original Image</h3>
              <img
                src={processedImage.original}
                alt="Original"
                className="w-full max-w-sm mx-auto rounded-lg border"
              />
            </div>
            
            <div className="text-center">
              <h3 className="font-semibold mb-2">Background Removed</h3>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-lg border p-4">
                <img
                  src={processedImage.processed}
                  alt="Processed"
                  className="w-full max-w-sm mx-auto rounded-lg"
                />
              </div>
              <Button
                onClick={downloadProcessedImage}
                className="mt-4 flex items-center gap-2 mx-auto"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileImageProcessor;