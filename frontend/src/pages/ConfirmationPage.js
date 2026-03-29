import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';
import { CheckCircle, Download, ChevronLeft } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ConfirmationPage = () => {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const receiptRef = useRef(null);

  useEffect(() => {
    const fetchApp = async () => {
      try {
        const response = await api.get(`/applications/${id}`);
        setApplication(response.data);
      } catch (err) {
        console.error('Error fetching application', err);
      } finally {
        setLoading(false);
      }
    };
    fetchApp();
  }, [id]);

  const downloadPDF = async () => {
    if (!receiptRef.current) return;
    
    // Auto-scroll to top to avoid rendering bugs with html2canvas
    window.scrollTo(0, 0);
    
    const canvas = await html2canvas(receiptRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Passport_Application_${id.substring(id.length - 6)}.pdf`);
  };

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div></div>;
  }

  if (!application) {
    return <div className="text-center py-20 text-slate-500">Application not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="mb-6">
        <Link to="/dashboard" className="text-sm font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-green-50 p-8 flex flex-col items-center justify-center border-b border-green-100 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Application Submitted Successfully!</h1>
          <p className="text-slate-600 max-w-md">
            Your passport application has been received and is currently under review. 
            Please bring the original documents to your scheduled appointment.
          </p>
        </div>

        <div className="p-8" ref={receiptRef}>
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Application ID</p>
              <p className="font-mono text-lg font-medium text-slate-900">{id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Status</p>
              <p className="text-lg font-medium text-blue-600 capitalize">{application.status}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Applicant Details</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-slate-500 mr-2">Name:</span> {application.personalDetails?.firstName} {application.personalDetails?.lastName}</p>
                <p><span className="text-slate-500 mr-2">DOB:</span> {application.personalDetails?.dateOfBirth}</p>
                <p><span className="text-slate-500 mr-2">Gender:</span> {application.personalDetails?.gender}</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Appointment Details</h3>
              <div className="space-y-2 text-sm bg-brand-50 p-4 rounded-lg border border-brand-100 text-brand-900">
                <p><span className="font-semibold mr-2">Date:</span> {application.appointment?.date || 'Not scheduled'}</p>
                <p><span className="font-semibold mr-2">Time:</span> {application.appointment?.time || 'Not scheduled'}</p>
                <p><span className="font-semibold mr-2">Location:</span> {application.appointment?.location || 'PSYK Passport Office'}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Submitted Documents Verification</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
              {application.documents?.length > 0 ? (
                application.documents.map((doc, i) => (
                  <li key={i}>{doc.name} (Uploaded)</li>
                ))
              ) : (
                <li>No documents attached.</li>
              )}
            </ul>
            <p className="text-xs text-red-500 mt-2 font-medium">Important: Carry original copies of all uploaded documents to the appointment.</p>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
          <Button variant="outline" onClick={() => window.print()}>Print</Button>
          <Button onClick={downloadPDF} className="gap-2">
            <Download className="w-4 h-4" /> Download PDF Receipt
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
