export interface TFQuestion {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface MCQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'bullets' | 'callout' | 'keyterm';
  text?: string;
  items?: string[];
  label?: string; // for keyterm or callout title
  variant?: 'info' | 'warning' | 'tip'; // for callouts
}

export interface Section {
  id: number;
  title: string;
  subtitle: string;
  content: ContentBlock[];
  type: 'tf' | 'mc';
  tfQuestions?: TFQuestion[];
  mcQuestions?: MCQuestion[];
  passRate?: number;
}

export const sections: Section[] = [
  {
    id: 1,
    title: "Legal Requirements",
    subtitle: "Understanding the laws that govern fair hiring practices in California community colleges.",
    content: [
      { type: 'heading', text: 'Overview' },
      { type: 'paragraph', text: 'Screening committee members must understand the legal framework that governs hiring in California community colleges. Multiple federal and state laws work together to ensure that all candidates receive fair and equal consideration for employment, free from discrimination or preferential treatment.' },

      { type: 'heading', text: 'Title V Regulations' },
      { type: 'paragraph', text: 'Title V of the California Code of Regulations establishes the minimum standards for hiring in California Community Colleges. It requires that districts adopt and implement equal employment opportunity (EEO) plans and ensure that all hiring processes are designed to promote diversity and prevent discrimination.' },
      { type: 'bullets', items: [
        'Requires equal opportunity in employment at all levels of the district.',
        'Mandates the development and implementation of an EEO plan.',
        'Prohibits preferential treatment based on race, sex, color, ethnicity, or national origin.',
        'Requires districts to monitor and address underrepresentation in hiring.',
      ]},

      { type: 'heading', text: 'Proposition 209 (California Constitution, Article I, Section 31)' },
      { type: 'paragraph', text: 'Passed by California voters in 1996, Proposition 209 amended the state constitution to prohibit public institutions from discriminating against or granting preferential treatment to any individual or group based on race, sex, color, ethnicity, or national origin in public employment, public education, or public contracting.' },
      { type: 'callout', variant: 'warning', label: 'Important Distinction', text: 'Proposition 209 does NOT prohibit outreach or efforts to build diverse applicant pools. It prohibits preferential treatment in the actual selection of candidates. Committees should ensure their evaluation criteria are job-related and applied equally to all candidates.' },

      { type: 'heading', text: 'Federal Anti-Discrimination Laws' },
      { type: 'keyterm', label: 'The Americans with Disabilities Act (ADA) of 1990', text: 'Prohibits discrimination against qualified individuals with disabilities in all aspects of employment, including hiring, firing, advancement, and compensation. Employers must provide reasonable accommodations unless doing so would cause undue hardship.' },
      { type: 'keyterm', label: 'The Age Discrimination in Employment Act (ADEA)', text: 'Protects individuals who are 40 years of age or older from employment discrimination. It prohibits age-based discrimination in hiring, promotion, discharge, compensation, or terms of employment.' },
      { type: 'keyterm', label: 'Title VII of the Civil Rights Act of 1964', text: 'Prohibits employment discrimination based on race, color, religion, sex, or national origin. It also provides protection against retaliation for filing a complaint or participating in an investigation.' },

      { type: 'heading', text: 'California Fair Employment and Housing Act (FEHA)' },
      { type: 'paragraph', text: 'FEHA is one of the broadest anti-discrimination statutes in the nation. It prohibits employment discrimination based on race, religious creed, color, national origin, ancestry, physical disability, mental disability, medical condition, genetic information, marital status, sex, gender, gender identity, gender expression, age, sexual orientation, or military and veteran status.' },
      { type: 'bullets', items: [
        'Applies to employers with five or more employees.',
        'Covers all aspects of employment: hiring, firing, promotions, training, and benefits.',
        'Provides protection against harassment and retaliation.',
        'Requires employers to engage in an interactive process for disability accommodations.',
      ]},

      { type: 'callout', variant: 'tip', label: 'Committee Best Practice', text: 'As a screening committee member, ensure that every evaluation criterion is directly related to the job requirements listed in the position announcement. Avoid asking questions or making judgments based on any protected characteristic.' },
    ],
    type: 'tf',
    tfQuestions: [
      {
        id: "l1",
        statement: "Proposition 209 allows preferential treatment based on race in public employment.",
        answer: false,
        explanation: "Proposition 209 prohibits discrimination or preferential treatment by state and other public entities based on race, sex, color, ethnicity, or national origin."
      },
      {
        id: "l2",
        statement: "The FEHA and ADA prohibit employment discrimination based on race, color, national origin, sex, religion, age, or disabilities.",
        answer: true,
        explanation: "Both FEHA and ADA provide broad protections against employment discrimination on these bases."
      },
      {
        id: "l3",
        statement: "Title V only applies to private sector employers and does not cover community colleges.",
        answer: false,
        explanation: "Title V of the California Code of Regulations specifically establishes standards for California Community Colleges, including equal employment opportunity requirements."
      }
    ]
  },
  {
    id: 2,
    title: "Confidentiality",
    subtitle: "The critical importance of maintaining strict confidentiality throughout the screening process.",
    content: [
      { type: 'heading', text: 'Why Confidentiality Matters' },
      { type: 'paragraph', text: 'Confidentiality is one of the most fundamental obligations of every screening committee member. It protects applicants\' privacy, ensures the integrity of the hiring process, and shields the district from legal liability. Without strict confidentiality, the entire recruitment process can be compromised.' },

      { type: 'heading', text: 'Your Obligations as a Committee Member' },
      { type: 'paragraph', text: 'All committee members are held to a strict code of confidentiality throughout every step of the screening process — from the moment you are appointed to the committee and beyond the conclusion of the recruitment. This obligation does not end when the position is filled.' },
      { type: 'bullets', items: [
        'Do NOT disclose the names, qualifications, or any identifying information about applicants to anyone outside the committee.',
        'Do NOT discuss the committee\'s deliberations, rankings, or recommendations with non-committee members.',
        'Do NOT share interview questions before, during, or after the process.',
        'Do NOT reveal how many candidates applied or were interviewed.',
        'Do NOT discuss the strengths or weaknesses of individual candidates with anyone outside the committee.',
        'Keep all screening materials (applications, scoring rubrics, notes) secure and return them to HR at the conclusion of the process.',
      ]},

      { type: 'heading', text: 'Consequences of Breaching Confidentiality' },
      { type: 'callout', variant: 'warning', label: 'Serious Consequences', text: 'Violating confidentiality can result in being permanently restricted from serving on future screening committees. In severe cases, it may also lead to disciplinary action.' },
      { type: 'paragraph', text: 'If confidentiality is compromised at any point during the recruitment, the district may be required to close the entire recruitment and start the process over. This results in significant delays, additional costs, and loss of potentially qualified candidates.' },

      { type: 'heading', text: 'Common Confidentiality Pitfalls' },
      { type: 'bullets', items: [
        'Casually mentioning to a colleague that you recognized an applicant\'s name.',
        'Telling a friend that a mutual acquaintance applied for the position.',
        'Discussing with your department how many internal vs. external candidates applied.',
        'Leaving screening materials visible on your desk or computer screen.',
        'Sending committee-related emails to personal email accounts.',
      ]},

      { type: 'callout', variant: 'tip', label: 'Best Practice', text: 'If someone asks you about the recruitment, simply respond: "I\'m a member of the screening committee and I\'m not able to discuss any details about the process or the candidates." Redirect them to Human Resources for any general questions about the recruitment timeline.' },
    ],
    type: 'tf',
    tfQuestions: [
      {
        id: "c1",
        statement: "Committee members may discuss applicant qualifications with colleagues outside the committee to get additional perspectives.",
        answer: false,
        explanation: "All committee members are held to a strict code of confidentiality and must not discuss applicants outside the committee."
      },
      {
        id: "c2",
        statement: "If confidentiality is compromised, the entire recruitment may need to be closed.",
        answer: true,
        explanation: "Breaching confidentiality can have severe consequences, including closing the recruitment entirely and restarting the process."
      },
      {
        id: "c3",
        statement: "A committee member who violates confidentiality may be restricted from serving on future committees.",
        answer: true,
        explanation: "Violating confidentiality can result in being barred from future screening committee participation."
      }
    ]
  },
  {
    id: 3,
    title: "Diversity, Implicit Bias, and Microaggression",
    subtitle: "Recognizing and mitigating bias to build a more equitable hiring process.",
    content: [
      { type: 'heading', text: 'The Value of Diversity' },
      { type: 'paragraph', text: 'Research consistently demonstrates that diverse institutions produce better outcomes for students, faculty, and staff. A diverse workforce brings varied perspectives, experiences, and approaches that enrich the educational environment.' },
      { type: 'bullets', items: [
        'Student engagement and retention improve when students see themselves reflected in faculty and staff.',
        'Innovation in problem solving increases in diverse teams because different perspectives lead to more creative solutions.',
        'Students are better prepared for the "real world" when they learn and work in diverse environments.',
        'Campus diversity actively challenges stereotypes and broadens understanding for all members of the community.',
        'When students can see themselves in their leaders, they are more likely to aspire to leadership roles themselves.',
      ]},

      { type: 'heading', text: 'Understanding Implicit Bias' },
      { type: 'paragraph', text: 'Implicit biases are the unconscious attitudes, stereotypes, and assumptions that affect our understanding, actions, and decisions. Everyone has implicit biases — they are a natural product of how the brain processes information. The key is to recognize and actively work to mitigate them in the hiring process.' },

      { type: 'heading', text: 'The SEEDS Model™ of Bias' },
      { type: 'paragraph', text: 'The SEEDS Model, developed by the NeuroLeadership Institute, identifies five categories of implicit bias derived from how the brain processes information:' },
      { type: 'keyterm', label: 'Similarity Bias', text: '"People like me are better." We tend to favor people who are similar to us in background, interests, appearance, or experience. Example: Preferring a candidate who attended the same university you did.' },
      { type: 'keyterm', label: 'Expedience Bias', text: '"If it feels right, it must be true." We make snap judgments based on what feels familiar and easy. Example: Having a preconceived expectation of how a candidate should answer a question and dismissing alternative but valid responses.' },
      { type: 'keyterm', label: 'Experience Bias', text: '"My perceptions are accurate." We assume that our view of the world is the objective truth. Example: Believing that your personal interpretation of a candidate\'s response is the only valid one.' },
      { type: 'keyterm', label: 'Distance Bias', text: '"Closer is better than distant." We favor things that are closer to us in time or space. Example: Questioning the commitment of a candidate who lives out of state, assuming they might not stay long-term.' },
      { type: 'keyterm', label: 'Safety Bias', text: '"Bad is stronger than good." We weight negative information more heavily than positive information. Example: Allowing one perceived weakness to overshadow multiple strengths, or deciding not to select a candidate you perceive as being better qualified than you.' },

      { type: 'heading', text: 'Steps to Becoming an Active Bystander' },
      { type: 'paragraph', text: 'When you observe bias occurring during the screening process — whether from yourself or a fellow committee member — you have a responsibility to address it. The four-step model for active bystander intervention:' },
      { type: 'bullets', items: [
        'Step 1: Identify the Emergence of Bias — Recognize when a comment, evaluation, or decision may be influenced by bias rather than objective criteria.',
        'Step 2: Decide to Address the Situation — Commit to speaking up, even when it feels uncomfortable.',
        'Step 3: Know What to Do — Have strategies ready. You might say: "Let\'s refocus on the job-related criteria" or "Can we look at the rubric again?"',
        'Step 4: Take Action — Intervene constructively and respectfully. Your intervention protects the integrity of the process.',
      ]},

      { type: 'heading', text: 'Understanding Microaggressions' },
      { type: 'paragraph', text: 'Microaggressions are the everyday verbal, nonverbal, and environmental slights, snubs, or insults — whether intentional or unintentional — that communicate hostile, derogatory, or negative messages to people based on their membership in a marginalized group. As defined by Dr. Derald Wing Sue, microaggressions are based on the messages received, not the messages intended.' },

      { type: 'keyterm', label: 'Micro Assaults', text: 'The most overt type — intentional discriminatory actions or slurs. Example: Intentionally using the wrong pronouns for a candidate, or making a derogatory comment about a candidate\'s name.' },
      { type: 'keyterm', label: 'Micro Insults', text: 'Comments or behaviors that convey rudeness, insensitivity, or demean a person\'s identity. Example: Commenting on how well a candidate speaks English, implying surprise based on their ethnicity. Saying a candidate was "only given" a position because of their race or gender.' },
      { type: 'keyterm', label: 'Micro Invalidations', text: 'Comments that exclude, negate, or dismiss the experiences of marginalized groups. Examples: "When I look at you, I don\'t see color." "Everyone can succeed in this society if they work hard enough."' },
      { type: 'keyterm', label: 'Environmental Microaggressions', text: 'Messages conveyed through the physical environment or media that signal exclusion. Examples: Latinx people being predominantly portrayed as maids and gardeners in movies. Overrepresentation in media of African American men as criminals.' },

      { type: 'callout', variant: 'tip', label: 'During the Screening Process', text: 'Be mindful of how you discuss candidates. Avoid comments about accents, names, appearance, or personal circumstances. Focus exclusively on how each candidate\'s qualifications, experience, and responses align with the published job requirements.' },
    ],
    type: 'tf',
    tfQuestions: [
      {
        id: "d1",
        statement: "Microaggressions must be intentional to be considered harmful.",
        answer: false,
        explanation: "Microaggressions can be intentional or unintentional. They are defined by the messages received, not the messages intended."
      },
      {
        id: "d2",
        statement: "The SEEDS Model identifies five categories of implicit bias: Similarity, Expedience, Experience, Distance, and Safety.",
        answer: true,
        explanation: "The SEEDS Model, developed by the NeuroLeadership Institute, categorizes bias into these five areas to help people recognize and mitigate unconscious bias."
      },
      {
        id: "d3",
        statement: "Favoring a candidate because they attended a prestigious school is an example of the 'Experience' bias in the SEEDS model.",
        answer: false,
        explanation: "This is an example of 'Expedience' bias — making snap judgments based on what feels familiar and easy. It could also reflect 'Similarity' bias if you attended the same institution."
      }
    ]
  },
  {
    id: 4,
    title: "Recruitment Process",
    subtitle: "A step-by-step overview of the complete recruitment workflow from posting to final selection.",
    content: [
      { type: 'heading', text: 'Overview of the 7-Step Process' },
      { type: 'paragraph', text: 'The KCCD recruitment process follows a structured, seven-step workflow designed to ensure fairness, consistency, and compliance with all applicable laws and regulations. Each step builds upon the previous one, and committee members play a vital role at multiple stages.' },

      { type: 'heading', text: 'Step 1: Position Post' },
      { type: 'paragraph', text: 'The recruitment begins when a position is officially posted. The posting includes the job description, required and desired qualifications, salary range, and application deadline. The position is posted on the district website and may be advertised on additional job boards and professional networks.' },
      { type: 'callout', variant: 'info', label: 'Posting Period', text: 'All positions must remain posted for a minimum period to ensure adequate time for a diverse pool of candidates to learn about and apply for the opportunity. The posting period varies depending on the type of position.' },

      { type: 'heading', text: 'Step 2: First Committee Meeting' },
      { type: 'paragraph', text: 'The first committee meeting is critical for setting the foundation of the screening process. During this meeting:' },
      { type: 'bullets', items: [
        'Committee members receive training on their roles and responsibilities (this training!).',
        'The committee reviews the position announcement, job description, and required/desired qualifications.',
        'The EEO representative is introduced and their role is explained.',
        'The committee discusses and develops the screening criteria that will be used to evaluate applicants.',
        'The committee establishes the recruitment timeline, including key dates for screening, interviews, and recommendations.',
        'Confidentiality expectations are reviewed and acknowledged.',
      ]},

      { type: 'heading', text: 'Step 3: Submit Interview Questions' },
      { type: 'paragraph', text: 'After the first committee meeting, the committee develops and submits interview questions for HR review. Questions must be job-related, open-ended, and designed to assess candidates\' qualifications against the published criteria. HR reviews the questions to ensure legal compliance and consistency.' },

      { type: 'heading', text: 'Step 4: Review Candidates (Paper Screening)' },
      { type: 'paragraph', text: 'Committee members independently review all applications using the agreed-upon screening criteria. Each application is evaluated against the minimum and desired qualifications listed in the position announcement.' },
      { type: 'callout', variant: 'warning', label: 'Critical Reminder', text: 'Evaluate each candidate based solely on the materials they submitted and the published criteria. Do not consider any outside knowledge you may have about a candidate, and do not research candidates on social media or the internet.' },

      { type: 'heading', text: 'Step 5: Second Committee Meeting' },
      { type: 'paragraph', text: 'The committee reconvenes to compare screening results, reach consensus on which candidates meet the minimum qualifications, and determine which candidates will advance to the interview stage. The EEO representative monitors this process for fairness.' },

      { type: 'heading', text: 'Step 6: First Level Interview' },
      { type: 'paragraph', text: 'Selected candidates participate in a structured interview. All candidates are asked the same core questions in the same order. Committee members independently score each candidate using a standardized rubric. Follow-up or clarifying questions are permitted.' },

      { type: 'heading', text: 'Step 7: Second Level Interview' },
      { type: 'paragraph', text: 'Finalists from the first-level interview may advance to a second-level interview, typically conducted by the hiring administrator or a smaller panel. This interview may include a teaching demonstration, presentation, or other performance-based assessment relevant to the position.' },

      { type: 'callout', variant: 'tip', label: 'Key Takeaway', text: 'The structured nature of this process exists to protect both the candidates and the institution. Following each step carefully ensures that the best candidate is selected based on merit and job-related criteria.' },
    ],
    type: 'tf',
    tfQuestions: [
      {
        id: "r1",
        statement: "Interview questions are submitted before the first committee meeting.",
        answer: false,
        explanation: "The first committee meeting (Step 2) occurs before submitting interview questions (Step 3). Questions are developed after the committee has reviewed the position requirements."
      },
      {
        id: "r2",
        statement: "Candidates are reviewed after interview questions have been submitted.",
        answer: true,
        explanation: "Review of candidates (Step 4) follows submission of interview questions (Step 3) in the structured recruitment workflow."
      },
      {
        id: "r3",
        statement: "The recruitment process includes two levels of interviews.",
        answer: true,
        explanation: "The process includes a First Level Interview (Step 6) with the full committee and a Second Level Interview (Step 7) typically with the hiring administrator."
      }
    ]
  },
  {
    id: 5,
    title: "Roles of HR",
    subtitle: "How Human Resources supports and guides the screening committee throughout the recruitment process.",
    content: [
      { type: 'heading', text: 'The Role of Human Resources' },
      { type: 'paragraph', text: 'The role of Human Resources is to provide guidance to the screening committees while ensuring a fair and equitable recruitment process. HR does not make hiring decisions — that responsibility belongs to the screening committee and ultimately the hiring administrator. Instead, HR serves as a resource, facilitator, and compliance partner throughout the process.' },

      { type: 'heading', text: 'Before the Interviews' },
      { type: 'paragraph', text: 'HR plays an extensive role in preparing for a successful recruitment before interviews ever take place:' },
      { type: 'bullets', items: [
        'Assists with developing and posting the position announcement.',
        'Coordinates the formation of the screening committee, ensuring diverse representation.',
        'Provides screening committee training (this course) to all members.',
        'Reviews and approves interview questions for legal compliance.',
        'Prepares all necessary materials: applications, scoring rubrics, evaluation forms, and interview schedules.',
        'Ensures compliance with EEO requirements and Title V regulations.',
        'Conducts minimum qualification screening to verify that candidates meet the stated requirements.',
        'Coordinates logistics: room reservations, technology setup, candidate communication, and scheduling.',
      ]},

      { type: 'heading', text: 'Day of the Interviews' },
      { type: 'paragraph', text: 'On the day of interviews, HR is present to ensure that procedures are followed correctly:' },
      { type: 'bullets', items: [
        'Greets and checks in candidates as they arrive.',
        'Provides the committee with final instructions and reminders.',
        'Ensures that each candidate receives equal time and the same questions.',
        'Monitors for any procedural irregularities or potential bias.',
        'Handles any unexpected situations (candidate no-shows, technical difficulties, accommodations).',
        'Collects all evaluation materials at the conclusion of interviews for secure retention.',
      ]},

      { type: 'heading', text: 'After the Interviews' },
      { type: 'bullets', items: [
        'Facilitates the committee\'s deliberation and recommendation process.',
        'Ensures that recommendations are documented and forwarded to the appropriate administrator.',
        'Conducts reference checks and background verification.',
        'Coordinates the offer process with the selected candidate.',
        'Notifies unsuccessful candidates.',
        'Retains all recruitment records in compliance with record-retention policies.',
      ]},

      { type: 'heading', text: 'The EEO Representative' },
      { type: 'paragraph', text: 'An Equal Employment Opportunity (EEO) representative is assigned to each screening committee. The EEO representative is a trained observer who monitors the process for fairness and compliance.' },
      { type: 'bullets', items: [
        'Observes committee discussions for potential bias or inappropriate criteria.',
        'Has the authority to pause the process and consult with HR if concerns arise.',
        'Does NOT participate in scoring or ranking candidates.',
        'Provides a written report on the committee\'s adherence to EEO principles.',
      ]},

      { type: 'callout', variant: 'info', label: 'When in Doubt, Ask HR', text: 'If at any point during the process you are unsure about a procedure, a question\'s appropriateness, or how to handle a situation, contact your HR representative immediately. It is always better to ask than to risk compromising the recruitment.' },
    ],
    type: 'tf',
    tfQuestions: [
      {
        id: "h1",
        statement: "HR's role is to select the final candidate on behalf of the screening committee.",
        answer: false,
        explanation: "HR provides guidance and ensures fair process — the screening committee makes the recommendation, and the hiring administrator makes the final selection."
      },
      {
        id: "h2",
        statement: "Human Resources ensures a fair and equitable recruitment process.",
        answer: true,
        explanation: "A core function of HR is to ensure fairness and equity throughout the recruitment, from posting through final selection."
      },
      {
        id: "h3",
        statement: "HR is involved both before and during the interview process.",
        answer: true,
        explanation: "HR supports before the interviews with preparation, training, and logistics, and is present on the day of interviews to monitor procedures."
      }
    ]
  },
  {
    id: 6,
    title: "Purpose, Scope and Role of the Screening Committee",
    subtitle: "Understanding your critical role in selecting the most qualified candidates for KCCD.",
    content: [
      { type: 'heading', text: 'Purpose of the Screening Committee' },
      { type: 'paragraph', text: 'The role of the screening committee is to ensure the recommendation of the most viable candidate for the position based on objective, job-related criteria. The committee serves as the primary body responsible for evaluating applicants and providing informed recommendations to the hiring administrator.' },
      { type: 'paragraph', text: 'The committee does not have the authority to hire. Rather, its role is to identify and recommend qualified candidates who best meet the requirements of the position as described in the job announcement.' },

      { type: 'heading', text: 'Scope of the Committee\'s Work' },
      { type: 'bullets', items: [
        'Review all applications against established screening criteria.',
        'Develop and ask job-related interview questions.',
        'Evaluate candidates using standardized scoring rubrics.',
        'Engage in objective deliberation about candidate qualifications.',
        'Forward recommendations of viable candidates to the hiring administrator.',
        'Maintain complete confidentiality throughout the process.',
      ]},

      { type: 'heading', text: 'Responsibilities of Committee Members' },
      { type: 'paragraph', text: 'Each committee member has individual and collective responsibilities that are essential to the integrity of the process:' },
      { type: 'bullets', items: [
        'Attend all scheduled committee meetings and interviews — partial participation is not permitted.',
        'Complete the screening committee training before participating in any recruitment activities.',
        'Disclose any potential conflicts of interest (e.g., personal relationships with applicants) immediately.',
        'Evaluate each candidate independently before discussing with the committee.',
        'Base all evaluations exclusively on job-related criteria from the position announcement.',
        'Provide fair, consistent, and documented ratings for every candidate.',
        'Respect the diversity of opinions within the committee during deliberations.',
      ]},

      { type: 'heading', text: 'Tips for a Successful Recruitment' },
      { type: 'keyterm', label: 'Confirm Timeline Early', text: 'At the first committee meeting, establish all key dates — paper screening deadline, interview dates, deliberation meeting. Protect these dates on your calendar.' },
      { type: 'keyterm', label: 'Develop Strong, Thoughtful Interview Questions', text: 'Questions should be open-ended, job-related, and designed to reveal a candidate\'s qualifications, experience, and problem-solving abilities. Avoid yes/no questions and questions about personal life.' },
      { type: 'keyterm', label: 'Rate Fairly and Consistently', text: 'Use the scoring rubric for every candidate. Apply the same standards to each person. Take notes to support your ratings — they help during deliberation and provide documentation.' },
      { type: 'keyterm', label: 'Follow-Up Questions Are Allowed', text: 'If a candidate\'s response is unclear or incomplete, you may ask clarifying follow-up questions. These should probe deeper into the same topic, not introduce new subject areas.' },
      { type: 'keyterm', label: 'Only Move Viable Candidates Forward', text: 'The committee\'s recommendation should include only candidates who clearly meet the qualifications and demonstrated competence during the interview. It is acceptable — and sometimes necessary — to recommend fewer candidates than positions available, or to recommend not filling the position if no candidate is suitable.' },

      { type: 'heading', text: 'Committee Composition' },
      { type: 'paragraph', text: 'Screening committees are intentionally composed to reflect diversity in gender, ethnicity, position type, and organizational perspective. This diversity of viewpoints strengthens the evaluation process and helps identify the best candidates. Committee composition typically includes representation from the hiring department, other departments, and may include student or community representatives.' },

      { type: 'callout', variant: 'tip', label: 'Final Thought', text: 'Your participation on this committee is a significant responsibility. The decisions you make directly impact the quality of education, services, and leadership at KCCD. Approach this work with professionalism, objectivity, and a commitment to equity.' },
    ],
    type: 'mc',
    passRate: 80,
    mcQuestions: [
      // Section 1 – Legal
      {
        id: "m1",
        question: "Which California regulation establishes minimum hiring standards for community colleges and requires an Equal Employment Opportunity plan?",
        options: [
          "Proposition 209",
          "Title V of the California Code of Regulations",
          "The Americans with Disabilities Act",
          "The Fair Employment and Housing Act"
        ],
        correctIndex: 1,
        explanation: "Title V establishes minimum hiring standards and mandates that districts adopt and implement EEO plans."
      },
      {
        id: "m2",
        question: "Proposition 209 prohibits preferential treatment in public employment based on which of the following?",
        options: [
          "Educational background and work experience",
          "Race, sex, color, ethnicity, or national origin",
          "Age and veteran status only",
          "Religious affiliation and marital status"
        ],
        correctIndex: 1,
        explanation: "Proposition 209 amended the California Constitution to prohibit preferential treatment based on race, sex, color, ethnicity, or national origin in public employment, education, and contracting."
      },
      // Section 2 – Confidentiality
      {
        id: "m3",
        question: "Which of the following actions violates confidentiality requirements for screening committee members?",
        options: [
          "Discussing candidate evaluations only during official committee meetings",
          "Sharing an applicant's resume with a colleague outside the committee",
          "Using the approved scoring rubric to rate candidates",
          "Asking job-related follow-up questions during an interview"
        ],
        correctIndex: 1,
        explanation: "All application materials, discussions, and deliberations are strictly confidential and must not be shared with anyone outside the committee."
      },
      {
        id: "m4",
        question: "What should a committee member do if someone outside the committee asks about the applicant pool?",
        options: [
          "Share general information but not specific names",
          "Decline to provide any information and refer them to HR",
          "Confirm or deny whether specific people applied",
          "Share information only if the person is a supervisor"
        ],
        correctIndex: 1,
        explanation: "Committee members must not confirm, deny, or discuss any aspect of the applicant pool or process with anyone outside the committee."
      },
      // Section 3 – Diversity, Bias & Microaggressions
      {
        id: "m5",
        question: "In the SEEDS Model™ of unconscious bias, what does 'Similarity Bias' refer to?",
        options: [
          "Favoring candidates with the most experience",
          "Preferring candidates who are similar to ourselves",
          "Giving higher scores to the first candidate interviewed",
          "Judging candidates based on a single strong trait"
        ],
        correctIndex: 1,
        explanation: "Similarity Bias is the tendency to favor people who look, think, or act like us, which can undermine equitable evaluation."
      },
      {
        id: "m6",
        question: "Which of the following is an example of a microaggression during an interview?",
        options: [
          "Asking a candidate to describe their relevant experience",
          "Telling a candidate 'You speak English really well' based on their appearance",
          "Using the standardized scoring rubric for all candidates",
          "Asking a follow-up question to clarify a response"
        ],
        correctIndex: 1,
        explanation: "Comments that express surprise at a person's abilities based on their appearance or background are microaggressions that convey bias."
      },
      // Section 4 – Recruitment Process
      {
        id: "m7",
        question: "What is the correct first step in the recruitment process after a position is approved?",
        options: [
          "Schedule interviews with candidates",
          "Develop screening criteria and the job posting",
          "Form the screening committee",
          "Begin reference checks"
        ],
        correctIndex: 1,
        explanation: "The recruitment process begins with developing the job posting and screening criteria before forming the committee or scheduling interviews."
      },
      {
        id: "m8",
        question: "What type of interview questions should the screening committee develop?",
        options: [
          "Simple yes/no questions for efficiency",
          "Questions about the candidate's personal background",
          "Strong, open-ended, and job-related questions",
          "Questions copied from generic online templates without customization"
        ],
        correctIndex: 2,
        explanation: "Questions should be open-ended, job-related, and designed to reveal qualifications and problem-solving abilities relevant to the position."
      },
      // Section 5 – Roles of HR
      {
        id: "m9",
        question: "What is the primary role of the EEO Representative on the screening committee?",
        options: [
          "To select the most qualified candidate",
          "To ensure the process is fair, equitable, and free from bias",
          "To write the job posting and interview questions",
          "To make the final hiring decision"
        ],
        correctIndex: 1,
        explanation: "The EEO Representative monitors the process to ensure fairness, equity, and compliance with equal opportunity policies."
      },
      // Section 6 – Committee Role
      {
        id: "m10",
        question: "What is the screening committee's primary responsibility?",
        options: [
          "To hire the candidate directly",
          "To recommend viable candidates based on objective, job-related criteria",
          "To negotiate salary with candidates",
          "To write the job description"
        ],
        correctIndex: 1,
        explanation: "The committee recommends viable candidates based on objective, job-related criteria. It does not have direct hiring authority."
      }
    ]
  }
];
