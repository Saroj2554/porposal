import { useState } from 'react';
import FormSection from './FormSection';
import Field from './Field';
import DownloadButtons from './DownloadButtons';
import styles from './ProposalForm.module.css';

const DEFAULTS = {
  schoolName:      'Modern School/College',
  proposalDate:    'June 11, 2026',
  validUntil:      'July 11, 2026',
  trainerFee:      'NPR 20,000',
  materialsFee:    'NPR 4,000',
  resourcePackFee: 'NPR 1,500',
  activityFee:     'NPR 1,500',
  adminFee:        'NPR 3,000',
  totalAmount:     'NPR 30,000',
  advanceAmount:   'NPR 15,000',
  address:         'Kathmandu, Nepal',
  phone:           '+977-9800000000',
  email:           'info@sangalotech.com',
  website:         'www.sangalotech.com',
};

export default function ProposalForm() {
  const [form, setForm] = useState(DEFAULTS);
  const [status, setStatus] = useState({ msg: '', type: '' });
  const [loading, setLoading] = useState('');

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  async function download(format) {
    setLoading(format);
    setStatus({ msg: 'Generating ' + format.toUpperCase() + '...', type: 'info' });
    try {
      const res = await fetch(`/api/generate/${format}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      const safe = form.schoolName.replace(/[^a-zA-Z0-9]/g, '_');
      const ext  = format === 'docx' ? 'docx' : 'pdf';
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href     = url;
      a.download = `Sangalo_Tech_Proposal_${safe}.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus({ msg: `${format.toUpperCase()} downloaded successfully!`, type: 'success' });
    } catch (err) {
      setStatus({ msg: 'Error: ' + err.message, type: 'error' });
    } finally {
      setLoading('');
    }
  }

  return (
    <div className={styles.container}>

      <FormSection icon="🏫" title="School / Client">
        <Field label="School / College Name" value={form.schoolName} onChange={set('schoolName')} placeholder="e.g. Himalaya Academy" />
      </FormSection>

      <FormSection icon="📅" title="Dates">
        <div className={styles.row}>
          <Field label="Proposal Date"  value={form.proposalDate} onChange={set('proposalDate')} placeholder="June 11, 2026" />
          <Field label="Valid Until"    value={form.validUntil}   onChange={set('validUntil')}   placeholder="July 11, 2026" />
        </div>
      </FormSection>

      <FormSection icon="💰" title="Pricing (NPR)">
        <div className={styles.row}>
          <Field label="Trainer Fee"       value={form.trainerFee}      onChange={set('trainerFee')}      />
          <Field label="Materials"         value={form.materialsFee}    onChange={set('materialsFee')}    />
        </div>
        <div className={styles.row}>
          <Field label="Resource Pack"     value={form.resourcePackFee} onChange={set('resourcePackFee')} />
          <Field label="Activity Materials" value={form.activityFee}    onChange={set('activityFee')}     />
        </div>
        <div className={styles.row}>
          <Field label="Admin & Coordination" value={form.adminFee}     onChange={set('adminFee')}        />
          <Field label="Total Amount"       value={form.totalAmount}    onChange={set('totalAmount')}     />
        </div>
        <Field label="Advance Payment (50%)" value={form.advanceAmount} onChange={set('advanceAmount')} />
      </FormSection>

      <FormSection icon="📇" title="Your Contact Details">
        <Field label="Address" value={form.address} onChange={set('address')} />
        <Field label="Phone"   value={form.phone}   onChange={set('phone')}   />
        <Field label="Email"   value={form.email}   onChange={set('email')}   />
        <Field label="Website" value={form.website} onChange={set('website')} />
      </FormSection>

      <DownloadButtons loading={loading} onDownload={download} />

      {status.msg && (
        <p className={`${styles.status} ${styles[status.type]}`}>{status.msg}</p>
      )}
    </div>
  );
}
