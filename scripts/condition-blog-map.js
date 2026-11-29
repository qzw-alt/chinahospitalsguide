// Single source of truth for "which blog post belongs to which condition".
// Both _data/conditionGuides.js (template) and inject-crosslinks.js (post-build
// link injection) read this, so the two cannot drift apart.
//
// Only map where the post is genuinely about that condition; unmatched posts
// get no condition link.
module.exports = {
  blogToConditions: {
    // Eye
    'lasik-eye-surgery-china-2026': 'lasik',
    'lasik-smile-surgery-china': 'lasik',
    'cataract-surgery-china': 'cataract',
    'ophthalmology-china-volume-expertise': 'cataract',
    // Orthopedic
    'knee-replacement-surgery-china-2026': 'knee-replacement',
    'knee-replacement-cost-china': 'knee-replacement',
    'orthopedic-surgery-china-2026': 'knee-replacement',
    'china-orthopedic-hospital-rankings-2026': 'knee-replacement',
    'fuzhou-orthopedic-hospital-rankings-2026': 'knee-replacement',
    '3d-printed-implants-china': 'knee-replacement',
    '2026-08-13-chinese-3d-printed-pelvic-implant-lahore-pakistan': 'knee-replacement',
    'hip-replacement-cost-china': 'hip-replacement',
    'spine-surgery-cost-china': 'spine-surgery',
    // Cancer
    'cancer-treatment-china-2026': 'lung-cancer',
    'cancer-treatment-cost-china': 'lung-cancer',
    'best-cancer-hospitals-china-2026': 'lung-cancer',
    'lung-cancer-treatment-china-2026': 'lung-cancer',
    'proton-therapy-china-2026': 'lung-cancer',
    '2026-08-06-ivonescimab-egfr-lung-cancer-fda-decision-november-2026': 'lung-cancer',
    '2026-09-03-foreigners-china-cancer-treatment-medical-tourism': 'lung-cancer',
    'liver-treatment-china': 'liver-cancer',
    'hepatobiliary-surgery-china-wu-mengchao': 'liver-cancer',
    '2026-08-10-tinengotinib-bile-duct-cancer-fgfr2-resistance-china': 'liver-cancer',
    '2026-08-09-leads-biolabs-opamtistomig-mss-crc-ind-china': 'colorectal-cancer',
    'colorectal-cancer-treatment-china-2026': 'colorectal-cancer',
    'cervical-cancer-treatment-china-2026': 'cervical-cancer',
    'breast-cancer-treatment-china-2026': 'breast-cancer',
    'stomach-cancer-treatment-china-2026': 'stomach-cancer',
    'stroke-rehabilitation-china-2026': 'stroke-rehab',
    // Heart
    'heart-failure-treatment-china-2026': 'heart-failure',
    // Neuro
    'deep-brain-stimulation-china-2026': 'parkinsons-disease',
    'epilepsy-treatment-china': 'epilepsy',
    'neurosurgery-brain-tumor-china-2026': 'brain-tumor',
    'neurosurgery-cost-china': 'brain-tumor',
    // Cardiac
    'cardiac-bypass-surgery-china-2026': 'coronary-artery-disease',
    'heart-surgery-cost-china': 'coronary-artery-disease',
    'best-cardiac-surgery-hospitals-china-2026': 'coronary-artery-disease',
    'china-vs-singapore-heart-surgery-cost': 'coronary-artery-disease',
    'heart-valve-disease-treatment-china-2026': 'heart-valve-disease',
    // CAR-T
    'car-t-therapy-china-2026': 'car-t-therapy',
    'car-t-therapy-hospitals-china-2026': 'car-t-therapy',
    'car-t-clinical-trials-china-2026': 'car-t-therapy',
    'car-t-cost-china-2026': 'car-t-therapy',
    'car-t-lymphoma-china-cost': 'car-t-therapy',
    'car-t-multiple-myeloma-china': 'car-t-therapy',
    'car-t-indonesia-vietnam-china': 'car-t-therapy',
    'solid-tumor-car-t-china': 'car-t-therapy',
    '2026-08-07-in-vivo-car-t-liver-cancer-cellorigin-walvax-gpc3': 'car-t-therapy',
    '2026-08-17-gastric-cancer-car-t-satri-cel-china': 'car-t-therapy',
    '2026-08-31-solid-tumor-car-t-first-international-patient-china': 'car-t-therapy',
    // Fertility
    'ivf-cost-china-2026': 'ivf',
    'ivf-fertility-treatment-china-2026': 'ivf',
    'giving-birth-china-american-parents': 'ivf',
    'endometriosis-surgery-china-2026': 'ivf',
    // Dental
    'dental-implants-china': 'dental-implants',
    'dental-tourism-china-guide': 'dental-implants',
    'all-on-four-dental-implants-china': 'dental-implants',
  },
};
