import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { Check, ChevronRight, ChevronLeft, Save, UploadCloud, Calendar as CalendarIcon, CheckCircle } from 'lucide-react';

const STEPS = ['Introduction', 'Personal Info', 'Address', 'Documents', 'Appointment'];

const ApplicationFlow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  
  const [formData, setFormData] = useState({
    personalDetails: { firstName: '', lastName: '', dateOfBirth: '', placeOfBirth: '', gender: '' },
    addressDetails: { street: '', city: '', state: '', zipCode: '' },
    documents: [],
    appointment: { date: '', time: '', location: 'Main Regional Passport Office' }
  });

  const saveTimeoutRef = useRef(null);

  // Load drafted data OR initialize new application structure
  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const res = await api.get(`/applications/${id}`);
          if (res.data.status === 'submitted') {
            navigate(`/confirmation/${id}`);
            return;
          }
          setFormData({
            personalDetails: res.data.personalDetails || formData.personalDetails,
            addressDetails: res.data.addressDetails || formData.addressDetails,
            documents: res.data.documents || [],
            appointment: res.data.appointment || formData.appointment,
          });
          setLastSaved(new Date(res.data.lastSavedAt));
        } catch (err) {
          console.error('Fetch error:', err);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [id, navigate]);

  // Handle data changes with generic nested field support
  const handleChange = (section, field, value) => {
    const newData = {
      ...formData,
      [section]: { ...formData[section], [field]: value }
    };
    setFormData(newData);
    triggerAutoSave(newData);
  };

  // Generic document upload mocker
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const mockDoc = { name: file.name, type: file.type, url: 'mock_url' };
      const newData = { ...formData, documents: [...formData.documents, mockDoc] };
      setFormData(newData);
      triggerAutoSave(newData);
    }
  };

  // Debounced auto-save triggers 2 seconds after the user stops typing
  const triggerAutoSave = (dataToSave) => {
    setSaving('Saving...');
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        if (id) {
          const res = await api.put(`/applications/${id}`, dataToSave);
          setLastSaved(new Date(res.data.application.lastSavedAt));
          setSaving('Saved');
          setTimeout(() => setSaving(false), 2000);
        }
      } catch (err) {
        setSaving('Failed to save draft');
      }
    }, 2000);
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const handleSubmitFinal = async () => {
    setSaving('Submitting...');
    try {
      if (id) {
        await api.post(`/applications/${id}/submit`);
        navigate(`/confirmation/${id}`);
      }
    } catch (err) {
      alert('Error submitting application');
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-20"><div className="animate-spin h-8 w-8 border-b-2 border-brand-600 rounded-full" /></div>;

  return (
    <div className="max-w-4xl mx-auto animate-fade-in relative pb-20">
      
      {/* Sticky Header with Progress & Sync Status */}
      <div className="bg-white sticky top-[64px] z-40 px-6 py-4 border-b border-slate-200 mb-8 rounded-b-2xl shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          {saving && <span className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-2 py-1 rounded"><Save className="w-3.5 h-3.5 animate-pulse" /> {saving}</span>}
          {!saving && lastSaved && <span className="text-slate-500">Last saved at {lastSaved.toLocaleTimeString()}</span>}
        </div>
        
        <div className="hidden sm:flex items-center gap-2">
          {STEPS.map((step, idx) => (
            <React.Fragment key={step}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                currentStep === idx ? 'bg-brand-600 text-white shadow-md' :
                currentStep > idx ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'
              }`}>
                {currentStep > idx ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              {idx < STEPS.length - 1 && <div className={`w-8 h-[2px] ${currentStep > idx ? 'bg-green-200' : 'bg-slate-200'}`} />}
            </React.Fragment>
          ))}
        </div>
        <div className="sm:hidden font-medium text-slate-700">Step {currentStep + 1} of {STEPS.length}</div>
      </div>

      {/* Dynamic Content Views based on Step */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 min-h-[400px]">
        {currentStep === 0 && (
          <div className="animate-fade-in text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Welcome to your Application</h2>
            <p className="text-slate-600 mb-8 text-lg">
              We'll guide you through 4 easy steps to complete your passport application. 
              Your progress is automatically saved to the cloud, so you can leave and return anytime.
            </p>
            <div className="bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100 mb-8 text-left text-sm">
              <p className="font-semibold mb-2">Before you begin, have these ready:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Proof of birth (Birth Certificate or 10th marksheet)</li>
                <li>Proof of Address (Aadhar card, Utility bill)</li>
                <li>Recent passport size photograph (To be taken at booking location)</li>
              </ul>
            </div>
            <Button onClick={handleNext} className="w-full sm:w-auto px-8 py-3 text-lg h-auto shadow-lg">Begin Application</Button>
          </div>
        )}

        {currentStep === 1 && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Personal Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="First Name" value={formData.personalDetails.firstName} onChange={e => handleChange('personalDetails', 'firstName', e.target.value)} />
              <Input label="Last Name" value={formData.personalDetails.lastName} onChange={e => handleChange('personalDetails', 'lastName', e.target.value)} />
              <Input label="Date of Birth" type="date" value={formData.personalDetails.dateOfBirth} onChange={e => handleChange('personalDetails', 'dateOfBirth', e.target.value)} />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">Gender</label>
                <select 
                  className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-500"
                  value={formData.personalDetails.gender} 
                  onChange={e => handleChange('personalDetails', 'gender', e.target.value)}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <Input label="Place of Birth" className="sm:col-span-2" placeholder="City, State" value={formData.personalDetails.placeOfBirth} onChange={e => handleChange('personalDetails', 'placeOfBirth', e.target.value)} />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Residential Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Street Address" className="sm:col-span-2" value={formData.addressDetails.street} onChange={e => handleChange('addressDetails', 'street', e.target.value)} />
              <Input label="City/Town" value={formData.addressDetails.city} onChange={e => handleChange('addressDetails', 'city', e.target.value)} />
              <Input label="State/Province" value={formData.addressDetails.state} onChange={e => handleChange('addressDetails', 'state', e.target.value)} />
              <Input label="Postal / ZIP Code" value={formData.addressDetails.zipCode} onChange={e => handleChange('addressDetails', 'zipCode', e.target.value)} />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Required Documents</h2>
            <p className="text-sm text-slate-500 mb-6">Upload clear, scanned copies (PDF or JPG) of the required documents below.</p>
            
            <div className="border border-dashed border-slate-300 rounded-xl p-8 bg-slate-50 text-center mb-6 hover:bg-slate-100 transition-colors cursor-pointer relative group">
              <input type="file" onChange={handleUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                <UploadCloud className="text-brand-500 w-6 h-6" />
              </div>
              <p className="font-medium text-slate-900">Click to upload or drag and drop</p>
              <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or PDF (max. 5MB)</p>
            </div>

            {formData.documents.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-slate-700">Uploaded Files</h4>
                {formData.documents.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 p-2 rounded">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{doc.name}</span>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentStep === 4 && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Book Appointment</h2>
            <div className="bg-white border text-center border-slate-200 shadow-sm rounded-xl p-6 sm:p-10 mb-6">
              <CalendarIcon className="w-12 h-12 text-brand-600 mx-auto mb-4" />
              <h3 className="text-lg text-slate-900 font-medium mb-2">Select a date and time slot</h3>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-6">
                <Input type="date" value={formData.appointment.date} onChange={e => handleChange('appointment', 'date', e.target.value)} className="w-full sm:w-48" />
                <select 
                  className="px-3 py-2 w-full sm:w-48 bg-white border border-slate-300 shadow-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-200"
                  value={formData.appointment.time} 
                  onChange={e => handleChange('appointment', 'time', e.target.value)}
                >
                  <option value="">Time</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:30 PM">02:30 PM</option>
                </select>
              </div>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="font-medium text-blue-900 text-sm">Important note before submission:</p>
              <p className="text-xs text-blue-800 mt-1">
                By submitting this application, you confirm that all details provided are correct. 
                Any discrepancies may lead to application rejection or legal action.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      {currentStep > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-50">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button variant="outline" onClick={handlePrev} className="gap-2 shrink-0">
              <ChevronLeft className="w-4 h-4" /> Back
            </Button>
            
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext} className="gap-2 shadow-lg px-8">
                Continue <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmitFinal} isLoading={saving === 'Submitting...'} className="gap-2 shadow-lg px-8 bg-green-600 hover:bg-green-700 border-none ring-green-200 focus:ring-green-500">
                Submit Application <Check className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationFlow;
