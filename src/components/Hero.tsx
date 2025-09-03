import { Mail, MapPin, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import jsPDF from 'jspdf';
import { useState } from 'react';

const Hero = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const loadImageAsBase64 = async (url: string): Promise<string> => {
    try {
      console.log(`Fetching image: ${url}`);
      const response = await fetch(url);
      
      if (!response.ok) {
        console.error(`HTTP Error ${response.status}: ${response.statusText}`);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      let binary = '';
      bytes.forEach(byte => binary += String.fromCharCode(byte));
      const base64 = btoa(binary);
      const dataUrl = `data:image/png;base64,${base64}`;
      
      console.log(`Image loaded successfully: ${url} (${arrayBuffer.byteLength} bytes)`);
      return dataUrl;
    } catch (error) {
      console.error(`Failed to load image ${url}:`, error);
      throw error;
    }
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      toast({
        title: "Generating PDF",
        description: "Please wait while we prepare your resume...",
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      console.log('Starting PDF generation...');

      // Load images using fetch to avoid CORS issues
      const image1Url = '/lovable-uploads/a3993b46-ad89-4f02-acd1-0e1779330f69.png';
      const image2Url = '/lovable-uploads/63a4c299-5b04-450a-952e-f0127eef8aa9.png';

      console.log('Fetching images as base64...', image1Url, image2Url);

      const [imgData1, imgData2] = await Promise.all([
        loadImageAsBase64(image1Url),
        loadImageAsBase64(image2Url)
      ]);

      console.log('Both images loaded as base64, adding to PDF...');

      // Add first page with first image
      const imgWidth = 190; // A4 width minus margins
      const imgHeight = 270; // Adjusted height to fit A4
      
      pdf.addImage(imgData1, 'PNG', 10, 10, imgWidth, imgHeight);

      // Add new page for second image
      pdf.addPage();
      pdf.addImage(imgData2, 'PNG', 10, 10, imgWidth, imgHeight);

      // Save PDF
      pdf.save('Ansh_Tripathi_Resume.pdf');
      
      console.log('PDF generated and saved successfully');
      toast({
        title: "Success!",
        description: "Your resume PDF has been downloaded successfully.",
      });

    } catch (error) {
      console.error('Error generating PDF:', error);
      
      toast({
        title: "PDF Generation Failed", 
        description: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: "destructive",
      });

      // Fallback to original PDF download
      try {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Ansh_Tripathi_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
          title: "Fallback PDF Downloaded",
          description: "Downloaded the backup resume PDF.",
        });
      } catch (fallbackError) {
        console.error('Fallback download also failed:', fallbackError);
        toast({
          title: "Download Failed",
          description: "Unable to download resume. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-12 animate-fade-in">
          {/* Welcome Message */}
          <div className="inline-flex items-center space-x-3 bg-primary/10 border border-primary/20 rounded-full px-6 py-3 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">Welcome to my portfolio</span>
          </div>

          {/* Main Title */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="block mb-4 text-muted-foreground/60 text-xl md:text-2xl font-normal">
                Meet
              </span>
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Ansh Tripathi
              </span>
            </h1>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-lg opacity-70"></div>
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary/30">
                <img
                  src="/lovable-uploads/1496ec20-a6a9-4050-a668-8ba022ee1acf.png"
                  alt="Ansh Tripathi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-primary to-accent rounded-full px-4 py-2 flex items-center justify-center text-xs font-bold text-primary-foreground">
                developer
              </div>
            </div>
          </div>

          {/* Role Title */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="text-2xl md:text-3xl font-light text-muted-foreground">
              I'm a{" "}
              <span className="text-primary font-semibold">Full Stack Developer</span>{" "}
              &{" "}
              <span className="text-accent font-semibold">Data Analyst</span>
            </div>
          </div>

          {/* Bio Text */}
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.5s" }}>
            Building intelligent web solutions with modern technologies. Passionate about creating seamless digital experiences through clean code and innovative design. Specialized in AI/ML, cybersecurity, and full-stack development.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <Button
              variant="outline"
              size="lg"
              className="portfolio-card group"
              onClick={generatePDF}
              disabled={isGenerating}
            >
              <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              {isGenerating ? "Generating PDF..." : "Download Resume"}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 hover:border-primary text-primary hover:bg-primary/10 font-medium px-8 py-3 text-lg rounded-full group"
              onClick={scrollToContact}
            >
              <Mail className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Contact Me
            </Button>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center space-x-2 text-muted-foreground/80 animate-fade-in" style={{ animationDelay: "0.7s" }}>
            <MapPin className="w-4 h-4" />
            <span>Etawah, Uttar Pradesh, India</span>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-16 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center animate-bounce">
              <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;