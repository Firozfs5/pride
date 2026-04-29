import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import Button from '../../components/ui/Button';
import { nextStep, prevStep, updateField, setErrors, submitSuccess, resetForm } from '../../features/admissions/admissionsSlice';
import { addToast } from '../../features/ui/uiSlice';
import { submitApplication } from '../../services/firebaseService';

const steps = ['Personal Info', 'Academic Details', 'Program Selection', 'Review & Submit'];

const importantDates = [
  { event: 'Application Opens', date: 'June 1, 2025', status: 'completed' },
  { event: 'Early Bird Deadline', date: 'July 15, 2025', status: 'active' },
  { event: 'Final Deadline', date: 'August 31, 2025', status: 'upcoming' },
  { event: 'Entrance Test', date: 'September 10, 2025', status: 'upcoming' },
  { event: 'Results Announced', date: 'September 25, 2025', status: 'upcoming' },
  { event: 'Classes Begin', date: 'October 15, 2025', status: 'upcoming' },
];

const scholarships = [
  { title: 'Merit Scholarship', amount: '100% tuition waiver', eligibility: 'Top 3 in entrance test', featured: true },
  { title: 'Sports Scholarship', amount: '50% tuition waiver', eligibility: 'State/National level athletes', featured: false },
  { title: 'Need-Based Aid', amount: 'Up to 75% fee concession', eligibility: 'Family income < ₹3 LPA', featured: false },
  { title: 'SC/ST Scholarship', amount: 'Full fee waiver + stipend', eligibility: 'Government scheme beneficiaries', featured: false },
];

