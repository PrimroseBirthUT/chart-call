/* Chart Call case library (cases.js).
   To add a case, copy any object below, give it a new unique id, and save.
   The game picks cases at random from this list.

   Chart Call — fictional, developer-authored teaching cases.
   Clinical rulings are provisional game decisions based on the user's DRAFT
   framework, not a validated clinical standard. Expert review required. */
'use strict';
const CHART_CASES = [
  {
    id:'001', name:'Morgan Rivera', age:29, gravida:'G2P1001', ga:'35w4d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'The ultrasound documents complete placenta previa. The absence of bleeding does not remove the risk associated with placental coverage of the internal cervical os. This fictional patient requires obstetric assessment and hospital birth planning.',
    points:['Complete placenta previa is documented in the ultrasound report.','No current bleeding does not establish that planned home birth is appropriate.','Clearly communicate the need for obstetric evaluation while respecting the patient’s preferences.'],
    tabs:{
      overview:[['Visit reason','Birth setting consultation'],['Current gestational age','35 weeks 4 days'],['Fetal movement','Usual pattern'],['Current symptoms','No bleeding, contractions, or fluid leakage'],['Birth preference','Home birth if clinically appropriate']],
      history:[['Obstetric history','Prior uncomplicated term spontaneous vaginal birth'],['Chronic conditions','None reported'],['Uterine surgery','None'],['Medications','Prenatal vitamin, oral iron']],
      prenatal:[['Blood pressure','112/70 mmHg'],['Pulse','82 bpm'],['Fetal heart rate','142 bpm'],['Presentation','Cephalic'],['Placental imaging','Formal scan available in Labs']],
      labs:[['Blood type','O positive'],['Hemoglobin','11.4 g/dL'],['Glucose screening','Within screening range'],['Ultrasound, 35w1d','Complete placenta previa; placental tissue covers internal cervical os',true],['Imaging plan','Obstetric review recommended',true]],
      notes:[['Patient comment','I haven’t had any bleeding. Can I still plan a home birth?'],['Midwife documentation','Ultrasound report received; birth-setting discussion scheduled'],['Transfer planning','No hospital delivery plan documented yet']]
    }
  },
  {
    id:'002', name:'Elena Brooks', age:27, gravida:'G2P1001', ga:'38w2d', encounter:'Prenatal planning', disposition:'home',
    rationale:'The available records describe a singleton, cephalic pregnancy at term, reassuring maternal and fetal assessments, and no recorded medical or obstetric complication. Under this simplified educational framework, continued out-of-hospital birth planning is supported, with ongoing reassessment.',
    points:['Normal findings across the full chart matter more than any single measurement.','Confirm term gestation, singleton cephalic presentation, uncomplicated history, and routine screening.','Eligibility can change; continued assessment and a transfer plan remain essential.'],
    tabs:{
      overview:[['Gestational age','38 weeks 2 days',true],['Fetal movement','Usual pattern'],['Symptoms','No bleeding, fluid loss, headaches or visual changes'],['Birth preference','Planned home birth']],
      history:[['Obstetric history','One uncomplicated term spontaneous vaginal delivery'],['Medical history','No known chronic conditions',true],['Uterine surgery','None'],['Current medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','110/68 mmHg'],['Pulse','78 bpm'],['Fetal heart rate','138 bpm'],['Presentation','Vertex on current assessment',true],['Growth','Appropriate for dates']],
      labs:[['Blood type','A positive'],['Hemoglobin','12.0 g/dL'],['Diabetes screen','Negative'],['GBS screen','Negative'],['Ultrasound','Singleton fetus; posterior placenta clear of os; growth appropriate',true]],
      notes:[['Informed choice','Birth-setting options and possible need for transfer discussed'],['Emergency plan','Transport contact, transfer facility and route documented',true],['Prenatal course','No complications identified during routine visits']]
    }
  },
  {
    id:'003', name:'Talia Nguyen', age:33, gravida:'G1P0000', ga:'36w1d', encounter:'Prenatal assessment', disposition:'refer',
    rationale:'Two severe-range systolic readings together with persistent headache and visual symptoms require immediate higher-level evaluation. This is not a situation in which missing laboratory results should delay urgent assessment.',
    points:['Repeated systolic blood pressure readings exceed severe-range thresholds.','Headache and new visual disturbances are additional warning signs.','Arrange urgent evaluation and appropriate transport/receiving-facility communication rather than routine follow-up.'],
    tabs:{
      overview:[['Reason for visit','Unscheduled assessment for headache'],['Gestational age','36 weeks 1 day'],['Fetal movement','Present'],['Patient question','Can I go home and check again tomorrow?']],
      history:[['Gravidity','First pregnancy'],['Previous high blood pressure','No known history'],['Surgery','Appendectomy'],['Medications','Prenatal vitamin']],
      prenatal:[['Initial BP','166/108 mmHg',true],['Repeat BP','164/106 mmHg',true],['Pulse','96 bpm'],['Symptoms','Persistent headache; new visual spots',true],['Fetal heart rate','148 bpm']],
      labs:[['Blood type','B positive'],['Last hemoglobin','11.7 g/dL'],['Urine protein','Not yet resulted'],['Platelets / creatinine / liver enzymes','Not yet resulted'],['Prior scan','Singleton cephalic fetus; placenta clear of os']],
      notes:[['Nursing note','Headache has persisted since morning'],['Patient preference','Would prefer to avoid hospital visit'],['Disposition pending','Provider reviewing assessment and next steps']]
    }
  },
  {
    id:'004', name:'Sofia Martinez', age:31, gravida:'G3P2002', ga:'39w0d', encounter:'Labor assessment', disposition:'refer',
    rationale:'The patient is in labor and breech presentation is confirmed. The draft Chart Call framework requires vertex presentation at the beginning of labor, so this scenario calls for hospital-based assessment and planning.',
    points:['Current presentation is confirmed breech, not vertex.','Presentation at the start of labor—not only a prior prenatal scan—is relevant to this case.','Discuss an appropriate and timely hospital evaluation and communication plan.'],
    tabs:{
      overview:[['Arrival reason','Regular contractions beginning three hours ago'],['Gestational age','39 weeks 0 days'],['Membrane status','Intact by patient report'],['Fetal movement','Normal'],['Preferred birth setting','Home birth']],
      history:[['Prior births','Two uncomplicated term vaginal births'],['Chronic conditions','None'],['Uterine surgery','None'],['Medication','Prenatal vitamin']],
      prenatal:[['Blood pressure','116/72 mmHg'],['Pulse','88 bpm'],['Fetal heart rate','140 bpm'],['Contractions','Regular, 4–5 minutes apart'],['Presentation on assessment','Non-cephalic; bedside scan ordered']],
      labs:[['Earlier screening','Routine prenatal laboratory results without complications'],['Placenta on prior scan','Posterior, no previa'],['Bedside ultrasound today','Singleton fetus; frank breech presentation confirmed',true],['Amniotic fluid','Adequate by limited scan']],
      notes:[['Labor note','Spontaneous contractions ongoing; patient remains comfortable between them'],['Decision point','Birth setting is being reassessed at beginning of labor',true],['Patient question','Can the baby still be born at home?']]
    }
  },
  {
    id:'005', name:'Keira Patel', age:30, gravida:'G2P1001', ga:'38w1d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'The initial record notes thyroid disease but does not establish its current status. The conservative educational choice is to obtain the missing assessment rather than automatically treating the diagnosis as exclusionary.',
    finalRationale:'Additional records document current thyroid monitoring, stable treatment, and consultation without other identified risks. In this fictional case, individualized review supports continued planning. The developer’s draft framework does not establish a universal rule for thyroid conditions.',
    points:['A chronic diagnosis alone should not substitute for an individualized evaluation.','Missing current management information is a reason to request more documentation.','Reassess the complete pregnancy record after the additional information is available.'],
    tabs:{
      overview:[['Gestation','38 weeks 1 day'],['Current symptoms','No concerning pregnancy symptoms'],['Fetal movement','Usual pattern'],['Birth preference','Home birth']],
      history:[['Past obstetric history','Uncomplicated term vaginal birth'],['Chronic condition','Hypothyroidism treated with levothyroxine',true],['Surgery','None'],['Current medication','Levothyroxine and prenatal vitamin']],
      prenatal:[['Blood pressure','114/70 mmHg'],['Fetal heart rate','136 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Hemoglobin','12.2 g/dL'],['Gestational diabetes screening','Negative'],['Ultrasound','Singleton fetus; normal growth and placental appearance'],['Most recent thyroid tests','Not in transferred chart',true]],
      notes:[['Previous care','Patient transferred from a different prenatal practice'],['Follow-up question','Endocrinology documentation has been requested'],['Patient statement','My medication dose has not changed lately']]
    },
    followup:[['Records received','Recent endocrinology summary and laboratory report'],['TSH','1.8 mIU/L on current treatment',true],['Free T4','Within laboratory reference range'],['Consultation','Treating clinician documents stable management; no additional pregnancy-specific restrictions identified',true],['Other assessment','No new maternal or fetal concerns identified']]
  },
  {
    id:'006', name:'Naomi Carter', age:32, gravida:'G1P0000', ga:'37w4d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'refer',
    rationale:'A recent gestational diabetes diagnosis is noted, but glycemic monitoring, management needs, and follow-up information are missing. More assessment is needed before a birth-setting determination.',
    finalRationale:'The newly provided results show ongoing above-target glucose values and a documented recommendation to start medication, making this a pregnancy complication requiring higher-level planning under the draft framework.',
    points:['A diagnosis with missing treatment and monitoring details needs follow-up.','The initial record cannot establish whether the condition is adequately assessed or controlled.','New results can change the birth-setting recommendation.'],
    tabs:{
      overview:[['Gestational age','37 weeks 4 days'],['Birth preference','Home birth'],['Fetal movement','Usual pattern'],['Reported symptoms','No acute concerns']],
      history:[['Prior pregnancies','None'],['Chronic disease','None documented before pregnancy'],['Surgery','None'],['Current medication','Prenatal vitamin']],
      prenatal:[['Blood pressure','118/74 mmHg'],['Fetal heart rate','144 bpm'],['Presentation','Cephalic'],['Growth','Recent assessment planned']],
      labs:[['Glucose testing','Gestational diabetes diagnosed two weeks earlier',true],['Home glucose log','Not included with available chart',true],['Recent fetal assessment','Not uploaded'],['Blood count','No significant abnormalities reported']],
      notes:[['Prior midwife note','Patient says nutrition counseling has begun'],['Requested records','Glucose log and treatment recommendations requested'],['Birth planning','Eligibility not yet finalized']]
    },
    followup:[['Glucose log','Repeated fasting and postprandial results above the treating clinician’s targets',true],['Management note','Medication initiation recommended by diabetes care team',true],['Ultrasound report','Estimated growth above average for dates'],['Consultation','Hospital-based obstetric planning recommended for this scenario',true]]
  },
  {
    id:'007', name:'Avery Hall', age:38, gravida:'G2P1001', ga:'39w0d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'Maternal age is a consideration under the draft framework, but you specified that age alone is not an automatic exclusion. The record lacks the individualized review needed for this decision.',
    finalRationale:'The additional review finds no other pregnancy-specific complication and documents an individualized consultation. Under this provisional educational scenario, continued out-of-hospital planning is supported with ongoing reassessment.',
    points:['Maternal age should not be used as a stand-alone automatic exclusion in this game.','Acknowledge what has and has not been assessed.','Document individualized assessment rather than assuming eligibility or ineligibility.'],
    tabs:{
      overview:[['Gestational age','39 weeks 0 days'],['Pregnancy','Singleton'],['Birth preference','Planned home birth'],['Symptoms','No concerning symptoms reported']],
      history:[['Age','38 years',true],['Prior birth','One uncomplicated term vaginal delivery'],['Medical history','No chronic conditions'],['Uterine surgery','None']],
      prenatal:[['Blood pressure','112/72 mmHg'],['Fetal heart rate','142 bpm'],['Presentation','Cephalic'],['Growth','Appropriate for dates']],
      labs:[['Diabetes testing','Negative'],['Hemoglobin','12.3 g/dL'],['Anatomy scan','No anomalies reported'],['Placenta','Away from cervical os']],
      notes:[['Chart transfer','Individualized age-related risk review not attached',true],['Patient comment','I want to understand whether age changes the plan'],['Care plan','Consultation documentation requested']]
    },
    followup:[['Consultation note','Individualized review completed; no additional pregnancy-specific risk factors identified',true],['Recent fetal assessment','Reassuring per documented clinical assessment',true],['Follow-up plan','Continue surveillance and revisit setting if risk status changes']]
  },
  {
    id:'008', name:'Priya Shah', age:27, gravida:'G1P0000', ga:'38w0d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'refer',
    rationale:'The prenatal record raises a possible fetal growth concern, but the current ultrasound and Doppler report are unavailable. Further assessment is required instead of guessing from an incomplete chart.',
    finalRationale:'New imaging documents markedly restricted fetal growth and an abnormal Doppler assessment. That finding is incompatible with treating this pregnancy as routinely low-risk under the draft framework and calls for hospital-based obstetric planning.',
    points:['An unclear growth trajectory warrants retrieval of the missing information.','Growth and placental function are part of the draft eligibility framework.','A new diagnostic result may move the patient from assessment to referral.'],
    tabs:{
      overview:[['Gestation','38 weeks 0 days'],['Birth preference','Home birth'],['Fetal movement','Present by patient report'],['Symptoms','No bleeding or contractions']],
      history:[['Past pregnancies','None'],['Chronic conditions','None'],['Surgical history','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','108/66 mmHg'],['Fetal heart rate','140 bpm'],['Presentation','Vertex'],['Fundal height','Smaller than expected at previous two visits',true]],
      labs:[['Routine blood tests','Within recorded reference ranges'],['Diabetes screening','Negative'],['Earlier anatomy scan','Normal anatomy and placental position'],['Repeat growth scan','Performed yesterday; report not in chart',true]],
      notes:[['Midwife request','Obtain formal ultrasound measurements and Doppler findings'],['Patient comment','Baby has always measured a little small'],['Assessment status','Birth-setting recommendation deferred']]
    },
    followup:[['Formal ultrasound','Estimated fetal weight below third percentile',true],['Umbilical artery Doppler','Abnormal resistance documented',true],['Radiology impression','Fetal growth restriction; obstetric assessment recommended',true]]
  },
  {
    id:'009', name:'Iris Okafor', age:30, gravida:'G2P1001', ga:'37w2d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'Current imaging confirms a twin gestation. The draft Chart Call framework specifies singleton gestation for out-of-hospital birth eligibility, so these findings call for higher-level birth planning.',
    points:['The current pregnancy is multifetal, not singleton.','The fetal presentations do not override the singleton criterion in the draft framework.','Coordinate individualized obstetric birth planning.'],
    tabs:{
      overview:[['Gestational age','37 weeks 2 days'],['Patient preference','Would like to deliver at home'],['Current symptoms','No bleeding or fluid loss'],['Movement','Both fetuses active by report']],
      history:[['Prior pregnancy','One uncomplicated term vaginal birth'],['Chronic disease','None reported'],['Surgical history','No uterine surgery']],
      prenatal:[['Blood pressure','118/70 mmHg'],['Fetal heart tones','A: 138 bpm · B: 146 bpm',true],['Fundal height','Greater than expected for singleton'],['Fetal positions','See current scan']],
      labs:[['Ultrasound report','Two viable fetuses in current pregnancy',true],['Fetus A','Cephalic'],['Fetus B','Cephalic'],['Placental assessment','Diamniotic twin pregnancy documented']],
      notes:[['Counseling request','Patient asks whether both head-down presentations change eligibility'],['Midwife plan','Review setting and specialist consultation options']]
    }
  },
  {
    id:'010', name:'Rowan Ellis', age:25, gravida:'G1P0000', ga:'39w3d', encounter:'Labor assessment', disposition:'home',
    rationale:'The patient has spontaneous term labor, documented vertex presentation, a singleton pregnancy, and stable maternal/fetal findings in the available record. Under the simplified educational framework, continued planned out-of-hospital care is supported with reassessment throughout labor.',
    points:['Term spontaneous labor and vertex presentation are documented.','Current maternal and fetal assessments are reassuring.','The care team must continue monitoring and be prepared to transfer if risk status changes.'],
    tabs:{
      overview:[['Presentation reason','Spontaneous contractions began approximately six hours ago',true],['Gestation','39 weeks 3 days',true],['Movement','Usual pattern'],['Fluid loss','None reported']],
      history:[['Past pregnancies','First pregnancy'],['Medical history','No chronic maternal conditions'],['Surgical history','No uterine surgery'],['Pregnancy course','No complications recorded']],
      prenatal:[['BP / pulse','112/68 mmHg · 84 bpm',true],['Temperature','36.7°C'],['Fetal heart rate','Baseline 135 bpm on documented assessment',true],['Presentation','Vertex confirmed at admission',true],['Contractions','Regular; labor underway']],
      labs:[['Blood type','O positive'],['Hemoglobin','12.0 g/dL'],['Diabetes screen','Negative'],['GBS screen','Negative'],['Growth / placenta','Singleton appropriate growth; placenta clear of os']],
      notes:[['Labor assessment','Patient comfortable between contractions; coping and hydration acceptable'],['Transport readiness','Emergency transfer plan reviewed and available',true],['Ongoing observation','Maternal/fetal reassessment planned throughout labor']]
    }
  },
  {
    id:'011', name:'Hannah Morales', age:31, gravida:'G3P2002', ga:'37w5d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional patient is a healthy multipara at term with a singleton, cephalic fetus, reassuring maternal and fetal assessments, normal labs, and two prior uncomplicated term vaginal births. Under the draft Chart Call framework, continued out-of-hospital birth planning is supported with ongoing reassessment.',
    points:['Term singleton pregnancy in cephalic presentation with normal vital signs.','Two prior uncomplicated term vaginal births and no chronic medical conditions.','Normal hemoglobin, negative GBS screen, and placenta clear of the cervical os.'],
    tabs:{
      overview:[['Visit reason','Routine 37-week prenatal visit'],['Current gestational age','37 weeks 5 days',true],['Fetal movement','Active and consistent'],['Current symptoms','Mild low back ache; no bleeding, contractions, or fluid leakage'],['Birth preference','Planned home birth with partner and doula']],
      history:[['Obstetric history','Two prior uncomplicated term spontaneous vaginal births',true],['Chronic conditions','None reported'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','110/68 mmHg'],['Pulse','76 bpm'],['Fetal heart rate','140 bpm'],['Presentation','Cephalic, engaged',true],['Fundal height','37 cm']],
      labs:[['Blood type','A positive'],['Hemoglobin','12.1 g/dL'],['Glucose screening','Within screening range'],['GBS culture (36w2d)','Negative'],['Anatomy ultrasound (20w)','Anterior placenta, >4 cm from internal os']],
      notes:[['Patient comment','We have our birth supplies ready and reviewed our hospital transfer route.'],['Midwife documentation','Reassuring maternal-fetal status; home birth kit and transfer plan verified'],['Transfer planning','Nearest hospital 12 minutes away']]
    }
  },
  {
    id:'012', name:'Chloe Bennett', age:26, gravida:'G1P0000', ga:'39w0d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional nulliparous patient is at term with a singleton cephalic fetus, normal blood pressure, reassuring fetal heart rate, and unremarkable labs. Under the draft Chart Call framework, continued out-of-hospital birth planning is supported with routine intrapartum reassessment.',
    points:['Term gestation (39w0d) with singleton cephalic presentation and reassuring fetal status.','Normotensive with normal prenatal screening and no medical or obstetric contraindications.','Nulliparity alone is not a contraindication to out-of-hospital birth when low-risk criteria are met.'],
    tabs:{
      overview:[['Visit reason','39-week prenatal check'],['Current gestational age','39 weeks 0 days',true],['Fetal movement','Reassuring daily kick counts'],['Current symptoms','Occasional Braxton Hicks contractions; no warning signs'],['Birth preference','Planned home birth']],
      history:[['Obstetric history','Nulliparous (G1P0000)'],['Chronic conditions','None reported'],['Uterine surgery','None'],['Medications','Prenatal vitamin, vitamin D']],
      prenatal:[['Blood pressure','114/72 mmHg'],['Pulse','78 bpm'],['Fetal heart rate','138 bpm'],['Presentation','Cephalic',true],['Fundal height','39 cm']],
      labs:[['Blood type','O positive'],['Hemoglobin','11.8 g/dL'],['Glucose screening','Within screening range'],['GBS culture (36w4d)','Negative'],['Ultrasound (20w)','Fundal placenta, normal anatomy']],
      notes:[['Patient comment','Feeling ready and excited for labor to start naturally.'],['Midwife documentation','Low-risk term pregnancy; reviewed labor signs and when to call'],['Transfer planning','Documented hospital transfer plan on file']]
    }
  },
  {
    id:'013', name:'Danielle Hayes', age:32, gravida:'G2P1001', ga:'36w4d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'The operative report documents a prior classical (vertical) cesarean uterine incision, which carries a significantly elevated risk of uterine rupture during labor. Under the draft Chart Call framework, a vertical uterine incision is an exclusionary complex obstetric history requiring referral to a higher level of care for hospital birth planning.',
    points:['Prior cesarean delivery involved a classical (vertical) uterine incision.','Vertical uterine incisions carry high uterine rupture risk and are outside low-risk out-of-hospital criteria.','Refer to a higher level of care for obstetric management and scheduled hospital delivery planning.'],
    tabs:{
      overview:[['Visit reason','Birth-setting consultation'],['Current gestational age','36 weeks 4 days'],['Fetal movement','Usual active pattern'],['Current symptoms','No contractions, bleeding, or fluid leakage'],['Birth preference','Hoping for a home VBAC']],
      history:[['Obstetric history','Prior preterm cesarean at 29w for breech presentation'],['Chronic conditions','None reported'],['Uterine surgery','Classical (vertical) uterine incision confirmed on prior operative report',true],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','116/74 mmHg'],['Pulse','80 bpm'],['Fetal heart rate','142 bpm'],['Presentation','Cephalic'],['Fundal height','36 cm']],
      labs:[['Blood type','A positive'],['Hemoglobin','11.7 g/dL'],['Glucose screening','Within screening range'],['Ultrasound (20w)','Posterior placenta, no previa'],['Operative record review','Vertical fundal uterine scar documented',true]],
      notes:[['Patient comment','My last surgery was five years ago and healed well—can I try a home birth this time?'],['Midwife documentation','Reviewed prior operative report confirming classical incision; discussed uterine rupture risk'],['Transfer planning','Obstetric referral needed for hospital delivery planning']]
    }
  },
  {
    id:'014', name:'Lydia Kim', age:28, gravida:'G2P1001', ga:'34w5d', encounter:'Labor triage', disposition:'refer',
    rationale:'The patient is in active preterm labor at 34 weeks 5 days with regular painful contractions and documented cervical dilation. The draft Chart Call framework requires birth between 37 and 43 completed weeks, so active preterm labor requires immediate referral to a higher level of care for hospital and neonatal support.',
    points:['Gestational age is 34 weeks 5 days, outside the 37–43 week term window.','Regular contractions every 4 minutes with cervical change (4 cm dilated, 80% effaced) confirm active preterm labor.','Immediate hospital transfer is required for obstetric management and neonatal care.'],
    tabs:{
      overview:[['Visit reason','Unscheduled triage for regular contractions'],['Current gestational age','34 weeks 5 days',true],['Fetal movement','Present between contractions'],['Current symptoms','Regular painful contractions every 4 minutes for the past 3 hours; membranes intact',true],['Birth preference','Had planned a home birth at term']],
      history:[['Obstetric history','One prior uncomplicated term vaginal birth'],['Chronic conditions','None reported'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','118/74 mmHg'],['Pulse','86 bpm'],['Fetal heart rate','148 bpm'],['Presentation','Cephalic'],['Cervical exam','4 cm dilated, 80% effaced, -1 station',true]],
      labs:[['Blood type','O positive'],['Hemoglobin','11.5 g/dL'],['Glucose screening','Within screening range'],['GBS culture','Not yet performed (preterm)'],['Ultrasound (20w)','Normal anatomy, posterior placenta']],
      notes:[['Patient comment','These feel just like real labor contractions, even though I am five weeks early.'],['Midwife documentation','Active preterm labor at 34w5d; discussed immediate need for hospital and NICU capability'],['Transfer planning','Hospital labor & delivery notified for urgent transfer']]
    }
  },
  {
    id:'015', name:'Nadia Hassan', age:29, gravida:'G1P0000', ga:'36w2d', encounter:'Prenatal assessment', disposition:'refer',
    rationale:'Intense palmar and plantar pruritus combined with markedly elevated serum total bile acids and transaminases confirms intrahepatic cholestasis of pregnancy (ICP). Because ICP carries an increased risk of stillbirth and requires obstetric management and timed hospital delivery, referral to a higher level of care is indicated.',
    points:['Classic severe itching of the palms and soles without a rash, worse at night.','Serum total bile acids (58 µmol/L) and elevated AST/ALT confirm intrahepatic cholestasis of pregnancy.','Pregnancy-specific liver complication requires obstetric co-management, fetal surveillance, and hospital birth.'],
    tabs:{
      overview:[['Visit reason','Follow-up for lab results and severe itching'],['Current gestational age','36 weeks 2 days'],['Fetal movement','Usual pattern'],['Current symptoms','Intense itching on palms and soles, worse at night; no rash',true],['Birth preference','Had planned an out-of-hospital birth']],
      history:[['Obstetric history','Nulliparous (G1P0000)'],['Chronic conditions','None prior to pregnancy'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','114/70 mmHg'],['Pulse','80 bpm'],['Fetal heart rate','140 bpm'],['Presentation','Cephalic'],['Skin exam','Excoriations on palms and soles; no primary rash']],
      labs:[['Blood type','B positive'],['Hemoglobin','12.0 g/dL'],['Total serum bile acids','58 µmol/L (elevated)',true],['Liver enzymes','AST 84 U/L, ALT 96 U/L (elevated)',true],['Glucose screening','Within screening range']],
      notes:[['Patient comment','The itching on my hands and feet keeps me awake all night.'],['Midwife documentation','Lab results confirm intrahepatic cholestasis of pregnancy; discussed fetal risks and need for obstetric care'],['Transfer planning','Initiating referral to higher level of care for obstetric management and hospital birth planning']]
    }
  },
  {
    id:'016', name:'Grace Thompson', age:28, gravida:'G2P1001', ga:'38w4d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional patient is a healthy multipara at term with a singleton vertex fetus, normal blood pressure, appropriate growth, and normal labs. She meets the draft framework criteria for continued out-of-hospital birth planning with ongoing reassessment.',
    points:['Term singleton pregnancy in vertex presentation.','No chronic medical conditions and an uncomplicated prior birth.','Normal blood pressure, growth, and placental location support continued planning.'],
    tabs:{
      overview:[['Gestational age','38 weeks 4 days',true],['Fetal movement','Active, usual pattern'],['Current symptoms','Pelvic pressure; no bleeding or fluid leakage'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth, 7 lb 6 oz',true],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','112/70 mmHg'],['Fetal heart rate','132 bpm'],['Presentation','Vertex, confirmed on exam',true],['Fundal height','38 cm']],
      labs:[['Hemoglobin','12.4 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Anatomy ultrasound','Singleton; posterior fundal placenta clear of the cervix']],
      notes:[['Midwife documentation','Reassuring maternal and fetal assessment'],['Transfer planning','Hospital transfer plan reviewed and on file'],['Patient comment','My first labor was about nine hours.']]
    }
  },
  {
    id:'017', name:'Leah Alvarez', age:24, gravida:'G1P0000', ga:'40w1d', encounter:'Prenatal planning', disposition:'home',
    rationale:'Just past her estimated due date, this fictional nulliparous patient has a singleton vertex fetus, normal vital signs, normal fluid on exam, and no complications. Being slightly past the due date is within the framework window, so continued out-of-hospital planning is appropriate with ongoing surveillance.',
    points:['40 weeks 1 day is well within the 37–43 week framework window.','Singleton vertex fetus with reassuring heart rate and normal growth.','Nulliparity alone is not an exclusion when low-risk criteria are met.'],
    tabs:{
      overview:[['Gestational age','40 weeks 1 day',true],['Fetal movement','Strong and regular'],['Current symptoms','Irregular tightenings in the evenings'],['Birth preference','Birth center or home birth']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin, iron every other day']],
      prenatal:[['Blood pressure','116/74 mmHg'],['Fetal heart rate','140 bpm'],['Presentation','Vertex',true],['Fundal height','40 cm']],
      labs:[['Hemoglobin','11.6 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Singleton; normal anatomy; fundal placenta']],
      notes:[['Midwife documentation','Discussed post-dates plan and fetal movement awareness'],['Plan','Reassess at 41 weeks if labor has not started'],['Patient comment','I feel good, just impatient.']]
    }
  },
  {
    id:'018', name:'Mei Lin', age:32, gravida:'G3P1011', ga:'39w2d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional patient is Rh negative and received Rh immune globulin at 28 weeks, with a negative antibody screen. Rh-negative status with appropriate prophylaxis is not a contraindication to out-of-hospital birth. All other findings are low risk.',
    points:['Rh-negative status with prophylaxis given and a negative antibody screen is routine care, not a complication.','One prior early miscarriage is not recurrent pregnancy loss.','Plan for postpartum newborn blood typing and maternal Rh immune globulin as indicated.'],
    tabs:{
      overview:[['Gestational age','39 weeks 2 days',true],['Fetal movement','Usual pattern'],['Current symptoms','No warning signs'],['Birth preference','Home birth']],
      history:[['Obstetric history','One term vaginal birth; one first-trimester miscarriage'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','108/66 mmHg'],['Fetal heart rate','144 bpm'],['Presentation','Vertex',true],['Growth','Appropriate for dates']],
      labs:[['Blood type','O negative',true],['Antibody screen (28w)','Negative; Rh immune globulin given at 28w',true],['Hemoglobin','12.0 g/dL'],['Ultrasound (20w)','Singleton; normal anatomy; anterior placenta clear of the os']],
      notes:[['Midwife documentation','Postpartum cord blood typing planned'],['Transfer planning','Plan on file'],['Patient comment','I know I will need another shot after the birth if the baby is Rh positive.']]
    }
  },
  {
    id:'019', name:'Jasmine Wright', age:27, gravida:'G2P1001', ga:'39w5d', encounter:'Labor assessment', disposition:'home',
    rationale:'This fictional patient is in spontaneous active labor at term with a singleton vertex fetus, normal maternal vital signs, a reassuring fetal heart rate, and clear fluid. She remains low risk and may continue labor in the out-of-hospital setting with ongoing monitoring.',
    points:['Spontaneous labor at term with a vertex singleton.','Normal maternal vital signs and a reassuring intermittent fetal heart rate.','Clear amniotic fluid and normal labor progress.'],
    tabs:{
      overview:[['Gestational age','39 weeks 5 days'],['Labor onset','Spontaneous contractions began 6 hours ago',true],['Contractions','Every 3–4 minutes, lasting 60 seconds'],['Membranes','Ruptured 1 hour ago; clear fluid',true]],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Blood pressure','118/76 mmHg'],['Temperature','37.0 °C'],['Fetal heart rate','138 bpm with accelerations; no decelerations heard',true],['Cervical exam','6 cm, 90% effaced, vertex at 0 station']],
      labs:[['Hemoglobin (36w)','12.3 g/dL'],['GBS culture (36w)','Negative'],['Blood type','A positive'],['Ultrasound (20w)','Normal; placenta clear of the cervix']],
      notes:[['Midwife documentation','Active labor progressing normally'],['Transfer planning','Hospital 15 minutes away; plan reviewed'],['Patient comment','This feels a lot like my first labor.']]
    }
  },
  {
    id:'020', name:'Olivia Grant', age:34, gravida:'G4P3003', ga:'38w0d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional grand-multiparous patient has had three uncomplicated term vaginal births and no complications in this pregnancy. Her age is within the typical low-risk range. She meets the framework for continued out-of-hospital planning, with active third-stage management discussed as part of routine care.',
    points:['Three prior uncomplicated term vaginal births and no complex obstetric history.','Age 34 is within the typical low-risk range.','Singleton vertex fetus with normal growth and labs.'],
    tabs:{
      overview:[['Gestational age','38 weeks 0 days',true],['Fetal movement','Usual pattern'],['Current symptoms','Round ligament discomfort'],['Birth preference','Home birth']],
      history:[['Obstetric history','Three uncomplicated term vaginal births; no hemorrhage reported',true],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','120/72 mmHg'],['Fetal heart rate','136 bpm'],['Presentation','Vertex',true],['Fundal height','38 cm']],
      labs:[['Hemoglobin','11.9 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Singleton; normal anatomy; fundal placenta']],
      notes:[['Midwife documentation','Third-stage management plan discussed'],['Transfer planning','Plan on file'],['Patient comment','My last labor was under three hours, so we will call early.']]
    }
  },
  {
    id:'021', name:'Ruby Sandoval', age:22, gravida:'G1P0000', ga:'38w6d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional nulliparous patient has had an uncomplicated pregnancy with normal screening, normal blood pressure, a singleton vertex fetus, and growth appropriate for dates. She meets the draft framework for continued out-of-hospital planning.',
    points:['Term gestation with singleton vertex presentation.','Normal labs, blood pressure, and growth.','No chronic or pregnancy-specific complications documented.'],
    tabs:{
      overview:[['Gestational age','38 weeks 6 days',true],['Fetal movement','Active'],['Current symptoms','Mild heartburn'],['Birth preference','Birth center']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin, calcium carbonate as needed']],
      prenatal:[['Blood pressure','106/64 mmHg'],['Fetal heart rate','142 bpm'],['Presentation','Vertex',true],['Fundal height','39 cm']],
      labs:[['Hemoglobin','12.6 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Singleton; normal anatomy; placenta clear of the os',true]],
      notes:[['Midwife documentation','Labor preparation class completed'],['Transfer planning','Plan reviewed with partner'],['Patient comment','We have practiced the comfort measures from class.']]
    }
  },
  {
    id:'022', name:'Amara Johnson', age:30, gravida:'G2P1001', ga:'41w0d', encounter:'Prenatal planning', disposition:'home',
    rationale:'At 41 weeks this fictional patient remains within the framework window, with a reactive nonstress test and normal amniotic fluid already documented this week. Continued out-of-hospital planning with ongoing post-dates surveillance is appropriate.',
    points:['41 weeks is within the 37–43 week framework window.','Fetal well-being testing this week is reassuring (reactive NST, normal fluid).','Continue surveillance and reassess if labor does not begin.'],
    tabs:{
      overview:[['Gestational age','41 weeks 0 days',true],['Fetal movement','Normal kick counts'],['Current symptoms','Bloody show this morning; no bleeding'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated vaginal birth at 41w2d'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','114/72 mmHg'],['Fetal heart rate','134 bpm'],['Presentation','Vertex'],['Fundal height','40 cm']],
      labs:[['Nonstress test (40w6d)','Reactive',true],['Amniotic fluid index (40w6d)','12 cm (normal)',true],['GBS culture (36w)','Negative'],['Hemoglobin','12.1 g/dL']],
      notes:[['Midwife documentation','Post-dates surveillance plan in place'],['Plan','Repeat testing at 41w3d if undelivered'],['Patient comment','My first baby came late too.']]
    }
  },
  {
    id:'023', name:'Freya Nilsson', age:29, gravida:'G1P0000', ga:'39w4d', encounter:'Labor assessment', disposition:'home',
    rationale:'This fictional nulliparous patient is in early spontaneous labor at term with intact membranes, normal vital signs, a reassuring fetal heart rate, and a vertex fetus. Early labor support at home with reassessment is appropriate.',
    points:['Spontaneous early labor at term.','Normal maternal vitals and a reassuring fetal heart rate.','Vertex singleton with intact membranes.'],
    tabs:{
      overview:[['Gestational age','39 weeks 4 days'],['Labor onset','Spontaneous contractions for 4 hours',true],['Contractions','Every 6–8 minutes, 40 seconds'],['Membranes','Intact']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Blood pressure','120/78 mmHg'],['Temperature','36.8 °C'],['Fetal heart rate','140 bpm; no decelerations heard',true],['Presentation','Vertex',true]],
      labs:[['Hemoglobin (36w)','11.8 g/dL'],['GBS culture (36w)','Negative'],['Glucose screening','Normal'],['Ultrasound (20w)','Normal; fundal placenta']],
      notes:[['Midwife documentation','Early labor; comfort measures reviewed'],['Plan','Call when contractions are 4–5 minutes apart or if membranes rupture'],['Patient comment','I can still talk through them.']]
    }
  },
  {
    id:'024', name:'Isabel Cruz', age:35, gravida:'G2P1001', ga:'38w2d', encounter:'Prenatal planning', disposition:'home',
    rationale:'Age 35 is at the upper edge of the typical low-risk range in the draft framework. This fictional patient has a normal pregnancy course with normal screening, growth, and blood pressure, so continued out-of-hospital planning is appropriate.',
    points:['Age 35 falls within the framework\u2019s 18–35 range.','Normal screening, growth, and blood pressure.','Singleton vertex fetus with one prior uncomplicated birth.'],
    tabs:{
      overview:[['Gestational age','38 weeks 2 days',true],['Maternal age','35 years',true],['Fetal movement','Usual pattern'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','118/74 mmHg'],['Fetal heart rate','138 bpm'],['Presentation','Vertex',true],['Growth','Appropriate for dates']],
      labs:[['Genetic screening','Low-risk cell-free DNA result'],['Hemoglobin','12.2 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Reassuring assessment'],['Transfer planning','Plan on file'],['Patient comment','I feel the same as I did with my first.']]
    }
  },
  {
    id:'025', name:'Paige Turner', age:26, gravida:'G2P1001', ga:'37w1d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional patient has just reached term with a singleton vertex fetus and normal findings. Reaching 37 completed weeks places her within the framework window for out-of-hospital birth planning.',
    points:['37 weeks 1 day meets the term threshold in the framework.','Singleton vertex fetus with normal growth.','Normal labs and no complications.'],
    tabs:{
      overview:[['Gestational age','37 weeks 1 day',true],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','110/70 mmHg'],['Fetal heart rate','146 bpm'],['Presentation','Vertex',true],['Fundal height','37 cm']],
      labs:[['Hemoglobin','12.0 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Singleton; normal anatomy; placenta clear of the os',true]],
      notes:[['Midwife documentation','Home visit completed; supplies ready'],['Transfer planning','Plan reviewed'],['Patient comment','Glad to finally be full term.']]
    }
  },
  {
    id:'026', name:'Willa Harper', age:31, gravida:'G1P0000', ga:'40w4d', encounter:'Labor assessment', disposition:'home',
    rationale:'This fictional nulliparous patient has spontaneous rupture of membranes with clear fluid followed by active labor, normal temperature, a reassuring fetal heart rate, and a negative GBS culture. She remains low risk and may continue labor out of hospital with ongoing monitoring.',
    points:['Clear fluid and normal temperature after rupture of membranes.','Active labor established within hours of rupture.','Negative GBS culture and a reassuring fetal heart rate.'],
    tabs:{
      overview:[['Gestational age','40 weeks 4 days'],['Membranes','Spontaneous rupture 5 hours ago; clear fluid',true],['Contractions','Every 4 minutes, 60 seconds'],['Labor onset','Spontaneous']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Blood pressure','122/78 mmHg'],['Temperature','37.1 °C',true],['Fetal heart rate','144 bpm; no decelerations heard',true],['Cervical exam','5 cm, vertex at -1 station']],
      labs:[['GBS culture (36w)','Negative'],['Hemoglobin (36w)','12.4 g/dL'],['Blood type','B positive'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Labor progressing; vital signs monitored'],['Transfer planning','Plan reviewed'],['Patient comment','The water was clear, like the midwife said to look for.']]
    }
  },
  {
    id:'027', name:'Zoe Fitzgerald', age:33, gravida:'G3P2002', ga:'39w1d', encounter:'Prenatal planning', disposition:'home',
    rationale:'This fictional patient previously had an uncomplicated home birth and a hospital vaginal birth. The current pregnancy is uncomplicated with normal findings, so she meets the framework for continued out-of-hospital planning.',
    points:['Two prior uncomplicated term vaginal births.','Singleton vertex fetus with appropriate growth.','Normal blood pressure and labs.'],
    tabs:{
      overview:[['Gestational age','39 weeks 1 day',true],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','Two uncomplicated term vaginal births (one at home)',true],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','116/70 mmHg'],['Fetal heart rate','132 bpm'],['Presentation','Vertex',true],['Fundal height','39 cm']],
      labs:[['Hemoglobin','12.5 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Singleton; posterior placenta']],
      notes:[['Midwife documentation','Reassuring assessment'],['Transfer planning','Plan on file'],['Patient comment','We are hoping for another calm birth at home.']]
    }
  },
  {
    id:'028', name:'Bianca Russo', age:30, gravida:'G2P1001', ga:'34w3d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'Ultrasound documents a marginal placenta previa that persists into the third trimester. Placenta previa is a placental abnormality excluded under the draft framework. Refer to a higher level of care; no additional testing is ordered by the out-of-hospital provider.',
    points:['Placenta previa of any type is a placental abnormality and an exclusion criterion.','Painless bleeding is a classic warning sign of previa.','Refer to a higher level of care rather than ordering additional testing.'],
    tabs:{
      overview:[['Gestational age','34 weeks 3 days'],['Current symptoms','One episode of painless spotting last week',true],['Fetal movement','Usual pattern'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','112/68 mmHg'],['Fetal heart rate','144 bpm'],['Presentation','Vertex'],['Vaginal exam','Not performed']],
      labs:[['Ultrasound (32w)','Marginal placenta previa; placental edge reaches the internal os',true],['Hemoglobin','11.4 g/dL'],['Blood type','A positive'],['Glucose screening','Within normal range']],
      notes:[['Midwife documentation','Previa confirmed on imaging; out-of-hospital birth not appropriate'],['Plan','Refer to higher level of care'],['Patient comment','I really hoped it would move up.']]
    }
  },
  {
    id:'029', name:'Kendra Washington', age:33, gravida:'G2P1001', ga:'37w6d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'This fictional patient has chronic hypertension diagnosed before pregnancy and takes antihypertensive medication. Chronic hypertension is a chronic maternal condition excluded under the draft framework, so she should be referred to a higher level of care.',
    points:['Pre-existing chronic hypertension is an exclusion under the framework.','Antihypertensive medication confirms an ongoing chronic condition.','Hypertension raises the risk of superimposed preeclampsia, placental problems, and growth restriction.'],
    tabs:{
      overview:[['Gestational age','37 weeks 6 days'],['Fetal movement','Usual pattern'],['Current symptoms','No headache or visual changes'],['Birth preference','Home birth']],
      history:[['Obstetric history','One term vaginal birth'],['Chronic conditions','Chronic hypertension diagnosed 4 years ago',true],['Uterine surgery','None'],['Medications','Labetalol 200 mg twice daily; low-dose aspirin until 36w',true]],
      prenatal:[['Blood pressure','134/86 mmHg on medication'],['Fetal heart rate','138 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Urine protein','Negative'],['Hemoglobin','12.0 g/dL'],['Platelets','228,000/µL'],['Ultrasound (32w)','Normal growth and fluid']],
      notes:[['Prior provider note','Co-managed with internal medicine'],['Midwife documentation','Chronic condition outside out-of-hospital scope'],['Patient comment','My blood pressure has been well controlled.']]
    }
  },
  {
    id:'030', name:'Hailey Brooks', age:27, gravida:'G1P0000', ga:'37w3d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'Type 1 diabetes is a pre-existing chronic maternal medical condition excluded under the draft framework. This fictional patient requires referral to a higher level of care for obstetric and endocrine management and hospital birth.',
    points:['Pre-gestational diabetes is a chronic condition and an exclusion.','Insulin pump use confirms ongoing management needs.','Risks include fetal macrosomia, shoulder dystocia, and neonatal hypoglycemia.'],
    tabs:{
      overview:[['Gestational age','37 weeks 3 days'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Birth center']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','Type 1 diabetes since age 11',true],['Uterine surgery','None'],['Medications','Insulin pump; prenatal vitamin',true]],
      prenatal:[['Blood pressure','118/76 mmHg'],['Fetal heart rate','142 bpm'],['Presentation','Vertex'],['Fundal height','39 cm']],
      labs:[['Hemoglobin A1c','6.4%'],['Growth ultrasound (36w)','Estimated fetal weight 88th percentile',true],['Urine protein','Negative'],['Hemoglobin','12.3 g/dL']],
      notes:[['Prior provider note','Followed by endocrinology'],['Midwife documentation','Pre-existing diabetes outside out-of-hospital scope'],['Patient comment','My numbers are pretty good with the pump.']]
    }
  },
  {
    id:'031', name:'Ana Ferreira', age:29, gravida:'G3P2002', ga:'38w2d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'The fetus is in a persistent transverse lie at 38 weeks, confirmed on ultrasound. The framework requires a vertex presentation at the beginning of labor, and a transverse lie at term carries risk of cord prolapse. Referral to a higher level of care is required.',
    points:['Transverse lie at term does not meet the vertex requirement.','Labor with a transverse lie risks cord prolapse and obstructed labor.','Refer for obstetric evaluation, including possible version or planned hospital birth.'],
    tabs:{
      overview:[['Gestational age','38 weeks 2 days'],['Fetal movement','Felt across the abdomen'],['Current symptoms','No contractions or fluid leakage'],['Birth preference','Home birth']],
      history:[['Obstetric history','Two term vaginal births'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','114/70 mmHg'],['Fetal heart rate','140 bpm'],['Presentation','Fetal head palpated in the left flank',true],['Fundal height','35 cm (wide uterus)']],
      labs:[['Ultrasound (38w0d)','Transverse lie, back down; normal fluid; fundal placenta',true],['Hemoglobin','12.0 g/dL'],['GBS culture (36w)','Negative'],['Blood type','O positive']],
      notes:[['Midwife documentation','Persistent non-vertex presentation at term'],['Plan','Refer to higher level of care'],['Patient comment','The baby seems to like lying sideways.']]
    }
  },
  {
    id:'032', name:'Daniela Ortiz', age:25, gravida:'G1P0000', ga:'39w1d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'Ultrasound shows oligohydramnios with an AFI of 4 cm at term, which signals possible placental insufficiency. Abnormal placental function is excluded under the framework, so referral to a higher level of care is required.',
    points:['AFI below 5 cm indicates oligohydramnios.','Low fluid can reflect reduced placental function and raises the risk of cord compression.','Abnormal placental function falls outside the low-risk criteria.'],
    tabs:{
      overview:[['Gestational age','39 weeks 1 day'],['Fetal movement','Slightly less than usual'],['Current symptoms','No fluid leakage reported'],['Birth preference','Home birth']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','116/72 mmHg'],['Fetal heart rate','136 bpm'],['Presentation','Vertex'],['Fundal height','35 cm (lagging dates)',true]],
      labs:[['Ultrasound (39w0d)','AFI 4 cm; estimated fetal weight 22nd percentile',true],['Sterile speculum exam','No pooling; membranes intact'],['Hemoglobin','12.1 g/dL'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Low fluid on scan; referral discussed'],['Plan','Refer to higher level of care'],['Patient comment','I have been drinking a lot of water.']]
    }
  },
  {
    id:'033', name:'Simone Laurent', age:31, gravida:'G2P1001', ga:'39w6d', encounter:'Labor assessment', disposition:'refer',
    rationale:'An active genital herpes lesion at the onset of labor carries a significant risk of neonatal HSV transmission, and cesarean birth is recommended. This fictional patient requires immediate referral to a higher level of care.',
    points:['Active genital lesions or prodromal symptoms in labor call for hospital birth.','Neonatal herpes can be severe or fatal.','Prior HSV history with suppressive therapy does not remove risk when a lesion is present.'],
    tabs:{
      overview:[['Gestational age','39 weeks 6 days'],['Labor onset','Spontaneous contractions every 5 minutes'],['Membranes','Intact'],['Current symptoms','Vulvar tingling and pain since yesterday',true]],
      history:[['Obstetric history','One term vaginal birth'],['Chronic conditions','Recurrent genital HSV-2',true],['Uterine surgery','None'],['Medications','Valacyclovir suppression since 36 weeks']],
      prenatal:[['Blood pressure','118/74 mmHg'],['Temperature','37.0 °C'],['Fetal heart rate','140 bpm'],['External genital exam','Single ulcerated lesion on the right labia',true]],
      labs:[['HSV type','HSV-2 by prior culture'],['GBS culture (36w)','Negative'],['Hemoglobin','12.2 g/dL'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Active lesion identified in early labor'],['Plan','Immediate transfer to hospital'],['Patient comment','I took my medicine every day.']]
    }
  },
  {
    id:'034', name:'Erin McAllister', age:28, gravida:'G2P0101', ga:'37w2d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'The antibody screen identifies anti-D antibodies with a rising titer, indicating Rh alloimmunization. This places the fetus at risk for hemolytic disease, a pregnancy complication that requires maternal-fetal medicine management and hospital birth.',
    points:['Anti-D alloimmunization is a pregnancy complication, not routine Rh-negative care.','Rising titers increase the risk of fetal anemia and hemolytic disease.','Newborn may need specialized care immediately after birth.'],
    tabs:{
      overview:[['Gestational age','37 weeks 2 days'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One preterm birth at 35w; prophylaxis status after that birth unknown'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','112/72 mmHg'],['Fetal heart rate','150 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Blood type','A negative'],['Antibody screen','Positive: anti-D',true],['Anti-D titer','1:8 at 28w; 1:32 at 36w',true],['MCA Doppler','Followed by maternal-fetal medicine']],
      notes:[['Prior provider note','Co-managed by maternal-fetal medicine'],['Midwife documentation','Alloimmunization outside out-of-hospital scope'],['Patient comment','They said the baby may need extra care after birth.']]
    }
  },
  {
    id:'035', name:'Taylor Nguyen', age:32, gravida:'G2P1001', ga:'38w5d', encounter:'Labor assessment', disposition:'refer',
    rationale:'Vaginal bleeding with constant abdominal pain, a firm tender uterus, and fetal tachycardia is concerning for placental abruption. This is an obstetric emergency requiring immediate transfer to a higher level of care.',
    points:['Painful bleeding with uterine tenderness suggests abruption, unlike the painless bleeding of previa.','Fetal heart rate changes may signal fetal compromise.','Arrange emergency transport; do not delay for further testing.'],
    tabs:{
      overview:[['Gestational age','38 weeks 5 days'],['Current symptoms','Dark red bleeding with constant abdominal pain',true],['Contractions','Frequent, with poor relaxation between'],['Fetal movement','Decreased in the last hour']],
      history:[['Obstetric history','One term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Recent events','Minor fall onto her side yesterday']],
      prenatal:[['Blood pressure','104/64 mmHg'],['Pulse','112 bpm'],['Fetal heart rate','172 bpm',true],['Abdominal exam','Firm, tender uterus',true]],
      labs:[['Ultrasound (20w)','Fundal placenta, clear of the os'],['Hemoglobin (36w)','12.1 g/dL'],['Blood type','O positive'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Suspected abruption; emergency services called'],['Plan','Immediate transfer'],['Patient comment','The pain will not let up between contractions.']]
    }
  },
  {
    id:'036', name:'Megan O\u2019Brien', age:29, gravida:'G1P0000', ga:'40w2d', encounter:'Labor assessment', disposition:'refer',
    rationale:'Thick meconium-stained fluid at rupture of membranes, together with a fetal heart rate with recurrent decelerations, signals possible fetal compromise and increased risk of meconium aspiration. Transfer to a higher level of care is required.',
    points:['Thick meconium raises the risk of meconium aspiration syndrome.','Recurrent decelerations with meconium suggest fetal stress.','Mother and baby are no longer stable and low risk in labor.'],
    tabs:{
      overview:[['Gestational age','40 weeks 2 days'],['Membranes','Ruptured 30 minutes ago',true],['Contractions','Every 3 minutes'],['Labor onset','Spontaneous']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Blood pressure','120/76 mmHg'],['Temperature','37.2 °C'],['Fetal heart rate','Baseline 150 bpm with decelerations after several contractions',true],['Cervical exam','4 cm']],
      labs:[['Amniotic fluid','Thick, dark green meconium',true],['GBS culture (36w)','Negative'],['Hemoglobin (36w)','12.0 g/dL'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Thick meconium with concerning heart rate pattern'],['Plan','Transfer to hospital'],['Patient comment','Is the baby okay?']]
    }
  },
  {
    id:'037', name:'Rachel Stein', age:27, gravida:'G1P0000', ga:'40w0d', encounter:'Labor assessment', disposition:'refer',
    rationale:'Maternal fever of 38.4 °C in labor with fetal tachycardia and tender uterus after prolonged rupture of membranes suggests intraamniotic infection. This requires antibiotics and hospital management, so transfer to a higher level of care is indicated.',
    points:['Maternal fever in labor is a change from low-risk status.','Fetal tachycardia and uterine tenderness support intraamniotic infection.','Prolonged rupture of membranes increases infection risk.'],
    tabs:{
      overview:[['Gestational age','40 weeks 0 days'],['Membranes','Ruptured 22 hours ago',true],['Contractions','Every 4 minutes'],['Current symptoms','Chills and body aches']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Temperature','38.4 °C',true],['Pulse','108 bpm'],['Fetal heart rate','Baseline 168 bpm',true],['Abdominal exam','Uterine tenderness; foul-smelling fluid']],
      labs:[['GBS culture (36w)','Negative'],['Hemoglobin (36w)','12.2 g/dL'],['Blood type','B positive'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Suspected intraamniotic infection'],['Plan','Transfer to hospital'],['Patient comment','I feel shaky and hot.']]
    }
  },
  {
    id:'038', name:'Noor Rahman', age:31, gravida:'G2P1001', ga:'37w5d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'Systemic lupus erythematosus is an autoimmune disease listed as an exclusion under the draft framework. It is associated with preeclampsia, growth restriction, and stillbirth, so this fictional patient requires referral to a higher level of care.',
    points:['Autoimmune disease is a chronic maternal condition and an exclusion.','Hydroxychloroquine use reflects active disease management.','Lupus increases the risk of preeclampsia and placental complications.'],
    tabs:{
      overview:[['Gestational age','37 weeks 5 days'],['Fetal movement','Usual pattern'],['Current symptoms','Mild joint aches'],['Birth preference','Home birth']],
      history:[['Obstetric history','One term vaginal birth'],['Chronic conditions','Systemic lupus erythematosus',true],['Uterine surgery','None'],['Medications','Hydroxychloroquine 200 mg twice daily',true]],
      prenatal:[['Blood pressure','124/80 mmHg'],['Fetal heart rate','138 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Anti-Ro/SSA antibodies','Negative'],['Urine protein','Trace'],['Hemoglobin','11.5 g/dL'],['Platelets','182,000/µL']],
      notes:[['Prior provider note','Followed by rheumatology'],['Midwife documentation','Chronic autoimmune condition outside out-of-hospital scope'],['Patient comment','I have not had a flare in two years.']]
    }
  },
  {
    id:'039', name:'Heather Collins', age:30, gravida:'G4P0303', ga:'37w0d', encounter:'Prenatal planning', disposition:'refer',
    rationale:'This fictional patient has three prior spontaneous preterm births. Recurrent preterm birth is a complex obstetric history excluded under the draft framework, even though she has now reached 37 weeks. Referral to a higher level of care is required.',
    points:['Three prior preterm births meet the framework\u2019s definition of recurrent preterm birth.','Complex obstetric history is an exclusion regardless of current gestational age.','Read the GTPAL carefully: P0303 means zero term and three preterm births.'],
    tabs:{
      overview:[['Gestational age','37 weeks 0 days'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','Spontaneous preterm births at 33w, 34w, and 35w',true],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Weekly progesterone injections until 36w',true]],
      prenatal:[['Blood pressure','112/70 mmHg'],['Fetal heart rate','140 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Cervical length (24w)','2.4 cm'],['Hemoglobin','12.0 g/dL'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Normal; placenta clear of the os']],
      notes:[['Prior provider note','Followed by maternal-fetal medicine'],['Midwife documentation','Complex obstetric history'],['Patient comment','This is the furthest I have ever made it.']]
    }
  },
  {
    id:'040', name:'Camila Reyes', age:28, gravida:'G1P0000', ga:'38w3d', encounter:'Labor assessment', disposition:'refer',
    rationale:'In active labor, the fetal heart rate shows a prolonged deceleration to 90 bpm lasting more than three minutes that does not resolve with position changes. Mother and baby are no longer stable and low risk, so immediate transfer to a higher level of care is required.',
    points:['A prolonged deceleration that does not resolve with intrauterine resuscitation is an emergency.','The framework requires mother and baby to remain stable throughout labor.','Begin intrauterine resuscitation measures and arrange emergency transport.'],
    tabs:{
      overview:[['Gestational age','38 weeks 3 days'],['Labor onset','Spontaneous'],['Contractions','Every 2–3 minutes'],['Membranes','Ruptured 2 hours ago; clear fluid']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Prenatal course','Uncomplicated']],
      prenatal:[['Blood pressure','124/80 mmHg'],['Temperature','37.0 °C'],['Fetal heart rate','Prolonged deceleration to 90 bpm for over 3 minutes',true],['Response to position change','No recovery after left and right lateral and hands-and-knees',true]],
      labs:[['GBS culture (36w)','Negative'],['Hemoglobin (36w)','12.4 g/dL'],['Blood type','O positive'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Persistent fetal heart rate abnormality'],['Plan','Emergency transport activated'],['Patient comment','What is happening?']]
    }
  },
  {
    id:'041', name:'Lauren Pierce', age:29, gravida:'G2P1001', ga:'38w2d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'A single blood pressure reading of 142/92 mmHg without symptoms does not establish a diagnosis. Repeat readings at least four hours apart and preeclampsia labs are needed before a birth-setting decision.',
    finalRationale:'Repeat blood pressures are normal and preeclampsia labs are within normal limits. One isolated elevated reading does not meet diagnostic criteria for gestational hypertension, so continued out-of-hospital planning with close blood pressure monitoring is appropriate.',
    points:['A diagnosis of gestational hypertension requires two elevated readings at least four hours apart.','Assess for symptoms and order preeclampsia labs when a reading is elevated.','Continue close monitoring even when follow-up readings are normal.'],
    tabs:{
      overview:[['Gestational age','38 weeks 2 days'],['Fetal movement','Usual pattern'],['Current symptoms','No headache, visual changes, or epigastric pain'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','142/92 mmHg (single reading after rushing in)',true],['Prior blood pressures','108–118/66–74 throughout pregnancy'],['Fetal heart rate','140 bpm'],['Presentation','Vertex']],
      labs:[['Urine dipstick','Negative protein'],['Preeclampsia labs','Not yet drawn',true],['Hemoglobin','12.0 g/dL'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Repeat BP and labs requested'],['Plan','Return in 4 hours for repeat BP'],['Patient comment','I was late and ran from the parking lot.']]
    },
    followup:[['Repeat BP (4 hours later)','118/76 mmHg',true],['Repeat BP (next day)','116/72 mmHg',true],['Preeclampsia labs','Platelets, creatinine, and liver enzymes normal; protein/creatinine ratio 0.1',true],['Symptoms','None reported']]
  },
  {
    id:'042', name:'Monica Diaz', age:30, gravida:'G1P0000', ga:'37w6d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'refer',
    rationale:'A new blood pressure of 144/94 mmHg at term in a previously normotensive patient needs confirmation with a repeat reading at least four hours later and preeclampsia labs before a birth-setting decision.',
    finalRationale:'Repeat readings remain at or above 140/90 mmHg, confirming new-onset hypertension in pregnancy. A pregnancy-specific hypertensive complication requires referral to a higher level of care.',
    points:['Two readings of 140/90 mmHg or higher at least four hours apart confirm gestational hypertension.','Hypertensive disorders of pregnancy are excluded under the framework.','Normal labs do not change the need for hospital-based care.'],
    tabs:{
      overview:[['Gestational age','37 weeks 6 days'],['Fetal movement','Usual pattern'],['Current symptoms','Mild ankle swelling'],['Birth preference','Home birth']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','144/94 mmHg',true],['Prior blood pressures','110–120/70–78 until this visit'],['Fetal heart rate','138 bpm'],['Presentation','Vertex']],
      labs:[['Urine dipstick','Trace protein'],['Preeclampsia labs','Pending',true],['Hemoglobin','12.1 g/dL'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Repeat BP and labs requested'],['Plan','Recheck in 4 hours'],['Patient comment','I feel fine.']]
    },
    followup:[['Repeat BP (4 hours later)','146/96 mmHg',true],['Repeat BP (same evening)','142/92 mmHg',true],['Preeclampsia labs','Normal platelets, creatinine, and liver enzymes; protein/creatinine ratio 0.2'],['Assessment','New-onset gestational hypertension',true]]
  },
  {
    id:'043', name:'Brooke Sullivan', age:24, gravida:'G2P1001', ga:'36w3d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'Hemoglobin of 9.6 g/dL at 36 weeks indicates anemia, which increases the risk and consequences of postpartum hemorrhage. The cause and response to treatment need to be assessed before a birth-setting decision.',
    finalRationale:'Iron studies confirm iron-deficiency anemia, and hemoglobin has improved to 11.0 g/dL with treatment. With the anemia corrected and no other risk factors, continued out-of-hospital planning is appropriate.',
    points:['Anemia late in pregnancy needs evaluation and treatment before birth.','Iron studies help identify the cause.','Recheck hemoglobin to confirm a response to treatment.'],
    tabs:{
      overview:[['Gestational age','36 weeks 3 days'],['Fetal movement','Usual pattern'],['Current symptoms','Fatigue and mild shortness of breath on stairs',true],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin; stopped iron due to nausea']],
      prenatal:[['Blood pressure','108/64 mmHg'],['Pulse','92 bpm'],['Fetal heart rate','144 bpm'],['Presentation','Vertex']],
      labs:[['Hemoglobin','9.6 g/dL',true],['MCV','74 fL (low)'],['Ferritin','Not yet drawn',true],['GBS culture','Scheduled']],
      notes:[['Midwife documentation','Anemia workup ordered; iron options discussed'],['Plan','Recheck in 2–3 weeks'],['Patient comment','The iron pills made me sick.']]
    },
    followup:[['Ferritin','8 ng/mL (iron deficiency)',true],['Treatment','Gentler iron formulation started; tolerating well'],['Repeat hemoglobin (38w2d)','11.0 g/dL',true],['GBS culture (36w5d)','Negative']]
  },
  {
    id:'044', name:'Tessa Hammond', age:28, gravida:'G1P0000', ga:'41w3d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'At 41 weeks 3 days this fictional patient is post-dates. Fetal well-being testing has not been documented, so further assessment is needed before continuing out-of-hospital planning.',
    finalRationale:'The nonstress test is reactive and amniotic fluid is normal. Under the draft framework she remains eligible within the 37–43 week window, with continued surveillance and a clear plan if labor does not begin.',
    points:['Post-dates pregnancy calls for fetal well-being testing.','The framework allows birth up to 43 weeks with ongoing assessment.','Document a plan for repeat testing and timing of referral.'],
    tabs:{
      overview:[['Gestational age','41 weeks 3 days',true],['Fetal movement','Normal kick counts'],['Current symptoms','Irregular contractions'],['Birth preference','Home birth']],
      history:[['Obstetric history','Nulliparous'],['Chronic conditions','None'],['Uterine surgery','None'],['Dating','Confirmed by first-trimester ultrasound']],
      prenatal:[['Blood pressure','116/72 mmHg'],['Fetal heart rate','136 bpm'],['Presentation','Vertex'],['Fundal height','40 cm']],
      labs:[['Nonstress test','Not yet performed',true],['Amniotic fluid assessment','Not yet performed',true],['GBS culture (36w)','Negative'],['Hemoglobin','12.2 g/dL']],
      notes:[['Midwife documentation','Post-dates testing ordered'],['Plan','NST and fluid check today'],['Patient comment','I want to give my body every chance.']]
    },
    followup:[['Nonstress test','Reactive',true],['Amniotic fluid','Deepest vertical pocket 4.2 cm (normal)',true],['Plan','Repeat testing in 3 days if undelivered'],['Consultation','No new concerns identified']]
  },
  {
    id:'045', name:'Natalie Price', age:30, gravida:'G2P1001', ga:'37w2d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'The 1-hour glucose challenge test result of 148 mg/dL is above the screening threshold, but a screening test does not diagnose gestational diabetes. A diagnostic 3-hour glucose tolerance test is needed.',
    finalRationale:'The 3-hour glucose tolerance test is normal at all four values, ruling out gestational diabetes. With no other risks, continued out-of-hospital planning is appropriate.',
    points:['An abnormal 1-hour screen requires a diagnostic test, not an automatic diagnosis.','The 3-hour test is diagnostic when two or more values are abnormal.','A normal diagnostic test supports continued low-risk care.'],
    tabs:{
      overview:[['Gestational age','37 weeks 2 days'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One term vaginal birth, 7 lb 10 oz'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','114/70 mmHg'],['Fetal heart rate','142 bpm'],['Presentation','Vertex'],['Fundal height','37 cm']],
      labs:[['1-hour glucose challenge (delayed screen)','148 mg/dL (above threshold)',true],['3-hour glucose tolerance test','Not yet done',true],['Hemoglobin','12.1 g/dL'],['GBS culture (36w)','Negative']],
      notes:[['Midwife documentation','Screening was delayed after transfer of care'],['Plan','3-hour GTT ordered'],['Patient comment','I had a big breakfast before the test.']]
    },
    followup:[['3-hour GTT fasting','82 mg/dL (normal)',true],['1-hour value','168 mg/dL (normal)'],['2-hour value','142 mg/dL (normal)'],['3-hour value','110 mg/dL (normal)',true]]
  },
  {
    id:'046', name:'Gemma Walsh', age:27, gravida:'G2P1001', ga:'36w5d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'Leopold maneuvers suggest a possible breech presentation at 36 weeks. Presentation needs to be confirmed with ultrasound before a birth-setting decision.',
    finalRationale:'Ultrasound confirms a cephalic presentation with normal fluid and placental location. The suspected breech was not confirmed, so continued out-of-hospital planning is appropriate, with presentation rechecked at the start of labor.',
    points:['Palpation findings can be uncertain; confirm presentation with ultrasound.','The framework requires a vertex presentation at the start of labor.','Recheck presentation during labor assessment.'],
    tabs:{
      overview:[['Gestational age','36 weeks 5 days'],['Fetal movement','Kicks felt low at times'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','112/68 mmHg'],['Fetal heart rate','140 bpm, heard near the umbilicus'],['Presentation','Possible breech; firm round part felt at fundus is uncertain',true],['Fundal height','36 cm']],
      labs:[['Presentation ultrasound','Ordered',true],['Hemoglobin','12.0 g/dL'],['GBS culture','Collected today'],['Ultrasound (20w)','Normal; fundal placenta']],
      notes:[['Midwife documentation','Presentation uncertain on exam'],['Plan','Bedside ultrasound to confirm presentation'],['Patient comment','I feel kicks down low sometimes.']]
    },
    followup:[['Ultrasound','Cephalic presentation, normal fluid, fundal placenta',true],['GBS culture','Negative'],['Plan','Confirm presentation at labor onset',true],['Consultation','No new concerns identified']]
  },
  {
    id:'047', name:'Alyssa Moreno', age:31, gravida:'G2P1001', ga:'38w4d', encounter:'Prenatal assessment', disposition:'further', finalDisposition:'refer',
    rationale:'Decreased fetal movement for 24 hours at term requires prompt fetal well-being testing before any birth-setting decision.',
    finalRationale:'The nonstress test is nonreactive and the biophysical profile is 4/10 with low fluid, indicating possible fetal compromise. Immediate referral to a higher level of care is required.',
    points:['Decreased fetal movement requires same-day fetal assessment.','A nonreactive NST with an abnormal BPP indicates possible fetal compromise.','Abnormal testing requires urgent referral.'],
    tabs:{
      overview:[['Gestational age','38 weeks 4 days'],['Fetal movement','Decreased for 24 hours',true],['Current symptoms','No bleeding, contractions, or fluid leakage'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Uterine surgery','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','118/74 mmHg'],['Fetal heart rate','132 bpm by Doppler'],['Presentation','Vertex'],['Fundal height','36 cm']],
      labs:[['Nonstress test','Ordered for today',true],['Hemoglobin','12.0 g/dL'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Normal']],
      notes:[['Midwife documentation','Same-day fetal testing arranged'],['Plan','NST and ultrasound today'],['Patient comment','She usually kicks a lot after dinner, but not last night.']]
    },
    followup:[['Nonstress test','Nonreactive after 40 minutes',true],['Biophysical profile','4/10; deepest pocket 1.8 cm',true],['Assessment','Possible fetal compromise'],['Plan','Immediate transfer for obstetric evaluation',true]]
  },
  {
    id:'048', name:'Courtney Ellis', age:32, gravida:'G2P0101', ga:'37w1d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'refer',
    rationale:'This fictional patient had a prior cesarean, but the uterine incision type is unknown. Because the framework excludes a vertical uterine incision, the operative report is needed before a birth-setting decision.',
    finalRationale:'The operative report documents a low vertical uterine incision. A vertical uterine incision is a complex obstetric history excluded under the framework because it carries a higher risk of uterine rupture. Referral to a higher level of care is required.',
    points:['The skin incision does not tell you the uterine incision type.','Obtain the operative report for any prior cesarean.','A vertical uterine incision is an exclusion under the framework.'],
    tabs:{
      overview:[['Gestational age','37 weeks 1 day'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth after cesarean']],
      history:[['Obstetric history','One cesarean at 30 weeks for fetal distress',true],['Uterine incision','Unknown; skin incision is low transverse',true],['Chronic conditions','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','114/72 mmHg'],['Fetal heart rate','140 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Ultrasound (20w)','Posterior fundal placenta, clear of the prior scar'],['Hemoglobin','12.1 g/dL'],['GBS culture (36w)','Negative'],['Operative report','Requested',true]],
      notes:[['Midwife documentation','Prior surgical records requested'],['Plan','Review operative report'],['Patient comment','They told me the scar on my skin is a bikini cut.']]
    },
    followup:[['Operative report','Low vertical uterine incision documented',true],['Reason','Poorly formed lower uterine segment at 30 weeks'],['Assessment','Vertical uterine incision; increased uterine rupture risk',true],['Plan','Refer to higher level of care']]
  },
  {
    id:'049', name:'Sierra Black', age:29, gravida:'G2P1001', ga:'38w1d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'The antibody screen is positive, but the specific antibody and its clinical significance are not yet known. Antibody identification is needed before a birth-setting decision.',
    finalRationale:'The antibody is identified as anti-Lewis(a), which is typically IgM, does not cross the placenta, and is not associated with hemolytic disease of the fetus and newborn. With no other risk factors, continued out-of-hospital planning is appropriate.',
    points:['A positive antibody screen needs antibody identification.','Not all red cell antibodies cause hemolytic disease of the fetus and newborn.','Lewis antibodies are generally not clinically significant in pregnancy.'],
    tabs:{
      overview:[['Gestational age','38 weeks 1 day'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One uncomplicated term vaginal birth'],['Chronic conditions','None'],['Transfusion history','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','116/70 mmHg'],['Fetal heart rate','138 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Blood type','O positive'],['Antibody screen','Positive',true],['Antibody identification','Pending',true],['Hemoglobin','12.3 g/dL']],
      notes:[['Midwife documentation','Antibody identification requested'],['Plan','Review results before finalizing birth setting'],['Patient comment','No one mentioned this with my first baby.']]
    },
    followup:[['Antibody identification','Anti-Lewis(a)',true],['Clinical significance','Typically IgM; not associated with hemolytic disease of the fetus and newborn',true],['Consultation','No additional fetal monitoring recommended'],['Plan','Notify the hospital blood bank if transfusion is ever needed']]
  },
  {
    id:'050', name:'Esther Kaplan', age:33, gravida:'G3P1102', ga:'38w3d', encounter:'Prenatal planning', disposition:'further', finalDisposition:'home',
    rationale:'This fictional patient reports one prior preterm birth, but the cause and circumstances are not documented. Records are needed to determine whether her history is complex under the framework.',
    finalRationale:'Records show a single preterm birth at 35 weeks after preterm rupture of membranes, followed by an uncomplicated term birth. One prior preterm birth is not recurrent preterm birth, and she is now at term with a normal pregnancy, so continued out-of-hospital planning is appropriate.',
    points:['A single prior preterm birth is not recurrent preterm birth.','Obtain records to understand the cause of prior obstetric events.','A later uncomplicated term birth is reassuring.'],
    tabs:{
      overview:[['Gestational age','38 weeks 3 days'],['Fetal movement','Usual pattern'],['Current symptoms','None concerning'],['Birth preference','Home birth']],
      history:[['Obstetric history','One preterm birth and one term vaginal birth',true],['Preterm birth details','Not in chart',true],['Chronic conditions','None'],['Medications','Prenatal vitamin']],
      prenatal:[['Blood pressure','112/70 mmHg'],['Fetal heart rate','136 bpm'],['Presentation','Vertex'],['Growth','Appropriate for dates']],
      labs:[['Hemoglobin','12.4 g/dL'],['Glucose screening','Within normal range'],['GBS culture (36w)','Negative'],['Ultrasound (20w)','Normal; placenta clear of the os']],
      notes:[['Midwife documentation','Prior delivery records requested'],['Plan','Review records'],['Patient comment','My first came a few weeks early after my water broke.']]
    },
    followup:[['Prior records','Preterm birth at 35w after preterm rupture of membranes',true],['Subsequent birth','Uncomplicated term vaginal birth at 39w',true],['Assessment','Single prior preterm birth; not recurrent'],['Current pregnancy','Term; no complications identified']]
  }
];

const CHART_FRAMEWORK = {
  title: 'Chart Call Clinical Framework for Out of Hospital Birth',
  criteria: [
    'Low risk pregnancy as defined by ACNM',
    'Birth between 37 and 43 completed weeks of pregnancy (must deliver before 43 weeks and 6 days.',
    'Labor must occur spontaneously before 43 weeks and 6 days.',
    'Baby must be vertex at the beginning of labor.',
    'Mother and baby must remain stable and low risk throughout labor.'
  ],
  lowRisk: [
    'No chronic maternal medical conditions such as: hypertension, thyroid disease, diabetes, kidney disease, or autoimmune disease.',
    'No complex obstetric history (e.g., recurrent preterm birth, cesarean section with vertical uterine incision, or recurrent miscarriage)',
    'Singleton gestation',
    'Normal fetal growth and placental function on routine assessment.',
    'Maternal age within typical low-risk range (18-35 in most cases).',
    'No current pregnancy-specific complications such as pre-eclampsia, gestational diabetes, or placental abnormalities (acreta, percreta, previa, etc).'
  ]
};
