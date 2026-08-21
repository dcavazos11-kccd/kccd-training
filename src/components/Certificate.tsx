import { useRef } from "react";
import { Download, Award } from "lucide-react";

interface CertificateProps {
  userName: string;
}

const Certificate = ({ userName }: CertificateProps) => {
  const certRef = useRef<HTMLDivElement>(null);
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handleDownload = () => {
    const el = certRef.current;
    if (!el) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Certificate of Completion</title>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: white; }
          .cert {
            width: 900px; padding: 60px; border: 8px double #8B1A1A; position: relative;
            font-family: 'Open Sans', sans-serif; text-align: center;
          }
          .cert::before {
            content: ''; position: absolute; inset: 12px; border: 2px solid #F0A830;
          }
          .header { font-family: 'Montserrat', sans-serif; color: #8B1A1A; font-size: 14px; text-transform: uppercase; letter-spacing: 4px; margin-bottom: 10px; }
          .title { font-family: 'Montserrat', sans-serif; color: #8B1A1A; font-size: 36px; font-weight: 800; margin-bottom: 20px; }
          .subtitle { color: #666; font-size: 16px; margin-bottom: 30px; }
          .name { font-family: 'Montserrat', sans-serif; font-size: 32px; font-weight: 700; color: #1a1a1a; border-bottom: 3px solid #F0A830; display: inline-block; padding: 0 30px 8px; margin-bottom: 24px; }
          .course { font-size: 18px; color: #333; margin-bottom: 8px; }
          .course strong { color: #8B1A1A; }
          .date { color: #888; font-size: 14px; margin-top: 24px; }
          .org { font-family: 'Montserrat', sans-serif; font-weight: 700; color: #8B1A1A; font-size: 16px; margin-top: 16px; }
          @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
        </style>
      </head>
      <body>
        <div class="cert">
          <p class="header">Kern Community College District</p>
          <p class="title">Certificate of Completion</p>
          <p class="subtitle">This certifies that</p>
          <p class="name">${userName}</p>
          <p class="course">has successfully completed the</p>
          <p class="course"><strong>Screening Committee Training</strong></p>
          <p class="date">${today}</p>
          <p class="org">KCCD Human Resources</p>
        </div>
        <script>window.onload = function() { window.print(); }</script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-4">
        <Award className="w-8 h-8 text-secondary" />
        <h2 className="text-2xl font-heading font-bold text-foreground">Course Complete!</h2>
      </div>

      <div
        ref={certRef}
        className="bg-card border-4 border-double border-primary rounded-xl p-10 text-center relative overflow-hidden"
      >
        <div className="absolute inset-3 border border-secondary rounded-lg pointer-events-none" />
        <p className="text-xs font-heading uppercase tracking-[4px] text-primary mb-2 relative z-10">
          Kern Community College District
        </p>
        <h3 className="text-3xl font-heading font-extrabold text-primary mb-4 relative z-10">
          Certificate of Completion
        </h3>
        <p className="text-muted-foreground mb-6 relative z-10">This certifies that</p>
        <p className="text-2xl font-heading font-bold text-foreground border-b-2 border-secondary inline-block px-8 pb-2 mb-4 relative z-10">
          {userName}
        </p>
        <p className="text-foreground mb-1 relative z-10">has successfully completed the</p>
        <p className="text-lg font-bold text-primary relative z-10">Screening Committee Training</p>
        <p className="text-sm text-muted-foreground mt-6 relative z-10">{today}</p>
        <p className="font-heading font-bold text-primary text-sm mt-3 relative z-10">KCCD Human Resources</p>
      </div>

      <button
        onClick={handleDownload}
        className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-heading font-bold text-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-md"
      >
        <Download className="w-5 h-5" />
        Download Certificate
      </button>
    </div>
  );
};

export default Certificate;
