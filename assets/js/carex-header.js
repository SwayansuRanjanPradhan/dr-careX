/**
 * Metropolis Header & Search Modal Integration for DR CAREX DIAGNOSTICS
 * Features:
 * - Announcement dismiss
 * - Location selector
 * - Full Interactive Metropolis-Style Search Modal with Relatable Tests & Packages
 * - Real-time filtering, Tab switching (Tests / Packages), Quick Category Chips
 * - Cart drawer toggle & state
 * - Mobile drawer toggle
 * - Sticky header on scroll
 */
(function() {
  'use strict';

  var CAREX_CATALOG = {"tests": [{"id": "cust-test-11", "title": "Fever Profile Comprehensive (Malaria, Dengue, Typhoid, CBC, Urine)", "cat": "fever popular all", "inc": "6 Critical Tests for Acute Fever", "tat": "Reports in 4-6 Hours", "price": 1250, "mrp": 2400, "disc": "48% OFF", "fast": "Fasting: Not Required", "tags": ["fever popular all", "urine", "esr", "blood", "hemoglobin", "cbc", "microscopy", "routine", "fever profile comprehensive (malaria, dengue, typhoid, cbc, urine)", "platelet"]}, {"id": "cust-test-10", "title": "Vitamin B12 (Cyanocobalamin)", "cat": "vitamin popular all", "inc": "1 Parameter (Serum Vitamin B12)", "tat": "Reports in 8-12 Hours", "price": 750, "mrp": 1400, "disc": "46% OFF", "fast": "Fasting: Not Required", "tags": ["vitamin b12", "vitamin d", "vitamin b12 (cyanocobalamin)", "vitamin", "vitamin popular all", "b12", "vit d"]}, {"id": "cust-test-9", "title": "Vitamin D (25-Hydroxy)", "cat": "vitamin popular all", "inc": "1 Parameter (25-OH Vitamin D3)", "tat": "Reports in 8-12 Hours", "price": 850, "mrp": 1600, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["vitamin b12", "vitamin d", "vitamin d (25-hydroxy)", "vitamin", "vitamin popular all", "b12", "vit d"]}, {"id": "cust-test-8", "title": "Kidney Function Test (KFT / RFT)", "cat": "kidney popular all", "inc": "10 Parameters (Creatinine, Urea, Uric Acid, BUN, Electrolytes)", "tat": "Reports in 6-8 Hours", "price": 650, "mrp": 1150, "disc": "43% OFF", "fast": "Fasting: Not Required", "tags": ["kft", "kidney", "rft", "creatinine", "kidney function test (kft / rft)", "uric acid", "urea", "kidney popular all"]}, {"id": "cust-test-7", "title": "Liver Function Test (LFT)", "cat": "liver popular all", "inc": "12 Parameters (Bilirubin, SGOT, SGPT, ALP, Protein)", "tat": "Reports in 6-8 Hours", "price": 650, "mrp": 1150, "disc": "43% OFF", "fast": "Fasting: Not Required", "tags": ["bilirubin", "liver", "lft", "liver function test (lft)", "sgot", "liver popular all", "sgpt"]}, {"id": "cust-test-6", "title": "Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)", "cat": "heart popular all", "inc": "8 Vital Heart Parameters", "tat": "Reports in 6-8 Hours", "price": 600, "mrp": 1050, "disc": "43% OFF", "fast": "Fasting: 10-12 hrs Required", "tags": ["cardiac", "lipid profile (cholesterol, hdl, ldl, triglycerides)", "heart popular all", "triglycerides", "cholesterol", "heart", "lipid"]}, {"id": "cust-test-5", "title": "Thyroid Profile Total (T3, T4, TSH)", "cat": "thyroid popular all", "inc": "3 Parameters (T3, T4, Ultrasensitive TSH)", "tat": "Reports in 6 Hours", "price": 450, "mrp": 800, "disc": "44% OFF", "fast": "Fasting: Morning Sample Preferred", "tags": ["thyroid popular all", "t3", "t4", "thyroid", "thyroid profile total (t3, t4, tsh)", "tsh"]}, {"id": "cust-test-4", "title": "Complete Blood Count (CBC) with ESR", "cat": "cbc popular all", "inc": "24 Parameters Included", "tat": "Reports in 6 Hours", "price": 350, "mrp": 550, "disc": "36% OFF", "fast": "Fasting: Not Required", "tags": ["cbc popular all", "esr", "blood", "hemoglobin", "complete blood count (cbc) with esr", "cbc", "platelet"]}, {"id": "cust-test-3", "title": "careX Medico Genix**", "cat": "genetics popular all", "inc": "Comprehensive Pharmacogenomic Screening", "tat": "Reports after 24 hours", "price": 8500, "mrp": 14000, "disc": "39% OFF", "fast": "Fasting: Not Required", "tags": ["carex medico genix**", "genetics popular all"]}, {"id": "cust-test-2", "title": "careX Personalised Diet (Diet + Consult)", "cat": "wellness popular all", "inc": "Diet Consultation + Metabolic Analysis", "tat": "Reports next day : 5:00 pm", "price": 2500, "mrp": 4000, "disc": "38% OFF", "fast": "Fasting: Not Required", "tags": ["wellness popular all", "carex personalised diet (diet + consult)", "consult", "diet", "nutrition"]}, {"id": "cust-test-1", "title": "careX Cardio Genix**", "cat": "heart popular all", "inc": "Cardio Genetic Risk + Biomarkers", "tat": "Reports after 24 hours", "price": 9500, "mrp": 15000, "disc": "37% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["carex cardio genix**", "heart popular all"]}, {"id": "test-1", "title": "HbA1c- Glycated Haemoglobin, EDTA Blood", "cat": "diabetes all", "inc": "2 Test", "tat": "Reports After 4 Hrs", "price": 640, "mrp": 1100, "disc": "42% OFF", "fast": "Fasting: Not Required", "tags": ["esr", "blood", "hemoglobin", "cbc", "glucose", "diabetes", "diabetes all", "sugar", "hba1c- glycated haemoglobin, edta blood", "hba1c", "platelet"]}, {"id": "test-2", "title": "Glucose Fasting, Fluoride Plasma", "cat": "diabetes all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 90, "mrp": 180, "disc": "50% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["glucose fasting, fluoride plasma", "glucose", "diabetes", "diabetes all", "sugar", "hba1c"]}, {"id": "test-3", "title": "Glucose Post Prandial, Fluoride Plasma", "cat": "diabetes all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 90, "mrp": 180, "disc": "50% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["glucose post prandial, fluoride plasma", "glucose", "diabetes", "diabetes all", "sugar", "hba1c"]}, {"id": "test-4", "title": "Glucose Random, Fluoride Plasma", "cat": "diabetes all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 100, "mrp": 190, "disc": "47% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["glucose random, fluoride plasma", "glucose", "diabetes", "diabetes all", "sugar", "hba1c"]}, {"id": "test-5", "title": "C-Peptide - Fasting, Serum", "cat": "diabetes all", "inc": "1 Test", "tat": "Reports After 6 Hrs", "price": 850, "mrp": 1400, "disc": "39% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["diabetes all", "c-peptide - fasting, serum"]}, {"id": "test-6", "title": "Insulin Antibody, Serum", "cat": "diabetes all", "inc": "1 Test", "tat": "Reports Next Day 05:00 Pm", "price": 1200, "mrp": 2000, "disc": "40% OFF", "fast": "Fasting: Not Required", "tags": ["diabetes all", "insulin antibody, serum"]}, {"id": "test-7", "title": "MODY (Maturity-Onset Diabetes of the Young) Gene...", "cat": "diabetes all", "inc": "20 Test", "tat": "Reports 20th Day : 6:00pm", "price": 7500, "mrp": 12000, "disc": "38% OFF", "fast": "Fasting: Not Required", "tags": ["mody (maturity-onset diabetes of the young) gene...", "glucose", "diabetes", "diabetes all", "sugar", "hba1c"]}, {"id": "test-8", "title": "Diabetes Gold Care Comprehensive Package", "cat": "diabetes packages all", "inc": "28 Test", "tat": "Reports After 24 Hrs", "price": 1999, "mrp": 3999, "disc": "50% OFF", "fast": "Fasting: Not Required", "tags": ["diabetes packages all", "glucose", "diabetes", "diabetes gold care comprehensive package", "sugar", "hba1c"]}, {"id": "test-9", "title": "Lipid Profile (Cholesterol, HDL, LDL), Serum", "cat": "hypertension all", "inc": "8 Test", "tat": "Reports After 6 Hrs", "price": 499, "mrp": 950, "disc": "47% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["cardiac", "triglycerides", "cholesterol", "lipid profile (cholesterol, hdl, ldl), serum", "hypertension all", "heart", "lipid"]}, {"id": "test-10", "title": "hs-CRP (High Sensitivity Cardiac CRP), Serum", "cat": "hypertension all", "inc": "1 Test", "tat": "Reports After 6 Hrs", "price": 550, "mrp": 900, "disc": "39% OFF", "fast": "Fasting: Not Required", "tags": ["cardiac", "triglycerides", "cholesterol", "hypertension all", "heart", "lipid", "hs-crp (high sensitivity cardiac crp), serum"]}, {"id": "test-11", "title": "Serum Electrolytes (Sodium, Potassium, Chloride)", "cat": "hypertension kidney all", "inc": "3 Test", "tat": "Reports After 4 Hrs", "price": 399, "mrp": 750, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["hypertension kidney all", "serum electrolytes (sodium, potassium, chloride)"]}, {"id": "test-12", "title": "D-Dimer Quantitative, Citrated Plasma", "cat": "hypertension all", "inc": "1 Test", "tat": "Reports After 6 Hrs", "price": 999, "mrp": 1800, "disc": "45% OFF", "fast": "Fasting: Not Required", "tags": ["d-dimer quantitative, citrated plasma", "hypertension all"]}, {"id": "test-13", "title": "Complete Blood Count (CBC) with ESR, EDTA Blood", "cat": "anemia fever all", "inc": "26 Test", "tat": "Reports After 4 Hrs", "price": 299, "mrp": 600, "disc": "50% OFF", "fast": "Fasting: Not Required", "tags": ["complete blood count (cbc) with esr, edta blood", "anemia fever all", "esr", "blood", "hemoglobin", "cbc", "platelet"]}, {"id": "test-14", "title": "Iron Deficiency Profile (Iron, TIBC, %Sat), Serum", "cat": "anemia women all", "inc": "4 Test", "tat": "Reports After 12 Hrs", "price": 699, "mrp": 1200, "disc": "42% OFF", "fast": "Fasting: Not Required", "tags": ["anemia women all", "iron deficiency profile (iron, tibc, %sat), serum"]}, {"id": "test-15", "title": "Serum Ferritin (Iron Storage Level), Serum", "cat": "anemia women all", "inc": "1 Test", "tat": "Reports After 12 Hrs", "price": 599, "mrp": 1000, "disc": "40% OFF", "fast": "Fasting: Not Required", "tags": ["anemia women all", "serum ferritin (iron storage level), serum"]}, {"id": "test-16", "title": "Fasting Insulin with HOMA-IR (Resistance), Serum", "cat": "obesity diabetes all", "inc": "2 Test", "tat": "Reports After 12 Hrs", "price": 650, "mrp": 1100, "disc": "41% OFF", "fast": "Fasting: 10-12 hrs", "tags": ["fasting insulin with homa-ir (resistance), serum", "obesity diabetes all"]}, {"id": "test-17", "title": "Obesity & Metabolic Risk Comprehensive Profile", "cat": "obesity packages all", "inc": "15 Test", "tat": "Reports After 24 Hrs", "price": 1499, "mrp": 2999, "disc": "50% OFF", "fast": "Fasting: Not Required", "tags": ["obesity packages all", "obesity & metabolic risk comprehensive profile"]}, {"id": "test-18", "title": "Total IgE (Allergy Screening Quantitative), Serum", "cat": "allergy all", "inc": "1 Test", "tat": "Reports After 12 Hrs", "price": 650, "mrp": 1100, "disc": "41% OFF", "fast": "Fasting: Not Required", "tags": ["total ige (allergy screening quantitative), serum", "allergy all"]}, {"id": "test-19", "title": "Absolute Eosinophil Count (AEC), EDTA Blood", "cat": "allergy all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 150, "mrp": 250, "disc": "40% OFF", "fast": "Fasting: Not Required", "tags": ["esr", "absolute eosinophil count (aec), edta blood", "blood", "hemoglobin", "allergy all", "cbc", "platelet"]}, {"id": "test-20", "title": "Dengue NS1 Antigen & IgM/IgG Antibodies, Serum", "cat": "fever all", "inc": "3 Test", "tat": "Reports After 4 Hrs", "price": 799, "mrp": 1500, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["dengue ns1 antigen & igm/igg antibodies, serum", "fever all"]}, {"id": "test-21", "title": "Widal Test (Typhoid Fever Serology), Serum", "cat": "fever all", "inc": "4 Test", "tat": "Reports After 4 Hrs", "price": 250, "mrp": 400, "disc": "38% OFF", "fast": "Fasting: Not Required", "tags": ["fever all", "widal test (typhoid fever serology), serum"]}, {"id": "test-22", "title": "Vitamin D3 (25-Hydroxy Cholecalciferol), Serum", "cat": "vitamins all", "inc": "1 Test", "tat": "Reports After 12 Hrs", "price": 799, "mrp": 1500, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["vitamins all", "vitamin b12", "vitamin d", "vitamin d3 (25-hydroxy cholecalciferol), serum", "vitamin", "b12", "vit d"]}, {"id": "test-23", "title": "Vitamin B12 (Active Cyanocobalamin), Serum", "cat": "vitamins all", "inc": "1 Test", "tat": "Reports After 12 Hrs", "price": 499, "mrp": 950, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["vitamins all", "vitamin b12", "vitamin d", "vitamin", "b12", "vitamin b12 (active cyanocobalamin), serum", "vit d"]}, {"id": "test-24", "title": "Thyroid Profile Total (T3, T4, TSH), Serum", "cat": "thyroid all", "inc": "3 Test", "tat": "Reports After 6 Hrs", "price": 399, "mrp": 750, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["thyroid profile total (t3, t4, tsh), serum", "t3", "t4", "thyroid", "thyroid all", "tsh"]}, {"id": "test-25", "title": "TSH (Thyroid Stimulating Hormone Ultra-Sensitive)", "cat": "thyroid all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 249, "mrp": 450, "disc": "45% OFF", "fast": "Fasting: Not Required", "tags": ["t3", "t4", "thyroid", "thyroid all", "tsh", "tsh (thyroid stimulating hormone ultra-sensitive)"]}, {"id": "test-26", "title": "Liver Function Test (LFT with Enzymes), Serum", "cat": "liver all", "inc": "11 Test", "tat": "Reports After 6 Hrs", "price": 499, "mrp": 950, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["bilirubin", "liver function test (lft with enzymes), serum", "liver", "lft", "liver all", "sgot", "sgpt"]}, {"id": "test-27", "title": "Kidney Function Test (KFT with Electrolytes), Serum", "cat": "kidney all", "inc": "10 Test", "tat": "Reports After 6 Hrs", "price": 499, "mrp": 950, "disc": "47% OFF", "fast": "Fasting: Not Required", "tags": ["kft", "kidney all", "kidney", "rft", "creatinine", "kidney function test (kft with electrolytes), serum", "urea", "uric acid"]}, {"id": "test-28", "title": "Serum Creatinine with eGFR, Serum", "cat": "kidney all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 180, "mrp": 300, "disc": "40% OFF", "fast": "Fasting: Not Required", "tags": ["kft", "kidney all", "serum creatinine with egfr, serum", "kidney", "rft", "creatinine", "uric acid", "urea"]}, {"id": "test-29", "title": "Beta HCG (Total Quantitative Pregnancy Test), Serum", "cat": "women all", "inc": "1 Test", "tat": "Reports After 4 Hrs", "price": 650, "mrp": 1100, "disc": "41% OFF", "fast": "Fasting: Not Required", "tags": ["beta hcg (total quantitative pregnancy test), serum", "women all"]}, {"id": "test-30", "title": "Super careX Full Body Health Package", "cat": "packages all", "inc": "105 Test", "tat": "Reports After 48 Hrs", "price": 2499, "mrp": 5500, "disc": "55% OFF", "fast": "Fasting: Not Required", "tags": ["super carex full body health package", "packages all"]}, {"id": "test-31", "title": "Senior Citizen Comprehensive Health Package", "cat": "packages all", "inc": "78 Test", "tat": "Reports After 48 Hrs", "price": 2999, "mrp": 6000, "disc": "50% OFF", "fast": "Fasting: Not Required", "tags": ["senior citizen comprehensive health package", "packages all"]}, {"id": "test-32", "title": "Basic Health Care Preventive Annual Package", "cat": "packages all", "inc": "45 Test", "tat": "Reports After 24 Hrs", "price": 1499, "mrp": 2999, "disc": "50% OFF", "fast": "Fasting: Not Required", "tags": ["basic health care preventive annual package", "packages all"]}], "packages": [{"id": "pkg-1", "title": "careX Active (Male) + Tru Diet", "gender": "male", "params": "100 Parameters", "tat": "24hrs", "price": "7499", "mrp": "20255", "disc": "65% off", "desc": "Comprehensive health assessment package for male, including 100 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-2", "title": "careX Active (Female) + Tru Diet", "gender": "female", "params": "101 Parameters", "tat": "24hrs", "price": "7499", "mrp": "20485", "disc": "65% off", "desc": "Comprehensive health assessment package for female, including 101 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-3", "title": "careX Proactive (Female) + Tru Diet", "gender": "female", "params": "104 Parameters", "tat": "24hrs", "price": "8499", "mrp": "23935", "disc": "66% off", "desc": "Comprehensive health assessment package for female, including 104 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-4", "title": "careX Proactive (Male) + Tru Diet", "gender": "male", "params": "104 Parameters", "tat": "24hrs", "price": "8499", "mrp": "24355", "disc": "66% off", "desc": "Comprehensive health assessment package for male, including 104 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-5", "title": "careX Expert (Male) + Tru Diet", "gender": "male", "params": "107 Parameters", "tat": "24hrs", "price": "9499", "mrp": "27795", "disc": "67% off", "desc": "Comprehensive health assessment package for male, including 107 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "expert", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-6", "title": "careX Expert (Female) + Tru Diet", "gender": "female", "params": "108 Parameters", "tat": "24hrs", "price": "9499", "mrp": "28950", "disc": "68% off", "desc": "Comprehensive health assessment package for female, including 108 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "expert", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-7", "title": "careX Elite (M) + Tru Diet", "gender": "male", "params": "112 Parameters", "tat": "24hrs", "price": "10999", "mrp": "33525", "disc": "68% off", "desc": "Comprehensive health assessment package for male, including 112 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-8", "title": "careX Elite (F) + Tru Diet", "gender": "female", "params": "115 Parameters", "tat": "24hrs", "price": "10999", "mrp": "37730", "disc": "72% off", "desc": "Comprehensive health assessment package for female, including 115 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "consult", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-9", "title": "careX Vital Plus + Tru Diet", "gender": "both", "params": "84 Parameters", "tat": "24hrs", "price": "5999", "mrp": "13235", "disc": "57% off", "desc": "Comprehensive health assessment package for all individuals, including 84 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "consult", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-10", "title": "careX Vital + Tru Diet", "gender": "both", "params": "82 Parameters", "tat": "24hrs", "price": "4499", "mrp": "11295", "disc": "61% off", "desc": "Comprehensive health assessment package for all individuals, including 82 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "personalized nutrition advice", "alkaline phosphatase (alp)", "consult", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "doctor consultation on report", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "smart report with color risk flags", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "diet", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "lifestyle modification plan", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes", "nutrition"]}, {"id": "pkg-11", "title": "careX Active (Male)", "gender": "male", "params": "98 Parameters", "tat": "24hrs", "price": "6499", "mrp": "17755", "disc": "65% off", "desc": "Comprehensive health assessment package for male, including 98 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-12", "title": "careX Active (Female)", "gender": "female", "params": "99 Parameters", "tat": "24hrs", "price": "6499", "mrp": "17985", "disc": "66% off", "desc": "Comprehensive health assessment package for female, including 99 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-13", "title": "careX Proactive (Female)", "gender": "female", "params": "101 Parameters", "tat": "24hrs", "price": "7499", "mrp": "21470", "disc": "67% off", "desc": "Comprehensive health assessment package for female, including 101 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-14", "title": "careX Proactive (Male)", "gender": "male", "params": "101 Parameters", "tat": "24hrs", "price": "7499", "mrp": "21890", "disc": "67% off", "desc": "Comprehensive health assessment package for male, including 101 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-15", "title": "careX Expert (Male)", "gender": "male", "params": "104 Parameters", "tat": "24hrs", "price": "8499", "mrp": "25330", "disc": "68% off", "desc": "Comprehensive health assessment package for male, including 104 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "expert", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-16", "title": "careX Expert (Female)", "gender": "female", "params": "105 Parameters", "tat": "24hrs", "price": "8499", "mrp": "26485", "disc": "69% off", "desc": "Comprehensive health assessment package for female, including 105 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "expert", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-17", "title": "careX Elite (M)", "gender": "male", "params": "110 Parameters", "tat": "24hrs", "price": "9999", "mrp": "30470", "disc": "69% off", "desc": "Comprehensive health assessment package for male, including 110 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-18", "title": "careX Elite (F)", "gender": "female", "params": "113 Parameters", "tat": "24hrs", "price": "9999", "mrp": "34675", "disc": "73% off", "desc": "Comprehensive health assessment package for female, including 113 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-19", "title": "careX Vital Plus", "gender": "both", "params": "82 Parameters", "tat": "24hrs", "price": "4999", "mrp": "10735", "disc": "56% off", "desc": "Comprehensive health assessment package for all individuals, including 82 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-20", "title": "careX Vital", "gender": "both", "params": "80 Parameters", "tat": "24hrs", "price": "3499", "mrp": "8655", "disc": "61% off", "desc": "Comprehensive health assessment package for all individuals, including 80 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-21", "title": "careX Active (Male) + Body Vitals + Consult", "gender": "male", "params": "100 Parameters", "tat": "24hrs", "price": "6499", "mrp": "17770", "disc": "70% off", "desc": "Comprehensive health assessment package for male, including 100 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-22", "title": "careX Active (Female) + Body Vitals + Consult", "gender": "female", "params": "101 Parameters", "tat": "24hrs", "price": "6499", "mrp": "18000", "disc": "71% off", "desc": "Comprehensive health assessment package for female, including 101 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-23", "title": "careX Proactive (Female) + Body Vitals + Consult", "gender": "female", "params": "104 Parameters", "tat": "24hrs", "price": "7499", "mrp": "21450", "disc": "71% off", "desc": "Comprehensive health assessment package for female, including 104 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-24", "title": "careX ProActive (Male) + Body Vitals + Consult", "gender": "male", "params": "104 Parameters", "tat": "24hrs", "price": "7499", "mrp": "21870", "disc": "71% off", "desc": "Comprehensive health assessment package for male, including 104 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "active", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-25", "title": "careX Expert (Male) + Body Vitals + Consult", "gender": "male", "params": "107 Parameters", "tat": "24hrs", "price": "8499", "mrp": "25310", "disc": "71% off", "desc": "Comprehensive health assessment package for male, including 107 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "expert", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-26", "title": "careX Elite (M) + Body Vitals+Consult", "gender": "male", "params": "112 Parameters", "tat": "24hrs", "price": "9999", "mrp": "31040", "disc": "72% off", "desc": "Comprehensive health assessment package for male, including 112 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-27", "title": "careX Elite (F) + Body Vitals+Consult", "gender": "female", "params": "115 Parameters", "tat": "24hrs", "price": "9999", "mrp": "35245", "disc": "75% off", "desc": "Comprehensive health assessment package for female, including 115 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "vitamin", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "vitamin d", "elite", "total triiodothyronine (t3)", "ldl / hdl ratio", "b12", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "vit d", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "vitamin b12", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "vitamin d3 (25-hydroxy)", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "vitamin b12 (cyanocobalamin)", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-28", "title": "careX Vital Plus + Body Vitals + Consult", "gender": "both", "params": "84 Parameters", "tat": "24hrs", "price": "5199", "mrp": "10750", "disc": "", "desc": "Comprehensive health assessment package for all individuals, including 84 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-29", "title": "careX Vital + Body Vitals + Consult", "gender": "both", "params": "82 Parameters", "tat": "24hrs", "price": "3799", "mrp": "8810", "disc": "", "desc": "Comprehensive health assessment package for all individuals, including 82 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-30", "title": "careX Cancer Screen 360 Male", "gender": "male", "params": "35 Parameters", "tat": "24hrs", "price": "16999", "mrp": "30515", "disc": "", "desc": "Comprehensive health assessment package for male, including 35 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "creatinine", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-31", "title": "careX Cancer Screen 360 Female", "gender": "female", "params": "35 Parameters", "tat": "24hrs", "price": "16999", "mrp": "34140", "disc": "", "desc": "Comprehensive health assessment package for female, including 35 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "total iron binding capacity (tibc)", "neutrophils", "serum albumin", "mcv", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "female", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "bilirubin direct", "platelet count", "transferrin saturation %", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "serum iron", "creatinine", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "ferritin", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "male", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-32", "title": "careX Mind & Body - Total", "gender": "both", "params": "62 Parameters", "tat": "24hrs", "price": "6499", "mrp": "12975", "disc": "52% off", "desc": "Comprehensive health assessment package for all individuals, including 62 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "creatinine", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-33", "title": "careX Mind & Body - Basic", "gender": "both", "params": "56 Parameters", "tat": "24hrs", "price": "5499", "mrp": "11075", "disc": "53% off", "desc": "Comprehensive health assessment package for all individuals, including 56 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "creatinine", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-34", "title": "careX GLP-1 Ready", "gender": "both", "params": "87 Parameters", "tat": "24hrs", "price": "5499", "mrp": "10590", "disc": "", "desc": "Comprehensive health assessment package for all individuals, including 87 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-35", "title": "careX GLP-1 Monitor", "gender": "both", "params": "85 Parameters", "tat": "24hrs", "price": "4999", "mrp": "10340", "disc": "", "desc": "Comprehensive health assessment package for all individuals, including 85 Parameters to monitor vital organ health, metabolic profiles, and routine wellness.", "tags": ["package", "bacteria", "mucus threads", "alkaline phosphatase (alp)", "neutrophils", "serum albumin", "mcv", "total triiodothyronine (t3)", "ldl / hdl ratio", "hba1c (glycated hemoglobin)", "heart", "sugar", "ph", "specific gravity", "red blood cells (erythrocytes)", "gamma gt (ggt)", "checkup", "total cholesterol", "pus cells (leukocytes)", "pcv / hematocrit", "serum globulin", "uric acid", "serum chloride", "pct", "sgot / ast", "blood", "hemoglobin", "a/g ratio", "routine", "cbc", "total thyroxine (t4)", "t4", "cholesterol", "lipid", "absolute lymphocyte count", "platelet", "full body", "serum creatinine", "bun / creatinine ratio", "lft", "rbc count", "triglycerides", "absolute eosinophil count", "total protein", "tsh (ultrasensitive)", "bilirubin direct", "platelet count", "non-hdl cholesterol", "bilirubin total", "rft", "fasting blood glucose", "rdw-sd", "estimated average glucose (eag)", "serum phosphorus", "mpv", "bilirubin indirect", "hba1c", "t3", "creatinine", "tsh", "serum sodium", "urea", "wbc count", "blood urea nitrogen (bun)", "cardiac", "lymphocytes", "absolute neutrophil count", "thyroid", "rdw-cv", "sgot", "serum ldh", "monocytes", "bilirubin", "absolute monocyte count", "bile pigments", "tc / hdl ratio", "protein / albumin", "leukocyte esterase", "sgpt / alt", "nitrite", "esr (erythrocyte sedimentation rate)", "kidney", "pdw", "hdl cholesterol (good)", "casts", "ketone bodies", "bile salts", "esr", "crystals", "ldl cholesterol (bad)", "eosinophils", "serum calcium", "color", "post-prandial glucose (optional)", "serum uric acid", "vldl cholesterol", "basophils", "serum potassium", "microscopy", "glucose / sugar", "urine", "appearance", "absolute basophil count", "epithelial cells", "glucose", "sgpt", "egfr (estimated gfr)", "kft", "mch", "liver", "urobilinogen", "mchc", "diabetes"]}, {"id": "pkg-36", "title": "Diabetic Package", "gender": "both", "params": "6 Parameters", "tat": "24hrs", "price": "1899", "mrp": "2530", "disc": "25% off", "desc": "Targeted diabetes screening and kidney protection package covering FB/PPBS, Hb1ac, Urea/Creatinine, Electrolytes, Urine Microalbumin, and Urine Routine.", "tags": ["package", "diabetic", "diabetes", "sugar", "fb", "ppbs", "hb1ac", "hba1c", "urea", "creatinine", "electrolytes", "urine microalbumin", "urine routine", "kidney", "diabetic package"]}, {"id": "pkg-37", "title": "Arthritis Package", "gender": "both", "params": "6 Parameters", "tat": "24hrs", "price": "2449", "mrp": "3150", "disc": "22% off", "desc": "Comprehensive joint pain and inflammation package covering CBC and ESR, CRP, RA Factor, Vitamin D, Serum Calcium, and Serum Uric Acid.", "tags": ["package", "arthritis", "joint pain", "cbc", "esr", "crp", "ra factor", "rheumatoid", "vitamin d", "serum calcium", "serum uric acid", "bone", "arthritis package"]}, {"id": "pkg-38", "title": "Master Health Check-Up", "gender": "both", "params": "8 Parameters", "tat": "24hrs", "price": "3599", "mrp": "6100", "disc": "41% off", "desc": "Master Health Check-Up covering Complete Haemogram, Fasting & PP Blood Sugar, Lipid, Liver, Kidney, Thyroid, Urine Analysis, and HbA1c.", "tags": ["package", "master health check-up", "master", "complete haemogram", "fasting blood sugar", "post prandial", "lipid", "liver", "kidney", "thyroid", "urine analysis", "hba1c", "full body"]}, {"id": "pkg-39", "title": "Cancer Screening Package (Male)", "gender": "male", "params": "4 Parameters", "tat": "24hrs", "price": "2999", "mrp": "5000", "disc": "40% off", "desc": "Male Cancer Screening blood biomarker package covering Complete Hemogram, Alpha-Fetoprotein, CEA, and PSA.", "tags": ["package", "cancer screening package (male)", "cancer", "male", "complete hemogram", "alpha-fetoprotein", "afp", "cea", "psa", "oncology", "tumor marker"]}, {"id": "pkg-40", "title": "Heart Package", "gender": "both", "params": "5 Parameters", "tat": "24hrs", "price": "3099", "mrp": "3980", "disc": "22% off", "desc": "Essential cardiac screening and heart health package covering FBS/PPBS, CPK-MB, Troponin-T, Lipid Profile, and ECG.", "tags": ["package", "heart package", "heart", "cardiac", "fbs", "ppbs", "cpk-mb", "troponin-t", "lipid profile", "cholesterol", "ecg"]}, {"id": "pkg-41", "title": "Marriage Match Health Care", "gender": "both", "params": "7 Parameters", "tat": "6hrs", "price": "1999", "mrp": "3650", "disc": "48% off", "desc": "Pre-marital and couple health screening package covering Blood Group, HIV 1&2, VDRL, Hep. B, Hep. C, Thalassemia Screen, and FT3, FT4, TSH (Ultra).", "tags": ["package", "marriage match health care", "marriage", "pre-marital", "couple", "blood group", "hiv", "vdrl", "hep b", "hep c", "hepatitis", "thalassemia", "ft3", "ft4", "tsh", "thyroid"]}]};

  // Synonyms and Relatable Conditions Mapping
  var RELATABLE_MAP = {
    "sugar": ["glucose", "diabetes", "hba1c", "insulin", "fasting"],
    "glucose": ["sugar", "diabetes", "hba1c", "fasting", "post prandial"],
    "diabetes": ["sugar", "glucose", "hba1c", "c-peptide", "insulin"],
    "hba1c": ["sugar", "glucose", "diabetes"],
    "cbc": ["blood", "hemoglobin", "platelet", "esr", "wbc", "rbc", "anemia"],
    "blood": ["cbc", "hemoglobin", "platelet", "esr"],
    "hemoglobin": ["cbc", "blood", "anemia", "iron", "ferritin"],
    "thyroid": ["tsh", "t3", "t4", "thyroxine"],
    "tsh": ["thyroid", "t3", "t4"],
    "heart": ["cardio", "lipid", "cholesterol", "triglycerides", "crp", "cardiac"],
    "cardio": ["heart", "lipid", "cholesterol", "triglycerides", "genix", "cardiac"],
    "cholesterol": ["lipid", "heart", "triglycerides", "hdl", "ldl"],
    "lipid": ["cholesterol", "triglycerides", "heart", "hdl", "ldl"],
    "fever": ["malaria", "dengue", "typhoid", "widal", "cbc", "infection", "urine"],
    "dengue": ["fever", "platelet", "ns1", "cbc"],
    "typhoid": ["fever", "widal", "cbc"],
    "malaria": ["fever", "smear", "antigen"],
    "liver": ["lft", "bilirubin", "sgot", "sgpt", "jaundice", "alp"],
    "lft": ["liver", "bilirubin", "sgot", "sgpt", "hepatic"],
    "kidney": ["kft", "rft", "creatinine", "urea", "uric", "renal"],
    "kft": ["kidney", "creatinine", "urea", "uric acid"],
    "creatinine": ["kidney", "kft", "rft", "renal"],
    "vitamin": ["vitamin d", "vitamin b12", "calcium", "deficiency"],
    "b12": ["vitamin", "anemia", "cyanocobalamin"],
    "vit d": ["vitamin d", "calcium", "bone"],
    "calcium": ["vitamin d", "bone", "kidney"],
    "urine": ["routine", "microscopy", "pus cells", "uti", "infection"],
    "diet": ["nutrition", "tru diet", "consult", "metabolic"],
    "elite": ["carex elite", "tru diet", "cardio genix", "full body"],
    "full body": ["carex", "active", "proactive", "expert", "elite", "checkup"],
    "package": ["carex", "health checkup", "active", "expert", "elite"],
    "senior": ["senior citizen", "elderly", "calcium", "vitamin"],
    "pregnancy": ["antenatal", "hcg", "double marker", "triple marker"]
  };

  var currentTab = 'tests'; // 'tests' or 'packages'
  var currentCategory = 'all';
  var currentQuery = '';
  var isSearchModalClosing = false;

  // 1. Build and Inject Search Modal HTML (HIDDEN BY DEFAULT)
  function injectSearchModal() {
    if (document.getElementById('carexSearchOverlay')) return;

    var overlayHtml = `
      <div id="carexSearchOverlay" class="carex-search-overlay">
        <div class="carex-search-backdrop" id="carexSearchBackdrop" onclick="window.closeCarexSearchModal(event)"></div>
        <div class="carex-search-modal">
          
          <!-- Modal Top Header -->
          <div class="carex-search-modal-header">
            <button type="button" class="carex-search-back-btn" id="carexSearchBackBtn" onclick="window.closeCarexSearchModal(event)" title="Back" aria-label="Back">
              <i class="fas fa-chevron-left"></i>
            </button>
            <div class="carex-search-input-box">
              <i class="fas fa-search carex-search-icon-inside"></i>
              <input type="text" id="carexModalSearchInput" class="carex-modal-input" placeholder="Search Tests &amp; Checkups" autocomplete="off" autocorrect="off">
              <button type="button" id="carexSearchClearBtn" class="carex-search-clear-btn" style="display: none;" title="Clear text" aria-label="Clear">
                <i class="fas fa-times"></i>
              </button>
            </div>
            <button type="button" class="carex-search-close-x" id="carexSearchCloseX" onclick="window.closeCarexSearchModal(event)" title="Close search" aria-label="Close">
              <i class="fas fa-times"></i>
            </button>
          </div>

          <!-- Tabs Row: Tests (N) & Packages (M) -->
          <div class="carex-search-tabs-row">
            <button type="button" class="carex-search-tab active" id="carexSearchTabTests" data-tab="tests">
              Tests <span class="carex-search-tab-badge" id="carexTestsCount">0</span>
            </button>
            <button type="button" class="carex-search-tab" id="carexSearchTabPackages" data-tab="packages">
              Packages <span class="carex-search-tab-badge" id="carexPackagesCount">0</span>
            </button>
          </div>

          <!-- Quick Category Filter Chips (Scrollable) -->
          <div class="carex-search-chips-wrap">
            <div class="carex-search-chips" id="carexSearchChips">
              <button type="button" class="carex-chip active" data-filter="all">All</button>
              <button type="button" class="carex-chip" data-filter="popular">Frequently Booked</button>
              <button type="button" class="carex-chip" data-filter="diabetes">Diabetes</button>
              <button type="button" class="carex-chip" data-filter="thyroid">Thyroid</button>
              <button type="button" class="carex-chip" data-filter="fever">Fever</button>
              <button type="button" class="carex-chip" data-filter="heart">Heart / Lipid</button>
              <button type="button" class="carex-chip" data-filter="cbc">CBC &amp; Blood</button>
              <button type="button" class="carex-chip" data-filter="liver">Liver</button>
              <button type="button" class="carex-chip" data-filter="kidney">Kidney</button>
              <button type="button" class="carex-chip" data-filter="vitamin">Vitamins</button>
              <button type="button" class="carex-chip" data-filter="fullbody">Full Body</button>
            </div>
          </div>

          <!-- Section Heading -->
          <div class="carex-search-section-header">
            <h4 class="carex-search-section-title" id="carexSearchSectionTitle">Frequently Booked Tests</h4>
            <span class="carex-search-results-sub" id="carexSearchResultsSub"></span>
          </div>

          <!-- Results Scroll Container -->
          <div class="carex-search-results-container" id="carexSearchResultsList">
            <!-- Dynamically populated cards -->
          </div>

          <!-- Modal Bottom Help Bar -->
          <div class="carex-search-modal-footer">
            <div class="carex-search-help-text">
              <i class="fab fa-whatsapp text-success me-1"></i> Need help choosing the right test?
              <a href="https://wa.me/918884933339?text=Hi%20DR%20CAREX%2C%20I%20need%20help%20choosing%20the%20right%20test." target="_blank">Chat with our Health Expert</a>
            </div>
          </div>

        </div>
      </div>
    `;

    var div = document.createElement('div');
    div.innerHTML = overlayHtml;
    document.body.appendChild(div.firstElementChild);
  }

  // 2. Open / Close Search Modal
  function openSearchModal(initialQuery) {
    if (isSearchModalClosing) return;

    var overlay = document.getElementById('carexSearchOverlay');
    var input = document.getElementById('carexModalSearchInput');
    if (!overlay) return;

    overlay.classList.add('open');
    overlay.style.setProperty('display', 'flex', 'important');
    document.body.style.overflow = 'hidden';

    if (input) {
      if (typeof initialQuery === 'string' && initialQuery.length > 0) {
        input.value = initialQuery;
        currentQuery = initialQuery;
      }
      setTimeout(function() {
        if (!isSearchModalClosing) {
          input.focus();
          if (input.value) {
            input.setSelectionRange(input.value.length, input.value.length);
          }
        }
      }, 50);
    }

    updateSearchResults();
  }

  window.closeCarexSearchModal = function(e) {
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
      e.stopPropagation();
    }
    isSearchModalClosing = true;

    var overlay = document.getElementById('carexSearchOverlay');
    if (overlay) {
      overlay.classList.remove('open');
      overlay.style.setProperty('display', 'none', 'important');
    }
    document.body.style.overflow = '';

    // Blur all search inputs to prevent refocus loops
    var allInputs = document.querySelectorAll('.metro-search-input, #metroSearchInput, #metroMobileSearchInput, #carexModalSearchInput');
    allInputs.forEach(function(inp) {
      try { inp.blur(); } catch(err) {}
    });

    setTimeout(function() {
      isSearchModalClosing = false;
    }, 400);
  };

  // 3. Search Algorithm with Relatable Conditions
  function matchItem(item, queryWords, synKeywords, category) {
    var tagsStr = (item.tags ? item.tags.join(' ') : '').toLowerCase();
    var title = (item.title || '').toLowerCase();
    var desc = (item.desc || '').toLowerCase();
    var incStr = Array.isArray(item.inc) ? item.inc.join(' ').toLowerCase() : (item.inc || '').toLowerCase();
    var fullSearchable = title + ' ' + desc + ' ' + incStr + ' ' + tagsStr;

    // Category filter
    if (category && category !== 'all') {
      var catStr = (item.cat || item.gender || '') + ' ' + fullSearchable;
      if (category === 'popular') {
        if (catStr.indexOf('popular') === -1 && catStr.indexOf('elite') === -1 && catStr.indexOf('active') === -1) {
          if (catStr.indexOf('cbc') === -1 && catStr.indexOf('hba1c') === -1 && catStr.indexOf('thyroid') === -1) {
            return 0;
          }
        }
      } else if (category === 'fullbody') {
        if (catStr.indexOf('full body') === -1 && catStr.indexOf('carex') === -1 && catStr.indexOf('package') === -1) {
          return 0;
        }
      } else {
        if (catStr.indexOf(category) === -1) {
          return 0;
        }
      }
    }

    if (!queryWords || queryWords.length === 0) {
      return 10; // default match
    }

    var score = 0;

    // Check exact title phrase
    var qJoined = queryWords.join(' ');
    if (title === qJoined) {
      score += 150;
    } else if (title.indexOf(qJoined) === 0) {
      score += 110;
    } else if (title.indexOf(qJoined) !== -1) {
      score += 85;
    }

    // Check individual words
    for (var i = 0; i < queryWords.length; i++) {
      var w = queryWords[i];
      if (title.indexOf(w) !== -1) {
        score += 40;
      } else if (tagsStr.indexOf(w) !== -1) {
        score += 30;
      } else if (incStr.indexOf(w) !== -1) {
        score += 25;
      } else if (desc.indexOf(w) !== -1) {
        score += 15;
      }
    }

    // Check synonyms & relatable conditions
    if (synKeywords && synKeywords.length > 0) {
      for (var j = 0; j < synKeywords.length; j++) {
        var syn = synKeywords[j];
        if (title.indexOf(syn) !== -1) {
          score += 35;
        } else if (tagsStr.indexOf(syn) !== -1) {
          score += 25;
        } else if (incStr.indexOf(syn) !== -1) {
          score += 20;
        } else if (desc.indexOf(syn) !== -1) {
          score += 10;
        }
      }
    }

    return score;
  }

  function getSynonyms(queryWords) {
    var syns = [];
    for (var i = 0; i < queryWords.length; i++) {
      var w = queryWords[i];
      if (RELATABLE_MAP[w]) {
        syns = syns.concat(RELATABLE_MAP[w]);
      }
      for (var key in RELATABLE_MAP) {
        if (key.indexOf(w) !== -1 || w.indexOf(key) !== -1) {
          syns = syns.concat(RELATABLE_MAP[key]);
        }
      }
    }
    return Array.from(new Set(syns));
  }

  // 4. Update Search Results & Counts
  function updateSearchResults() {
    var input = document.getElementById('carexModalSearchInput');
    var rawQuery = input ? input.value.trim() : '';
    currentQuery = rawQuery;

    var clearBtn = document.getElementById('carexSearchClearBtn');
    if (clearBtn) {
      if (rawQuery.length > 0) {
        clearBtn.classList.add('visible');
        clearBtn.style.display = 'inline-flex';
      } else {
        clearBtn.classList.remove('visible');
        clearBtn.style.display = 'none';
      }
    }

    var qLower = rawQuery.toLowerCase();
    var queryWords = qLower.split(/[\s,+/]+/).filter(function(w) { return w.length > 1; });
    var synKeywords = getSynonyms(queryWords);

    // Filter tests
    var matchedTests = [];
    for (var t = 0; t < CAREX_CATALOG.tests.length; t++) {
      var testItem = CAREX_CATALOG.tests[t];
      var tScore = matchItem(testItem, queryWords, synKeywords, currentCategory);
      if (tScore > 0) {
        matchedTests.push({ item: testItem, score: tScore });
      }
    }
    matchedTests.sort(function(a, b) { return b.score - a.score; });

    // Filter packages
    var matchedPackages = [];
    for (var p = 0; p < CAREX_CATALOG.packages.length; p++) {
      var pkgItem = CAREX_CATALOG.packages[p];
      var pScore = matchItem(pkgItem, queryWords, synKeywords, currentCategory);
      if (pScore > 0) {
        matchedPackages.push({ item: pkgItem, score: pScore });
      }
    }
    matchedPackages.sort(function(a, b) { return b.score - a.score; });

    // Update Tab Badges
    var testsCountEl = document.getElementById('carexTestsCount');
    var pkgsCountEl = document.getElementById('carexPackagesCount');
    if (testsCountEl) testsCountEl.textContent = matchedTests.length;
    if (pkgsCountEl) pkgsCountEl.textContent = matchedPackages.length;

    // Update Section Title
    var titleEl = document.getElementById('carexSearchSectionTitle');
    var subEl = document.getElementById('carexSearchResultsSub');

    if (rawQuery.length === 0) {
      if (titleEl) {
        titleEl.textContent = currentTab === 'tests' ? 'Frequently Booked Tests' : 'Frequently Booked Packages';
      }
      if (subEl) {
        subEl.textContent = '';
      }
    } else {
      if (titleEl) {
        titleEl.textContent = currentTab === 'tests' 
          ? 'Related Tests for "' + rawQuery + '"' 
          : 'Related Packages for "' + rawQuery + '"';
      }
      if (subEl) {
        var count = currentTab === 'tests' ? matchedTests.length : matchedPackages.length;
        subEl.textContent = '(' + count + ' found)';
      }
    }

    // Render Cards
    renderCards(currentTab === 'tests' ? matchedTests : matchedPackages);
  }

  // 5. Render Result Cards
  function renderCards(scoredList) {
    var listContainer = document.getElementById('carexSearchResultsList');
    if (!listContainer) return;

    if (!scoredList || scoredList.length === 0) {
      listContainer.innerHTML = `
        <div class="carex-search-empty-state">
          <div class="carex-empty-icon"><i class="fas fa-search"></i></div>
          <h5 class="carex-empty-title">No direct items found for "${currentQuery}"</h5>
          <p class="carex-empty-text">Try searching for common tests like <strong>CBC, Thyroid, Sugar, Lipid, LFT</strong> or explore our <strong>Full Body Packages</strong>.</p>
          <div class="mt-3">
            <button type="button" class="btn btn-sm btn-outline-primary me-2 mb-2" onclick="setSearchFilter('CBC')">CBC</button>
            <button type="button" class="btn btn-sm btn-outline-primary me-2 mb-2" onclick="setSearchFilter('Thyroid')">Thyroid</button>
            <button type="button" class="btn btn-sm btn-outline-primary me-2 mb-2" onclick="setSearchFilter('Sugar')">Sugar / HbA1c</button>
            <button type="button" class="btn btn-sm btn-outline-primary mb-2" onclick="switchSearchTab('packages')">View All Packages</button>
          </div>
        </div>
      `;
      return;
    }

    var html = '';
    for (var i = 0; i < scoredList.length; i++) {
      var item = scoredList[i].item;
      var isPkg = currentTab === 'packages';

      var title = item.title;
      var tat = item.tat || (isPkg ? 'Reports within 24hrs' : 'Reports in 24 Hours');
      var price = item.price;
      var mrp = item.mrp;
      var disc = item.disc;
      var includes = item.inc || item.params || (isPkg ? '100+ Parameters Included' : '1 Test Included');
      var detailUrl = isPkg ? 'health-packages.html?q=' + encodeURIComponent(title) : 'blood-tests.html?q=' + encodeURIComponent(title);

      html += `
        <div class="carex-search-card">
          <div class="carex-card-top-row">
            <div class="carex-card-left">
              <h4 class="carex-card-title">${title}</h4>
              <div class="carex-card-meta">
                <span class="carex-card-tat"><i class="far fa-clock"></i> ${tat}</span>
                <span class="carex-card-sep">•</span>
                <span class="carex-card-inc"><i class="fas fa-vial"></i> ${typeof includes === 'string' ? includes : includes.length + ' Tests Included'}</span>
              </div>
            </div>
            <div class="carex-card-price-box">
              ${mrp && mrp > price ? '<span class="carex-card-mrp">&#8377;' + mrp + '</span>' : ''}
              <span class="carex-card-price">&#8377;${price}</span>
              ${disc ? '<span class="carex-card-discount">' + disc + '</span>' : ''}
            </div>
          </div>

          <div class="carex-card-actions-row">
            <a href="${detailUrl}" class="carex-card-view-details">
              View Details <i class="fas fa-arrow-right ms-1"></i>
            </a>
            <button type="button" class="carex-card-add-cart-btn" onclick="handleSearchAddToCart(this, '${item.id}', '${title.replace(/'/g, "\\\'")}', ${price})">
              <i class="fas fa-cart-plus me-1"></i> Add to Cart
            </button>
          </div>
        </div>
      `;
    }

    listContainer.innerHTML = html;
  }

  // Global helpers accessible to inline handlers
  window.setSearchFilter = function(keyword) {
    var input = document.getElementById('carexModalSearchInput');
    if (input) {
      input.value = keyword;
      updateSearchResults();
    }
  };

  window.switchSearchTab = function(tabName) {
    currentTab = tabName;
    var tabTests = document.getElementById('carexSearchTabTests');
    var tabPkgs = document.getElementById('carexSearchTabPackages');
    if (tabTests && tabPkgs) {
      if (tabName === 'tests') {
        tabTests.classList.add('active');
        tabPkgs.classList.remove('active');
      } else {
        tabPkgs.classList.add('active');
        tabTests.classList.remove('active');
      }
    }
    updateSearchResults();
  };

  window.handleSearchAddToCart = function(btn, id, title, price) {
    if (!btn) return;

    var isAdded = btn.classList.contains('added');
    if (!isAdded) {
      btn.classList.add('added');
      btn.innerHTML = '<i class="fas fa-check me-1"></i> Added';
      btn.style.background = '#0077b6';

      // Increment header cart counter
      var cartCounter = document.querySelector('.metro-cart-badge') || document.querySelector('.cart-count');
      if (cartCounter) {
        var count = parseInt(cartCounter.textContent.trim(), 10) || 0;
        cartCounter.textContent = count + 1;
        cartCounter.style.transform = 'scale(1.3)';
        setTimeout(function() { cartCounter.style.transform = ''; }, 250);
      }

      // Brief feedback toast
      showCarexToast(title + ' added to cart!');
    } else {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="fas fa-cart-plus me-1"></i> Add to Cart';
      btn.style.background = '';
    }
  };

  function showCarexToast(message) {
    var toast = document.getElementById('carexSearchToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'carexSearchToast';
      toast.className = 'carex-search-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function() { toast.classList.remove('show'); }, 2500);
  }

  // 6. Wire Header Search Inputs & Events
  function initMetropolisHeader() {
    var headerEl = document.getElementById('mainHeader');
    if (!headerEl) {
      // Wait for common-layout.js to mount common-header.html
      return;
    }
    if (headerEl.getAttribute('data-metro-bound') === '1') {
      return;
    }
    headerEl.setAttribute('data-metro-bound', '1');

    injectSearchModal();

    // Intercept search form submission to open search modal ONLY when user submits
    var searchForms = document.querySelectorAll('.metro-search-form, #metroSearchForm');
    searchForms.forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        var inp = form.querySelector('input[name="q"], .metro-search-input');
        var val = inp ? inp.value : '';
        openSearchModal(val);
      });
    });

    // Hide any old static dropdown
    var oldSuggestions = document.querySelectorAll('.metro-search-suggestions, #metroSearchSuggestions');
    oldSuggestions.forEach(function(el) { el.style.display = 'none'; });

    // Hook Header search inputs ONLY on user CLICK or user ENTER keydown (NEVER on focus)
    // Strictly target inputs inside the header/navigation to avoid intercepting on-page search bars
    var headerInputs = document.querySelectorAll('header .metro-search-input, .header .metro-search-input, #mainHeader .metro-search-input, #metroHeader .metro-search-input, .metro-header-nav .metro-search-input, #metroHeaderSearchInput, #metroMobileSearchInput');
    headerInputs.forEach(function(inp) {
      inp.addEventListener('click', function(e) {
        // Prevent opening if the user is interacting with an in-page content search bar
        if (this.closest('.pkg-search-wrapper, .metro-search-box-wrap, main, .main-content, section')) return;
        e.preventDefault();
        if (!isSearchModalClosing) {
          openSearchModal(this.value);
        }
      });
      inp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          if (this.closest('.pkg-search-wrapper, .metro-search-box-wrap, main, .main-content, section')) return;
          e.preventDefault();
          if (!isSearchModalClosing) {
            openSearchModal(this.value);
          }
        }
      });
    });

    // Modal Search Input
    var modalInput = document.getElementById('carexModalSearchInput');
    if (modalInput) {
      modalInput.addEventListener('input', function() {
        updateSearchResults();
      });
      modalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
          window.closeCarexSearchModal(e);
        }
      });
    }

    // Global escape key listener
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        var overlay = document.getElementById('carexSearchOverlay');
        if (overlay && overlay.classList.contains('open')) {
          window.closeCarexSearchModal(e);
        }
      }
    });

    // Clear Button inside search input
    var clearBtn = document.getElementById('carexSearchClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (modalInput && modalInput.value.trim().length > 0) {
          modalInput.value = '';
          modalInput.focus();
          updateSearchResults();
        } else {
          window.closeCarexSearchModal(e);
        }
      });
    }

    // Tab buttons
    var tabTests = document.getElementById('carexSearchTabTests');
    var tabPkgs = document.getElementById('carexSearchTabPackages');

    if (tabTests) {
      tabTests.addEventListener('click', function() {
        window.switchSearchTab('tests');
      });
    }
    if (tabPkgs) {
      tabPkgs.addEventListener('click', function() {
        window.switchSearchTab('packages');
      });
    }

    // Quick Filter Chips
    var chips = document.querySelectorAll('#carexSearchChips .carex-chip');
    chips.forEach(function(chip) {
      chip.addEventListener('click', function() {
        chips.forEach(function(c) { c.classList.remove('active'); });
        this.classList.add('active');
        currentCategory = this.getAttribute('data-filter') || 'all';
        updateSearchResults();
      });
    });

    // Top Announcement Bar Dismiss
    var announcement = document.getElementById('metroAnnouncementBar');
    var closeAnnouncement = document.getElementById('metroCloseAnnouncement');
    if (announcement && closeAnnouncement) {
      if (sessionStorage.getItem('carex_announcement_closed') === 'true') {
        announcement.style.display = 'none';
      }
      closeAnnouncement.addEventListener('click', function() {
        announcement.style.display = 'none';
        sessionStorage.setItem('carex_announcement_closed', 'true');
      });
    }

    // Location Dropdown
    var locationBtn = document.getElementById('metroLocationBtn');
    var locationMenu = document.getElementById('metroLocationMenu');
    var currentCitySpan = document.getElementById('metroCurrentCity');
    if (locationBtn && locationMenu) {
      locationBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var isOpen = locationMenu.classList.contains('show');
        if (isOpen) {
          locationMenu.classList.remove('show');
          locationBtn.classList.remove('open');
        } else {
          locationMenu.classList.add('show');
          locationBtn.classList.add('open');
        }
      });

      var locationItems = locationMenu.querySelectorAll('.location-item');
      locationItems.forEach(function(item) {
        item.addEventListener('click', function() {
          var city = this.getAttribute('data-city');
          if (currentCitySpan) {
            currentCitySpan.textContent = city.split(' ')[0];
          }
          locationItems.forEach(function(el) { el.classList.remove('active'); });
          this.classList.add('active');
          locationMenu.classList.remove('show');
          locationBtn.classList.remove('open');
          try {
            localStorage.setItem('carex_selected_city', city);
          } catch(e) {}
        });
      });

      document.addEventListener('click', function(e) {
        if (!locationBtn.contains(e.target) && !locationMenu.contains(e.target)) {
          locationMenu.classList.remove('show');
          locationBtn.classList.remove('open');
        }
      });
    }

    // Cart Drawer Toggle
    var cartBtn = document.getElementById('metroCartBtn');
    var cartDrawer = document.getElementById('metroCartDrawer');
    var closeCartBtn = document.getElementById('metroCloseCart');
    var cartOverlay = document.getElementById('metroCartOverlay');

    function openCart() {
      if (cartDrawer && cartOverlay) {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeCart() {
      if (cartDrawer && cartOverlay) {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('show');
        document.body.style.overflow = '';
      }
    }

    if (cartBtn) {
      cartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openCart();
      });
    }
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Mobile Drawer Toggle
    var mobileToggle = document.getElementById('metroMobileToggle');
    var mobileDrawer = document.getElementById('metroMobileDrawer');
    var closeDrawerBtn = document.getElementById('metroCloseDrawer');
    var drawerOverlay = document.getElementById('metroDrawerOverlay');

    function openMobileDrawer() {
      if (mobileDrawer && drawerOverlay) {
        mobileDrawer.classList.add('open');
        drawerOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeMobileDrawer() {
      if (mobileDrawer && drawerOverlay) {
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.remove('show');
        document.body.style.overflow = '';
      }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMobileDrawer);

    // Desktop Quick Sidebar Drawer Toggle
    var sidebarToggle = document.getElementById('carexSidebarToggle');
    var sidebarDrawer = document.getElementById('carexSidebarDrawer');
    var closeSidebarBtn = document.getElementById('carexCloseSidebar');
    var sidebarOverlay = document.getElementById('carexSidebarOverlay');

    function openSidebarDrawer() {
      if (cartDrawer && cartDrawer.classList.contains('open')) closeCart();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) closeMobileDrawer();
      if (locationMenu) locationMenu.classList.remove('show');
      if (locationBtn) locationBtn.classList.remove('open');
      if (sidebarDrawer && sidebarOverlay) {
        sidebarDrawer.classList.add('open');
        sidebarDrawer.setAttribute('aria-hidden', 'false');
        sidebarOverlay.classList.add('show');
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeSidebarDrawer() {
      if (sidebarDrawer && sidebarOverlay) {
        sidebarDrawer.classList.remove('open');
        sidebarDrawer.setAttribute('aria-hidden', 'true');
        sidebarOverlay.classList.remove('show');
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }

    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', function(e) {
        e.preventDefault();
        if (sidebarDrawer && sidebarDrawer.classList.contains('open')) {
          closeSidebarDrawer();
        } else {
          openSidebarDrawer();
        }
      });
    }
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebarDrawer);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebarDrawer);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        if (sidebarDrawer && sidebarDrawer.classList.contains('open')) {
          closeSidebarDrawer();
        }
      }
    });

    // Active Link Highlighting
    var path = window.location.pathname.toLowerCase();
    var page = path.split('/').pop() || 'index.html';
    page = page.split('?')[0].split('#')[0];

    var bloodLink = document.getElementById('navBloodTests');
    var fullBodyLink = document.getElementById('navFullBody');
    var homeVisitLink = document.getElementById('navHomeVisit');

    if (page === 'blood-tests.html' && bloodLink) {
      bloodLink.classList.add('active');
    } else if (page === 'health-packages.html' && fullBodyLink) {
      fullBodyLink.classList.add('active');
    } else if (page === 'home-sample-collection.html' && homeVisitLink) {
      homeVisitLink.classList.add('active');
    }

    var sidebarCards = document.querySelectorAll('.carex-sidebar-card');
    sidebarCards.forEach(function(card) {
      var targetPage = (card.getAttribute('data-sidebar-page') || '').toLowerCase();
      if (targetPage && (page === targetPage || (targetPage === 'blog.html' && page === 'blog-single-post.html'))) {
        card.classList.add('active');
      }
    });

    // Sticky Header on Scroll
    if (headerEl) {
      window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
          headerEl.classList.add('sticky-header');
        } else {
          headerEl.classList.remove('sticky-header');
        }
      }, { passive: true });
    }
  }

  window.initMetropolisHeader = initMetropolisHeader;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMetropolisHeader);
  } else {
    initMetropolisHeader();
  }
})();
