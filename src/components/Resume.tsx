import { Download, MapPin, Mail, Phone, Calendar, Award, GraduationCap, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import jsPDF from 'jspdf';
import { useState } from 'react';
const Resume = () => {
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
  return <section id="resume" className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 glow-text">Resume</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my professional experience, education, and achievements.
          </p>
          <div className="mt-6">
            <Button 
              variant="outline" 
              size="lg" 
              className="portfolio-card group" 
              onClick={generatePDF}
              disabled={isGenerating}
            >
              <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
              {isGenerating ? "Generating PDF..." : "Download PDF Resume"}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Contact & Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Info */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>ansht8775@gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>+91 95201 33185</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>Etawah, Uttar Pradesh</span>
                </div>
              </CardContent>
            </Card>

            {/* Professional Summary */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle>Professional Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Passionate Full Stack Developer and AI/ML enthusiast with expertise in modern web technologies. 
                  Experienced in building scalable applications using React, Node.js, and cloud technologies. 
                  Strong problem-solving skills with a focus on creating innovative solutions.
                </p>
              </CardContent>
            </Card>

            {/* Technical Skills */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle>Tech Stack</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-primary mb-2">Frontend</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">Tailwind CSS</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">HTML</Badge>
                    <Badge variant="secondary">CSS</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-primary mb-2">Backend</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">Flask</Badge>
                    <Badge variant="secondary">Express.js</Badge>
                    <Badge variant="secondary">REST APIs</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-primary mb-2">Mobile</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Flutter</Badge>
                    <Badge variant="secondary">React Native</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-primary mb-2">Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Git</Badge>
                    <Badge variant="secondary">Firebase</Badge>
                    <Badge variant="secondary">PythonAnywhere</Badge>
                    <Badge variant="secondary">Vercel</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-primary mb-2">ML/Analytics</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Power BI</Badge>
                    <Badge variant="secondary">Pandas</Badge>
                    <Badge variant="secondary">NumPy</Badge>
                    <Badge variant="secondary">Scikit-learn</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Experience & Education */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Experience */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Professional Experience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-l-2 border-primary/20 pl-4 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">Full Stack Developer</h3>
                    <p className="text-primary font-medium">Freelance</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>2025 - Present</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Developed responsive web applications using React, TypeScript, and modern CSS frameworks</li>
                      <li>Built RESTful APIs with Node.js and Express, integrating with various databases</li>
                      <li>Implemented AI/ML features using Python and TensorFlow for data analysis projects</li>
                      <li>Collaborated with clients to deliver custom solutions meeting specific business requirements</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">AI/ML Developer</h3>
                    <p className="text-primary font-medium">Personal Projects</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>2025 - Present</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Created machine learning models for image classification and natural language processing</li>
                      <li>Developed data visualization dashboards using Python libraries and React</li>
                      <li>Experimented with deep learning frameworks for computer vision applications</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-l-2 border-primary/20 pl-4">
                  <h3 className="font-semibold text-lg">Bachelor of Technology</h3>
                  <p className="text-primary font-medium">Computer Science & Engineering</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>2023 - 2027</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Focused on software development, data structures, algorithms, and artificial intelligence. 
                    Completed projects in web development, mobile applications, and machine learning.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Featured Projects */}
            <Card className="portfolio-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Featured Projects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="border-l-2 border-primary/20 pl-4">
                    <h3 className="font-semibold text-lg mb-1">E-Commerce Analytics Dashboard</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline">React</Badge>
                      <Badge variant="outline">Node.js</Badge>
                      <Badge variant="outline">MongoDB</Badge>
                      <Badge variant="outline">Chart.js</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Built a comprehensive analytics dashboard for e-commerce platforms with real-time sales tracking, inventory management, and customer insights.
                    </p>
                  </div>

                  <div className="border-l-2 border-primary/20 pl-4">
                    <h3 className="font-semibold text-lg mb-1">Smart Task Management App</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline">React Native</Badge>
                      <Badge variant="outline">Express.js</Badge>
                      <Badge variant="outline">Firebase</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Developed a cross-platform mobile app with AI-powered task prioritization, team collaboration features, and automated deadline reminders.
                    </p>
                  </div>

                  <div className="border-l-2 border-primary/20 pl-4">
                    <h3 className="font-semibold text-lg mb-1">Weather Prediction System</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline">Python</Badge>
                      <Badge variant="outline">Machine Learning</Badge>
                      <Badge variant="outline">Flask</Badge>
                      <Badge variant="outline">APIs</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Created an ML-based weather forecasting system using historical data analysis with 85% accuracy rate and RESTful API integration.
                    </p>
                  </div>

                  <div className="border-l-2 border-primary/20 pl-4">
                    <h3 className="font-semibold text-lg mb-1">Social Media Content Scheduler</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline">Next.js</Badge>
                      <Badge variant="outline">TypeScript</Badge>
                      <Badge variant="outline">PostgreSQL</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Built a full-stack application for scheduling and managing social media posts across multiple platforms with analytics tracking.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </div>
    </section>;
};
export default Resume;