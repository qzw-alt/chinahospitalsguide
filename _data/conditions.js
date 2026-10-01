// Condition directory data (batch 3, trimmed).
// 19 high-intent conditions that international patients actually travel to China for —
// chosen by real cross-border demand + China's strengths, not for long-tail SEO coverage.
// Each condition maps to the 56-hospital directory via topHospitals (hospital ids).
const conditions = [
  {
    slug: 'coronary-artery-disease',
    name: 'Coronary Artery Disease (CABG)',
    category: 'cardiology',
    overview: "Coronary artery disease is the narrowing of the heart's arteries by plaque. When blockages are severe, coronary artery bypass grafting (CABG) restores blood flow. China's national cardiovascular centers perform among the world's highest CABG volumes, with surgery typically scheduled within 2–4 weeks.",
    quickAnswer: "Coronary artery bypass grafting (CABG) in China runs $18,000–$45,000, against $100,000+ self-pay in the US, and stenting (PCI) is the alternative where the blockages are accessible. The choice between them is made from your coronary angiography by a cardiac team, not by preference: bypass suits multiple blockages, diabetes with multivessel disease, left main disease and failed stents. Fu Wai Hospital in Beijing is recorded in our directory as first in cardiology nationally, with Anzhen (Beijing), Zhongshan (Shanghai) and Guangdong Provincial People's Hospital (Guangzhou) as the other leading centres. Elective surgery is typically scheduled within 2–4 weeks of your records review. The operation takes 3–6 hours, most patients spend 24–48 hours in intensive care and are discharged after 7–10 days, and plan 3–6 weeks in China before flying home.",
    candidates: {
      good: [
        'You have two or more blocked coronary arteries, especially blockages in positions that suit surgery better than stenting',
        'You have diabetes with multivessel disease — a combination where bypass is generally preferred',
        'You have already had stents and the blockage has returned (restenosis)',
        'Your cardiologist has cleared you for air travel, and you can spend 3–6 weeks in China',
        'You arrive with your coronary angiography on disc or USB — it is the document the surgical team works from'
      ],
      notIdeal: [
        'You have severe emphysema or other lung disease that makes open-heart surgery high-risk',
        'You have uncontrolled high blood pressure or have had a recent stroke',
        'Your left ventricular function is extremely poor',
        'You need surgery within days — this is an elective pathway, with a records review first and surgery typically 2–4 weeks after',
        'You cannot attend the pre-operative workup in person — the hospital repeats an echocardiogram, chest X-ray and blood panel on arrival before it will operate'
      ]
    },
    diagnosis: "Diagnosis starts with ECG, echocardiography and coronary CT angiography, confirmed by coronary angiography. Many international patients arrive with existing scans and receive a written second opinion before deciding.",
    treatment: "Options range from medication and stenting (PCI) to open-heart CABG. Fu Wai Hospital performs around 18,000+ cardiac surgeries a year, and both Fu Wai and Anzhen handle complex and high-risk cases.",
    typicalCosts: [
      { procedure: 'Coronary Artery Bypass Grafting (CABG)', price: '$18,000–$45,000', note: 'vs $100,000+ in the US' },
      { procedure: 'Coronary CT angiography (diagnostic)', price: 'from $180', note: 'same-day scheduling' }
    ],
    timeline: [
      { step: 'Initial assessment (remote)', duration: '2–5 business days', detail: 'Submit your coronary angiography images on disc or USB, your medical records, current medication list and a summary of symptoms. The cardiac team reviews them and returns a preliminary treatment plan and cost estimate.' },
      { step: 'Pre-travel requirements', duration: 'Before you fly', detail: 'Some hospitals ask for a current echocardiogram and blood work to be done locally and shared in advance, which shortens the time spent in China. Full medical history, including any previous cardiac procedures, has to be disclosed.' },
      { step: 'Admission and final evaluation', duration: 'Days 1–2', detail: 'A pre-operative workup including a repeat echocardiogram, chest X-ray and blood panel, then a final surgical risk assessment. The lead cardiothoracic surgeon meets you and your family to explain the procedure.' },
      { step: 'Surgery', duration: 'Day 3–5', detail: 'Between three and six hours depending on how many grafts are needed. Most patients spend 24–48 hours in the cardiovascular intensive care unit, then move to the cardiac ward, with chest drainage tubes removed within 48–72 hours.' },
      { step: 'Recovery and discharge', duration: 'Days 7–12', detail: 'Walking usually begins within 24–48 hours of leaving intensive care, and discharge is typically possible after 7–10 days. You leave with a discharge summary, medication plan, dietary guidance and cardiac rehabilitation instructions in English.' },
      { step: 'Return home and follow-up', duration: 'Weeks 3–6, then ongoing', detail: 'Most surgeons want at least 10–14 days after discharge before a long-haul flight, and some advise 4–6 weeks for full sternal healing. Follow-up consultations can be conducted remotely by video call.' }
    ],
    topHospitals: ['fuwai-hospital', 'anzhen-hospital', 'zhongshan-hospital-shanghai', 'guangdong-provincial-peoples-hospital'],
    faq: [
      { q: 'How much does heart bypass surgery cost in China?', a: 'Coronary artery bypass grafting typically runs $18,000–$45,000 in China versus $100,000+ self-pay in the US. The final price depends on the hospital, the surgeon, the number of grafts and your clinical complexity. Stenting is usually cheaper than surgery where it is suitable — the choice is made from your angiography.' },
      { q: 'How long do I wait for heart surgery in China?', a: 'Elective cardiac surgery is often scheduled within 2–4 weeks of consultation at China\'s national cardiovascular centers, compared with months-long waits in several Western systems. The remote records review itself takes about 2–5 business days. Timing is confirmed per case.' },
      { q: 'Should I have bypass surgery or a stent?', a: 'That is a decision for a cardiac team reading your angiography, not a preference you can pick in advance. Bypass is generally preferred for multiple blockages, for diabetes with multivessel disease, for left main disease, and where stenting has already failed. Stenting suits single or double blockages in accessible positions. Recovery differs too: bypass takes 6–12 weeks to full recovery, stenting 1–2 weeks, while grafts typically last 10–15 years against a risk of restenosis with stents.' },
      { q: 'How long do I need to stay in China after bypass surgery?', a: 'Most international patients stay 3–6 weeks in total: 7–10 days in hospital, then 2–4 weeks nearby for initial recovery and follow-up monitoring. Flying home too soon after open-heart surgery carries risks — most surgeons recommend waiting at least 10–14 days after discharge before a long-haul flight, and some advise 4–6 weeks for full sternal healing.' },
      { q: 'Can a hospital in China bill my international insurance directly?', a: 'Some can. Hospitals with dedicated international patient centres may bill directly with providers such as Aetna, Cigna, BUPA and Allianz, but many international patients pay upfront and claim reimbursement afterwards. Confirm with your insurer before travelling what they cover for elective cardiac surgery abroad and what documentation they need — the hospital provides treatment plans, receipts, discharge summaries and records in English.' },
      { q: 'What happens if there is a complication after I return home?', a: 'Before discharge, make sure you have a complete set of medical records, your medication list, and a direct contact for your surgeon or cardiologist. Many Chinese cardiac centres offer remote follow-up by email, WeChat or Telegram at no charge, and your own cardiologist manages ongoing care and medication once you are back.' }
    ]
  },
  {
    slug: 'heart-valve-disease',
    name: 'Heart Valve Disease',
    category: 'cardiology',
    overview: "Heart valve disease occurs when one or more of the heart's valves no longer opens or closes properly. Valve repair and replacement are core strengths of China's top cardiac centers, which perform high volumes with excellent outcomes.",
    quickAnswer: "Heart valve surgery in China costs $10,000–$15,000 for replacement, against $80,000–$120,000 in the US. The plan runs through three decisions in sequence, and each constrains the next: whether your own valve can be repaired rather than replaced, which valve type you will live with if it must be replaced, and whether the operation is done through the chest or through a catheter. Repair is preferred where it is feasible because it preserves your own tissue and usually avoids lifelong blood-thinning. A mechanical valve lasts decades but requires anticoagulation for life; a biological valve usually avoids that but degenerates over roughly ten to twenty years. Fu Wai Hospital in Beijing is recorded in our directory as first in cardiology nationally, with Anzhen Hospital (Beijing) and Zhongshan Hospital (Shanghai) as the other leading centres.",
    candidates: {
      good: [
        'You have a confirmed valve lesion on echocardiography, and the question is which route is right rather than whether treatment is needed',
        'Your mitral valve is affected — the mitral valve is repaired more often than replaced, so repair is more likely to be on the table',
        'You are being assessed for a transcatheter approach such as TAVR or TEER, which suits some anatomies and avoids opening the chest',
        'You can attend regular monitoring and would accept lifelong anticoagulation if a mechanical valve is chosen',
        'You are fit enough for open-heart surgery, or have been assessed as high-risk and referred for a catheter approach instead'
      ],
      notIdeal: [
        'You want repair guaranteed before assessment — feasibility depends on which valve has failed and how, and only a heart team reading your echocardiogram can say',
        'You want a fixed price before the valve type is chosen — the prosthetic valve is a large share of the bill, so the figure moves with which valve you receive',
        'You expect a transcatheter procedure because it sounds less invasive — TAVR and TEER are not suitable for every anatomy, and eligibility is settled by a heart team, not by preference',
        'You are seeking a cure for the underlying disease — replacing a valve restores valve function and relieves symptoms, but it does not undo years of strain on the heart',
        'You cannot manage the monitoring that a mechanical valve requires — missed checks on blood-thinning medication carry a real bleeding risk'
      ]
    },
    diagnosis: "Echocardiography is the primary diagnostic tool, often with cardiac MRI or catheterization for complex cases. A coordinated echocardiogram and specialist consult can usually be arranged within days.",
    treatment: "Treatment includes valve repair, mechanical or biological valve replacement, and increasingly minimally invasive and transcatheter (TAVR) approaches. Fu Wai and Anzhen lead valve surgery volumes nationally.",
    typicalCosts: [
      { procedure: 'Heart valve replacement', price: '$10,000–$15,000', note: 'vs $80,000–$120,000 in the US' }
    ],
    timeline: [
      { step: 'Echocardiogram and records review', duration: 'Before travel', detail: 'Send your echocardiogram report and recent imaging. This is the document the heart team works from — it establishes which valve is affected, how it has failed, and whether repair is a realistic option.' },
      { step: 'Heart team review and treatment plan', duration: 'Before travel', detail: 'A team of cardiologists and surgeons decides the sequence: repair versus replacement, valve type if replacement is needed, and open surgery versus a transcatheter approach. You receive a written plan and cost estimate.' },
      { step: 'Arrival and pre-operative workup', duration: 'Days 1–2', detail: 'Repeat echocardiography, blood tests, chest imaging and a final surgical risk assessment. For a transcatheter procedure the imaging is more extensive, because eligibility turns on your anatomy.' },
      { step: 'Surgery', duration: 'Day 3 onwards', detail: 'Open heart surgery remains the standard for most valve operations, and is the established route for repair as well as multi-valve work. A transcatheter procedure places the valve through a catheter instead, most commonly TAVR for the aortic valve and TEER for a leaking mitral valve.' },
      { step: 'Hospital recovery', duration: 'Typically a week or more, confirmed per case', detail: 'The stay depends on the approach. Transcatheter recovery is faster because the chest is not opened. Before discharge you receive your medication plan, including anticoagulation if the valve is mechanical, and written follow-up instructions in English.' },
      { step: 'Long-term follow-up', duration: 'Ongoing', detail: 'A mechanical valve means regular monitoring of blood-thinning medication for life, which your own doctor can manage. A biological valve needs periodic checks for degeneration. Follow-up can be coordinated remotely with the Chinese team.' }
    ],
    topHospitals: ['fuwai-hospital', 'anzhen-hospital', 'zhongshan-hospital-shanghai'],
    faq: [
      { q: 'Which hospital is best for valve surgery in China?', a: 'Our directory records Fu Wai Hospital in Beijing as first in cardiology nationally — China\'s national cardiovascular centre — and Anzhen Hospital in Beijing as a top cardiovascular centre with a high-volume surgical programme. Zhongshan Hospital in Shanghai is recorded among the national top three in cardiology, with a strong structural heart programme. All three are recorded as offering international patient services.' },
      { q: 'How much does valve replacement cost in China?', a: 'Our published reference range for heart valve replacement in China is $10,000–$15,000, against $80,000–$120,000 in the United States. The final quote depends on whether the valve is repaired or replaced, which valve type is used, and whether the approach is open surgery or transcatheter. Repair, where possible, is generally less expensive than replacement because no prosthetic valve is purchased.' },
      { q: 'Should I have a mechanical or a biological valve?', a: 'There is no universally correct answer, which is why a cardiologist and surgeon should decide with you rather than for you. A mechanical valve is durable and can last decades, but requires blood-thinning medication for life with regular monitoring and a real bleeding risk to manage — often favoured in younger patients. A biological valve usually avoids long-term anticoagulation, which matters if you have a bleeding disorder or cannot reliably monitor medication, but it degenerates over roughly ten to twenty years and may eventually need replacing. Age, other conditions and your own risk tolerance all feed in.' },
      { q: 'Can my valve be repaired instead of replaced?', a: 'Sometimes, and repair is generally preferred where it is feasible because it preserves your own anatomy and usually avoids the lifelong anticoagulation a mechanical replacement requires. Feasibility depends on which valve is affected and how it has failed. The mitral valve is repaired more often than replaced; the aortic valve is more commonly replaced, because aortic repair is technically harder and holds up in fewer patients. The call is made from your echocardiogram by a heart team.' },
      { q: 'What is TAVR and am I eligible?', a: 'TAVR places a replacement aortic valve through a catheter rather than opening the chest, so recovery is faster. It was introduced for patients considered too high-risk for open surgery, and its use has widened considerably since, but it is not suitable for every anatomy. Eligibility is settled by a heart team reviewing your imaging — it is not something you can select in advance. A leaking mitral valve has a related transcatheter option, TEER.' },
      { q: 'Do I need blood thinners for life after valve surgery?', a: 'It depends on the valve. A mechanical valve requires anticoagulation for life, with regular monitoring and a bleeding risk to manage. A biological valve usually does not need long-term anticoagulation, though you may take it for a period after surgery. If repair was possible, lifelong blood-thinning is generally avoided. Which of these applies to you is a central part of the decision, not an afterthought — raise it before the operation, not after.' }
    ]
  },
  {
    slug: 'lung-cancer',
    name: 'Lung Cancer',
    category: 'oncology',
    overview: "Lung cancer is among the most common cancers worldwide. China's top cancer centers offer surgery, radiotherapy, targeted therapy, immunotherapy and clinical trials, with access to newer agents often before broad Western availability.",
    quickAnswer: "Lung cancer treatment in China costs $15,000–$30,000 for a lobectomy and $30,000–$60,000 for a full course adding chemotherapy or immunotherapy — against $80,000–$150,000 and $150,000–$250,000 in the US. Domestically produced PD-1 inhibitors run $10,000–$18,000 a year, versus about $150,000 in the US, and a full radiotherapy course costs $10,000–$18,000. The Cancer Hospital of CAMS in Beijing is recorded in our directory as first in oncology nationally, with Fudan University Shanghai Cancer Center, Sun Yat-sen University Cancer Center and Tianjin Medical University Cancer Institute as the other leading options. Records, pathology and molecular testing (EGFR, ALK, PD-L1) are reviewed before you travel, and treatment typically starts two to four weeks after that review. A surgical episode takes 3–4 weeks in China; radiotherapy or immunotherapy courses run 4–8 weeks.",
    candidates: {
      good: [
        'Your pathology report, CT or PET imaging and molecular test results (EGFR, ALK, PD-L1) are available to send for review',
        'You have early-stage disease being considered for lobectomy — 1.5 to 3 hours of surgery with 7–14 days as an inpatient',
        'You have stage III–IV disease whose plan centres on systemic therapy, where molecular testing and trial access matter most',
        'You have progressed on standard therapy and want to explore clinical trials — China runs a large portfolio of active lung cancer trials at the major centres',
        'You can stay 3–4 weeks for a surgical episode, or 4–8 weeks for a radiotherapy or immunotherapy course'
      ],
      notIdeal: [
        'You need treatment to start immediately — records review takes about 48 hours and treatment typically begins two to four weeks after that',
        'You want a guaranteed outcome — top thoracic centres report 1–2% 30-day mortality after lung surgery, but no centre can promise how your particular tumour will respond',
        'You cannot travel for 4–8 weeks if your plan is a radiotherapy or immunotherapy course',
        'You want a fixed total price before staging is complete — the final quote depends on stage, the plan and which drugs the regimen uses',
        'You are expecting the domestic PD-1 price to apply to an imported drug — the $10,000–$18,000 a year figure is for domestically produced inhibitors such as sintilimab, toripalimab and camrelizumab'
      ]
    },
    diagnosis: "Diagnosis combines low-dose CT, PET-CT, biopsy and molecular profiling. A coordinated CT or PET-CT can usually be arranged within 24–48 hours.",
    treatment: "Treatment depends on stage and mutation status: surgery for early disease, plus radiotherapy, chemotherapy, targeted therapy and immunotherapy. The First Affiliated Hospital of Guangzhou Medical University hosts China's national respiratory disease research center.",
    typicalCosts: [
      { procedure: 'Lung cancer treatment', price: '$8,000–$20,000', note: 'varies by stage and protocol' },
      { procedure: 'Lobectomy (lung cancer surgery)', price: '$15,000–$30,000', note: 'vs $80,000–$150,000 in the US' },
      { procedure: 'Full course (surgery + chemotherapy or immunotherapy)', price: '$30,000–$60,000', note: 'vs $150,000–$250,000 in the US' },
      { procedure: 'PD-1 immunotherapy (per year)', price: '$10,000–$18,000', note: 'domestic product; vs ~$150,000 in the US' },
      { procedure: 'Radiation therapy (full course)', price: '$10,000–$18,000', note: 'vs $50,000–$80,000 in the US' },
      { procedure: 'Proton therapy', price: '$40,000–$60,000', note: 'vs ~$150,000 in the US' }
    ],
    timeline: [
      { step: 'Records review', duration: '48 hours', detail: 'Send your pathology report, CT or PET imaging, prior treatment records and molecular test results (EGFR, ALK, PD-L1). This step is free.' },
      { step: 'Treatment plan and written quote', duration: '1–2 weeks', detail: 'Hospital oncologists review the case and issue a written plan with a cost estimate, so you can compare centres before committing.' },
      { step: 'Booking and visa invitation', duration: '1–2 weeks', detail: 'Your slot is confirmed and the hospital issues the invitation letter for the medical visa.' },
      { step: 'Travel and staging workup', duration: 'Days 1–3', detail: 'Airport pickup, then repeat imaging if needed and a pathology review, followed by a multidisciplinary team (MDT) consultation and confirmation of the plan.' },
      { step: 'Treatment', duration: 'Week 1–2', detail: 'Either surgery — a lobectomy takes 1.5 to 3 hours — or the start of a chemotherapy, immunotherapy or radiotherapy course.' },
      { step: 'Recovery', duration: '2–4 weeks', detail: '7–14 days as an inpatient after surgery; systemic therapy is usually given as outpatient cycles every 2–3 weeks.' },
      { step: 'Return and follow-up', duration: 'Ongoing', detail: 'A discharge summary and scan schedule for your home oncologist, with tele-consult follow-ups and return visit planning where needed.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'tianjin-medical-university-cancer', 'first-affiliated-guangzhou-medical'],
    faq: [
      { q: 'How much does lung cancer treatment cost in China?', a: 'A lobectomy runs $15,000–$30,000, and a full course including chemotherapy or immunotherapy $30,000–$60,000, against $80,000–$150,000 and $150,000–$250,000 in the US. Domestically produced PD-1 immunotherapy costs $10,000–$18,000 a year versus about $150,000 in the US, a full radiotherapy course is $10,000–$18,000, and proton therapy is $40,000–$60,000. Final cost depends on stage and plan.' },
      { q: 'Which hospital is best for lung cancer in China?', a: 'The Cancer Hospital of CAMS in Beijing is recorded in our directory as first in oncology nationally and has the highest lung cancer surgical volume in China. Fudan University Shanghai Cancer Center has strong molecular testing and immunotherapy programmes and suits stage III–IV patients whose plan centres on systemic therapy, while Sun Yat-sen University Cancer Center in Guangzhou and Tianjin Medical University Cancer Institute are further leading options.' },
      { q: 'How long does lung cancer treatment take in China?', a: 'Records review takes about 48 hours and a written plan and quote arrive within one to two weeks. Treatment usually starts two to four weeks after the review. For surgery, plan a 3–4 week stay in China; for a radiotherapy or immunotherapy course, 4–8 weeks.' },
      { q: 'Can I access immunotherapy and targeted therapy in China?', a: 'Yes. China has several domestically developed PD-1 inhibitors — including sintilimab, toripalimab and camrelizumab — at 75–90% below US prices, alongside EGFR TKIs and a large portfolio of active clinical trials at the major cancer centres. EGFR, ALK and PD-L1 testing determines which of these apply to your tumour.' },
      { q: 'What do I need to send to start the process?', a: 'The latest pathology report, CT or PET imaging, prior treatment records, and molecular test results (EGFR, ALK, PD-L1). The hospital reviews them in about 48 hours and issues a written treatment plan and cost estimate before you book travel.' },
      { q: 'Is proton therapy available in China, and what does it cost?', a: 'Yes. A full proton therapy course in China costs $40,000–$60,000 against roughly $150,000 in the US. It is not appropriate for every lung cancer case, and whether it adds anything over standard radiotherapy is a decision your radiation oncologist has to make from your imaging and staging.' }
    ]
  },
  {
    slug: 'breast-cancer',
    name: 'Breast Cancer',
    category: 'oncology',
    overview: "Breast cancer treatment in China is delivered at high volumes with outcomes comparable to Western centers, combining surgery, radiotherapy, chemotherapy, hormone therapy and targeted agents.",
    quickAnswer: "Breast cancer treatment in China costs $8,000–$15,000 for surgery (mastectomy or lumpectomy) and $20,000–$40,000 for a full course adding radiotherapy and systemic therapy — against $50,000–$80,000 and $100,000–$180,000 in the US. Treatment is planned on two axes at once: the stage, and the tumour's hormone-receptor and HER2 status, which together decide the drugs you are offered. The Cancer Hospital of CAMS in Beijing, Sun Yat-sen University Cancer Center in Guangzhou and Fudan University Shanghai Cancer Center are all recorded in the national top three for oncology in our directory, with Fudan University Women's Hospital a specialist option in Shanghai. Records, pathology and receptor status can be reviewed before you travel, and surgery is typically scheduled within two to four weeks once a plan is agreed.",
    candidates: {
      good: [
        'Your pathology report includes hormone-receptor (oestrogen and progesterone) and HER2 status — the two results that decide which drugs apply',
        'Your disease has been staged: early-stage, locally advanced or metastatic, each of which takes a different treatment order',
        'You have early-stage disease and are deciding between breast-conserving surgery with radiotherapy and a mastectomy',
        'You are being considered for immediate reconstruction, which needs assessment of your tumour, your radiation plan and your general health first',
        'You are seeking a second opinion on your pathology and receptor status before committing to a plan at home'
      ],
      notIdeal: [
        'You want immediate reconstruction guaranteed before assessment — whether it is offered depends on your tumour, your radiation plan and your general health',
        'You want a fixed price before sending your pathology — the hospital quotes after reviewing your pathology and imaging, and a full course can sit at the top of the range',
        'You are looking for a predicted survival outcome — that depends on stage, subtype, biology and how you respond, and no intermediary can predict it',
        'You have metastatic disease and are seeking cure rather than control — at that stage treatment aims at control, planned cycle by cycle',
        'You are counting on a new prescription being avoided — endocrine therapy for hormone-receptor-positive disease is taken daily for five to ten years after surgery'
      ]
    },
    diagnosis: "Diagnosis uses mammography, ultrasound, MRI and core biopsy, with hormone-receptor and HER2 testing to guide treatment.",
    treatment: "Treatment spans lumpectomy or mastectomy, sentinel-node biopsy, radiation and systemic therapy. Fudan Women's Hospital adds a dedicated women's oncology program.",
    typicalCosts: [
      { procedure: 'Breast cancer treatment', price: '$8,000–$20,000', note: 'varies by stage' },
      { procedure: 'Breast surgery (mastectomy or lumpectomy)', price: '$8,000–$15,000', note: 'vs $50,000–$80,000 in the US' },
      { procedure: 'Full treatment course (surgery + radiotherapy + systemic therapy)', price: '$20,000–$40,000', note: 'vs $100,000–$180,000 in the US' }
    ],
    timeline: [
      { step: 'Remote consultation and records review', duration: 'Before travel', detail: 'Send your pathology report, receptor status and imaging. Chinese oncologists review the case and return initial recommendations, with a video second opinion from the lead oncologist available.' },
      { step: 'Treatment plan and written quote', duration: 'Before travel', detail: 'A detailed proposal covering the plan, timeline, costs and expected outcomes. Surgery is typically scheduled within two to four weeks once the plan is agreed.' },
      { step: 'Comprehensive evaluation on arrival', duration: 'Days 1–3', detail: 'Physical examination, any updated imaging and lab tests, a multidisciplinary team (MDT) consultation, and final confirmation of the plan.' },
      { step: 'Surgery', duration: 'Week 1–2 after arrival', detail: 'Lumpectomy with radiotherapy to the remaining breast, or mastectomy, usually with a sentinel node biopsy rather than full lymph-node removal. Immediate reconstruction is performed in the same operation where the team judges it suitable.' },
      { step: 'Radiotherapy and systemic therapy', duration: 'Weeks to months, depending on subtype', detail: 'Radiotherapy runs daily for 4–6 weeks. Hormone-receptor-positive disease then continues on a daily tablet for five to ten years; HER2-positive disease receives targeted antibodies before and after surgery; triple-negative disease depends on chemotherapy, with immunotherapy added in selected cases.' },
      { step: 'Follow-up', duration: 'Ongoing', detail: 'A treatment summary for your home doctors, remote monitoring by telemedicine, and coordination with your local oncologist, with return visits planned where needed.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'fudan-womens-hospital'],
    faq: [
      { q: 'How much does breast cancer treatment cost in China?', a: 'Breast surgery (mastectomy or lumpectomy) runs $8,000–$15,000 in China against $50,000–$80,000 in the US, and a full treatment course adding radiotherapy and systemic therapy runs $20,000–$40,000 against $100,000–$180,000. Which end of the range you land on depends less on the hospital than on your subtype, because that decides which drugs are in the regimen and for how long.' },
      { q: 'Which hospital is best for breast cancer in China?', a: 'Our directory records the Cancer Hospital of CAMS (Beijing) as first in oncology nationally, with Sun Yat-sen University Cancer Center (Guangzhou) and Fudan University Shanghai Cancer Center both recorded in the national top three. Fudan University Women\'s Hospital in Shanghai is a dedicated obstetrics and gynaecology hospital, recorded as second nationally in that field, and a specialist option for breast surgery. All four are recorded as offering international patient services.' },
      { q: 'Can I have breast reconstruction at the same time as the cancer surgery?', a: 'Often yes. Immediate reconstruction is performed in the same operation as the mastectomy, which means one anaesthetic and one recovery. Whether it is offered depends on whether you need post-operative radiation, your general health, and the surgical team\'s assessment — radiation afterwards can distort an implant, which is why many teams wait. Reconstruction divides into implant-based techniques and autologous ones, where the surgeon rebuilds the breast from your own tissue, most often the abdomen; autologous reconstruction is longer and needs microsurgery, but holds up better after radiation.' },
      { q: 'Does the subtype of my breast cancer change the treatment?', a: 'Yes, and it matters as much as the stage. Hormone-receptor-positive disease is treated with endocrine therapy for five to ten years after surgery, sometimes with a targeted agent added. HER2-positive disease receives targeted antibodies, usually given before and after surgery. Triple-negative disease relies on chemotherapy, with immunotherapy added in selected cases. Two patients with the same stage can receive completely different regimens, which also means very different bills.' },
      { q: 'What is the difference between breast-conserving surgery and a mastectomy?', a: 'Breast-conserving surgery, often called a lumpectomy, removes the tumour and a margin of surrounding tissue while keeping the breast, and is followed by radiotherapy to the remaining breast. A mastectomy removes the whole breast. For many early tumours the two give equivalent survival, so the choice turns on tumour size, how many areas are involved, and your own preference. Both are usually paired with a sentinel node biopsy.' },
      { q: 'How quickly can breast cancer treatment start in China?', a: 'Records, pathology and imaging can be reviewed before you travel, and surgery is typically scheduled within two to four weeks once a plan is agreed. If your plan starts with chemotherapy to shrink the tumour first — which is the standard order for locally advanced disease — that can begin on a similar timeline. Your own timing is confirmed after the hospital assesses your records.' }
    ]
  },
  {
    slug: 'liver-cancer',
    name: 'Liver Cancer',
    category: 'oncology',
    overview: "Liver cancer (hepatocellular carcinoma) is common in Asia, giving Chinese centers unmatched case volume. Treatments include surgery, ablation, TACE, targeted therapy, immunotherapy and transplant.",
    quickAnswer: "Liver cancer treatment in China costs $20,000–$40,000 for surgical resection, $8,000–$18,000 for radiofrequency or microwave ablation and $5,000–$12,000 for TACE — against $150,000–$300,000 for resection in the US. A liver transplant runs $80,000–$120,000 from a deceased donor or $60,000–$100,000 from a living donor, against $500,000–$800,000 in the US, and one-year survival after transplant at top Chinese centres exceeds 85–90%. Treatment follows the BCLC stage: early disease is potentially curable with surgery, ablation or transplant; intermediate disease is treated with TACE plus targeted therapy; advanced disease with targeted therapy and immunotherapy. Zhongshan Hospital in Shanghai is a leading liver cancer centre, with Sun Yat-sen University Cancer Center and Fudan University Shanghai Cancer Center both recorded in the national top three for oncology in our directory.",
    candidates: {
      good: [
        'Your BCLC stage has been established from imaging — early disease is potentially curable with surgery, ablation or transplant',
        'You have early-stage disease (BCLC 0 or A) being considered for resection, radiofrequency ablation or transplant',
        'You have intermediate-stage disease (BCLC B) being considered for TACE with targeted therapy',
        'You have end-stage cirrhosis with liver failure, acute liver failure, or primary liver cancer that cannot be surgically removed, and are being evaluated for transplant',
        'A family member is willing to be assessed as a living donor, which allows the transplant to be scheduled rather than waited for'
      ],
      notIdeal: [
        'You want a transplant date fixed before a donor is assessed — living-donor transplants can be scheduled, but only once the donor is evaluated and approved',
        'You are relying on a deceased-donor transplant arriving on a set timeline — the wait can run weeks to months',
        'You have advanced disease (BCLC C) and are seeking cure — treatment at that stage is targeted therapy and immunotherapy aimed at control',
        'You cannot stay 3–6 months for initial transplant recovery and close monitoring',
        'You have end-stage disease (BCLC D) — the options narrow to palliative care and transplant evaluation'
      ]
    },
    diagnosis: "Diagnosis combines ultrasound, CT/MRI, AFP tumor marker and biopsy. Contrast-enhanced imaging at a Grade 3A center is often available within days.",
    treatment: "Options include resection, radiofrequency or microwave ablation, transarterial chemoembolization (TACE), targeted therapy and immunotherapy. Fuda Cancer Hospital specializes in ablation technologies including NanoKnife.",
    typicalCosts: [
      { procedure: 'Liver cancer treatment', price: '$8,000–$20,000', note: 'varies by stage' },
      { procedure: 'Liver cancer surgery (resection)', price: '$20,000–$40,000', note: 'vs $150,000–$300,000 in the US' },
      { procedure: 'RFA / microwave ablation', price: '$8,000–$18,000', note: 'vs $50,000–$100,000 in the US' },
      { procedure: 'TACE (chemoembolization)', price: '$5,000–$12,000', note: 'vs $30,000–$60,000 in the US' },
      { procedure: 'Liver transplant (deceased donor)', price: '$80,000–$120,000', note: 'vs $500,000–$800,000 in the US' },
      { procedure: 'Liver transplant (living donor)', price: '$60,000–$100,000', note: 'vs $400,000–$700,000 in the US' }
    ],
    timeline: [
      { step: 'Evaluation', duration: 'Before travel and on arrival', detail: 'Liver function tests, CT or MRI imaging and viral markers determine the BCLC stage, and a transplant assessment is added where relevant. This is what decides whether the plan is surgery, ablation, TACE, systemic therapy or transplant.' },
      { step: 'Treatment planning', duration: 'Before travel', detail: 'The hepatology or transplant team reviews your case and recommends an approach. Where transplant is the route, a living donor is evaluated and approved at this stage.' },
      { step: 'Treatment', duration: 'Scheduled once the plan is agreed', detail: 'Resection, radiofrequency or microwave ablation, TACE or TARE, targeted therapy with sorafenib or lenvatinib, immunotherapy — or a liver transplant, from a deceased or living donor.' },
      { step: 'Recovery and follow-up', duration: '3–6 months for transplant', detail: 'Initial transplant recovery and close monitoring take three to six months in China, after which follow-up can continue remotely with your own doctors. Non-transplant recovery is shorter and confirmed per case.' }
    ],
    topHospitals: ['zhongshan-hospital-shanghai', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'fuda-cancer-hospital'],
    faq: [
      { q: 'Which hospital is best for liver cancer in China?', a: 'Zhongshan Hospital in Shanghai is a leading liver cancer and hepatobiliary centre, and Sun Yat-sen University Cancer Center in Guangzhou and Fudan University Shanghai Cancer Center are both recorded in the national top three for oncology in our directory. Fuda Cancer Hospital offers advanced ablation techniques including NanoKnife. Which fits depends on whether your plan is resection, ablation, TACE, systemic therapy or transplant.' },
      { q: 'What treatments are available for liver cancer in China?', a: 'The full range: surgical resection, radiofrequency and microwave ablation, TACE or TARE, targeted therapy with sorafenib or lenvatinib, immunotherapy, and liver transplant from a deceased or living donor. Which applies follows the BCLC stage — early disease is potentially curable with surgery, ablation or transplant; intermediate disease is treated with TACE plus targeted therapy; advanced disease with targeted therapy and immunotherapy.' },
      { q: 'How long is the wait for a liver transplant in China?', a: 'For a deceased-donor transplant the wait can run from weeks to months. A living-donor transplant can be scheduled once the donor has been evaluated and approved, which removes the wait for an organ but adds a donor assessment step.' },
      { q: 'Can a family member be a living donor?', a: 'Yes, living-donor liver transplant is common in China. A family member donates a portion of their liver, and both adult-to-adult and adult-to-child transplants are performed. The donor goes through a comprehensive evaluation before approval, and the hospital will explain what that involves.' },
      { q: 'What are the success rates for liver transplant in China?', a: 'One-year survival after liver transplant at top Chinese centres exceeds 85–90%, comparable to leading transplant centres worldwide. Your own outlook depends on your underlying liver disease, your general condition and how the transplant goes, which the team assesses before listing you.' },
      { q: 'How long do I need to stay in China after a liver transplant?', a: 'Plan for three to six months for initial recovery and close monitoring. After that, follow-up can continue remotely with your own doctors, and the hospital provides the records and schedule for them to work from.' }
    ]
  },
  {
    slug: 'stomach-cancer',
    name: 'Stomach (Gastric) Cancer',
    category: 'oncology',
    overview: "Stomach cancer is highly prevalent in East Asia, giving Chinese surgical teams among the world's largest case volumes and refined techniques, including laparoscopic and robotic gastrectomy.",
    quickAnswer: "Stomach cancer treatment in China costs $8,000–$20,000, against $70,000–$120,000 for a gastrectomy in the US. The width of that range is the treatment path: a straightforward partial gastrectomy sits at the lower end, while a full perioperative course — several cycles of chemotherapy before and after a total gastrectomy — sits at the upper end, with the drug regimen the largest single variable. Where the tumour sits decides what can be preserved: lower-stomach tumours can often be removed with a partial gastrectomy, while upper-stomach and junctional tumours more often need a total gastrectomy, which means vitamin B12 supplementation for life. The Cancer Hospital of CAMS in Beijing is recorded in our directory as first in oncology nationally, with Sun Yat-sen University Cancer Center and Fudan University Shanghai Cancer Center both in the national top three and Renji Hospital a leading digestive-disease centre. Records can be reviewed before you travel, and surgery or the first chemotherapy cycle is typically scheduled within two to four weeks once a plan is agreed.",
    candidates: {
      good: [
        'Your diagnosis is confirmed by endoscopy with biopsy, and staging imaging is available to send for review',
        'The tumour is in the lower stomach, where a partial gastrectomy can often leave part of the stomach intact',
        'You have early disease confined to the stomach lining, which may be removable endoscopically without cutting through the abdominal wall',
        'You have locally advanced disease being considered for perioperative chemotherapy before surgery',
        'You have metastatic disease and want to explore systemic therapy or the gastric cancer trials China runs'
      ],
      notIdeal: [
        'You want a guarantee based on the centre\'s case volume — high volume refines technique, but it does not tell you how your particular tumour will respond',
        'You want a fixed price before a plan is set — the range depends on the operation and the drug regimen, so get it in writing',
        'You are not prepared for a lifelong change if a total gastrectomy is needed — eating adjustments and vitamin B12 supplementation continue for life',
        'You have HER2-negative disease and are expecting a targeted agent — targeted therapy applies to tumours that express HER2',
        'You need treatment within days rather than weeks — records are reviewed first, and surgery or the first cycle is scheduled two to four weeks after a plan is agreed'
      ]
    },
    diagnosis: "Diagnosis uses gastroscopy with biopsy, endoscopic ultrasound and staging CT/PET-CT. Gastroscopy can usually be scheduled quickly at Grade 3A centers.",
    treatment: "Treatment combines surgery (partial or total gastrectomy), chemotherapy and sometimes radiotherapy. China is also a global leader in CAR-T and immunotherapy trials for gastric cancer.",
    typicalCosts: [
      { procedure: 'Stomach cancer treatment', price: '$8,000–$20,000', note: 'varies by stage' },
      { procedure: 'Gastrectomy (surgery only)', price: '$14,000–$25,000', note: 'vs $70,000–$120,000 in the US' }
    ],
    timeline: [
      { step: 'Remote consultation and records review', duration: 'Before travel', detail: 'Send your endoscopy report, pathology and staging scans. Oncologists review the case and return initial recommendations, with a video second opinion available.' },
      { step: 'Treatment plan and written quote', duration: 'Before travel', detail: 'A written plan stating whether chemotherapy comes before surgery, which operation is proposed, and what it costs. Surgery or the first cycle is typically scheduled within two to four weeks once the plan is agreed.' },
      { step: 'Comprehensive evaluation on arrival', duration: 'Days 1–3', detail: 'Physical examination, any updated imaging and lab tests, a multidisciplinary team (MDT) consultation, and final confirmation of the plan.' },
      { step: 'Perioperative chemotherapy, where planned', duration: 'Several cycles before surgery', detail: 'For disease that has grown through the stomach wall but not spread to distant organs, chemotherapy is given first to shrink the tumour. Cycles commonly run every two to three weeks.' },
      { step: 'Surgery', duration: 'Scheduled after the pre-operative phase', detail: 'Partial gastrectomy where part of the stomach can be preserved, or total gastrectomy for upper-stomach and junctional tumours where the margins needed leave too little behind. Early tumours confined to the lining may be removable endoscopically instead.' },
      { step: 'Recovery and follow-up', duration: 'Weeks, then ongoing', detail: 'A treatment summary for your home doctors, remote monitoring by telemedicine, and coordination with your local oncologist. Where a total gastrectomy was needed, vitamin B12 supplementation and dietary adjustment continue for life.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'renji-hospital'],
    faq: [
      { q: 'How much does stomach cancer treatment cost in China?', a: 'Our published reference range for stomach cancer treatment in China is $8,000–$20,000, and a gastrectomy alone runs $14,000–$25,000 against $70,000–$120,000 in the US. The final quote depends on whether surgery is needed, whether chemotherapy is given before or after it, and which drugs the regimen uses — a straightforward partial gastrectomy sits at the lower end and a full perioperative course at the upper end.' },
      { q: 'Will I need my whole stomach removed?', a: 'Not necessarily. Where the tumour sits decides the operation. Tumours in the lower stomach can often be removed with a partial gastrectomy, keeping part of the stomach, which generally means eating more normally and fewer supplements afterwards. Tumours in the upper stomach, or at the junction with the oesophagus, more often require a total gastrectomy because the margins needed for a safe removal leave too little behind. The choice is made from your endoscopy and staging imaging.' },
      { q: 'Which hospitals in China treat stomach cancer?', a: 'Our directory records the Cancer Hospital of CAMS in Beijing as first in oncology nationally, with high-volume gastric surgery; Sun Yat-sen University Cancer Center in Guangzhou and Fudan University Shanghai Cancer Center both recorded in the national top three; and Renji Hospital in Shanghai recorded as a top general hospital and a leading digestive-disease centre. All four are recorded as offering international patient services.' },
      { q: 'Is chemotherapy given before surgery for stomach cancer?', a: 'Often yes, for disease that has grown beyond the innermost layer of the stomach but has not spread to distant organs. This is called perioperative treatment — giving chemotherapy before surgery can shrink the tumour, and further chemotherapy follows afterwards. It has become standard for a large share of patients. Early disease confined to the stomach lining may go straight to surgery, or be removed endoscopically.' },
      { q: 'What changes if I need a total gastrectomy?', a: 'A total gastrectomy is a permanent change to how you eat, and it usually means vitamin B12 supplementation for life. That is a real cost that does not appear on any invoice, and it is worth discussing with a dietitian as well as a surgeon before you decide. Tumours lower in the stomach, where part of the stomach can be preserved, avoid much of this.' },
      { q: 'How quickly can stomach cancer treatment start in China?', a: 'Endoscopy and staging imaging can be arranged quickly at a Grade 3A centre, and records can be reviewed before you travel. Surgery or the first chemotherapy cycle is typically scheduled within two to four weeks once a plan is agreed. Your own timing is confirmed after the hospital assesses your endoscopy and pathology.' }
    ]
  },
  {
    slug: 'colorectal-cancer',
    name: 'Colorectal Cancer',
    category: 'oncology',
    overview: "Colorectal cancer is one of China's most commonly diagnosed cancers, and its high-volume centres have refined both colon and rectal surgery accordingly. For locally advanced rectal cancer, neoadjuvant chemoradiotherapy followed by surgery is standard, and specialist centres assess whether the sphincter can be preserved or whether an abdominoperineal resection with a permanent stoma is required.",
    quickAnswer: "Colorectal cancer treatment in China costs $12,000–$20,000 for surgery and $25,000–$50,000 for a full course — against $60,000–$100,000 and $120,000–$200,000 in the US. The plan turns on where the tumour sits, not only on the stage: colon cancer is usually operated on first, while locally advanced rectal cancer commonly receives chemotherapy and radiotherapy before surgery. Whether the anal sphincter can be preserved depends on tumour height, how the tumour responded to chemoradiotherapy and your pelvic anatomy, and very low tumours may need an abdominoperineal resection with a permanent stoma. Molecular testing decides the drugs: MMR/MSI status determines whether immunotherapy applies, and RAS/BRAF testing determines whether an anti-EGFR agent such as cetuximab is worth using. The Cancer Hospital of CAMS in Beijing is recorded in our directory as first in oncology nationally, with Sun Yat-sen University Cancer Center and Fudan University Shanghai Cancer Center in the national top three.",
    candidates: {
      good: [
        'Your diagnosis is confirmed by colonoscopy with biopsy, and staging by CT of the chest, abdomen and pelvis is available',
        'For a rectal tumour, you have had a pelvic MRI — that scan is what determines whether the sphincter can be preserved',
        'Molecular testing for MMR/MSI and RAS/BRAF has been done, because it decides whether targeted or immunotherapy drugs apply to you',
        'You have locally advanced rectal cancer being considered for chemoradiotherapy before surgery',
        'You can stay for the course — about a week in hospital for a colectomy, or five to six weeks if your plan starts with chemoradiotherapy'
      ],
      notIdeal: [
        'You want a guarantee that the sphincter will be saved — it is the question patients care about most and the one least answerable in advance',
        'You would treat a stoma as a failure — for a very low rectal tumour, an abdominoperineal resection with a permanent colostomy can be the operation that offers a cure',
        'You want a fixed price before the tumour site is reviewed — colon and rectal treatment differ, and the drug regimen is the largest single variable',
        'You expect an anti-EGFR agent regardless of your tumour — cetuximab only helps RAS wild-type tumours, which is why RAS is tested first',
        'You expect immunotherapy regardless of your tumour — it applies to MSI-high or dMMR disease, which MMR/MSI testing determines'
      ]
    },
    diagnosis: "Diagnosis uses colonoscopy with biopsy, staging by CT of the chest, abdomen and pelvis, pelvic MRI for rectal tumours, and PET-CT when indicated. Molecular testing covers MMR/MSI status and RAS/BRAF mutations, which guide targeted and immunotherapy decisions.",
    treatment: "Treatment depends on the site and stage. Colon cancer is usually treated with colectomy; rectal cancer commonly receives neoadjuvant chemoradiotherapy before surgery. Very low tumours may need abdominoperineal resection with a permanent stoma, while sphincter-preserving resection is possible in selected cases. Systemic options include FOLFOX or FOLFIRI chemotherapy, anti-EGFR agents such as cetuximab for RAS wild-type tumours, bevacizumab, and immunotherapy for MSI-high or dMMR disease.",
    typicalCosts: [
      { procedure: 'Colorectal cancer treatment', price: '$8,000–$20,000', note: 'varies by stage and protocol' },
      { procedure: 'Colorectal cancer surgery', price: '$12,000–$20,000', note: 'vs $60,000–$100,000 in the US' },
      { procedure: 'Full treatment course (surgery + chemotherapy, plus radiotherapy if rectal)', price: '$25,000–$50,000', note: 'vs $120,000–$200,000 in the US' }
    ],
    timeline: [
      { step: 'Records review and staging confirmation', duration: 'Before travel', detail: 'Send your pathology, staging CT and — for a rectal tumour — pelvic MRI, plus your molecular results. The centre confirms the stage and whether the plan starts with surgery or with chemoradiotherapy.' },
      { step: 'Treatment plan and written quote', duration: '2–4 weeks', detail: 'A written plan and cost estimate, once the tumour site and stage are established. Colon and rectal treatment differ enough that the plan comes first and the price follows.' },
      { step: 'Arrival and evaluation', duration: 'Days 1–3', detail: 'Physical examination, any updated imaging, and a multidisciplinary team (MDT) consultation that confirms the plan.' },
      { step: 'Neoadjuvant chemoradiotherapy, where planned', duration: 'About 5–6 weeks', detail: 'For locally advanced rectal cancer, chemotherapy with radiotherapy is given before surgery to shrink the tumour, which makes a sphincter-preserving operation more often achievable.' },
      { step: 'Surgery', duration: 'Scheduled after the pre-operative phase', detail: 'Colectomy with the bowel rejoined for colon cancer, increasingly performed laparoscopically. For rectal cancer, sphincter-preserving resection where the margins allow, or abdominoperineal resection with a permanent stoma for very low tumours.' },
      { step: 'Adjuvant chemotherapy and follow-up', duration: 'Cycles every 2–3 weeks, then ongoing', detail: 'FOLFOX or FOLFIRI, with bevacizumab a common addition. A treatment summary goes to your home oncologist, with remote follow-up available.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'zhongshan-hospital-shanghai'],
    faq: [
      { q: 'Which hospitals are best for colorectal cancer in China?', a: 'The Cancer Hospital of CAMS (Beijing) is recorded in our directory as first in oncology nationally, and Sun Yat-sen University Cancer Center (Guangzhou) is recorded in the national top three. Fudan University Shanghai Cancer Center has one of the country\'s strongest colorectal surgery departments, and Zhongshan Hospital in Shanghai is recorded as a leading digestive-disease centre and a top-five oncology hospital. All are recorded as offering international patient services.' },
      { q: 'Can rectal cancer be treated without a permanent stoma in China?', a: 'Sometimes. Whether the sphincter can be preserved depends on tumour height, how the tumour responded to chemoradiotherapy, and pelvic anatomy — assessed from your MRI and endoscopy by a high-volume centre. Where preservation is not possible, a permanent stoma (abdominoperineal resection) may be required for a curative operation. The decision is made per patient after specialist review, and it is the question most worth asking your surgeon directly.' },
      { q: 'Does chemotherapy come before surgery for colorectal cancer?', a: 'It depends on the site. Colon cancer is usually treated with surgery first, followed by chemotherapy if the stage warrants it. Locally advanced rectal cancer commonly receives chemotherapy and radiotherapy before surgery, which is called neoadjuvant treatment — it can shrink the tumour and make a sphincter-preserving operation more likely. The order is set from your staging scans, not from hospital preference.' },
      { q: 'Which tests decide which drugs I am offered?', a: 'Molecular testing on the tumour, and it matters more than most patients expect. MMR/MSI status tells you whether immunotherapy is likely to work — MSI-high or dMMR tumours respond to it. RAS and BRAF mutation testing tells you whether an anti-EGFR agent such as cetuximab is worth using, because it only helps RAS wild-type tumours. The standard chemotherapy backbones are FOLFOX or FOLFIRI, with bevacizumab a common addition. Without these results, a drug plan is guesswork.' },
      { q: 'How much does colorectal cancer treatment cost in China?', a: 'Our published reference ranges: colorectal cancer surgery runs $12,000–$20,000 in China against $60,000–$100,000 in the US, and a full treatment course runs $25,000–$50,000 against $120,000–$200,000. The final quote depends on the site of the tumour, the stage, and which drugs the regimen uses.' },
      { q: 'How long does treatment take in China?', a: 'Records and imaging can be reviewed before you travel, and a plan is typically agreed within two to four weeks. A colectomy involves roughly a week in hospital, and a surgical episode including recovery is usually planned as three to four weeks in China. If your plan starts with chemoradiotherapy, that course runs about five to six weeks before surgery, and chemotherapy cycles commonly run every two to three weeks.' }
    ]
  },
  {
    slug: 'brain-tumor',
    name: 'Brain Tumor',
    category: 'neurosurgery',
    overview: "Brain tumor surgery is one of China's strongest specialties. Tiantan Hospital in Beijing is China's #1 neurosurgery center and among the world's highest-volume brain surgery hospitals, handling complex tumor, vascular and skull-base cases.",
    quickAnswer: "Brain tumour surgery in China costs $15,000–$35,000 for a craniotomy, $18,000–$38,000 for endoscopic tumour removal and $6,000–$15,000 for Gamma Knife radiosurgery — against $80,000–$150,000, $70,000–$130,000 and $30,000–$60,000 respectively in the US. CyberKnife robotic radiosurgery runs $10,000–$20,000 against $40,000–$75,000. Tiantan Hospital in Beijing is recorded in our directory as China's #1 neurosurgery centre and is among the world's largest, with Huashan Hospital in Shanghai #2 nationally. Both offer intraoperative MRI, neuro-navigation and Gamma Knife Icon or Perfexion systems. Surgery is priced per case because the tumour's location and the approach it requires drive the figure, and a written second opinion from $199 is available without travelling.",
    candidates: {
      good: [
        'You have a confirmed or suspected brain tumour on MRI, and a surgical or radiosurgical option is being assessed',
        'You have a skull-base, brainstem or otherwise complex tumour that a lower-volume centre has declined',
        'You are being considered for radiosurgery — Gamma Knife or CyberKnife — rather than open surgery',
        'You want a written second opinion from a neurosurgery consultant before committing to a plan',
        'You can travel for assessment and a hospital stay of roughly 4–10 days, depending on the procedure'
      ],
      notIdeal: [
        'You want a fixed price before the tumour\'s location is reviewed — brain tumour surgery is quoted per case, and complexity and approach drive the figure',
        'You need treatment within days — the records review and plan come first',
        'You want one number to cover every possible approach — craniotomy, endoscopic removal, Gamma Knife and CyberKnife are priced differently',
        'You are seeking a guarantee of outcome — surgical volume refines technique, but no one can predict your result',
        'You cannot arrange follow-up MRI surveillance at home — post-operative imaging is part of the treatment, not an optional extra'
      ]
    },
    diagnosis: "Diagnosis uses MRI (often with contrast and advanced sequences), CT and, when needed, biopsy. A coordinated 3.0T MRI can usually be arranged within 24–48 hours.",
    treatment: "Treatment spans microsurgical resection, radiosurgery (Gamma Knife), radiotherapy and, for some tumors, targeted therapy. Awake craniotomy and intraoperative MRI are available at leading centers.",
    typicalCosts: [
      { procedure: 'Brain tumor surgery', price: 'case-specific', note: 'second opinion from $199' },
      { procedure: 'Craniotomy (open brain surgery)', price: '$15,000–$35,000', note: 'vs $80,000–$150,000 in the US' },
      { procedure: 'Endoscopic tumour removal', price: '$18,000–$38,000', note: 'vs $70,000–$130,000 in the US' },
      { procedure: 'Gamma Knife radiosurgery', price: '$6,000–$15,000', note: 'vs $30,000–$60,000 in the US' },
      { procedure: 'CyberKnife robotic radiosurgery', price: '$10,000–$20,000', note: 'vs $40,000–$75,000 in the US' }
    ],
    timeline: [
      { step: 'MRI review and written second opinion', duration: 'Before travel', detail: 'Send your MRI — usually with contrast and advanced sequences — and any biopsy result. A written second opinion from a neurosurgery consultant is available without travelling, from $199.' },
      { step: 'Records review and treatment plan', duration: 'Before travel', detail: 'The centre confirms whether the plan is microsurgical resection, radiosurgery or a combination, and issues a written plan with a cost estimate.' },
      { step: 'Arrival and imaging', duration: 'Days 1–2', detail: 'A coordinated 3.0T MRI can usually be arranged within 24–48 hours, alongside any further imaging the surgical plan calls for.' },
      { step: 'Treatment', duration: 'Day 3 onwards', detail: 'Microsurgical resection — with awake craniotomy or intraoperative MRI where the tumour\'s location calls for it, and fluorescence guidance with 5-ALA where it helps define tumour boundaries — or radiosurgery with Gamma Knife or CyberKnife.' },
      { step: 'Hospital stay and early recovery', duration: '4–10 days, depending on the procedure', detail: 'Follow-up consultations continue for three to six months after surgery, and discharge records and operative notes are provided in English for your own team.' },
      { step: 'Follow-up imaging at home', duration: 'Ongoing', detail: 'Post-operative MRI surveillance continues after you return, coordinated between the Chinese centre and your local neurosurgeon.' }
    ],
    topHospitals: ['tiantan-hospital', 'huashan-hospital'],
    faq: [
      { q: 'Which hospital is best for brain tumor surgery in China?', a: 'Tiantan Hospital in Beijing is recorded in our directory as China\'s #1 neurosurgery centre and is among the world\'s largest, with a dedicated international department and English-speaking coordinators. Huashan Hospital in Shanghai is #2 nationally and is known for minimally invasive work, including endoscopic pituitary surgery, alongside cerebrovascular and functional neurosurgery. Which fits depends on your tumour\'s location and the approach it needs.' },
      { q: 'How much does brain tumor surgery cost in China?', a: 'A craniotomy runs $15,000–$35,000, endoscopic tumour removal $18,000–$38,000, Gamma Knife radiosurgery $6,000–$15,000 and CyberKnife $10,000–$20,000 — against $80,000–$150,000, $70,000–$130,000, $30,000–$60,000 and $40,000–$75,000 respectively in the US. Pricing is confirmed per case, because the tumour\'s location and the approach it requires drive the figure. A written second opinion from $199 is available first.' },
      { q: 'What is the difference between craniotomy, Gamma Knife and CyberKnife?', a: 'A craniotomy is open surgery: the skull is opened and the tumour removed, which is the right approach when the tumour needs to be physically taken out or a tissue diagnosis is required. Gamma Knife and CyberKnife are both radiosurgery — they deliver focused radiation without opening the skull, usually as a day case. Gamma Knife is built for intracranial targets; CyberKnife is robotic and can track movement, which suits some lesions better. Which applies depends on the tumour\'s size, location and type, not on preference.' },
      { q: 'Is awake craniotomy available in China?', a: 'Yes, at leading centres. An awake craniotomy keeps you responsive during part of the operation so the surgeon can map speech and motor function before removing tissue close to those areas. It is used for tumours near eloquent cortex, not as a routine approach. Intraoperative MRI is also available at the top centres and lets the team check how complete the resection is before closing.' },
      { q: 'Can I get a second opinion on brain tumour surgery without travelling?', a: 'Yes. A written second opinion from a Grade 3A neurosurgery consultant is available from $199, delivered in about 4–7 business days, based on your existing MRI and records. It is the sensible first step before booking travel, because it establishes whether surgery is the right option and which approach is being proposed.' },
      { q: 'What technology do Chinese neurosurgery centres use?', a: 'The leading centres run intraoperative MRI for real-time imaging during surgery, neuro-navigation for tumour localisation, fluorescence-guided resection with 5-ALA to visualise tumour boundaries, endoscopic and minimally invasive approaches, and robotic radiosurgery with Gamma Knife Perfexion or Icon and CyberKnife systems. Hybrid operating theatres combining surgery and imaging are also in use. Which of these applies to your case is decided from your imaging.' }
    ]
  },
  {
    slug: 'knee-replacement',
    name: 'Knee Replacement',
    category: 'orthopedics',
    overview: "Total knee replacement is one of the highest-value procedures for international patients in China. Jishuitan Hospital is China's #1 orthopedic center, performing high volumes with imported implant brands at a fraction of Western pricing.",
    quickAnswer: "A total knee replacement in China costs $8,000–$12,000 per knee, against $35,000–$50,000 in the US and about $16,000–$24,000 in Singapore. Partial knee replacement runs $5,000–$7,000 and knee resurfacing $6,000–$9,000. Jishuitan Hospital in Beijing is China's #1 orthopedics hospital and a leading joint replacement centre, with Shanghai Sixth Hospital a high-volume alternative. Most international patients have surgery within one to two weeks of arrival, after a 24–48 hour records review and a written quote, and plan three to four weeks in China including 10–14 days of recovery before flying home. The implant brand — imported Zimmer, Stryker or DePuy versus a domestic implant — is the main cost driver.",
    candidates: {
      good: [
        'Advanced knee arthritis or joint damage where medication and physiotherapy no longer control the pain',
        'You need a standard primary knee replacement rather than a highly specialised revision',
        'You can spend 2–3 weeks in China, including 10–14 days of recovery after surgery',
        'You are fit enough to fly long-haul, and your home doctor can manage post-operative follow-up',
        'You want to save $20,000–$50,000 or more against US or private Western pricing, with the same international implant brands'
      ],
      notIdeal: [
        'You need highly specialised revision surgery from a specific surgeon',
        'You have complex comorbidities that need multi-specialty management',
        'You need immediate surgery, within days',
        'You have severe mobility limitations that prevent air travel',
        'Your home-country surgeon advises against travelling'
      ]
    },
    diagnosis: "Diagnosis uses weight-bearing X-rays, MRI and clinical assessment. Surgery is usually scheduled within a few weeks of consultation.",
    treatment: "Treatment is total knee arthroplasty (TKA) with the implant brand (domestic vs imported) as the main cost driver. Several weeks of assisted recovery follow a 7–10 day hospital stay.",
    typicalCosts: [
      { procedure: 'Knee replacement', price: '$8,000–$12,000', note: 'per knee; vs $35,000–$50,000 in the US' },
      { procedure: 'Partial knee replacement (PKR)', price: '$5,000–$7,000', note: 'only the damaged compartment is replaced' },
      { procedure: 'Knee resurfacing', price: '$6,000–$9,000', note: 'preserves more bone; suited to younger, active patients' }
    ],
    timeline: [
      { step: 'Records review', duration: '24–48 hours', detail: 'Send your X-rays, MRI scans and medical history. This step is free and it is what produces a real answer rather than a generic quote.' },
      { step: 'Written quote and hospital match', duration: '24–48 hours after review', detail: 'You receive a written cost estimate plus a hospital and surgeon recommendation, so you can compare like with like before committing.' },
      { step: 'Appointment booking and visa invitation', duration: '1–2 weeks', detail: 'The hospital slot is confirmed and the invitation letter for the M visa is issued.' },
      { step: 'Arrival and pre-operative assessment', duration: 'Days 1–2', detail: 'Airport pickup, then blood tests, ECG, chest X-ray and final imaging, followed by a consultation with your surgeon to review implant options and take consent.' },
      { step: 'Surgery', duration: 'Day 3–5', detail: 'A 1.5–2.5 hour operation under anaesthesia. Physiotherapy begins on day 1–2 after surgery, and most patients stand with assistance on day 4.' },
      { step: 'Inpatient recovery and physiotherapy', duration: '7–14 days', detail: 'Daily physiotherapy, pain management and wound care. Patients progress from a walker to a cane, practise stairs with assistance, and are discharged with a rehabilitation plan.' },
      { step: 'Outpatient rehabilitation and fit-to-fly clearance', duration: '10–14 days after surgery', detail: 'Daily outpatient physiotherapy sessions near the hospital. A final X-ray confirms implant positioning, and the surgeon provides written clearance to fly.' },
      { step: 'Follow-up at home', duration: 'Weeks 2–12 and beyond', detail: 'Weight-bearing physiotherapy usually begins at 2–4 weeks, with normal daily activity by 6–12 weeks. The hospital provides a rehab plan for your home doctor and tele-consult follow-ups.' }
    ],
    topHospitals: ['jishuitan-hospital', 'shanghai-sixth-hospital', 'pku-third-hospital', 'tangdu-hospital'],
    priceAnchor: '$8,000–$12,000 per knee',
    faq: [
      { q: 'How much does a knee replacement cost in China?', a: 'Total knee replacement runs $8,000–$12,000 per knee in China, partial knee replacement $5,000–$7,000 and knee resurfacing $6,000–$9,000 — against $35,000–$50,000 in the US and about $16,000–$24,000 in Singapore. Price depends mainly on the implant brand (imported versus domestic) and the hospital.' },
      { q: 'Which hospital is best for knee replacement in China?', a: 'Jishuitan Hospital in Beijing is China\'s #1 orthopedics hospital and leading joint replacement center. Shanghai Sixth Hospital is a strong #2, with Peking University Third Hospital and Tangdu Hospital as further options. All four run high-volume joint replacement programmes using the same international implant brands as Western hospitals.' },
      { q: 'How long is the wait for knee replacement in China?', a: 'Most international patients have surgery within one to two weeks of arrival, after a 24–48 hour records review and a written quote. That compares with 12–18 month NHS waits in the UK and 2–4 week scheduling at US private hospitals.' },
      { q: 'How long do I need to stay in China for knee replacement?', a: 'Plan for 3–4 weeks in total. The operation is usually on day 3–5 after arrival, the hospital stay is 7–14 days, and most surgeons want a further 10–14 days of observation and outpatient physiotherapy before clearing you to fly home.' },
      { q: 'Can I get both knees replaced at once?', a: 'Yes, bilateral knee replacement is common, and the hospital stay is typically 7–10 days. Recovery is slightly longer than for a single knee, but you only make one trip and complete one rehabilitation period. Whether bilateral surgery is suitable in your case is a decision for the surgeon after assessment.' },
      { q: 'What is included in the knee replacement package price in China?', a: 'Typical packages include the pre-surgery consultations and assessment, surgery and anaesthesia fees, 7–14 days of hospital stay, all medications during hospitalisation, physiotherapy guidance and a rehab plan, an English-speaking coordinator, airport pickup, and a post-surgery follow-up consultation. Flights, visa fees and out-of-hospital accommodation are not included.' }
    ]
  },
  {
    slug: 'hip-replacement',
    name: 'Hip Replacement',
    category: 'orthopedics',
    overview: "Total hip replacement in China offers imported implant brands and high surgical volumes at a fraction of Western self-pay cost. Leading centers perform thousands of hip arthroplasties annually.",
    quickAnswer: "A total hip replacement in China costs $8,000–$12,000, against $35,000–$50,000 in the US and £25,000–£35,000 for private care in the UK. Jishuitan Hospital in Beijing is China's #1 orthopedics hospital, Shanghai Sixth Hospital is #2 nationally, and West China Hospital in Chengdu is the lowest-cost top-tier option. Surgery is usually scheduled within 1–2 weeks of arrival, the hospital stay is 5–7 days, and most patients plan 3–4 weeks in China covering pre-operative assessment, surgery, early rehabilitation and a fit-to-fly check. The implant brand — DePuy Synthes, Stryker, Zimmer Biomet or Smith & Nephew — and the hospital are the main cost drivers, and a revision costs more than a primary replacement.",
    candidates: {
      good: [
        'Severe hip osteoarthritis with chronic pain that no longer responds to conservative treatment',
        'A hip fracture requiring reconstruction',
        'Avascular necrosis (osteonecrosis) of the femoral head',
        'A failed previous hip operation that needs revision surgery',
        'Age 50 or over, although younger patients may also qualify — and able to plan 2–3 weeks away from work'
      ],
      notIdeal: [
        'You need surgery within days — this is an elective pathway, with surgery scheduled 1–2 weeks after arrival',
        'You cannot follow the post-operative hip precautions for the first 6–8 weeks — no bending the hip past 90 degrees, no crossing the legs and no inward rotation of the operated leg',
        'You cannot arrange support at home for the weeks after discharge',
        'You are not able to stop smoking before surgery, which raises the complication risk',
        'Your chronic conditions are not yet controlled — diabetes and high blood pressure should be stabilised before travel'
      ]
    },
    diagnosis: "Diagnosis uses X-rays, MRI and clinical assessment. A second opinion from your existing imaging can be arranged without travel.",
    treatment: "Treatment is total hip arthroplasty (THA), with implant brand and hospital level as the main cost drivers.",
    typicalCosts: [
      { procedure: 'Hip replacement', price: '$8,000–$12,000', note: 'vs $40,000+ in the US' },
      { procedure: 'Revision hip replacement', price: '$11,000–$22,000', note: 'higher than a primary replacement' }
    ],
    timeline: [
      { step: 'Records review and treatment plan', duration: 'Before travel', detail: 'Send your hip X-ray or MRI, blood work and current medication list. The hospital reviews them and returns a treatment plan, a cost estimate and a surgeon recommendation.' },
      { step: 'Visa invitation and travel', duration: 'Before travel, 1–2 weeks', detail: 'The hospital issues an invitation letter for the M visa and confirms your surgical slot. Surgery is scheduled within 1–2 weeks of arrival.' },
      { step: 'Arrival and pre-operative assessment', duration: 'Days 1–2', detail: 'Airport pickup and check-in, then a pre-surgery consultation, blood tests, cardiac clearance and anaesthesia review.' },
      { step: 'Surgery', duration: 'Day 2–3', detail: 'Total hip arthroplasty under regional or general anaesthesia, using an imported implant from DePuy Synthes, Stryker, Zimmer Biomet or Smith & Nephew.' },
      { step: 'Hospital stay and first mobilisation', duration: '5–7 days', detail: 'You begin standing with a walker on day 1–3 and start daily physiotherapy. Pain is managed intravenously at first, then orally, and blood thinners are started to reduce clot risk.' },
      { step: 'Early recovery and outpatient physiotherapy', duration: 'Weeks 1–2 after discharge', detail: 'Discharge to a hotel near the hospital. Walking 50–100 metres, sutures out around day 10–14, physiotherapy two to three times a week, and the hip precautions continue — no bending past 90 degrees, no crossing the legs, a raised toilet seat and a pillow between the legs at night.' },
      { step: 'Fit-to-fly check', duration: 'Usually 2–3 weeks after surgery', detail: 'A follow-up X-ray confirms implant position, most patients stop pain medication, and the surgeon provides written clearance to fly plus continuity instructions for your own doctor.' },
      { step: 'Recovery at home', duration: 'Weeks 4–12 and beyond', detail: 'Patients move from a cane to unaided walking, usually return to sedentary work around week 6, and report 80–90% of normal function by 8–12 weeks. Low-impact sport such as swimming, cycling or golf is typically approved at 3–6 months.' }
    ],
    topHospitals: ['jishuitan-hospital', 'shanghai-sixth-hospital', 'pku-third-hospital', 'west-china-hospital'],
    // Per-hospital ranges from the named table published in /blog/hip-replacement-cost-china.html.
    // Guangzhou Royallee Orthopedic is not in our directory, so its row is omitted rather than guessed at.
    hospitalPrices: {
      note: 'Indicative ranges for international self-pay patients, including the implant, the surgical stay and post-operative physiotherapy. Implant brand and material — ceramic-on-polyethylene, ceramic-on-ceramic or metal-on-polyethylene — affect the final quote, as does whether you need revision work. Always request a written itemised quote before committing.',
      columns: ['Total hip replacement', 'Revision hip replacement'],
      rows: [
        { hospital_id: 'west-china-hospital', values: ['$8,000–$12,000', '$12,000–$16,000'] },
        { hospital_id: 'shanghai-sixth-hospital', values: ['$9,000–$14,000', '$13,000–$18,000'] },
        { hospital_id: 'ruijin-hospital', values: ['$9,500–$14,000', '$13,000–$18,000'] },
        { hospital_id: 'jishuitan-hospital', values: ['$10,000–$15,000', '$14,000–$20,000'] },
        { hospital_id: 'pumch', values: ['$11,000–$16,000', '$15,000–$22,000'] }
      ]
    },
    faq: [
      { q: 'How much does a hip replacement cost in China?', a: 'A total hip replacement typically runs $8,000–$12,000 in China, against $35,000–$50,000 in the US and £25,000–£35,000 for private care in the UK. Price depends mainly on implant brand and hospital level, and a revision hip replacement runs higher at roughly $11,000–$22,000.' },
      { q: 'Which hospital is best for hip replacement in China?', a: 'Jishuitan Hospital in Beijing is China\'s #1 orthopedics hospital and Shanghai Sixth Hospital is #2, with Peking University Third Hospital and West China Hospital as strong alternatives — West China is usually the least expensive of the four. All run high-volume joint replacement programmes using the same international implant brands as Western hospitals.' },
      { q: 'How long do I need to stay in China for hip replacement?', a: 'Plan for 3–4 weeks in total: arrival and pre-operative assessment, surgery, a 5–7 day hospital stay, then early recovery and outpatient physiotherapy. Most surgeons want two to three weeks after the operation before they clear you to fly.' },
      { q: 'What is included in the hip replacement package price in China?', a: 'Typical packages cover the pre-surgery consultations and blood tests, the hip implant, surgery and anaesthesia, a 5–7 day private or semi-private room, post-operative medication and wound care, daily physiotherapy, an English-speaking coordinator, airport pickup and a post-discharge follow-up consultation. Flights, hotel, travel insurance and companion costs are not included.' },
      { q: 'Can I choose my implant brand?', a: 'Yes. Surgeons at China\'s top orthopedic hospitals use DePuy Synthes, Stryker, Zimmer Biomet and Smith & Nephew, all of which are available, and will discuss the bearing surface with you based on your age, activity level and bone quality. Ceramic-on-polyethylene is the most commonly recommended combination for durability.' },
      { q: 'What are the movement restrictions after hip replacement?', a: 'For the first 6–8 weeks most surgeons ask you to avoid bending the hip past 90 degrees, crossing your legs and rotating the operated leg inward — these protect the new joint from dislocation. You will also use a raised toilet seat and sleep with a pillow between your legs. Your surgeon gives you a personalised set of precautions before discharge.' }
    ]
  },
  {
    slug: 'spine-surgery',
    name: 'Spine Surgery & Disc Herniation',
    category: 'orthopedics',
    overview: "Spine surgery — from lumbar fusion and decompression to spinal deformity correction — is a core strength of China's top orthopedic centers, which perform high volumes with modern minimally invasive techniques.",
    quickAnswer: "Spine surgery in China costs $5,000–$8,000 for a microdiscectomy, $7,000–$12,000 for a laminectomy and $12,000–$18,000 for a one- or two-level spinal fusion — against $60,000–$110,000 for the same fusion in the US. Artificial disc replacement runs $15,000–$25,000 and scoliosis correction $22,000–$38,000. Jishuitan Hospital in Beijing is China's #1 orthopedics hospital, with Shanghai Changhai Hospital, Peking University Third Hospital and West China Hospital as high-volume spine centres. Surgery is usually scheduled within 2–3 weeks of a records review, and most patients plan 3–4 weeks in China: two to three days of pre-operative assessment, a 5–10 day hospital stay depending on the procedure, then 10–14 days of follow-up before the surgeon clears them to fly. Intraoperative neuromonitoring is used on every case at the top centres.",
    candidates: {
      good: [
        'A disc herniation, spinal stenosis or spondylolisthesis that needs discectomy, laminectomy or fusion',
        'A spinal deformity such as scoliosis or adult deformity requiring correction',
        'You can plan three to four weeks ahead — this is an elective pathway, not emergency surgery',
        'You can sit through a 10–14 hour international flight',
        'You can travel with a companion, or arrange rehabilitation and follow-up with a doctor at home'
      ],
      notIdeal: [
        'Your insurance covers the procedure at home with low out-of-pocket cost',
        'You need highly specialised surgery — for example spinal cord injury or spinal cancer',
        'You have severe mobility limitations that prevent air travel',
        'You need emergency surgery within days',
        'You need extensive local rehabilitation that cannot be arranged after you return home'
      ]
    },
    diagnosis: "Diagnosis uses MRI, CT and X-rays. A coordinated spine MRI can usually be arranged within 24–48 hours, with a specialist review.",
    treatment: "Treatment ranges from conservative care and injection to microdiscectomy, fusion and deformity surgery. Cost varies widely by procedure type and implant hardware.",
    typicalCosts: [
      { procedure: 'Spine surgery', price: '$10,000–$18,000', note: 'varies by procedure' },
      { procedure: 'Microdiscectomy', price: '$5,000–$8,000', note: 'vs $25,000–$40,000 in the US' },
      { procedure: 'Laminectomy (decompression)', price: '$7,000–$12,000', note: 'vs $35,000–$65,000 in the US' },
      { procedure: 'Spinal fusion (1–2 levels)', price: '$12,000–$18,000', note: 'vs $60,000–$110,000 in the US' },
      { procedure: 'Artificial disc replacement', price: '$15,000–$25,000', note: 'vs $80,000–$150,000 in the US' },
      { procedure: 'Scoliosis correction', price: '$22,000–$38,000', note: 'vs $100,000–$250,000 in the US' },
      { procedure: 'Revision spine surgery', price: '$18,000–$35,000', note: 'for failed previous surgery' }
    ],
    timeline: [
      { step: 'Records review and video consultation', duration: 'Weeks 1–4 before travel', detail: 'Send your MRI or CT discs and history. You get a video consultation with a spine surgeon, and two or three hospitals are usually compared before you choose.' },
      { step: 'Treatment plan, quote and visa invitation', duration: 'Before travel', detail: 'The hospital issues a detailed treatment plan, a written cost quote and the invitation letter for the M visa, which is normally processed in 5–10 business days.' },
      { step: 'Arrival and pre-operative assessment', duration: 'Days 1–2', detail: 'Airport pickup by the international coordinator, then a full physical examination, any repeat imaging, a final consultation with your surgeon and anaesthesia clearance.' },
      { step: 'Surgery', duration: 'Day 3', detail: 'Between two and six hours depending on complexity. Intraoperative neuromonitoring runs throughout, alerting the surgeon to any impending nerve issue. Major procedures go to intensive care for the first 24 hours.' },
      { step: 'Hospital stay and early mobilisation', duration: '5–10 days', detail: 'Pain management and physiotherapy begin on day 1–2, and most patients walk independently by day 4–5. You are discharged to a hotel with written care instructions.' },
      { step: 'Outpatient physiotherapy and follow-up', duration: 'Weeks 2–3', detail: 'Daily outpatient physiotherapy and surgeon follow-up two to three times a week. Sutures come out around day 12–14.' },
      { step: 'Fit-to-fly clearance', duration: 'Day 14–21 after surgery', detail: 'The surgeon gives written clearance to fly and continuity instructions for your home physician. Most patients are cleared between two and three weeks after the operation.' },
      { step: 'Recovery at home', duration: 'Weeks 3–12', detail: 'Rehabilitation continues at home. Request your complete records in English before discharge, and establish care with a local spine specialist so follow-up is continuous.' }
    ],
    topHospitals: ['jishuitan-hospital', 'pku-third-hospital', 'shanghai-changhai-hospital', 'west-china-hospital'],
    faq: [
      { q: 'How much does spine surgery cost in China?', a: 'Cost depends on the procedure: a microdiscectomy runs $5,000–$8,000, a laminectomy $7,000–$12,000, a one- or two-level spinal fusion $12,000–$18,000, artificial disc replacement $15,000–$25,000 and scoliosis correction $22,000–$38,000. The same fusion costs $60,000–$110,000 in the US. Implant hardware and procedure complexity drive the final quote.' },
      { q: 'Which hospital is best for spine surgery in China?', a: 'Jishuitan Hospital in Beijing is China\'s #1 orthopedics hospital and a leading spine centre. Shanghai Changhai Hospital, Peking University Third Hospital and West China Hospital in Chengdu are high-volume referral centres for minimally invasive and complex spine work. The right choice depends on your procedure.' },
      { q: 'How long do I need to stay in China for spine surgery?', a: 'Plan for 3–4 weeks: two to three days of pre-operative assessment, a hospital stay of 5–10 days depending on the procedure, then 10–14 days of follow-up and physiotherapy before you are cleared to fly. Most surgeons want 14–21 days after surgery before air travel.' },
      { q: 'Is spine surgery in China safe?', a: 'At the top-tier hospitals, yes. Look for JCI accreditation, ask about your surgeon\'s annual spine volume — 100 or more procedures a year indicates experience — and confirm that intraoperative neuromonitoring is used. Surgical site infection rates at Chinese spine centres run 0.5–1.5%, in line with the 1–2% reported in the US, and major neurological complication rates are below 0.5% at experienced centres.' },
      { q: 'What implants do Chinese hospitals use?', a: 'Top hospitals use imported, NMPA-approved implants from Medtronic, DePuy Synthes, Zimmer Biomet and Stryker — many are also FDA-cleared or CE-marked. Some centres also use domestic implants, which cost less; ask which you are being quoted for.' },
      { q: 'Can I fly home after spine surgery?', a: 'Most patients are cleared to fly 14–21 days after surgery. Business class or extra legroom is worth considering for a long flight, and you should get up and move regularly. Your surgeon confirms the timing for your specific procedure.' }
    ]
  },
  {
    slug: 'parkinsons-disease',
    name: 'Parkinson\'s Disease & DBS',
    category: 'neurology',
    overview: "China's leading neurology centers offer advanced Parkinson's care, including deep brain stimulation (DBS) surgery at high volumes for medication-resistant symptoms.",
    quickAnswer: "Bilateral deep brain stimulation (DBS) in China costs $40,000–$80,000, against $100,000–$200,000 or more in the US without comprehensive insurance. The figure covers the pre-surgical evaluation, the device, surgery, a 7–14 day hospital stay and six months of programming and follow-up. Implanting a Chinese-manufactured NMPA-approved device rather than an imported one can reduce the total by $15,000–$30,000. Tiantan Hospital in Beijing is recorded in our directory as China's #1 neurosurgery centre and Huashan Hospital in Shanghai as #2, with Xijing Hospital in Xi'an a further option. DBS is not for everyone: the strongest candidates are people whose symptoms respond clearly to levodopa and who have developed significant ‘off’ periods or involuntary movements. Evaluation takes 3–5 days at the treating centre, the surgery is done in two stages, and plan about 3–4 weeks in China in total.",
    candidates: {
      good: [
        'Your Parkinson\'s responds clearly to levodopa — if your symptoms do not improve on medication, DBS is unlikely to help',
        'You have significant ‘off’ periods, when medication wears off and symptoms return, or involuntary movements (dyskinesia) from long-term levodopa use',
        'You are generally between 18 and 75, although candidacy depends more on overall health than on age — patients in their early 80s with good general health have been treated in China',
        'You hold realistic expectations: DBS manages motor symptoms but does not stop disease progression or address non-motor symptoms such as memory loss',
        'You are well enough to complete a 3–5 day pre-operative evaluation including neuropsychological testing and a levodopa challenge'
      ],
      notIdeal: [
        'You have advanced dementia or significant cognitive impairment — cognitive decline raises the risk of post-operative confusion and psychiatric complications',
        'You have an active psychiatric condition such as uncontrolled depression, psychosis or severe anxiety, which is a relative contraindication',
        'You have an atypical parkinsonian syndrome such as progressive supranuclear palsy or multiple system atrophy — these typically respond poorly to DBS',
        'You have a bleeding disorder, severe cardiovascular disease, or another condition that makes surgery unsafe',
        'You are looking for a cure, or for help with non-motor symptoms — DBS is not a cure and does not address them'
      ]
    },
    diagnosis: "Diagnosis is clinical, supported by MRI and, in some cases, dopamine-transporter imaging (DaTscan).",
    treatment: "Treatment spans medication optimization and deep brain stimulation (DBS) for advanced cases. China's top centers perform high DBS volumes.",
    typicalCosts: [
      { procedure: 'Deep brain stimulation (DBS)', price: 'case-specific', note: 'quote after case review' },
      { procedure: 'Total bilateral DBS (evaluation, device, surgery, stay, programming)', price: '$40,000–$80,000', note: 'vs $100,000–$200,000+ in the US' },
      { procedure: 'Pre-surgical evaluation', price: '$1,500–$3,000', note: '3–5 days; includes neuropsychological testing' },
      { procedure: 'DBS device (dual channel / bilateral)', price: '$25,000–$40,000', note: 'Chinese NMPA-approved devices cost less than imported' },
      { procedure: 'Surgeon and operating theatre fees', price: '$8,000–$15,000', note: '' },
      { procedure: 'Battery replacement', price: '$5,000–$12,000', note: 'non-rechargeable devices last 3–5 years; rechargeable 15–25 years' }
    ],
    timeline: [
      { step: 'Pre-operative evaluation', duration: 'Days 1–5', detail: 'Brain MRI to visualise the target structures, neuropsychological testing to establish baseline cognition, a levodopa challenge test to confirm medication responsiveness, cardiac evaluation and a medication review — some drugs, especially blood thinners, need adjusting first.' },
      { step: 'Stereotactic planning and electrode implantation', duration: 'Days 6–8', detail: 'A stereotactic head frame is fitted, a CT scan is merged with your pre-operative MRI to plan the electrode target, a burr hole of about 14mm is made, and the electrode is guided to the target with intraoperative testing to confirm position and clinical effect.' },
      { step: 'Recovery between stages', duration: '1–2 weeks', detail: 'After the electrode is secured, you rest in hospital for several days for monitoring, then stay nearby while the wound heals and stitches or staples remain in place.' },
      { step: 'Battery (IPG) implantation', duration: 'Week 2–3', detail: 'A shorter second procedure under general anaesthesia: the pulse generator is placed in a subcutaneous pocket below the collarbone or in the chest, and an extension wire is tunnelled under the skin to connect it to the brain electrodes. Most patients go home the next day or within two to three days.' },
      { step: 'Programming and optimisation', duration: '2–4 weeks after implantation, then 3, 6 and 12 months', detail: 'Initial programming waits until the temporary microlesion effect has subsided, so the stimulation settings can be assessed accurately. Parameters are tested and adjusted, with follow-up at three months, six months and then annually.' },
      { step: 'Return home', duration: 'About 3–4 weeks in China in total', detail: 'Many patients go home after the first programming session and continue adjustments remotely, with their local neurologist coordinating with the Chinese team.' }
    ],
    topHospitals: ['tiantan-hospital', 'huashan-hospital', 'xijing-hospital'],
    faq: [
      { q: 'Can I get DBS for Parkinson\'s in China?', a: 'Yes. Tiantan Hospital in Beijing is recorded in our directory as China\'s #1 neurosurgery centre and performs DBS within a dedicated functional neurosurgery department; Huashan Hospital in Shanghai is #2 nationally and uses intraoperative MRI-guided electrode placement. Xijing Hospital in Xi\'an is a further option. Whether DBS is right for you is decided by a pre-operative evaluation at the treating centre, not in advance.' },
      { q: 'How much does DBS surgery cost in China?', a: 'Bilateral DBS typically runs $40,000–$80,000 in China against $100,000–$200,000 or more in the US without comprehensive insurance. The breakdown: pre-surgical evaluation $1,500–$3,000, the dual-channel device $25,000–$40,000, surgeon and theatre fees $8,000–$15,000, a 7–14 day hospital stay $3,000–$8,000, and six months of programming and follow-up $2,000–$4,000. Choosing a Chinese-manufactured NMPA-approved device over an imported one can cut $15,000–$30,000 from the total.' },
      { q: 'Am I a candidate for DBS?', a: 'The strongest candidates have Parkinson\'s that responds clearly to levodopa, and have developed significant ‘off’ periods or involuntary movements from long-term medication. Age matters less than overall health — most programmes serve patients between 18 and 75, but patients in their early 80s with good general health have been treated. DBS is not suitable if you have advanced dementia, an uncontrolled psychiatric condition, or an atypical parkinsonian syndrome such as progressive supranuclear palsy or multiple system atrophy, which respond poorly. A 3–5 day evaluation at the treating centre settles it.' },
      { q: 'How long do I need to stay in China for DBS?', a: 'Plan about 3–4 weeks. The pre-operative evaluation takes 3–5 days, electrode implantation follows on days 6–8, then there is a 1–2 week recovery period before the battery is implanted in week 2–3. Initial programming happens 2–4 weeks after implantation, once the temporary microlesion effect has passed. Many patients return home after the first programming session and continue adjustments remotely.' },
      { q: 'What does DBS actually achieve?', a: 'It manages motor symptoms; it is not a cure and does not stop disease progression. Reported outcomes at high-volume centres include a 50–70% reduction in time spent in medication ‘off’ states, a 50–80% reduction in levodopa-induced involuntary movements, and substantial improvement in tremor, rigidity and slowness. Most patients reduce their levodopa dose by 30–60%, though some stay on their full pre-DBS dose. Non-motor symptoms such as memory loss and autonomic dysfunction are not addressed by DBS.' },
      { q: 'What are the risks of DBS surgery?', a: 'Any brain surgery carries risk. Reported rates are an infection risk of 1–3%, treatable with antibiotics and in severe cases requiring device removal, and an intracranial bleeding risk of under 1%. Device complications and the need for battery replacement are separate: non-rechargeable batteries last 3–5 years and rechargeable devices 15–25 years, with replacement costing $5,000–$12,000 in China. Your surgical team explains the risks for your specific case.' }
    ]
  },
  {
    slug: 'epilepsy',
    name: 'Epilepsy',
    category: 'neurology',
    overview: "For drug-resistant epilepsy, China's top centers offer comprehensive evaluation and epilepsy surgery, including resective surgery and neuromodulation.",
    quickAnswer: "Epilepsy surgery in China costs $8,000–$20,000 for a resection and $20,000–$35,000 for MRI-guided laser ablation, against $50,000–$150,000 and $80,000–$120,000 in the US. Vagus nerve stimulation (VNS) runs $15,000–$25,000 against $40,000–$60,000. Before any of that comes the evaluation, which is what decides whether surgery is possible at all: video-EEG monitoring for 3–7 days costs $800–$2,000, followed by a high-resolution MRI with epilepsy-specific protocols and often a PET-CT. Surgery is only considered for drug-resistant epilepsy that has failed two to three appropriate medications — and even then, only around 30% of drug-resistant patients turn out to have an identifiable, removable seizure focus. Tiantan Hospital in Beijing is recorded in our directory as China's #1 neurosurgery centre and Huashan Hospital in Shanghai as #2, with Xijing Hospital in Xi'an and West China Hospital in Chengdu as further options. Plan 3–4 weeks in China for the evaluation and surgery.",
    candidates: {
      good: [
        'Your seizures have continued despite trying two or three appropriate anti-epileptic drugs — this is what defines drug-resistant epilepsy',
        'Your seizures are focal, and imaging or EEG suggests they start in one identifiable place',
        'You have temporal lobe epilepsy — outcomes after resection are strongest for this group',
        'You can stay for 3–7 days of continuous video-EEG monitoring, which is how the seizure onset zone is localised',
        'You can spend 3–4 weeks in China for the evaluation and surgery, and accept that some medication may continue afterwards'
      ],
      notIdeal: [
        'Two or three appropriate medications have not yet been tried — surgery is a step taken after drug treatment fails, not before',
        'Your seizures have no identifiable, removable focus — only around 30% of drug-resistant patients have one, which is what the evaluation establishes',
        'You are seeking a guarantee of seizure freedom — published seizure-free rates are 70–85% for temporal lobe surgery and 50–70% for extratemporal surgery, and 15–30% of patients have seizures return even after successful surgery',
        'Memory decline would be unacceptable to you and you have temporal lobe epilepsy — verbal memory decline occurs in 5–10% of temporal lobe surgery cases',
        'You expect to stop all medication after surgery — many patients still need anti-epileptic drugs afterwards'
      ]
    },
    diagnosis: "Diagnosis uses EEG, video-EEG monitoring and high-resolution MRI to localize seizure onset.",
    treatment: "Treatment ranges from medication to epilepsy surgery (resection or VNS/DBS) for drug-resistant cases.",
    typicalCosts: [
      { procedure: 'Epilepsy surgery', price: 'case-specific', note: 'second opinion from $199' },
      { procedure: 'Epilepsy resection surgery (e.g. temporal lobectomy)', price: '$8,000–$20,000', note: 'vs $50,000–$150,000 in the US' },
      { procedure: 'Laser ablation (MRI-guided, LITT)', price: '$20,000–$35,000', note: 'vs $80,000–$120,000 in the US' },
      { procedure: 'VNS implantation', price: '$15,000–$25,000', note: 'vs $40,000–$60,000 in the US' },
      { procedure: 'Video-EEG monitoring (3–5 days)', price: '$800–$2,000', note: 'vs $5,000–$15,000 in the US' },
      { procedure: 'Anti-epileptic medication', price: '$50–$200', note: 'per month; vs $200–$1,000 in the US' },
      { procedure: 'Ketogenic diet programme', price: '$300–$800', note: 'per month' }
    ],
    timeline: [
      { step: 'Initial consultation and records review', duration: 'Before travel', detail: 'Your history, seizure types, previous treatments and EEG findings are reviewed. A written second opinion from a Grade 3A neurosurgery consultant is available from $199 without travelling.' },
      { step: 'Video-EEG monitoring', duration: '3–7 days', detail: 'Continuous monitoring in hospital to capture your typical seizures and localise where they start. This is the single most important step, and it needs you to be present.' },
      { step: 'Imaging and cognitive assessment', duration: 'During the same admission', detail: 'A 3T MRI with epilepsy-specific protocols to find structural lesions, a PET-CT to identify hypometabolic regions that may indicate the focus, neuropsychological testing, and MEG or intracranial EEG (SEEG) where non-invasive methods are inconclusive.' },
      { step: 'Multidisciplinary team conference', duration: 'After the workup', detail: 'A neurosurgeon, epileptologist, neuroradiologist and neuropsychologist decide together whether there is a resectable focus and which operation fits.' },
      { step: 'Surgery', duration: 'Week 2–3', detail: 'Resection of the identified seizure focus — a temporal or frontal lobectomy, for example, often by a minimally invasive approach — or MRI-guided laser ablation for a smaller target, or VNS implantation where resection is not suitable.' },
      { step: 'Recovery and follow-up', duration: 'About 5–7 days inpatient, then ongoing', detail: 'The average hospital stay for epilepsy surgery is 5–7 days. Anti-epileptic medication usually continues after surgery and is reviewed over time, with follow-up coordinated between the Chinese centre and your neurologist at home.' }
    ],
    topHospitals: ['tiantan-hospital', 'huashan-hospital'],
    faq: [
      { q: 'Which hospital is best for epilepsy surgery in China?', a: 'Tiantan Hospital in Beijing is recorded in our directory as China\'s #1 neurosurgery centre, and Huashan Hospital in Shanghai as #2 nationally with advanced EEG and MEG monitoring. Xijing Hospital in Xi\'an is recorded among the national top five in neurosurgery and runs a comprehensive epilepsy monitoring unit, and West China Hospital in Chengdu is a further option. All are recorded as offering international patient services.' },
      { q: 'How much does epilepsy surgery cost in China?', a: 'A resection runs $8,000–$20,000 against $50,000–$150,000 in the US, MRI-guided laser ablation $20,000–$35,000, and VNS implantation $15,000–$25,000. The evaluation is priced separately: video-EEG monitoring for 3–5 days is $800–$2,000, and anti-epileptic medication runs $50–$200 a month. A second opinion from $199 is the sensible first step.' },
      { q: 'How do I know if I need surgery?', a: 'Surgery is considered when medication has failed to control seizures after trying two or three appropriate anti-epileptic drugs — that is the definition of drug-resistant epilepsy. A comprehensive evaluation, including video-EEG monitoring and imaging, then determines whether you are a candidate. It is worth knowing in advance that only around 30% of drug-resistant patients turn out to have an identifiable, removable seizure focus, so the evaluation can genuinely go either way.' },
      { q: 'What are the chances of becoming seizure-free?', a: 'For resection surgery, 60–80% of patients achieve significant seizure reduction or freedom, with temporal lobe surgery at the stronger end — 70–85% seizure-free — and extratemporal surgery at 50–70%. MRI-guided laser ablation produces seizure reduction in 50–65%, VNS reduces seizures by 50% or more in about 50–60% of patients, and the ketogenic diet helps 30–50% achieve meaningful reduction. Between 15% and 30% of patients have seizures recur even after initially successful surgery.' },
      { q: 'Can I get a second opinion on epilepsy surgery in China?', a: 'Yes. A written second opinion from a Grade 3A neurosurgery consultant is available from $199, delivered in about 4–7 business days without travel. Because the decision turns on whether a resectable focus exists — and only around 30% of drug-resistant patients have one — a second opinion before committing to travel is worth having.' },
      { q: 'What are the risks of epilepsy surgery?', a: 'Surgical site infection carries a 1–2% risk, and bleeding or haematoma is rare but possible. Two risks are specific to the surgery rather than the operation in general: verbal memory decline, which occurs in 5–10% of temporal lobe surgery cases, and visual field deficits, which can follow temporal or occipital surgery. Corpus callosotomy, used for atonic drop seizures, reduces those by 70–90%. Your team will explain which of these apply to your case.' }
    ]
  },
  {
    slug: 'ivf',
    name: 'IVF & Fertility Treatment',
    category: 'obgyn',
    overview: "China's top fertility centers, led by Peking University Third Hospital, perform among the highest IVF volumes in Asia, with success rates comparable to leading Western clinics at a fraction of the cost.",
    quickAnswer: "An IVF cycle in China costs $3,000–$5,500, or $5,500–$8,500 with PGT-A genetic screening — against $25,000–$45,000 in the US. Peking University Third Hospital in Beijing is China's #1 fertility centre and performs 22,000+ cycles a year, with Fudan University Women's Hospital and Zhejiang University Women's Hospital as leading options in the east. Treatment in China is legally restricted to married heterosexual couples who can provide a notarised marriage certificate; single people, unmarried and same-sex couples are not eligible, and surrogacy is not available in China. A full cycle runs six to eight weeks from first consultation to pregnancy test, with 8–14 days of ovarian stimulation and a two-week wait after transfer.",
    candidates: {
      good: [
        'You are a married heterosexual couple and can provide a marriage certificate with a notarised Chinese translation',
        'Both partners have valid passports and can complete the required screening — HIV, hepatitis B and C, and syphilis',
        'The female partner is under 49, which is the usual upper limit and varies by clinic',
        'You have documented infertility, typically a year or more of trying to conceive',
        'You can stay in China for the four to six weeks a full cycle takes, including the two-week wait after transfer'
      ],
      notIdeal: [
        'You are single, or part of an unmarried or same-sex couple — Chinese clinics cannot treat you',
        'You are seeking surrogacy or gender selection, both of which are illegal in China',
        'You need extensive English-language support at every step — Thailand has more established English-first medical tourism infrastructure',
        'You want a clinic with short waiting times — Peking University Third Hospital in particular has reported waits of three to six months',
        'You cannot provide a notarised marriage certificate before treatment starts, which is required regardless of nationality'
      ]
    },
    diagnosis: "Diagnosis includes ovarian reserve testing (AMH, FSH), semen analysis, ultrasound and, when needed, genetic screening.",
    treatment: "Treatment spans ovulation induction, IUI, IVF/ICSI, egg freezing and PGT genetic testing. A full cycle is typically $3,000–$8,000.",
    typicalCosts: [
      { procedure: 'IVF cycle', price: '$3,000–$8,000', note: 'vs $15,000–$25,000 in the US' },
      { procedure: 'Standard IVF cycle (no ICSI, no genetic testing)', price: '$3,000–$5,500', note: 'clinic fee plus medication' },
      { procedure: 'IVF with ICSI', price: '$3,500–$6,500', note: 'for male factor infertility' },
      { procedure: 'IVF with PGT-A genetic screening', price: '$5,500–$8,500', note: 'vs $25,000–$45,000 in the US' },
      { procedure: 'Egg freezing (per cycle)', price: '$2,500–$4,500', note: 'storage charged separately' },
      { procedure: 'Donor egg IVF', price: '$6,000–$12,000', note: 'vs $35,000–$60,000 in the US' }
    ],
    timeline: [
      { step: 'Initial consultation and fertility testing', duration: '2–4 weeks', detail: 'Medical history, fertility testing and documentation review — including the marriage certificate and its notarised translation, which has to be in place before treatment can start.' },
      { step: 'Treatment planning', duration: '1–2 weeks', detail: 'The clinic selects your stimulation protocol, prescribes medication and confirms which add-ons — ICSI, PGT-A, freezing — apply to your case.' },
      { step: 'Ovarian stimulation', duration: '8–14 days', detail: 'Daily hormone injections with frequent ultrasound and blood monitoring, typically 8–12 scans, to track follicle growth and time the retrieval.' },
      { step: 'Egg retrieval', duration: '1 day', detail: 'An outpatient procedure under sedation. Sperm is collected the same day.' },
      { step: 'Fertilisation and embryo culture', duration: '3–6 days', detail: 'Laboratory fertilisation by IVF or ICSI, then embryo development to day 3 or day 5. PGT-A biopsy, if you are having it, is taken at this stage.' },
      { step: 'Embryo transfer', duration: '1 day', detail: 'The best embryo, or embryos, are transferred to the uterus. Any remaining embryos can be vitrified for future cycles.' },
      { step: 'Two-week wait and pregnancy test', duration: '14 days', detail: 'Progesterone support continues, then a beta-hCG blood test confirms whether the cycle has worked.' }
    ],
    topHospitals: ['pku-third-hospital', 'fudan-womens-hospital', 'zhejiang-womens-hospital', 'sir-run-run-shaw-hospital'],
    faq: [
      { q: 'How much does IVF cost in China?', a: 'A standard IVF cycle runs $3,000–$5,500, ICSI adds roughly $500–$1,500, and PGT-A genetic screening $2,000–$4,000 — so a cycle with genetic testing lands at $5,500–$8,500. The same treatment costs $25,000–$45,000 in the US. Medication, embryo freezing and donor materials are often quoted separately, so ask for a fully itemised quote.' },
      { q: 'Which hospital is best for IVF in China?', a: 'Peking University Third Hospital in Beijing is China\'s #1 fertility center — the birthplace of the country\'s first IVF baby in 1988, performing 22,000+ cycles a year. Fudan University Women\'s Hospital in Shanghai and Zhejiang University Women\'s Hospital in Hangzhou are the leading alternatives in the east, and Sir Run Run Shaw Hospital is a further Hangzhou option.' },
      { q: 'Who is eligible for IVF in China?', a: 'Chinese law restricts assisted reproduction to married heterosexual couples, so you must provide a marriage certificate with a notarised Chinese translation, regardless of nationality. Both partners need valid passports and screening for HIV, hepatitis B and C and syphilis, and the female partner is usually required to be under 49. Single people, unmarried couples and same-sex couples cannot be treated, and surrogacy and gender selection are illegal in China.' },
      { q: 'How long does an IVF cycle take in China?', a: 'Plan for six to eight weeks from first consultation to pregnancy test: two to four weeks of consultation and testing, one to two weeks of treatment planning, 8–14 days of ovarian stimulation, egg retrieval, three to six days of embryo culture, the transfer, and then a 14-day wait. Most patients budget four to six weeks physically in China.' },
      { q: 'What is not included in the quoted IVF cycle price?', a: 'Watch for these, which hospitals often quote separately: medication ($800–$2,500 per cycle if not bundled), ICSI ($500–$1,500), embryo freezing ($300–$800 a year), PGT-A ($2,000–$4,000), donor sperm ($500–$1,500) or donor eggs ($4,000–$8,000), plus flights ($800–$2,500) and accommodation ($600–$3,000 for 14–21 days). A realistic all-in budget for one cycle is $6,000–$18,000.' },
      { q: 'What are IVF success rates in China?', a: 'At top-tier Chinese clinics, published rates for clinical pregnancy are 55–65% for women under 35, 45–55% at 35–37, 35–45% at 38–40 and 22–30% at 41–42, falling to 10–18% over 42 using the patient\'s own eggs. These are per-cycle figures for confirmed fetal heartbeat, not live birth, and they vary with diagnosis, embryo quality and whether PGT-A was used.' }
    ]
  },
  {
    slug: 'lasik',
    name: 'LASIK & Vision Correction',
    category: 'ophthalmology',
    overview: "China's top eye centres perform among the world's highest volumes of laser vision correction. Zhongshan Ophthalmic Center in Guangzhou ranks #1 nationally for ophthalmology in the Fudan ranking and performs 20,000+ refractive surgeries a year, with Beijing Tongren Hospital (#2) leading in the north.",
    quickAnswer: "LASIK in China typically costs $1,100–$1,800 per eye — about $2,200–$3,600 for both eyes, roughly half of US pricing. Quotes in China are always given per eye, so compare like with like when you read a price. Zhongshan Ophthalmic Center in Guangzhou ranks #1 in China for ophthalmology and performs 20,000+ refractive surgeries a year; Beijing Tongren Hospital ranks #2. Surgery is a same-day outpatient procedure, and a typical trip covers evaluation, surgery and a first follow-up in 5–7 days.",
    candidates: {
      good: [
        'Age 18 or over with a stable prescription — a change of less than 0.50D in the past 12 months',
        'Myopia roughly -1.00D to -12.00D, hyperopia +1.00D to +6.00D, or astigmatism up to ±6.00D',
        'Corneal thickness adequate for the planned procedure — most centres look for 480–500μm or more',
        'No active eye disease, corneal scarring or severe dry eye',
        'Able to stay in China for 5–7 days and attend a first follow-up before flying home'
      ],
      notIdeal: [
        'Under 18, or a prescription that is still changing',
        'Very high myopia or thin corneas — ICL or another approach is usually assessed instead',
        'Severe dry eye, active eye infection or corneal scarring',
        'Pregnant or breastfeeding at the time of surgery',
        'Unable to avoid swimming, contact sports or eye rubbing in the first weeks of recovery'
      ]
    },
    diagnosis: "Diagnosis includes corneal topography, pachymetry and refraction to confirm candidacy.",
    treatment: "Treatment includes LASIK, SMILE and other laser vision correction techniques, typically as a same-day outpatient procedure.",
    typicalCosts: [
      { procedure: 'LASIK (per eye)', price: '$1,100–$1,800', note: 'both eyes typically $2,200–$3,600' },
      { procedure: 'SMILE (per eye)', price: '$1,100–$3,500', note: 'no corneal flap; usually priced above LASIK' },
      { procedure: 'PRK (per eye)', price: '$950–$1,300', note: 'surface ablation; preferred for thin corneas' }
    ],
    timeline: [
      { step: 'Arrival and assessment', duration: 'Day 1', detail: 'Hotel check-in, initial consultation and the full scan set — manifest refraction, corneal topography and tomography, pachymetry, pupil measurement, dry-eye assessment and a dilated fundus exam.' },
      { step: 'Surgeon evaluation and consent', duration: 'Day 2–3', detail: 'The surgeon reviews your scans, confirms candidacy, agrees which technique suits your eyes, and takes surgical consent.' },
      { step: 'Surgery', duration: 'Day 2–3', detail: 'Both eyes are typically treated in one session as a same-day outpatient procedure under topical anaesthetic drops. No general anaesthetic and no overnight hospital stay.' },
      { step: 'First follow-up and travel clearance', duration: 'Day 4', detail: 'The surgeon checks flap or lenticule position and the corneal surface. Most surgeons prefer 2–3 days of observation before you fly.' },
      { step: 'Early recovery', duration: 'Days 2–7', detail: 'Antibiotic and anti-inflammatory drops, sunglasses outdoors. No eye make-up, swimming, eye rubbing or contact sports.' },
      { step: 'Return to functional vision', duration: 'Weeks 2–4', detail: 'Most patients reach functional vision for driving and work. Drop frequency is gradually reduced and dry eye is monitored.' },
      { step: 'Stabilisation', duration: 'Months 3–6', detail: 'Vision stabilises and the final prescription is confirmed. Any enhancement is evaluated, and care is handed back to your own ophthalmologist at home.' }
    ],
    topHospitals: ['zhongshan-ophthalmic-center', 'beijing-tongren-hospital', 'aier-eye-hospital', 'tianjin-eye-hospital'],
    priceAnchor: '$1,100–$1,800 per eye',
    // Per-eye ranges, from the named-hospital table published in /blog/lasik-smile-surgery-china.html.
    hospitalPrices: {
      note: 'Indicative ranges for international self-pay patients, shown per eye, including standard pre-operative evaluation and initial follow-up. Surgeon seniority, prescription complexity and laser platform affect the final quote — always request a written itemised quote before committing.',
      columns: ['LASIK (per eye)', 'SMILE (per eye)', 'PRK (per eye)'],
      rows: [
        { hospital_id: 'zhongshan-ophthalmic-center', values: ['$1,100–$1,500', '$2,150–$2,700', '$900–$1,300'] },
        { hospital_id: 'beijing-tongren-hospital', values: ['$1,400–$1,800', '$2,500–$3,000', '$1,100–$1,500'] },
        { hospital_id: 'aier-eye-hospital', values: ['$1,100–$1,500', '$2,200–$2,800', '$950–$1,300'] }
      ]
    },
    faq: [
      { q: 'How much does LASIK cost in China?', a: 'Quotes in China are per eye. LASIK typically runs $1,100–$1,800 per eye — about $2,200–$3,600 for both eyes — versus $4,000+ for both eyes in the US. SMILE generally costs more at $1,100–$3,500 per eye, and PRK less at $950–$1,300 per eye. The final quote depends on the hospital, surgeon seniority and the laser platform.' },
      { q: 'Which hospital is best for LASIK in China?', a: 'Zhongshan Ophthalmic Center, Sun Yat-sen University in Guangzhou ranks #1 in China for ophthalmology in the Fudan Hospital Specialty Reputation Ranking and performs 20,000+ refractive surgeries a year. Beijing Tongren Hospital ranks #2 and is the leading option in the north.' },
      { q: 'How long do I need to stay in China for LASIK?', a: 'Plan for 5–7 days in a single trip: assessment and scans on day 1, surgery on day 2–3, and a first follow-up with travel clearance on day 4. Flying within 24 hours of surgery is discouraged, and most surgeons prefer 2–3 days of observation first.' },
      { q: 'Am I a suitable candidate for LASIK?', a: 'Most Chinese eye hospitals look for age 18 or over with a prescription stable for 12 months, myopia of roughly -1.00D to -12.00D, adequate corneal thickness (typically 480–500μm or more), and no active eye disease or severe dry eye. Candidacy is confirmed by a pre-operative assessment that takes 2–3 hours.' },
      { q: 'Can I fly home after LASIK in China?', a: 'Yes, once your surgeon clears you. Flying within 24 hours of the procedure is generally discouraged — most surgeons prefer 2–3 days of observation and a first follow-up before you travel.' },
      { q: 'What is the difference between LASIK, SMILE and PRK?', a: 'LASIK creates a corneal flap with a femtosecond laser and reshapes the cornea underneath; SMILE removes a thin lenticule through a 2–4mm incision, which means no flap and less dry eye; PRK is surface ablation with no flap at all, preferred for thin corneas. Your corneal thickness, prescription and dry-eye status decide which is suitable.' }
    ]
  },
  {
    slug: 'cataract',
    name: 'Cataract Surgery',
    category: 'ophthalmology',
    overview: "Cataract surgery is one of the most common procedures in China, delivered at very high volume with modern phacoemulsification and premium lens options.",
    quickAnswer: "Cataract surgery in China costs $800–$1,500 per eye with a standard monofocal lens, or $1,500–$2,500 per eye with a premium multifocal or toric lens — against $4,000–$7,000 per eye in the US. Zhongshan Ophthalmic Center, Sun Yat-sen University in Guangzhou ranks #1 in China for ophthalmology in the Fudan Hospital Specialty Reputation Ranking, and Beijing Tongren Hospital ranks #2. Surgery is phacoemulsification: 15–30 minutes per eye under anaesthetic drops, done as day surgery with no stitches. Most surgeons treat one eye at a time, so a single-eye trip covers assessment, surgery and travel clearance in 5–7 days, and patients treating both eyes usually stay 10–14 days. Surgery is quoted per eye, so compare like with like when you read a price.",
    candidates: {
      good: [
        'A cataract — a clouded natural lens — that is causing blurry, faded or dim vision',
        'Able to stay in China for 5–7 days for one eye, or 10–14 days if both eyes are treated',
        'Willing to have the two eyes treated separately, usually 1–2 weeks apart, rather than on the same day',
        'Able to use steroid and antibiotic drops four times daily and attend the in-hospital follow-ups',
        'Able to avoid eye rubbing, swimming, eye make-up and heavy lifting during the early recovery weeks'
      ],
      notIdeal: [
        'You want both eyes treated on the same day — most surgeons and international guidelines recommend treating one eye at a time, several days to weeks apart',
        'The cataract is very dense or advanced — these are removed by extracapsular extraction, a larger incision with stitches and a longer recovery, rather than standard phacoemulsification',
        'An eye condition limits which lens can be implanted — corneal health, astigmatism, pupil size and existing eye disease decide whether a premium multifocal or toric IOL is suitable',
        'You cannot commit to the drop schedule or the follow-up visits',
        'You expect a new glasses prescription straight away — a new prescription is usually only needed 4–6 weeks after surgery, and the final outcome is assessed at a 3-month follow-up'
      ]
    },
    diagnosis: "Diagnosis uses slit-lamp examination, refraction and retinal evaluation.",
    treatment: "Treatment is phacoemulsification with intraocular lens (IOL) implant — the lens type (monofocal vs multifocal/toric) drives the final price.",
    typicalCosts: [
      { procedure: 'Cataract surgery', price: '$800–$1,500', note: 'per eye; premium IOLs more' },
      { procedure: 'Cataract surgery with a premium IOL (multifocal or toric)', price: '$1,500–$2,500', note: 'per eye; corrects astigmatism or reduces dependence on glasses' }
    ],
    timeline: [
      { step: 'Pre-consultation and records review', duration: 'Before travel, 3–5 business days', detail: 'Send your ophthalmology records. The hospital confirms candidacy, recommends the procedure and issues a written cost estimate.' },
      { step: 'Visa invitation and travel', duration: 'Before travel, 3–5 business days', detail: 'The hospital provides an official invitation letter for the M visa application, then you book flights and arrange an airport transfer.' },
      { step: 'Arrival and comprehensive eye exam', duration: 'Day 1', detail: 'Visual acuity, refraction, biometry for IOL power calculation, corneal topography, OCT, intraocular pressure and a fundus exam. Allow 2–3 hours.' },
      { step: 'Pre-surgery preparation', duration: 'Day 2', detail: 'Final surgeon consultation, implant lens selection and consent, pre-operative drops and fasting instructions. Surgery is usually scheduled for the next morning.' },
      { step: 'Surgery (one eye)', duration: 'Day 3', detail: 'Phacoemulsification under anaesthetic drops: a 2.2–3mm incision, ultrasound to break up the cloudy lens, and a folded IOL inserted through the same incision. 15–30 minutes, usually no stitches. You walk out and rest for 2–3 hours for observation.' },
      { step: 'First follow-up and the second eye', duration: 'Days 4–7', detail: 'The first follow-up checks the eye and explains the drop regimen. If both eyes are being treated, the second eye is usually done 1–2 weeks later — either on a second trip or during a 10–14 day stay.' },
      { step: 'Final check and travel clearance', duration: 'Days 6–7', detail: 'Final examination, a 2–4 week supply of drops, written care instructions and 24/7 emergency contact numbers. You are cleared to fly home.' },
      { step: 'Stabilisation at home', duration: 'Weeks 4–6, final outcome at 3 months', detail: 'Full recovery takes 4–6 weeks. A new glasses prescription may be needed 4–6 weeks after surgery if the implant is monofocal, and the final outcome is assessed at a 3-month follow-up.' }
    ],
    topHospitals: ['zhongshan-ophthalmic-center', 'beijing-tongren-hospital', 'tianjin-eye-hospital'],
    priceAnchor: '$800–$1,500 per eye',
    // Per-eye ranges by lens type, from the named-hospital table published in /blog/cataract-surgery-china.html
    // and corroborated by the per-hospital totals in /blog/ophthalmology-china-volume-expertise.html.
    hospitalPrices: {
      note: 'Indicative ranges for international self-pay patients, shown per eye and including the standard pre-operative workup and one follow-up. The intraocular lens is the main cost driver. Beijing Tongren applies an international patient surcharge of roughly 20–30%. A dash means that lens band is not published for that hospital — always request a written itemised quote before committing.',
      columns: ['Monofocal IOL (per eye)', 'Toric IOL (per eye)', 'Multifocal IOL (per eye)'],
      rows: [
        { hospital_id: 'zhongshan-ophthalmic-center', values: ['$350–$690', '$970–$1,520', '—'] },
        { hospital_id: 'beijing-tongren-hospital', values: ['$420–$830', '$1,100–$1,660', '$1,380–$2,490'] },
        { hospital_id: 'aier-eye-hospital', values: ['$280–$620', '$830–$1,380', '$1,100–$2,070'] }
      ]
    },
    faq: [
      { q: 'How much does cataract surgery cost in China?', a: 'Cataract surgery runs $800–$1,500 per eye with a standard monofocal lens, or $1,500–$2,500 per eye with a premium multifocal or toric lens, against $4,000–$7,000 per eye in the US. The intraocular lens is the main cost driver, and the final quote depends on the hospital, the lens chosen and your eye measurements.' },
      { q: 'Which hospital is best for cataract surgery in China?', a: 'Zhongshan Ophthalmic Center, Sun Yat-sen University in Guangzhou ranks #1 in China for ophthalmology in the Fudan Hospital Specialty Reputation Ranking, and Beijing Tongren Hospital ranks #2. Tianjin Eye Hospital is a strong northern option, and the Aier group covers the procedure across a national network of eye hospitals with published pricing.' },
      { q: 'How long do I need to stay in China for cataract surgery?', a: 'Plan 5–7 days for one eye: the comprehensive eye exam on day 1, preparation on day 2, surgery on day 3, a first follow-up on day 4–5 and travel clearance on day 6–7. If both eyes are treated, most surgeons stage the surgeries 1–2 weeks apart, which means either two trips or a single 10–14 day stay.' },
      { q: 'Can both eyes be treated at the same time?', a: 'Bilateral same-day surgery is sometimes performed in selected cases, but most surgeons and international guidelines recommend treating one eye at a time with a gap of several days to weeks. This reduces the risk of bilateral infection and leaves you with useful vision in the first eye while it heals.' },
      { q: 'What is the difference between monofocal, multifocal and toric IOLs?', a: 'A monofocal lens gives clear distance vision at a fixed focus, so reading glasses are usually still needed. A toric lens corrects corneal astigmatism as well as distance vision. A multifocal or extended-depth-of-focus lens gives distance, intermediate and near vision, reducing or removing dependence on glasses, but may cause mild halos at night. Corneal health, astigmatism level, pupil size and your lifestyle decide which is suitable.' },
      { q: 'What is recovery like, and when can I fly?', a: 'Vision is usually blurry for the first few hours and clears over 24–48 hours. Steroid and antibiotic drops are used four times daily, and you wear a protective shield while sleeping for the first week. No eye rubbing for a month, no swimming or eye make-up for a week. Light desk work is usually possible after 2–3 days, driving waits until vision stabilises, and most surgeons clear you to fly on day 6–7. Full recovery takes 4–6 weeks.' }
    ]
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    category: 'dental',
    overview: "Dental implants in China are delivered at high volume with imported implant brands at a fraction of Western pricing. Shanghai and Guangzhou dental hospitals are national leaders.",
    quickAnswer: "A dental implant in China costs $620–$1,000 for a Korean brand such as Osstem or Dentium, or $1,000–$1,700 for a premium brand such as Straumann or Nobel Biocare — against $3,000–$6,000 for a single implant in the US. An All-on-4 full-arch restoration runs $10,000–$18,000, against $25,000–$55,000 in the US. China's volume-based procurement reform cut public-hospital implant prices by an average of 55% from 2023, and that reduction has now flowed through to patient prices. Shanghai Jiao Tong University Dental Hospital and Guangzhou Dental Hospital are the leading dental centres in our directory. Placing a single implant takes 30–60 minutes under local anaesthetic and needs 5–7 days in China; the permanent crown is fitted 3–6 months later, once osseointegration is complete.",
    candidates: {
      good: [
        'You are missing one or more teeth, with adequate bone volume or bone loss that can be managed with grafting',
        'You can stay 5–7 days for a single implant, or 10–14 days for an All-on-4 or All-on-6 full-arch restoration',
        'You can return to China for the permanent crown 3–6 months later, or your local dentist can take impressions instead',
        'Your local dentist is willing to co-manage the case and can service the implant brand you choose',
        'You are fit to fly and can wait 5–7 days after placement before travelling home'
      ],
      notIdeal: [
        'Your diabetes is uncontrolled — an HbA1c above 8% significantly raises the risk of implant failure',
        'You smoke and cannot stop — smokers have two to three times the implant failure rate, and most surgeons require two to four weeks of cessation before and after surgery',
        'You have severe osteoporosis, which can make implant integration unreliable',
        'You are immunocompromised — for example on active chemotherapy, after a recent organ transplant, or with autoimmune disease requiring immunosuppression',
        'You grind your teeth heavily and will not use a night guard — excessive occlusal forces can cause implants to fail'
      ]
    },
    diagnosis: "Evaluation includes panoramic X-ray or CBCT to assess bone quality and plan implant placement.",
    treatment: "Treatment includes implant placement, abutment and crown, with options like All-on-4 for full-arch restoration.",
    typicalCosts: [
      { procedure: 'Dental implant', price: '$620–$1,700', note: 'vs $3,000–$6,000 in the US' },
      { procedure: 'Single implant, Korean brand (Osstem, Dentium)', price: '$620–$1,000', note: 'per implant' },
      { procedure: 'Single implant, premium brand (Straumann, Nobel Biocare)', price: '$1,000–$1,700', note: 'per implant' },
      { procedure: 'All-on-4 full-arch restoration', price: '$10,000–$18,000', note: 'vs $25,000–$55,000 in the US' },
      { procedure: 'Bone graft', price: '$200–$600', note: 'vs $1,000–$3,000 in the US' },
      { procedure: 'Sinus lift', price: '$300–$700', note: 'vs $1,500–$4,000 in the US' },
      { procedure: 'Permanent crown (per tooth)', price: '$155–$620', note: 'vs $800–$1,500 in the US' }
    ],
    timeline: [
      { step: 'Records review and written quote', duration: '2–6 weeks before travel', detail: 'Send a panoramic X-ray or CT scan to the hospital\'s international department — most accept digital files by email or WeChat. A treatment plan and quote come back within 48–72 hours.' },
      { step: 'Visa invitation and travel', duration: 'Before travel', detail: 'The hospital issues an invitation letter for the M visa. Confirm at this stage which implant brand you are being quoted for, and that your dentist at home can service it.' },
      { step: 'Arrival', duration: 'Day 1', detail: 'Airport pickup by the hospital coordinator and hotel check-in.' },
      { step: 'Consultation, CT scan and surgical planning', duration: 'Day 2', detail: 'In-person examination, final CT scan, 3D-printed surgical guide planning if needed, and consent.' },
      { step: 'Implant surgery', duration: 'Day 3–4', detail: 'Single implant: 30–60 minutes under local anaesthetic. All-on-4 or All-on-6: two to three hours under general anaesthesia or deep sedation, with temporary teeth placed the same day.' },
      { step: 'Post-operative check', duration: 'Days 5–7', detail: 'Wound review, suture removal if needed, and soft-diet guidance. Most surgeons ask you to wait 5–7 days after placement before flying.' },
      { step: 'Final check and travel clearance', duration: 'Days 8–10', detail: 'Final review, temporary crown impression if you are on an immediate-loading protocol, and written clearance to fly home.' },
      { step: 'Permanent crown or bridge', duration: '3–6 months later, 2–3 days in China', detail: 'Once osseointegration is complete the permanent restoration is fitted — either on a short return trip, or by your local dentist taking impressions and sending them to a Chinese lab.' }
    ],
    topHospitals: ['shanghai-dental-hospital', 'guangzhou-dental-hospital'],
    faq: [
      { q: 'How much do dental implants cost in China?', a: 'A single implant runs $620–$1,000 for a Korean brand such as Osstem or Dentium, or $1,000–$1,700 for a premium brand such as Straumann or Nobel Biocare — against $3,000–$6,000 in the US. An All-on-4 full-arch restoration costs $10,000–$18,000. The VBP reform has pushed public-hospital prices down by an average of 55% since 2023, and that has flowed through to patient prices.' },
      { q: 'Which hospital is best for dental implants in China?', a: 'Shanghai Jiao Tong University Dental Hospital and Guangzhou Dental Hospital are the leading dental centers in our directory for implants and oral surgery. Guangzhou has the highest concentration of dental laboratories in China, which means faster turnaround on custom crowns.' },
      { q: 'What is China\'s VBP dental implant policy?', a: 'Volume-Based Procurement began in 2022 and covered dental implants by 2023. The government negotiates bulk purchase prices on behalf of public hospitals, and the Sichuan province tender produced a 55% average price reduction — some implant systems now cost hospitals under ¥900 (about $133) per unit. Public hospitals that participate must use the negotiated prices, which is what pulled patient prices down so sharply.' },
      { q: 'How long do I need to stay in China for dental implants?', a: 'Budget 5–7 days for a single implant: consultation and planning, placement, a post-operative check and clearance to fly. For All-on-4 or All-on-6, plan 10–14 days, because same-day temporary teeth are fitted and the surgeon will want to review the healing before you travel. The permanent crown needs a separate visit 3–6 months later.' },
      { q: 'Will my dentist at home support implants placed in China?', a: 'Most will. Ask the hospital for your records in English, including the implant brand, model and dimensions, so your dentist can order the correct components for future maintenance. Major brands including Straumann and Nobel Biocare have global distributor networks. Confirm your dentist is willing to co-manage the case before you travel — it is the most common practical problem with dental work done abroad.' },
      { q: 'What if I need bone grafting?', a: 'Bone grafting adds $200–$600 in China, against $1,000–$3,000 in the US, and a sinus lift adds $300–$700 against $1,500–$4,000. If you need significant grafting, ask the hospital whether it should be done in China as a staged procedure or whether your local dentist can handle it before or after implant placement.' }
    ]
  },
  {
    slug: 'car-t-therapy',
    name: 'CAR-T Cell Therapy',
    category: 'oncology',
    overview: "China's NMPA has approved seven CAR-T therapies — more than the United States or Europe — including satri-cel, the world's first CAR-T approved for a solid tumor. Approved products cover lymphoma, leukemia and multiple myeloma, with active trial access for other targets.",
    quickAnswer: "CAR-T cell therapy in China costs roughly $89,000–$170,000 for an approved CD19 or BCMA product including the full treatment course, or about $30,000–$80,000 for clinical-trial participation. China's NMPA has approved seven CAR-T therapies — more than the United States or Europe — including satri-cel, the world's first CAR-T approved for a solid tumor. Leading centres include the Cancer Hospital of CAMS and Peking University People's Hospital in Beijing, Fudan University Shanghai Cancer Center, Sun Yat-sen University Cancer Center in Guangzhou, and West China Lecheng Hospital in the Hainan Lecheng zone. Treatment runs over four to six weeks in China: records review and target-antigen testing, apheresis, a two-to-four-week manufacturing window, lymphodepleting chemotherapy, infusion, and ten to fourteen days of inpatient monitoring.",
    candidates: {
      good: [
        'Your cancer has come back or stopped responding after at least two lines of treatment',
        'You have a B-cell lymphoma or B-cell acute lymphoblastic leukaemia — the approved CD19 products cover these',
        'You have multiple myeloma that has relapsed after several lines of therapy, including a proteasome inhibitor and an IMiD — the approved BCMA products cover this',
        'You have Claudin18.2-positive gastric or gastro-oesophageal junction adenocarcinoma after at least two prior lines — the indication satri-cel is approved for',
        'You are well enough for intensive treatment (ECOG 0–1), with adequate heart, liver and kidney function, no active infection, and a tissue sample available for target-antigen testing'
      ],
      notIdeal: [
        'A solid tumour other than Claudin18.2-positive gastric or GEJ cancer — approved products cover blood cancers, and other solid-tumour CAR-T remains experimental',
        'An active bacterial, viral or fungal infection — this has to be stabilised before CAR-T can be considered',
        'Cancer involving the central nervous system (brain or spinal cord) — generally contraindicated because of the risk',
        'Poor performance status (ECOG 3 or above) or significant cardiac, hepatic, renal or pulmonary impairment',
        'Pregnancy, or current HIV infection'
      ]
    },
    diagnosis: "Eligibility depends on the cancer type, how many prior lines of treatment have failed, organ function and the target antigen on the tumor. CD19, BCMA and Claudin18.2 status are confirmed by pathology review before anything else.",
    treatment: "CAR-T involves leukapheresis, a two-to-four-week manufacturing window, lymphodepleting chemotherapy and infusion, followed by roughly ten to fourteen days of inpatient monitoring. China offers both approved products and clinical-trial access to experimental targets.",
    typicalCosts: [
      { procedure: 'Approved CD19 or BCMA CAR-T', price: '$89,000–$170,000', note: 'drug plus the full treatment course; quoted per case' },
      { procedure: 'Satri-cel (Claudin18.2, gastric / GEJ)', price: '$89,000–$170,000', note: "world's first approved solid-tumor CAR-T" },
      { procedure: 'Clinical trial participation', price: '≈$30,000–$80,000', note: 'varies by trial; some costs covered' },
      { procedure: 'Travel, accommodation and monitoring', price: '≈$3,500–$10,500', note: 'excluding the drug, for a 4–6 week stay' }
    ],
    timeline: [
      { step: 'Records review and eligibility', duration: '3–7 days', detail: 'Send your diagnosis, pathology report, imaging and treatment history. Target-antigen testing (CD19, BCMA or Claudin18.2) has to be confirmed before anything else, and you receive a preliminary cost quote.' },
      { step: 'Visa and travel', duration: '7–14 days', detail: 'The hospital issues an official invitation letter for the M visa, which is normally processed within 4–10 business days.' },
      { step: 'Apheresis (T-cell collection)', duration: 'Around weeks 3–4', detail: 'Your T cells are collected by leukapheresis, usually over one or two sessions, and shipped to the manufacturing site.' },
      { step: 'Manufacturing window', duration: '2–4 weeks', detail: 'The cells are engineered and expanded under GMP conditions. Bridging chemotherapy may be needed so the disease stays controlled while you wait.' },
      { step: 'Lymphodepletion and infusion', duration: '5 days, then 1 day', detail: 'A short course of fludarabine and cyclophosphamide prepares your body, then the engineered cells are infused and monitoring begins immediately.' },
      { step: 'Inpatient monitoring', duration: '10–14 days', detail: 'Close observation for cytokine release syndrome and neurological toxicity, with daily cytokine panels and tocilizumab or corticosteroids if needed. Major centres have 24/7 ICU-level backup.' },
      { step: 'Discharge and follow-up', duration: 'Months 1, 3, 6 and 12', detail: 'A PET-CT assesses response before discharge. Later scans and blood tests can be done in your home country with the results shared with the treating team.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'sun-yat-sen-cancer-hospital', 'pku-peoples-hospital', 'fosun-chancheng-hospital', 'west-china-lecheng-hospital'],
    faq: [
      { q: 'Which hospital offers CAR-T therapy in China?', a: 'Leading centres include the Cancer Hospital of CAMS and Peking University People\'s Hospital (Beijing), Fudan University Shanghai Cancer Center, Sun Yat-sen University Cancer Center (Guangzhou), and West China Lecheng Hospital in the Hainan Lecheng zone. Foshan Fosun Chancheng Hospital lists CAR-T among its oncology services. A case review confirms which of these can take your case.' },
      { q: 'How much does CAR-T therapy cost in China?', a: 'Reference ranges: approved CD19 or BCMA CAR-T runs roughly $89,000–$170,000 for the drug plus the full course, and clinical trial participation typically $30,000–$80,000. Budget about $3,500–$10,500 for travel, accommodation and monitoring over the 4–6 week stay. Confirm whether a quote includes tocilizumab, ICU standby and the full monitoring period, which are sometimes billed separately.' },
      { q: 'Is CAR-T a cure?', a: 'No. CAR-T has produced durable remissions in some blood cancers, but it is not a cure and it is not suitable for everyone. Response figures are reported at group level, and the treatment carries real risks including cytokine release syndrome and neurological toxicity.' },
      { q: 'Am I eligible for CAR-T therapy in China?', a: 'Eligibility depends on your cancer type, how many prior treatments have failed, organ function, and the target antigen on your tumour. In general, patients must have progressed after standard therapy, have adequate heart, liver and kidney function, no active infection, and no cancer spread to the central nervous system. A case review with your records and a tissue sample confirms whether you qualify.' },
      { q: 'What is the difference between approved CAR-T and a clinical trial?', a: 'Approved CAR-T products have cleared NMPA review for a defined indication, so the hospital can offer them as standard care. A clinical trial gives access to a product that is not yet approved — it may be more effective for your case, but outcomes are more uncertain and the screening criteria are stricter. Both routes exist in China and they are not interchangeable.' },
      { q: 'How long do I need to stay in China for CAR-T?', a: 'Plan for roughly four to six weeks in China. The sequence covers case review and target testing, apheresis, a manufacturing window of about two to four weeks, lymphodepleting chemotherapy, the infusion itself, and inpatient monitoring for about ten to fourteen days. Later follow-up scans can be done at home.' }
    ]
  },
  {
    slug: 'heart-failure',
    name: 'Advanced Heart Failure',
    category: 'cardiology',
    overview: "Advanced and refractory heart failure — low ejection fraction (EF ≤ 35%) with symptoms that persist despite optimal medication — can be treated with device therapy, structural and coronary correction, and mechanical support. China's national cardiovascular centers offer the full pathway: CRT, ICD, CCM, CABG and valve intervention, LVAD and heart transplant, typically scheduled within 2–4 weeks.",
    quickAnswer: "Advanced heart failure in China is treated as a staged decision path rather than a single procedure. Most care is settled in the device tier — a single-chamber ICD is about $13,750, a dual-chamber ICD about $16,400, CRT-D about $20,600 and CCM about $27,500 — after correcting a reversible cause such as blocked arteries (CABG, $18,000–$45,000) or a faulty valve ($10,000–$15,000). LVAD support is about $123,600 and heart transplant is quoted per case after review. The pathway is for patients with an ejection fraction of 35% or lower who still have symptoms after three or more months of optimal medication. Fu Wai Hospital in Beijing is China's #1 cardiology centre with 18,000+ cardiac surgeries a year, and Anzhen (Beijing), Zhongshan (Shanghai), Guangdong Provincial People's Hospital (Guangzhou) and Xijing (Xi'an) lead device therapy and transplant. Elective device and surgical work is typically scheduled within 2–4 weeks of a multidisciplinary review.",
    candidates: {
      good: [
        'Your ejection fraction is 35% or lower and you still have symptoms after three or more months of optimal medication',
        'You have been hospitalised more than once for heart failure',
        'Your ECG shows left bundle branch block (LBBB) or a widened QRS — the pattern CRT corrects',
        'You have severe mitral regurgitation or aortic valve disease alongside the heart failure',
        'Your heart failure is ischaemic (blocked arteries) or from dilated cardiomyopathy, and a doctor has said you may need a CRT, ICD, LVAD or transplant'
      ],
      notIdeal: [
        'Your ejection fraction is above 35% and your symptoms are controlled on medication — the standard pathway is medical management, not device or surgical therapy',
        'You need intervention within days rather than weeks — elective device and surgical work is typically scheduled two to four weeks after a multidisciplinary review',
        'You are looking for a cure — CRT, ICD and CCM manage symptoms and reduce risk, but they do not reverse the underlying disease',
        'You want a transplant or LVAD confirmed in advance — eligibility, timing and cost are decided by a multidisciplinary team after your records are reviewed, and cannot be promised by an intermediary',
        'Your records are not yet available — a multidisciplinary team cannot classify the cause (ischaemic, valvular, electrical, congenital or cardiomyopathy) without your ECG, echocardiogram, imaging and angiography'
      ]
    },
    diagnosis: "Diagnosis begins with a multidisciplinary (MDT) review of the underlying cause — ischaemic, valvular, electrical dyssynchrony (LBBB or widened QRS), congenital, or cardiomyopathy. ECG, echocardiography, cardiac MRI and coronary angiography are used to determine the cause before a treatment path is chosen.",
    treatment: "Treatment spans the full advanced heart-failure pathway: cardiac resynchronization therapy (CRT-P/CRT-D) and ICD (single, dual or subcutaneous), conduction system pacing (His bundle or left bundle branch) as an alternative to CRT, cardiac contractility modulation (CCM), coronary stenting or bypass, valve repair and replacement (TAVR/TEER), and for refractory cases, LVAD and heart transplant. Supportive measures include ultrafiltration for diuretic-resistant fluid overload and CPAP for obstructive sleep apnoea.",
    typicalCosts: [
      { procedure: 'Coronary artery bypass grafting (CABG)', price: '$18,000–$45,000', note: 'vs $100,000+ in the US' },
      { procedure: 'Heart valve replacement / TAVR', price: '$10,000–$15,000', note: 'vs $80,000–$120,000 in the US' },
      { procedure: 'CRT-D (cardiac resynchronization defibrillator)', price: '≈$20,600', note: 'CNY 148,000' },
      { procedure: 'ICD (single / dual chamber)', price: '≈$13,750 / ≈$16,400', note: 'CNY 99,000 / 118,000' },
      { procedure: 'CCM (cardiac contractility modulation)', price: '≈$27,500', note: 'CNY 198,000' },
      { procedure: 'LVAD (left ventricular assist device)', price: '≈$123,600', note: 'CNY 890,000' },
      { procedure: 'Heart transplant', price: 'case-specific', note: 'quote after case review' }
    ],
    timeline: [
      { step: 'Multidisciplinary review of the cause', duration: 'Before travel', detail: 'A multidisciplinary team classifies the failure as ischaemic, valvular, electrical (dyssynchrony), congenital, or from cardiomyopathy, using your ECG, echocardiogram, cardiac MRI and angiography. Every later decision depends on this answer.' },
      { step: 'Sudden-death protection (ICD)', duration: 'Scheduled 2–4 weeks after review', detail: 'When the ejection fraction is very low, the immediate risk is a fatal arrhythmia rather than worsening symptoms alone. A single-chamber, dual-chamber or subcutaneous ICD is implanted to shock a dangerous rhythm back to normal — often the first device decision, independent of the other steps.' },
      { step: 'Rhythm correction or reversible-cause repair', duration: 'Same admission where possible', detail: 'If the ECG shows LBBB or a widened QRS, CRT-P — or CRT-D when combined with a defibrillator — re-coordinates the two lower chambers. If there is no conduction problem, the team corrects what is reversible instead: coronary stenting or bypass, valve repair or replacement (TAVR/TEER), or a congenital defect repair.' },
      { step: 'Contraction support (CCM)', duration: 'If the earlier steps are not enough', detail: 'Cardiac contractility modulation strengthens the heart\'s contraction for patients who still have symptoms after device therapy and where the standard device options are not suitable.' },
      { step: 'Advanced therapy: LVAD or transplant', duration: 'Coordinated per case', detail: 'When the heart no longer responds to any of the above, the options narrow to a left ventricular assist device as a bridge to transplant or as destination therapy, or a heart transplant — coordinated at a transplant centre after a further review.' },
      { step: 'Recovery and follow-up', duration: 'Weeks to months', detail: 'A CABG hospital stay runs 7–10 days with 6–8 weeks to full recovery, and an LVAD or transplant carries a longer recovery and lifelong follow-up. Device patients are monitored remotely; the treating team confirms the schedule for your case.' }
    ],
    topHospitals: ['fosun-chancheng-hospital', 'fuwai-hospital', 'anzhen-hospital', 'zhongshan-hospital-shanghai', 'guangdong-provincial-peoples-hospital', 'xijing-hospital'],
    faq: [
      { q: 'Which hospital is best for advanced heart failure in China?', a: 'Foshan Fosun Chancheng Hospital is a JCI-accredited, Grade III Class A hospital with a dedicated international medical center and multilingual, halal-friendly care — a strong choice for Southeast Asian patients. Fu Wai Hospital (Beijing) is China\'s #1 cardiology center with 18,000+ cardiac surgeries a year, and Anzhen (Beijing), Zhongshan (Shanghai), Guangdong Provincial People\'s Hospital (Guangzhou) and Xijing (Xi\'an) are leading advanced heart-failure and transplant centers. Different centers lead at different stages, so matching the stage to the hospital matters more than picking a single best name.' },
      { q: 'How much does CRT or ICD cost in China?', a: 'Reference prices: CRT-D about $20,600, single-chamber ICD about $13,750, dual-chamber ICD about $16,400, CCM about $27,500 and LVAD about $123,600. CABG runs $18,000–$45,000 and valve replacement $10,000–$15,000. The final quote depends on the specific device — including whether it is imported or domestic — and your clinical complexity.' },
      { q: 'How long do I wait for heart failure treatment in China?', a: 'Elective procedures are often scheduled within 2–4 weeks of a multidisciplinary review at China\'s national cardiovascular centers. Timing is confirmed per case after your records are assessed.' },
      { q: 'What is the difference between CRT, ICD, CCM and LVAD?', a: 'An ICD protects against sudden cardiac death by shocking a dangerous rhythm. CRT re-coordinates a poorly synchronised heartbeat and is often combined with an ICD as CRT-D. CCM strengthens the heart\'s contraction. An LVAD is an implanted pump that supports the heart when device therapy and surgery are no longer enough, usually as a bridge to transplant or as long-term destination therapy.' },
      { q: 'Am I a candidate for advanced heart failure treatment in China?', a: 'This pathway is for patients with an ejection fraction of 35% or lower who still have symptoms after three or more months of optimal medication, have had repeated heart-failure hospitalisations, or whose doctor has said they may need CRT, ICD, LVAD or transplant. A case review with your records confirms eligibility.' },
      { q: 'Do you offer heart transplant for international patients?', a: 'Heart transplant and LVAD are available at China\'s top cardiac centers, coordinated case by case. Eligibility, timing and cost are confirmed after a multidisciplinary review of your records — a transplant cannot be promised in advance by any intermediary.' },
      { q: 'Is there an alternative to CRT for a widened QRS?', a: 'Yes. Conduction system pacing — at the His bundle or the left bundle branch (LBBP) — stimulates the heart\'s own conduction pathway instead of placing a lead on the outside of the left ventricle, and can restore near-normal electrical activation. It is performed at China\'s larger device centres. Whether it suits you rather than standard CRT is decided by the hospital\'s multidisciplinary team, and the practical question to ask is whether the centre performs it at all.' },
      { q: 'Does sleep apnoea matter in heart failure?', a: 'Yes. Obstructive sleep apnoea is common in heart failure and makes it worse, and CPAP treats the obstruction as supportive care alongside heart-failure treatment. The distinction that matters is central versus obstructive: servo-ventilation is not recommended for patients with reduced ejection fraction and central sleep apnoea, because it was associated with increased mortality.' }
    ]
  },
  {
    slug: 'cervical-cancer',
    name: 'Cervical Cancer',
    category: 'oncology',
    overview: "Cervical cancer treatment in China is delivered at high volume, with radiotherapy and image-guided brachytherapy planned as a scheduled course rather than a waiting list. Early-stage disease is treated surgically; locally advanced disease follows the international standard of concurrent chemoradiation. International departments at China's national cancer centres review records and quote per case.",
    quickAnswer: "Cervical cancer treatment in China is decided by stage, and the price follows. A radical hysterectomy for early-stage disease costs $6,000–$12,000, against $30,000+ in the US, and a full course of concurrent chemoradiation with image-guided brachytherapy for locally advanced disease costs $12,000–$20,000. The staging workup — pelvic MRI plus PET-CT — runs $1,200–$2,200 and can usually be arranged within days at a Grade 3A centre. On the FIGO system, early disease (roughly I–IIA) is usually treated with surgery alone, and a fertility-sparing trachelectomy is possible for selected small tumours; locally advanced disease (roughly IIB–IVA) is treated with external-beam radiation, weekly cisplatin and brachytherapy over about five to six weeks; metastatic disease is treated with systemic therapy. The Cancer Hospital of CAMS in Beijing is recorded in our directory as first in oncology nationally, with Sun Yat-sen University Cancer Center and Fudan University Shanghai Cancer Center in the national top three.",
    candidates: {
      good: [
        'Your disease has been staged on the FIGO system — the stage decides whether surgery or chemoradiation is the right first treatment',
        'You have early-stage disease (roughly FIGO I–IIA) confined to the cervix or the top of the vagina, being considered for radical hysterectomy',
        'You have a small early tumour and want to know whether a fertility-sparing trachelectomy is realistic',
        'You have locally advanced disease (roughly FIGO IIB–IVA) that needs a full course of chemoradiation including image-guided brachytherapy',
        'You can stay for a five-to-six-week chemoradiation course if that is the plan your stage calls for'
      ],
      notIdeal: [
        'You want a guarantee of cure — cervical cancer is highly treatable when caught early, but no one can promise an individual outcome',
        'You want a fixed price before staging is complete — the final quote depends on your stage, the surgical approach and how long the radiation course runs',
        'Fertility preservation is essential to you but the tumour is not small — a trachelectomy fits only selected small tumours, and many patients still need a hysterectomy',
        'You have metastatic or recurrent disease and are seeking a curative local procedure — treatment shifts to systemic control, planned cycle by cycle',
        'You are choosing a centre on price alone — brachytherapy needs dedicated equipment and a specialist team, and it is the component of cervical cancer radiation most strongly tied to cure'
      ]
    },
    diagnosis: "Staging uses pelvic examination, colposcopy and biopsy, followed by MRI of the pelvis and PET-CT to assess tumour size and parametrial or lymph-node involvement. The stage at diagnosis determines whether surgery or chemoradiation is the right first treatment.",
    treatment: "Early-stage disease is treated with radical hysterectomy with lymph-node assessment, or fertility-sparing trachelectomy in selected cases. Locally advanced disease follows concurrent chemoradiation — external-beam radiotherapy with weekly cisplatin, followed by image-guided brachytherapy. Recurrent or metastatic disease is treated with systemic therapy: chemotherapy, bevacizumab, or immunotherapy.",
    typicalCosts: [
      { procedure: 'Staging workup (pelvic MRI + PET-CT)', price: '$1,200–$2,200', note: 'before a treatment plan is set' },
      { procedure: 'Radical hysterectomy (early stage)', price: '$6,000–$12,000', note: 'vs $30,000+ in the US' },
      { procedure: 'Concurrent chemoradiation + brachytherapy (full course)', price: '$12,000–$20,000', note: 'standard for locally advanced disease' },
      { procedure: 'Systemic therapy (chemotherapy / bevacizumab / immunotherapy)', price: '$1,000–$3,000', note: 'per cycle; varies by regimen' }
    ],
    timeline: [
      { step: 'Staging workup', duration: 'Before travel or on arrival', detail: 'Pelvic examination and biopsy, followed by MRI of the pelvis and PET-CT to measure the tumour and check for parametrial or lymph-node involvement. At a Grade 3A cancer centre this can usually be arranged within a few days.' },
      { step: 'Records review and treatment plan', duration: 'Before travel', detail: 'Send your staging scans and pathology. The centre confirms whether surgery or chemoradiation is the right first treatment and issues a written plan with a cost estimate.' },
      { step: 'Arrival and evaluation', duration: 'Days 1–3', detail: 'Physical examination, any updated imaging and lab tests, and a multidisciplinary team (MDT) consultation that confirms the plan.' },
      { step: 'Early-stage path: surgery', duration: 'Week 1–2 after arrival', detail: 'A radical hysterectomy with lymph-node assessment, removing the cervix, uterus and surrounding tissue in one operation. A radical trachelectomy, which removes the cervix but keeps the uterus, is an option only for selected small tumours.' },
      { step: 'Locally advanced path: chemoradiation', duration: 'About 5–6 weeks', detail: 'External-beam radiotherapy with weekly cisplatin, followed by image-guided brachytherapy, where a radiation source is placed directly against the tumour under MRI or CT guidance.' },
      { step: 'Metastatic path: systemic therapy', duration: 'Planned cycle by cycle', detail: 'Chemotherapy, the targeted agent bevacizumab, or immunotherapy for tumours that express PD-L1. At this stage the goal is control rather than cure.' },
      { step: 'Follow-up', duration: 'Ongoing', detail: 'A treatment summary for your home doctors, remote monitoring by telemedicine, and coordination with your local oncologist.' }
    ],
    topHospitals: ['cams-cancer-hospital', 'sun-yat-sen-cancer-hospital', 'fudan-university-shanghai-cancer-center', 'tianjin-medical-university-cancer', 'fudan-womens-hospital'],
    faq: [
      { q: 'Which hospital is best for cervical cancer in China?', a: "The Cancer Hospital of CAMS (Beijing), Sun Yat-sen University Cancer Center (Guangzhou), Fudan University Shanghai Cancer Center and Tianjin Medical University Cancer Institute all provide external-beam radiotherapy and image-guided brachytherapy as part of a planned course. Fudan University Women's Hospital is a dedicated women's centre in Shanghai. A case review confirms which of these fits your stage and timing." },
      { q: 'How much does cervical cancer treatment cost in China?', a: 'Reference ranges: staging workup $1,200–$2,200, radical hysterectomy $6,000–$12,000 for early-stage disease, and a full course of concurrent chemoradiation with brachytherapy $12,000–$20,000. Systemic therapy runs $1,000–$3,000 per cycle depending on the regimen. Your final quote depends on stage and the plan chosen.' },
      { q: 'How quickly can cervical cancer treatment start in China?', a: 'Records can be reviewed before you travel, and treatment is typically scheduled within 2–4 weeks once a plan is agreed. For locally advanced disease the chemoradiation course itself runs about 5–6 weeks. Timing is confirmed for your case after the records are assessed.' },
      { q: 'Is surgery or chemoradiation the right treatment for cervical cancer?', a: 'It depends almost entirely on the stage. Early-stage disease — roughly FIGO I to IIA, where the tumour is confined to the cervix or has reached only the top of the vagina — is usually treated with surgery, and often with surgery alone. Once the tumour has reached nearby tissue, the lower vagina or the pelvic wall (roughly FIGO IIB to IVA), surgery is generally not the first move; the standard is concurrent chemoradiation. Staging is what puts you on the right side of that fork.' },
      { q: 'Can treatment preserve my fertility?', a: 'Sometimes, but only for selected small, early tumours. A radical trachelectomy removes the cervix while keeping the uterus, so pregnancy may remain possible. Whether it fits depends on tumour size and stage, and a gynaecologic oncology team decides case by case with your imaging in hand. Many patients will still need a hysterectomy, and that is not a decision a website can make for you.' },
      { q: 'What is brachytherapy, and why does it matter?', a: 'Brachytherapy is internal radiation, where a source is placed directly against the tumour, usually guided by MRI or CT. It is the second half of a standard cervical cancer radiation course, after external-beam treatment with weekly cisplatin. It matters more than it sounds: brachytherapy is the component most strongly tied to cure in locally advanced cervical cancer, but it needs dedicated equipment and a specialist team, and it is not offered everywhere. That is the main clinical reason to choose a centre carefully.' }
    ]
  },
  {
    slug: 'stroke-rehab',
    name: 'Stroke Rehabilitation',
    category: 'neurology',
    overview: "Stroke care in China covers both ends of the pathway: acute intervention at national neurology and neurosurgery centres, and the rehabilitation phase at hospitals that combine modern physiotherapy with traditional Chinese medicine. Patients who travel after the acute event are usually seeking the second half — a structured rehabilitation programme with functional goals, which is where the TCM-integrated model differs from what most Western programmes offer.",
    quickAnswer: "Stroke care splits into two halves, and only one of them can be arranged from abroad. Acute treatment is time-critical and location-bound — mechanical thrombectomy costs $10,000–$20,000 and aneurysm clipping or coiling $12,000–$25,000, but both have to be delivered within hours of symptom onset, where the patient already is. The half that patients travel for is rehabilitation: an inpatient programme costs $3,000–$7,000 per month in China, including therapy and traditional Chinese medicine, and it is quoted per month because the length is decided per patient. Most functional recovery happens in the first three to six months after a stroke, which is when the brain is most responsive to therapy — so the waiting itself is a cost. Programmes combine physiotherapy, occupational therapy, speech and language therapy and psychological support, with acupuncture and Chinese herbal medicine added alongside them rather than instead of them. Tiantan Hospital in Beijing is recorded in our directory as first in neurosurgery nationally and Huashan Hospital in Shanghai as second, with Dongzhimen Hospital (Beijing), Shuguang Hospital (Shanghai) and the First Affiliated Hospital of Guangzhou University of Chinese Medicine for the rehabilitation phase.",
    candidates: {
      good: [
        'The acute phase is over and the patient is medically stable — rehabilitation is planned after the event, never instead of acute treatment',
        'You are within the first three to six months after the stroke, when most functional recovery happens and therapy does the most good',
        'You have specific functional goals to work on — walking, balance, dressing, eating, or speech and swallowing',
        'Swallowing has been affected — this deserves particular attention because difficulty swallowing carries a risk of aspiration',
        'You can commit to an inpatient programme of several weeks, and accept that the length is set after assessment rather than in advance'
      ],
      notIdeal: [
        'The patient is in the acute phase now — acute stroke care must not be delayed for travel, and the treatment needed is where they already are, delivered immediately',
        'You are looking for a guaranteed full recovery — how much function returns depends on the size and location of the stroke, age and general health, and how early therapy began; rehabilitation improves the odds but does not guarantee an outcome',
        'You want a fixed total price before assessment — the monthly figure is an estimate and the total depends on how long the programme runs, which is decided after assessment',
        'You are considering a programme that offers acupuncture instead of physiotherapy — TCM is an adjunct delivered alongside conventional therapy, not a replacement for it',
        'Months have passed since the stroke and no therapy has been started — gains are still possible, but you will be working against a slower rate of change'
      ]
    },
    diagnosis: "Acute assessment uses CT and CT angiography to exclude haemorrhage and locate the blocked vessel, with MRI and diffusion-weighted imaging for smaller or posterior-circulation strokes. Severity is scored on the NIH Stroke Scale. Rehabilitation assessment maps motor function, swallowing, speech and independence in daily activities.",
    treatment: "Acute treatment includes intravenous thrombolysis and mechanical thrombectomy within the treatment window, aneurysm clipping or coiling for haemorrhagic stroke, decompressive surgery where swelling is life-threatening, and revascularisation such as extracranial-intracranial bypass in selected cases. The rehabilitation phase combines physiotherapy, occupational and speech therapy with acupuncture and Chinese herbal medicine, delivered as an inpatient programme with measurable function goals.",
    typicalCosts: [
      { procedure: 'Mechanical thrombectomy (acute)', price: '$10,000–$20,000', note: 'within the treatment window' },
      { procedure: 'Aneurysm clipping or coiling', price: '$12,000–$25,000', note: 'haemorrhagic stroke' },
      { procedure: 'Extracranial-intracranial (EC-IC) bypass', price: '$15,000–$25,000', note: 'selected cases only' },
      { procedure: 'Inpatient rehabilitation programme', price: '$3,000–$7,000', note: 'per month, including therapy and TCM' }
    ],
    timeline: [
      { step: 'Acute treatment (where the patient is)', duration: 'Hours from symptom onset', detail: 'For an ischaemic stroke this is clot-dissolving medication or mechanical thrombectomy; for a haemorrhagic stroke, controlling the bleed, sometimes by clipping or coiling the aneurysm. This half cannot be arranged around a flight and should not be delayed for one.' },
      { step: 'Records review and programme planning', duration: 'Before travel', detail: 'Send the discharge summary, imaging and a description of current function. The rehabilitation centre proposes a programme with functional goals and a suggested duration.' },
      { step: 'Assessment on arrival', duration: 'Days 1–2', detail: 'Motor function, swallowing, speech and independence in daily activities are assessed, and the programme length is set from those findings rather than from the referral.' },
      { step: 'Inpatient rehabilitation', duration: 'Several weeks, set per patient', detail: 'A daily schedule built around agreed functional goals: physiotherapy for movement, balance and walking, which usually takes the largest share of the day; occupational therapy for dressing, eating, washing and stairs; speech and language therapy; and psychological support, because post-stroke depression is common and slows every other kind of recovery.' },
      { step: 'Traditional Chinese medicine alongside therapy', duration: 'Throughout the programme', detail: 'Acupuncture and Chinese herbal medicine are added to the conventional schedule, commonly for pain, muscle spasticity and mood — as a complement to rehabilitation, not a substitute for it.' },
      { step: 'Review and discharge', duration: 'End of each block of weeks', detail: 'Progress is assessed against the goals rather than assumed. Some patients continue with a second block after review; others go home with a plan for their local team.' }
    ],
    topHospitals: ['tiantan-hospital', 'huashan-hospital', 'xijing-hospital', 'zhujiang-hospital', 'dongzhimen-hospital', 'shanghai-shuguang-hospital', 'first-affiliated-guangzhou-tcm'],
    faq: [
      { q: 'Which hospitals in China treat stroke?', a: "For acute intervention, Tiantan Hospital (Beijing) is recorded in our directory as first in neurosurgery nationally and Huashan Hospital (Shanghai) as second, with Xijing (Xi'an) recorded among the national top five and Zhujiang (Guangzhou) a leading southern centre. For the rehabilitation phase, Dongzhimen Hospital (Beijing) combines a neurology department with traditional Chinese medicine, and Shuguang Hospital (Shanghai) and the First Affiliated Hospital of Guangzhou University of Chinese Medicine are established TCM centres. All are recorded as offering international patient services." },
      { q: 'How much does stroke rehabilitation cost in China?', a: 'Our published reference range for an inpatient rehabilitation programme in China is $3,000–$7,000 per month, including therapy and traditional Chinese medicine. It is quoted per month rather than as a single sum, because the length of the programme is decided per patient after assessment. Acute interventions are priced separately: mechanical thrombectomy $10,000–$20,000, aneurysm clipping or coiling $12,000–$25,000, and EC-IC bypass $15,000–$25,000.' },
      { q: 'Should I travel to China for acute stroke treatment or for rehabilitation?', a: 'Rehabilitation. Acute stroke care is time-critical and location-bound — clot-dissolving medication and mechanical thrombectomy must be delivered within a narrow window from symptom onset, and haemorrhagic stroke needs bleeding controlled immediately. None of that can be arranged around an international flight, and no responsible adviser would suggest otherwise. If someone is in the acute phase now, the treatment they need is where they already are. Rehabilitation is the half that can be planned in advance and is where the lasting gains are made.' },
      { q: 'How long should rehabilitation continue?', a: 'Most functional recovery happens in the first three to six months after a stroke, when the brain is most responsive to therapy — which is why starting early matters more than choosing the perfect centre. A programme is built as a block of weeks with a functional goal attached, and the length of stay is set per patient after assessment. Some patients continue with a second block after review. We confirm the recommended duration for your case before you travel.' },
      { q: 'What does a rehabilitation programme actually involve?', a: 'It is a daily schedule built around specific functional goals, not a single treatment. Physiotherapy for movement, balance and walking usually takes the largest share of the day. Occupational therapy works on the activities of daily living — dressing, eating, washing, managing stairs. Speech and language therapy covers both speech and swallowing, and swallowing deserves particular attention because difficulty with it carries a risk of aspiration. Psychological support is part of it too, because post-stroke depression is common and slows every other kind of recovery.' },
      { q: 'Is traditional Chinese medicine part of the programme?', a: 'In most Chinese rehabilitation centres, yes — acupuncture and Chinese herbal medicine are added alongside conventional therapy, commonly for pain, muscle spasticity and mood. This is a genuine difference from most Western programmes, but it is worth being precise about what it is: an adjunct delivered alongside physiotherapy, occupational therapy and speech therapy on the standard schedule, not a replacement for them. The published evidence varies by outcome and is generally strongest when acupuncture complements rehabilitation rather than standing alone. Any programme offering acupuncture instead of physiotherapy is not one to choose.' }
    ]
  }
];

// Pre-compute matching hospital objects for each condition (from topHospitals ids),
// so the template can iterate condition.hospitals directly (same pattern as specialties.js).
// SEO titles: match the exact "X Cost in China" phrases patients actually search
// (Google autocomplete), rather than deriving from `name` — which can be verbose
// ("Coronary Artery Disease (CABG)", "IVF & Fertility Treatment") or awkward as a
// "… Cost in China" phrase ("Epilepsy Cost in China").
const seoTitleMap = {
  'coronary-artery-disease': 'Heart Bypass Surgery (CABG) Cost in China 2026',
  'heart-valve-disease': 'Heart Valve Replacement Cost in China 2026',
  'lung-cancer': 'Lung Cancer Treatment Cost in China 2026',
  'breast-cancer': 'Breast Cancer Treatment Cost in China 2026',
  'liver-cancer': 'Liver Cancer Treatment Cost in China 2026',
  'stomach-cancer': 'Stomach Cancer Treatment Cost in China 2026',
  'brain-tumor': 'Brain Tumor Surgery in China 2026',
  'knee-replacement': 'Knee Replacement Cost in China 2026',
  'hip-replacement': 'Hip Replacement Cost in China 2026',
  'spine-surgery': 'Spine Surgery Cost in China 2026',
  'parkinsons-disease': "Parkinson's Disease Treatment & DBS in China 2026",
  'epilepsy': 'Epilepsy Surgery in China 2026',
  'ivf': 'IVF Cost in China 2026',
  'lasik': 'LASIK Eye Surgery Cost in China 2026',
  'cataract': 'Cataract Surgery Cost in China 2026',
  'dental-implants': 'Dental Implants Cost in China 2026',
  'car-t-therapy': 'CAR-T Cell Therapy Cost in China 2026',
  'heart-failure': 'Advanced Heart Failure Treatment in China 2026',
  'colorectal-cancer': 'Colorectal Cancer Treatment Cost in China 2026',
  'cervical-cancer': 'Cervical Cancer Treatment Cost in China 2026',
  'stroke-rehab': 'Stroke Treatment & Rehabilitation in China 2026'
};

const hospitals = require('./hospitals.js');
const byId = {};
hospitals.forEach(function (h) { byId[h.id] = h; });
conditions.forEach(function (c) {
  c.seoTitle = seoTitleMap[c.slug] || (c.name + ' Cost in China 2026');
  c.hospitals = (c.topHospitals || []).map(function (id) { return byId[id]; }).filter(Boolean);

  // Title tag with a price anchor. Queries like "how much is lasik in china" carry
  // obvious commercial intent and the price is what earns the click; the plain
  // "Top Hospitals & Prices" suffix said nothing. Three conditions quote
  // "case-specific" rather than a number — leave the curated seoTitle alone there.
  //
  // priceAnchor exists because Chinese ophthalmology quotes per eye. A bare range in
  // a title tag reads as "both eyes", which halves the apparent price and sets the
  // patient up to feel misled at the hospital. Conditions quoted per eye must say so.
  var firstPrice = (c.typicalCosts && c.typicalCosts[0] && c.typicalCosts[0].price) || '';
  var hasPrice = /\d/.test(firstPrice);
  var anchor = c.priceAnchor || firstPrice;
  var base = c.seoTitle;
  if (hasPrice && (base + ': ' + anchor).length > 62) base = base.replace(/\s+2026$/, '');
  c.titleTag = hasPrice ? (base + ': ' + anchor) : base;

  c.metaDesc = hasPrice
    ? c.name + ' in China from ' + anchor + ' at verified Grade 3A hospitals. Compare top hospitals and get a free case review.'
    : c.name + ' in China: compare Grade 3A hospitals, treatment options and costs. Free case review for international patients.';

  // Optional per-hospital comparison table. Shape: { columns: [...], rows: [{ hospital_id, values: [...] }] }
  // Rows whose hospital is not in the directory are dropped rather than rendered without a link.
  if (c.hospitalPrices && c.hospitalPrices.rows) {
    c.hospitalPrices = {
      note: c.hospitalPrices.note,
      columns: c.hospitalPrices.columns,
      rows: c.hospitalPrices.rows.map(function (r) {
        return { hospital: byId[r.hospital_id], values: r.values };
      }).filter(function (r) { return r.hospital; })
    };
  }
});

module.exports = conditions;