export default function Admissions() {
  const dispatch = useDispatch();
  const { currentStep, formData, validationErrors, submitted } = useSelector((s) => s.admissions);

  const handleFieldChange = (field) => (e) => {
    dispatch(updateField({ field, value: e.target.value }));
  };

  const validateStep = () => {
    const errors = {};
    if (currentStep === 0) {
      if (!formData.fullName.trim()) errors.fullName = 'Name is required';
      if (!formData.email.trim()) errors.email = 'Email is required';
      if (!formData.phone.trim()) errors.phone = 'Phone is required';
    }
    if (currentStep === 1) {
      if (!formData.qualification.trim()) errors.qualification = 'Required';
      if (!formData.percentage.trim()) errors.percentage = 'Required';
    }
    if (currentStep === 2) {
      if (!formData.course.trim()) errors.course = 'Select a program';
    }
    dispatch(setErrors(errors));
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => { if (validateStep()) dispatch(nextStep()); };
  const handlePrev = () => dispatch(prevStep());

  const handleSubmit = async () => {
    if (!validateStep()) return;
    await submitApplication(formData);
    dispatch(submitSuccess());
    dispatch(addToast({ type: 'success', message: 'Application submitted successfully!' }));
    try {
      const confetti = (await import('canvas-confetti')).default;
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    } catch (e) { /* confetti optional */ }
  };

  if (submitted) {
    return (
      <PageLayout>
        <section className="min-h-screen flex items-center justify-center pt-20">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-auto px-4">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="font-serif text-3xl font-bold text-primary dark:text-white mb-4">Application Submitted!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Thank you for applying to Pride College. You will receive a confirmation email shortly.</p>
            <button onClick={() => dispatch(resetForm())} className="btn-primary">Submit Another Application</button>
          </motion.div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Admissions 2025-26</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-3 mb-6">Begin Your Journey</h1>
            <p className="text-white/70 max-w-xl mx-auto">Take the first step toward a brighter future. Apply online in minutes.</p>
          </motion.div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-wrapper">
        <div className="max-w-2xl mx-auto">
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-12">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-400'}`}>{i + 1}</div>
                {i < steps.length - 1 && (
                  <div className="hidden sm:block w-16 md:w-24 h-0.5 mx-2">
                    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: i < currentStep ? 1 : 0 }} className="h-full bg-primary origin-left" />
                    <div className="h-full bg-gray-200 dark:bg-gray-800 -mt-0.5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="card-base p-8">
            <h3 className="font-serif text-2xl font-bold text-primary dark:text-white mb-6">{steps[currentStep]}</h3>

            {currentStep === 0 && (
              <div className="space-y-4">
                <FormField label="Full Name" field="fullName" value={formData.fullName} onChange={handleFieldChange('fullName')} error={validationErrors.fullName} />
                <FormField label="Email" field="email" type="email" value={formData.email} onChange={handleFieldChange('email')} error={validationErrors.email} />
                <FormField label="Phone" field="phone" type="tel" value={formData.phone} onChange={handleFieldChange('phone')} error={validationErrors.phone} />
                <FormField label="Date of Birth" field="dob" type="date" value={formData.dob} onChange={handleFieldChange('dob')} />
                <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                  <select value={formData.gender} onChange={handleFieldChange('gender')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <FormField label="Highest Qualification" field="qualification" value={formData.qualification} onChange={handleFieldChange('qualification')} error={validationErrors.qualification} placeholder="e.g., 12th / Graduation" />
                <FormField label="Percentage / CGPA" field="percentage" value={formData.percentage} onChange={handleFieldChange('percentage')} error={validationErrors.percentage} />
                <FormField label="Board / University" field="board" value={formData.board} onChange={handleFieldChange('board')} />
                <FormField label="Year of Passing" field="yearOfPassing" value={formData.yearOfPassing} onChange={handleFieldChange('yearOfPassing')} />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Program</label>
                  <select value={formData.course} onChange={handleFieldChange('course')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary">
                    <option value="">Choose a program</option>
                    <option value="bsc-cs">B.Sc Computer Science</option>
                    <option value="bcom-ca">B.Com with Computer Applications</option>
                    <option value="ba-english">B.A English Literature</option>
                    <option value="msc-physics">M.Sc Physics</option>
                    <option value="mba">MBA</option>
                    <option value="bsc-biotech">B.Sc Biotechnology</option>
                  </select>
                  {validationErrors.course && <p className="text-red-500 text-sm mt-1">{validationErrors.course}</p>}
                </div>
                <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                  <select value={formData.category} onChange={handleFieldChange('category')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800"><option value="">Select</option><option>General</option><option>OBC</option><option>SC</option><option>ST</option></select>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 space-y-3">
                  {Object.entries(formData).filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm"><span className="text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span><span className="font-medium text-primary dark:text-white">{v}</span></div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {currentStep > 0 && <Button variant="ghost" onClick={handlePrev}>← Back</Button>}
              <div className="ml-auto">
                {currentStep < 3 ? <Button onClick={handleNext}>Next →</Button> : <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">Submit Application 🎓</Button>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="section-heading gold-underline mx-auto w-fit">Important Dates</h2>
          </motion.div>
          <div className="card-base overflow-hidden">
            <table className="w-full">
              <thead><tr className="bg-primary/5 dark:bg-primary-light/10"><th className="text-left p-4 font-semibold text-primary dark:text-white">Event</th><th className="text-left p-4 font-semibold text-primary dark:text-white">Date</th><th className="text-left p-4 font-semibold text-primary dark:text-white">Status</th></tr></thead>
              <tbody>{importantDates.map((d) => (
                <tr key={d.event} className="border-t border-gray-100 dark:border-gray-800"><td className="p-4 text-sm">{d.event}</td><td className="p-4 text-sm font-medium">{d.date}</td><td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${d.status === 'completed' ? 'bg-green-100 text-green-700' : d.status === 'active' ? 'bg-secondary/15 text-secondary-dark' : 'bg-gray-100 text-gray-500'}`}>{d.status}</span></td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="section-heading gold-underline mx-auto w-fit">Scholarships & Financial Aid</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {scholarships.map((s) => (
            <motion.div key={s.title} whileHover={{ y: -4 }} className={`card-base p-6 ${s.featured ? 'ring-2 ring-secondary shadow-lg' : ''}`}>
              {s.featured && <div className="text-xs font-bold text-secondary mb-2">⭐ MOST POPULAR</div>}
              <h4 className="font-serif text-lg font-semibold text-primary dark:text-white mb-2">{s.title}</h4>
              <div className="text-2xl font-bold text-secondary mb-3">{s.amount}</div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{s.eligibility}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

function FormField({ label, field, type = 'text', value, onChange, error, placeholder }) {
  return (
    <div>
      <label htmlFor={field} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <input id={field} type={type} value={value} onChange={onChange} placeholder={placeholder} className={`w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary ${error ? 'border-red-500' : ''}`} />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
