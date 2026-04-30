import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import Button from '../../components/ui/Button';
import { nextStep, prevStep, updateField, setErrors, submitSuccess, resetForm } from '../../features/admissions/admissionsSlice';
import { addToast } from '../../features/ui/uiSlice';
import { submitApplication } from '../../services/firebaseService';

const steps = ['Personal', 'Academic', 'Program', 'Review'];

const importantDates = [
  { event: 'Application Opens', date: 'June 1, 2026', status: 'completed' },
  { event: 'Early Bird Deadline', date: 'July 15, 2026', status: 'active' },
  { event: 'Final Deadline', date: 'August 31, 2026', status: 'upcoming' },
  { event: 'Entrance Test', date: 'September 10, 2026', status: 'upcoming' },
  { event: 'Results Announced', date: 'September 25, 2026', status: 'upcoming' },
  { event: 'Classes Begin', date: 'October 15, 2026', status: 'upcoming' },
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
        <section className="min-h-screen flex items-center justify-center pt-20 px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-auto">
            <div className="text-5xl sm:text-6xl mb-5 sm:mb-6" aria-hidden="true">🎉</div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary dark:text-white mb-3 sm:mb-4">Application Submitted!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">Thank you for applying to Pride College. You will receive a confirmation email shortly.</p>
            <button onClick={() => dispatch(resetForm())} className="btn-primary">Submit Another Application</button>
          </motion.div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="label-tag text-secondary-light">Admissions 2026-27</span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mt-3 mb-4 sm:mb-6">Begin Your Journey</h1>
            <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">Take the first step toward a brighter future. Apply online in minutes.</p>
          </motion.div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-wrapper">
        <div className="max-w-2xl mx-auto">
          {/* Step indicator — mobile-friendly */}
          <div className="flex items-center justify-between mb-8 sm:mb-12" role="navigation" aria-label="Application steps">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center flex-1 last:flex-initial">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-colors ${
                      i <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-400'
                    }`}
                    aria-current={i === currentStep ? 'step' : undefined}
                  >
                    {i + 1}
                  </div>
                  <span className={`text-[10px] sm:text-xs mt-1.5 font-medium whitespace-nowrap ${
                    i <= currentStep ? 'text-primary dark:text-white' : 'text-gray-400'
                  }`}>
                    {step}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-1.5 sm:mx-3 bg-gray-200 dark:bg-gray-800 self-start mt-4 sm:mt-5">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: i < currentStep ? 1 : 0 }}
                      className="h-full bg-primary origin-left"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="card-base p-5 sm:p-8">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-white mb-4 sm:mb-6">
              {['Personal Info', 'Academic Details', 'Program Selection', 'Review & Submit'][currentStep]}
            </h3>

            {currentStep === 0 && (
              <div className="space-y-4">
                <FormField label="Full Name" field="fullName" value={formData.fullName} onChange={handleFieldChange('fullName')} error={validationErrors.fullName} />
                <FormField label="Email" field="email" type="email" value={formData.email} onChange={handleFieldChange('email')} error={validationErrors.email} />
                <FormField label="Phone" field="phone" type="tel" value={formData.phone} onChange={handleFieldChange('phone')} error={validationErrors.phone} />
                <FormField label="Date of Birth" field="dob" type="date" value={formData.dob} onChange={handleFieldChange('dob')} />
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                  <select id="gender" value={formData.gender} onChange={handleFieldChange('gender')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3">
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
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
                  <label htmlFor="course" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Program</label>
                  <select id="course" value={formData.course} onChange={handleFieldChange('course')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3">
                    <option value="">Choose a program</option>
                    <option value="bsc-cs">B.Sc Computer Science</option>
                    <option value="bcom-ca">B.Com with Computer Applications</option>
                    <option value="ba-english">B.A English Literature</option>
                    <option value="msc-physics">M.Sc Physics</option>
                    <option value="mba">MBA</option>
                    <option value="bsc-biotech">B.Sc Biotechnology</option>
                  </select>
                  {validationErrors.course && <p className="text-red-500 text-sm mt-1" role="alert">{validationErrors.course}</p>}
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                  <select id="category" value={formData.category} onChange={handleFieldChange('category')} className="w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 py-2.5 sm:py-3">
                    <option value="">Select</option>
                    <option>General</option>
                    <option>OBC</option>
                    <option>SC</option>
                    <option>ST</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 sm:p-6 space-y-2.5 sm:space-y-3">
                  {Object.entries(formData).filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className="flex flex-col xs:flex-row xs:justify-between text-sm gap-0.5 xs:gap-4">
                      <span className="text-gray-500 capitalize text-xs xs:text-sm">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-medium text-primary dark:text-white text-sm break-all xs:break-normal xs:text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-6 sm:mt-8 gap-3">
              {currentStep > 0 && <Button variant="ghost" onClick={handlePrev}>← Back</Button>}
              <div className="ml-auto">
                {currentStep < 3 ? (
                  <Button onClick={handleNext}>Next →</Button>
                ) : (
                  <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">Submit Application 🎓</Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates — responsive table */}
      <section className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
            <h2 className="section-heading gold-underline mx-auto w-fit">Important Dates</h2>
          </motion.div>

          {/* Mobile: card list. Desktop: table */}
          <div className="hidden sm:block card-base overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="bg-primary/5 dark:bg-primary-light/10">
                    <th className="text-left p-4 font-semibold text-primary dark:text-white text-sm">Event</th>
                    <th className="text-left p-4 font-semibold text-primary dark:text-white text-sm">Date</th>
                    <th className="text-left p-4 font-semibold text-primary dark:text-white text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>{importantDates.map((d) => (
                  <tr key={d.event} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="p-4 text-sm">{d.event}</td>
                    <td className="p-4 text-sm font-medium">{d.date}</td>
                    <td className="p-4">
                      <StatusBadge status={d.status} />
                    </td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>

          {/* Mobile card layout */}
          <div className="sm:hidden space-y-3">
            {importantDates.map((d) => (
              <div key={d.event} className="card-base p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-primary dark:text-white truncate">{d.event}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{d.date}</div>
                </div>
                <StatusBadge status={d.status} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="section-wrapper">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
          <h2 className="section-heading gold-underline mx-auto w-fit">Scholarships & Financial Aid</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {scholarships.map((s) => (
            <motion.div key={s.title} whileHover={{ y: -4 }} className={`card-base p-5 sm:p-6 ${s.featured ? 'ring-2 ring-secondary shadow-lg' : ''}`}>
              {s.featured && <div className="text-xs font-bold text-secondary mb-2">⭐ MOST POPULAR</div>}
              <h4 className="font-serif text-base sm:text-lg font-semibold text-primary dark:text-white mb-2">{s.title}</h4>
              <div className="text-xl sm:text-2xl font-bold text-secondary mb-2 sm:mb-3">{s.amount}</div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{s.eligibility}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

function StatusBadge({ status }) {
  const styles = {
    completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    active: 'bg-secondary/15 text-secondary-dark',
    upcoming: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
  };
  return (
    <span className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 ${styles[status]}`}>
      {status}
    </span>
  );
}

function FormField({ label, field, type = 'text', value, onChange, error, placeholder }) {
  return (
    <div>
      <label htmlFor={field} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <input
        id={field}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-secondary focus:border-secondary py-2.5 sm:py-3 ${error ? 'border-red-500' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${field}-error` : undefined}
      />
      {error && <p id={`${field}-error`} className="text-red-500 text-sm mt-1" role="alert">{error}</p>}
    </div>
  );
}
