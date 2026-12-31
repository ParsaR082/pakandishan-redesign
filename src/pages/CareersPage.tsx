import { FormEvent, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { KineticButton } from '../components/ui/KineticButton';
import {
  ApiSubmissionError,
  isBackendApiEnabled,
  submitCareerApplication,
} from '../services/api';

const MAX_CV_BYTES = 5 * 1024 * 1024;

export function CareersPage() {
  const { language } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).careersPage;
  const formRef = useRef<HTMLFormElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [roleCategory, setRoleCategory] = useState(copy.roles[0] ?? '');
  const [experience, setExperience] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const [previewNotice, setPreviewNotice] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setReferenceCode('');
    setPreviewNotice(false);

    if (!isBackendApiEnabled()) {
      setPreviewNotice(true);
      return;
    }

    if (!cvFile) {
      setErrorMsg('PDF / DOCX CV file is required.');
      return;
    }
    if (cvFile.size > MAX_CV_BYTES) {
      setErrorMsg('CV file must be 5 MB or smaller.');
      return;
    }

    const fd = new FormData();
    fd.append('full_name', fullName.trim());
    fd.append('phone', phone.trim());
    fd.append('role_category', roleCategory);
    fd.append('experience_summary', experience.trim());
    fd.append('cv_file', cvFile);

    setSubmitting(true);
    try {
      const res = await submitCareerApplication(fd);
      setReferenceCode(res.reference_code);
      setFullName('');
      setPhone('');
      setExperience('');
      setCvFile(null);
      formRef.current?.reset();
    } catch (err) {
      if (err instanceof ApiSubmissionError) {
        const firstField = Object.values(err.fieldErrors)[0];
        setErrorMsg(firstField || err.message);
      } else {
        setErrorMsg('Network error while submitting application.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-14">
        <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8 lg:px-10 text-start">
          <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
            {copy.title}
          </h1>
          <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[900px] px-5 sm:px-8 lg:px-10 text-start">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="surface-panel rounded-lg p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="career-name"
                  className="block text-sm font-medium text-[#f5f2eb] mb-2"
                >
                  {copy.fullNameLabel}
                </label>
                <input
                  id="career-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  type="text"
                  className="w-full h-12 px-4 rounded-md bg-[#0b0a09] border border-white/15 text-sm text-[#f5f2eb] focus:border-[#e01b22]"
                />
              </div>
              <div>
                <label
                  htmlFor="career-phone"
                  className="block text-sm font-medium text-[#f5f2eb] mb-2"
                >
                  {copy.phoneLabel}
                </label>
                <input
                  id="career-phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  dir="ltr"
                  className="w-full h-12 px-4 rounded-md bg-[#0b0a09] border border-white/15 text-sm text-[#f5f2eb] focus:border-[#e01b22]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="career-role"
                className="block text-sm font-medium text-[#f5f2eb] mb-2"
              >
                {copy.roleLabel}
              </label>
              <select
                id="career-role"
                required
                value={roleCategory}
                onChange={(e) => setRoleCategory(e.target.value)}
                className="w-full h-12 px-4 rounded-md bg-[#0b0a09] border border-white/15 text-sm text-[#f5f2eb] focus:border-[#e01b22]"
              >
                {copy.roles.map((r) => (
                  <option key={r} value={r} className="bg-[#0b0a09]">
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="career-cv"
                className="block text-sm font-medium text-[#f5f2eb] mb-2"
              >
                CV (PDF / DOCX, max 5 MB)
              </label>
              <input
                id="career-cv"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
                className="w-full text-sm text-[#c2bbb0] file:me-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#141311] file:text-[#f5f2eb] hover:file:bg-[#e01b22] file:cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="career-exp"
                className="block text-sm font-medium text-[#f5f2eb] mb-2"
              >
                {language === 'fa' ? 'خلاصه سوابق کاری' : 'Work Experience Summary'}
              </label>
              <textarea
                id="career-exp"
                rows={3}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full p-4 rounded-md bg-[#0b0a09] border border-white/15 text-sm text-[#f5f2eb] focus:border-[#e01b22]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-md bg-[#141311] border border-[#e01b22] text-sm text-[#f0a58a]"
              >
                {errorMsg}
              </div>
            )}

            {referenceCode && (
              <div
                role="status"
                className="p-4 rounded-md bg-[#141311] border border-emerald-500/40 text-sm text-[#f5f2eb]"
              >
                {copy.successNotice}{' '}
                <span className="font-mono text-[#ff6b70]" dir="ltr">
                  ({referenceCode})
                </span>
              </div>
            )}

            {previewNotice && (
              <div
                role="status"
                className="p-4 rounded-md bg-[#141311] border border-[#f2545b]/40 text-sm text-[#f5f2eb]"
              >
                {copy.unavailableNotice}
              </div>
            )}

            <KineticButton
              type="submit"
              variant="primary"
              size="lg"
              showArrow
              className="shrink-0"
            >
              {submitting ? '...' : copy.submitBtn}
            </KineticButton>
          </form>
        </div>
      </section>
    </div>
  );
}
