import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTopLevelPages, getPageBySlug } from '../../lib/data';
import { GraduationCap, Briefcase, Globe, FileCheck, Users, Star } from 'lucide-react';
import Testimonials from '../../components/Testimonials';

// Destination specific data
const destinationData = {
  'study-in-uk': {
    banner: '/assets/images/study-in-uk-images/study-in-uk.jpg',
    flag: '🇬🇧',
    country: 'United Kingdom',
    desc: '',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose the UK?',
        img: '/assets/images/study-in-uk-images/why-choose-uk.jpg',
        text: 'The United Kingdom is home to some of the world\'s most prestigious universities, including Oxford, Cambridge, Imperial College London and the London School of Economics. A UK degree is recognised and respected by employers and academic institutions globally, giving graduates a significant competitive advantage.\n\nThe standard duration of an undergraduate degree in the UK is three years, and a master\'s degree typically takes just one year, making it one of the most time-efficient and cost-effective study destinations in the world.',
      },
      {
        title: 'Top Universities in the UK',
        img: '/assets/images/study-in-uk-images/top-uni-in-uk.jpg',
        text: 'The UK is home to some of the world\'s most prestigious and highly ranked universities, consistently attracting hundreds of thousands of international students each year. Oxford, Cambridge, Imperial College London, UCL, the London School of Economics and the University of Edinburgh are among the most globally respected institutions.\n\nOther outstanding universities including the University of Manchester, King\'s College London, the University of Bristol, Durham University and the University of Warwick offer diverse and industry relevant programmes across all academic disciplines.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/study-in-uk-images/campus-and-cpommunity.jpg',
        text: 'UK universities offer vibrant and diverse campus environments that promote academic excellence, cultural exchange and personal development. With over 600,000 international students from 180+ countries, campuses across the UK are truly multicultural and welcoming communities.\n\nStudents have access to world class libraries, research facilities, student unions, sports centres and cultural societies. Cities like London, Manchester, Edinburgh and Birmingham offer rich cultural life alongside excellent academic resources and student support services.',
      },
      {
        title: 'Life in the UK',
        img: '/assets/images/study-in-uk-images/life-in-ul.jpg',
        text: 'Studying in the UK means living in one of the world\'s most dynamic and culturally rich environments. From the iconic streets of London and the historic charm of Oxford to the vibrant cities of Manchester, Birmingham and Edinburgh, students enjoy an extraordinary range of experiences.\n\nStudents have access to affordable public transport, student discounts and part time work opportunities of up to 20 hours per week during term time. The UK\'s multicultural society, world class arts scene and diverse communities make it an enriching place to live and study.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/study-in-uk-images/languageperpration.jpg',
        text: 'English language proficiency is an essential admission requirement for most UK universities. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen institution and programme.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test widely accepted by UK universities.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in the UK',
        img: '/assets/images/study-in-uk-images/scholarshiip-in-uk.jpg',
        text: 'The UK offers some of the most prestigious scholarship opportunities for international students. The Chevening Scholarship, funded by the UK government, covers full tuition, living costs and flights for outstanding students from around the world.\n\nOther opportunities include the GREAT Scholarship programme, Commonwealth Scholarships and numerous university-specific bursaries and merit awards. At GGE, we help students identify and apply for the most suitable funding options based on their academic profile and circumstances.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/study-in-uk-images/our-services.jpg',
        text: 'At GGE, our counsellors guide you at every stage of your UK study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
  'study-in-usa': {
    banner: '/assets/images/study-in-usa-image/study-in-usa.jpg',
    flag: '🇺🇸',
    country: 'United States of America',
    desc: '',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose the USA?',
        img: '/assets/images/study-in-usa-image/why--choose-usa.jpg',
        text: 'The United States hosts the largest number of international students in the world and is home to globally renowned institutions including Harvard, MIT, Stanford and Yale. American universities consistently dominate the QS and Times Higher Education world rankings, offering unmatched academic excellence across virtually every discipline.\n\nThe US university system is known for its flexibility — students can explore multiple subjects before declaring a major, switch programmes and customise their academic path, making it ideal for students seeking a broad, well rounded education.',
      },
      {
        title: 'Top Universities in the USA',
        img: '/assets/images/study-in-usa-image/to[-uni-in-usa.jpg',
        text: 'The USA is home to the world\'s most prestigious universities, consistently ranked at the very top of global university rankings. Harvard, MIT, Stanford, Yale, Princeton, Columbia, University of Chicago and Caltech are among the most recognised academic institutions on the planet.\n\nBeyond the Ivy League, thousands of accredited universities across states including California, New York, Texas and Massachusetts offer outstanding programmes in engineering, business, medicine, law, arts and technology.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/study-in-usa-image/camous-and-commuunity.jpg',
        text: 'Campus life in America is vibrant and comprehensive. Universities offer on-campus housing, dining, sports facilities, research labs, career centres and thousands of student clubs and societies. The sheer scale of American campuses means students have access to resources unmatched anywhere else in the world.\n\nThe diverse social environment across states like New York, California, Texas and Massachusetts ensures students experience a truly global lifestyle, building lifelong friendships and professional networks across all disciplines.',
      },
      {
        title: 'Life in the USA',
        img: '/assets/images/study-in-usa-image/life-in-usa.jpg',
        text: 'Living in the USA as an international student is an enriching experience, offering exposure to one of the world\'s most diverse and dynamic societies. From the iconic skyline of New York and the innovation hub of Silicon Valley to the cultural richness of Chicago and Boston, every city offers a unique lifestyle.\n\nInternational students can work up to 20 hours per week on campus during their studies, gaining valuable experience while managing living costs. The USA\'s modern infrastructure, vibrant arts scene and multicultural communities make it an outstanding place to live and grow.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/study-in-usa-image/languageprepration.jpg',
        text: 'English language proficiency is an essential admission requirement for most US universities. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen institution and programme.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test widely accepted by US universities.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in the USA',
        img: '/assets/images/study-in-usa-image/scholarship-in-usa.jpg',
        text: 'The USA offers some of the most generous scholarship opportunities for international students. The Fulbright Program is the most prestigious US government scholarship, while many universities offer merit based scholarships, graduate assistantships and research fellowships that can significantly reduce or fully cover tuition costs.\n\nAt GGE, we help students explore all available financial aid options and identify the most suitable scholarships and funding opportunities based on their academic profile, field of study and financial circumstances.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/study-in-usa-image/our-services.jpg',
        text: 'At GGE, our counsellors guide you at every stage of your USA study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
  'study-in-canada': {
    banner: '/assets/images/study-incountry-images/study-in-cand-new-image.jpeg',
    flag: '🇨🇦',
    country: 'Canada',
    desc: '',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose Canada?',
        img: '/assets/images/canada-images/why-can.jpg',
        text: 'Canada is a world renowned destination for higher education, celebrated for its commitment to academic excellence, welcoming multicultural society, and unparalleled quality of life. Students from across the globe are drawn to Canadian universities because they consistently rank among the best globally, offering degrees that are respected by employers worldwide.\n\nWith affordable tuition compared to the UK and USA, a safe and inclusive environment, and strong post study work opportunities, Canada remains one of the top choices for international students seeking a bright and secure future.',
      },
      {
        title: 'Top Universities in Canada',
        img: '/assets/images/canada-images/top-uni-in-can.jpg',
        text: 'Canada is home to some of the world\'s most prestigious and highly ranked universities, consistently attracting a large number of international students. These institutions are renowned for their academic excellence, cutting edge research, and diverse, welcoming campus communities.\n\nLeading the national rankings are the University of Toronto, McGill University, and the University of British Columbia, often referred to as the "U15" group of Canada\'s top research universities, offering world class programmes across all disciplines.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/canada-images/campus.jpg',
        text: 'Canada\'s universities are renowned not just for academic excellence, but for being deeply integrated into vibrant, welcoming communities. Historic campuses with stunning architecture seamlessly connect to lively, pedestrian friendly towns and city centres.\n\nStudents walk along scenic paths, relax in central parks and socialise at local cafes. The community aspect thrives, with residents and students sharing spaces, creating a truly enriching, immersive and culturally diverse academic experience.\n\nUniversity student services, clubs, societies and cultural organisations ensure that every international student feels welcomed, supported and connected from the very first day of arrival.',
      },
      {
        title: 'Life in Canada',
        img: '/assets/images/canada-images/life-in-can.jpg',
        text: 'Canada offers an exciting lifestyle, combining modern cities, cultural diversity and beautiful natural surroundings. From the vibrant atmosphere of Toronto and Vancouver to the relaxed lifestyle of Calgary, Montreal and Ottawa, students enjoy a wide variety of experiences.\n\nWith multicultural communities, stunning landscapes, recreational activities and modern facilities, Canada provides an enriching living experience. International students can work up to 20 hours per week, access excellent public transport and build valuable global exposure.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/canada-images/LanguagePreparation.jpg',
        text: 'English language proficiency is an essential admission requirement for most Canadian universities. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen university and programme.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test widely accepted by Canadian universities.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in Canada',
        img: '/assets/images/canada-images/scholarship-in-can.jpg',
        text: 'Studying in Canada is an investment in your future, and scholarships can help make your education more affordable. Canadian universities offer various opportunities for eligible international students based on academic achievements, outstanding performance and chosen fields of study.\n\nOpportunities include merit based awards, international student scholarships, tuition fee reductions and postgraduate research funding. At GGE, we help students explore and identify the most suitable scholarships based on their academic profiles and financial circumstances.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/canada-images/our-services.jpg',
        text: 'At GGE, our counsellors guide you at every stage of your Canadian study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
  'study-in-australia': {
    banner: '/assets/images/study-incountry-images/studysutralia.jpeg',
    flag: '🇦🇺',
    country: 'Australia',
    desc: 'Your Gateway to World-Class Education in Australia — Expert Guidance from Application to Arrival.',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose Australia?',
        img: '/assets/images/australia-images/why-choose-aus.jpeg',
        text: 'Australia is a leading destination for international students, offering globally recognised qualifications, high academic standards and innovative learning environments. Its universities combine academic excellence with practical learning, research opportunities and industry focused programmes across a wide range of disciplines.\n\nWith a multicultural society, modern educational facilities and excellent student support services, Australia provides an enriching environment for academic growth, personal development and international exposure, helping students build a strong foundation for their future careers.',
      },
      {
        title: 'Top Universities in Australia',
        img: '/assets/images/australia-images/top-uni.jpeg',
        text: 'Australia is home to some of the world\'s leading universities, recognised for their academic excellence, innovative research and internationally respected qualifications. Institutions such as The University of Melbourne, The University of Sydney, Monash University, UNSW Sydney, Australian National University and The University of Queensland attract students from around the world.\n\nOther renowned institutions, including RMIT University, Deakin University, Curtin University, Griffith University, Macquarie University and the University of Technology Sydney, offer diverse academic programmes across multiple disciplines.\n\nWith study options in business, information technology, engineering, healthcare, education and scientific research, students can explore a wide range of opportunities to match their academic backgrounds, career aspirations and future goals.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/australia-images/campus-and-comm.jpeg',
        text: 'Australian universities offer vibrant campus environments that promote academic excellence, collaboration and personal development. With modern libraries, advanced research facilities and well equipped learning spaces, students benefit from an engaging educational experience.\n\nBeyond academics, students can participate in cultural events, sports, student societies and social activities, providing opportunities to build friendships, explore new interests and connect with diverse communities. Dedicated student support services also help international students settle into university life with confidence.',
      },
      {
        title: 'Life in Australia',
        img: '/assets/images/australia-images/life-in-aus.jpeg',
        text: 'Australia offers an exciting lifestyle, combining modern cities, cultural diversity and beautiful natural surroundings. From the vibrant atmosphere of Sydney and Melbourne to the relaxed lifestyle of Adelaide, Brisbane and Perth, students can enjoy a variety of experiences while pursuing their education.\n\nWith its multicultural communities, beautiful beaches, recreational activities and modern facilities, Australia provides an enriching living experience. International students can explore different accommodation options, access public transportation and, if eligible, undertake part time employment in accordance with their visa conditions. Living in Australia encourages independence, personal growth and valuable international exposure.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/australia-images/lang-prepartaion.jpeg',
        text: 'English language proficiency is an essential admission requirement for most Australian universities. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen university and programme.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test widely accepted by Australian universities.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in Australia',
        img: '/assets/images/australia-images/Scholarship.jpeg',
        text: 'Studying in Australia is an investment in your future, and scholarships can help make your education more affordable. Australian universities and education providers offer various scholarship opportunities for eligible international students based on academic achievements, outstanding performance, chosen fields of study and research potential.\n\nThese opportunities may include merit based awards, international student scholarships, tuition fee reductions and postgraduate research funding. Scholarship values, eligibility criteria and application deadlines vary between institutions, and some awards require a separate application.\n\nAt Global Group of Education (GGE), we help students explore available scholarships and identify suitable opportunities based on their academic profiles, study preferences and financial circumstances.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/australia-images/our-services-aus.jpeg',
        text: 'At GGE, our counsellors guide you at every stage of your Australian study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
  'study-in-hungary': {
    banner: '/assets/images/study-incountry-images/study-in-hungry.jpg',    flag: '🇭🇺',
    country: 'Hungary',
    desc: 'Study in the heart of Europe with EU-recognised degrees and affordable tuition. Apply for the Stipendium Hungaricum scholarship with full GGE support.',
    article: [
      { type: 'heading', text: 'Why Study in Hungary?' },
      { type: 'para', text: 'Hungary has emerged as one of the most attractive study destinations in Europe, particularly for students seeking EU-accredited degrees at affordable tuition fees. Located in the heart of Central Europe, Hungary offers a rich cultural heritage, a high standard of education, and a welcoming environment for international students.' },
      { type: 'para', text: 'Hungarian universities — especially in fields like medicine, dentistry, pharmacy, engineering, and business — have strong international reputations. Degrees earned in Hungary are recognised across the European Union and globally, opening doors to careers worldwide.' },
      { type: 'heading', text: 'Student Life in Hungary' },
      { type: 'para', text: 'Budapest, the capital city, is frequently voted one of the most beautiful and livable cities in Europe. Its vibrant nightlife, historic architecture, affordable living costs, and thriving international student community make it a fantastic place to live and study. Other university cities like Debrecen, Pécs, and Miskolc also offer excellent student environments.' },
      { type: 'para', text: 'The cost of living in Hungary is significantly lower than in Western Europe. Students can enjoy a comfortable lifestyle on a modest budget, with affordable accommodation, food, transport, and entertainment options throughout the country.' },
      { type: 'heading', text: 'Schengen Zone Access' },
      { type: 'para', text: 'As a member of the Schengen Area, a Hungarian student residence permit allows you to travel freely across 26 European countries. This is a huge advantage for students who want to explore Europe, attend conferences, or pursue internships in other EU countries during their studies.' },
      { type: 'heading', text: 'Stipendium Hungaricum Scholarship' },
      { type: 'para', text: 'The Stipendium Hungaricum is a prestigious Hungarian government scholarship that covers full tuition fees, provides a monthly stipend for living expenses, and includes accommodation support. It is available to students from partner countries including Pakistan. GGE has extensive experience guiding students through the competitive Stipendium Hungaricum application process.' },
      { type: 'heading', text: 'Hungary Student Visa' },
      { type: 'para', text: 'Pakistani students require a national visa (Type D) to study in Hungary, which then converts to a residence permit upon arrival. Requirements include an acceptance letter from a Hungarian university, proof of financial means, health insurance, and accommodation confirmation. GGE will prepare and submit your complete visa application.' },
    ],
    highlights: [
      { icon: GraduationCap, title: 'European Education',         desc: 'EU-accredited degrees recognised across Europe and globally.' },
      { icon: FileCheck,     title: 'Schengen Zone Access',       desc: 'Free movement across 26 Schengen European countries.' },
      { icon: Star,          title: 'Stipendium Hungaricum',      desc: 'Government scholarship covering tuition and accommodation.' },
      { icon: Briefcase,     title: 'Affordable Tuition',         desc: 'High-quality education at significantly lower costs than UK/USA.' },
      { icon: Globe,         title: 'Medical & Engineering',      desc: 'Top programs in medicine, dentistry, and engineering.' },
      { icon: Users,         title: 'GGE Support',                desc: 'Direct intake partnerships with Hungarian universities.' },
    ],
  },
  'study-in-uae': {
    banner: '/assets/images/study-incountry-images/UAEstudy.jpg',
    flag: '🇦🇪',
    country: 'United Arab Emirates',
    desc: 'Study at NYU Abu Dhabi, Heriot-Watt or Middlesex Dubai. Benefit from a tax-free economy, fast admissions, and GGE\'s official UAE university partnerships.',
    article: [
      { type: 'heading', text: 'Why Study in the UAE?' },
      { type: 'para', text: 'The United Arab Emirates has rapidly transformed into a world class education hub, attracting students from across Asia, Africa, and beyond. With over 70 universities and branch campuses of globally renowned institutions — including NYU Abu Dhabi, Heriot-Watt University Dubai, Middlesex University Dubai, and the University of Birmingham Dubai — the UAE offers internationally recognised degrees in a modern, dynamic environment.' },
      { type: 'para', text: 'Studying in the UAE means you benefit from Western-standard education without travelling far from home. The cultural proximity, familiar cuisine, and strong Pakistani community make the UAE a comfortable transition for Pakistani students.' },
      { type: 'heading', text: 'Student Life in the UAE' },
      { type: 'para', text: 'Dubai and Abu Dhabi are two of the most exciting and cosmopolitan cities in the world. Students enjoy world class infrastructure, modern campuses, state-of-the-art facilities, and a safe, secure environment. The UAE\'s multicultural society — with residents from over 200 nationalities — creates a truly global campus experience.' },
      { type: 'para', text: 'The UAE offers a tax-free environment, excellent transport links, and a thriving social scene. Students can access internship and part time work opportunities with some of the world\'s leading multinational companies headquartered in Dubai and Abu Dhabi.' },
      { type: 'heading', text: 'Career & Business Opportunities' },
      { type: 'para', text: 'The UAE is a global hub for finance, trade, logistics, tourism, and technology. Graduating from a UAE university gives you direct access to one of the most dynamic job markets in the world. Dubai\'s free zones and Abu Dhabi\'s ADGM attract Fortune 500 companies, creating abundant career opportunities for graduates across all disciplines.' },
      { type: 'heading', text: 'Scholarships & Funding' },
      { type: 'para', text: 'Several UAE universities offer merit based scholarships and tuition discounts for high achieving international students. Additionally, the UAE government offers scholarships through various federal programmes. GGE, as an official representative of multiple UAE university partners, can help you secure the best available scholarships and financial support.' },
      { type: 'heading', text: 'UAE Student Visa' },
      { type: 'para', text: 'International students in the UAE are issued a Student Residence Visa sponsored by their university. The process is straightforward — once you receive your offer letter, the university handles the visa sponsorship. Requirements include passport copies, photos, medical fitness, and Emirates ID registration. GGE will coordinate with the university to ensure your visa is processed smoothly and on time.' },
    ],
    highlights: [
      { icon: GraduationCap, title: 'Global Branch Campuses',     desc: 'NYU, Heriot-Watt, Middlesex and 70+ universities in UAE.' },
      { icon: FileCheck,     title: 'Fast Admissions',            desc: 'Quick processing with rolling intakes throughout the year.' },
      { icon: Star,          title: 'Tax-Free Income',            desc: 'Work in a tax-free economy post-graduation.' },
      { icon: Briefcase,     title: 'Business Hub',               desc: 'Dubai and Abu Dhabi are global centres for business & finance.' },
      { icon: Globe,         title: 'Modern Infrastructure',      desc: 'World-class facilities, technology and student campuses.' },
      { icon: Users,         title: 'GGE Partners',               desc: 'Official representatives of UAE university partners.' },
    ],
  },
  'study-in-europe': {
    banner: '/assets/images/euorope-images/study-in-europe.jpg',
    flag: '🇪🇺',
    country: 'Europe',
    desc: '',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose Europe?',
        img: '/assets/images/euorope-images/why-choose-euroep.jpg',
        text: 'Europe is one of the world\'s most diverse and historically rich study destinations, home to some of the oldest and most prestigious universities on the planet. From the University of Bologna to modern research powerhouses like ETH Zurich and TU Munich, Europe offers world class education across every discipline.\n\nMany European countries offer tuition free or very low cost education even for international students, particularly in Germany, Norway and Austria, making Europe an outstanding choice for high quality education at a fraction of the cost of UK, USA or Australia.',
      },
      {
        title: 'Top Universities in Europe',
        img: '/assets/images/euorope-images/top-uni-.jpg',
        text: 'Europe is home to some of the world\'s most prestigious universities, consistently recognised for their academic excellence, innovative research and globally respected qualifications. Institutions such as ETH Zurich, TU Munich, KU Leuven, University of Amsterdam and Sciences Po attract students from every corner of the globe.\n\nOther renowned institutions including the University of Edinburgh, Trinity College Dublin, Politecnico di Milano and Humboldt University Berlin offer diverse programmes across engineering, business, medicine, arts and scientific research.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/euorope-images/community-and-campus.jpg',
        text: 'European universities offer vibrant campus environments deeply integrated into some of the world\'s most iconic and culturally rich cities. From Berlin and Paris to Amsterdam, Vienna, Prague and Barcelona, students experience a unique blend of academic excellence and cultural immersion.\n\nCampus life is dynamic, with strong international student communities, cultural events, sports societies and excellent student welfare support, ensuring every international student feels welcomed, connected and supported throughout their studies.',
      },
      {
        title: 'Life in Europe',
        img: '/assets/images/euorope-images/life-in-europe.jpg',
        text: 'Studying in Europe means living in some of the world\'s most beautiful and historically significant cities. Each destination offers a unique blend of history, art, modern infrastructure and vibrant student culture, providing an enriching experience beyond the classroom.\n\nThe cost of living varies by country, but Central and Eastern European countries like Hungary, Poland and Czech Republic offer a very affordable lifestyle. Students enjoy rich social and cultural experiences, easy travel across the continent and access to excellent public transportation networks.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/euorope-images/languageproepration.jpg',
        text: 'English language proficiency is an essential admission requirement for most European universities offering English taught programmes. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen university and country.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test accepted by many European institutions.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in Europe',
        img: '/assets/images/euorope-images/scholarship-in-europ.jpg',
        text: 'Europe offers some of the most generous scholarship opportunities for international students. The Erasmus+ programme is Europe\'s flagship scholarship scheme, funding thousands of students each year across multiple disciplines and countries.\n\nCountry-specific scholarships such as the DAAD in Germany, Eiffel in France, Holland Scholarship in the Netherlands and Stipendium Hungaricum in Hungary offer substantial financial support. At GGE, we help students identify and apply for the right European scholarship opportunities.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/euorope-images/our-services.jpg',
        text: 'At GGE, our counsellors guide you at every stage of your European study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
  'study-in-new-zealand': {
    banner: '/assets/images/study-in-newzealand-images/study-in-newzealand.jpg',
    flag: '🇳🇿',
    country: 'New Zealand',
    desc: '',
    article: [],
    highlights: [],
    contentCards: [
      {
        title: 'Why Choose New Zealand?',
        img: '/assets/images/study-in-newzealand-images/why-choose-nz.jpg',
        text: 'New Zealand is an increasingly popular study destination, offering internationally recognised qualifications, a safe and welcoming environment, and stunning natural landscapes. All eight of New Zealand\'s universities rank in the top 3% of universities worldwide, making it a destination of genuine academic excellence.\n\nNew Zealand universities are known for their practical, research led approach to education. Students benefit from small class sizes, strong lecturer-student relationships and access to cutting edge research facilities across disciplines including agriculture, environmental science, engineering, business and healthcare.',
      },
      {
        title: 'Top Universities in New Zealand',
        img: '/assets/images/study-in-newzealand-images/top-uni-nz.jpg',
        text: 'New Zealand is home to eight world-ranked universities, all consistently recognised for their academic excellence, innovative research and globally respected qualifications. The University of Auckland, University of Otago and Victoria University of Wellington are among the most prestigious institutions attracting students from around the world.\n\nOther leading institutions including the University of Canterbury, Lincoln University, Massey University and AUT University offer diverse programmes across engineering, business, health sciences, creative arts and agricultural sciences.',
      },
      {
        title: 'Campus and Community',
        img: '/assets/images/study-in-newzealand-images/campus-and-community.jpg',
        text: 'New Zealand universities offer vibrant campus environments set against some of the world\'s most breathtaking natural landscapes. Cities like Auckland, Wellington, Christchurch and Dunedin offer excellent student communities, modern facilities and an extraordinary quality of life.\n\nBeyond academics, students can participate in cultural events, sports clubs, student societies and outdoor activities, building lasting friendships and connections. Dedicated international student support services ensure every student settles comfortably into university life.',
      },
      {
        title: 'Life in New Zealand',
        img: '/assets/images/study-in-newzealand-images/life-in-nz.jpg',
        text: 'New Zealand is consistently ranked among the safest and most peaceful countries in the world, offering students an extraordinary lifestyle combining modern city living with stunning natural surroundings. From beaches and mountains to vibrant city centres, students enjoy unparalleled experiences.\n\nInternational students can work up to 20 hours per week during studies and full time during scheduled holidays. With excellent public transport, affordable living options and a multicultural society, New Zealand provides an enriching and fulfilling student experience.',
      },
      {
        title: 'Language Preparation',
        img: '/assets/images/study-in-newzealand-images/languagepreparation.jpg',
        text: 'English language proficiency is an essential admission requirement for most New Zealand universities. Students can demonstrate their English language ability through recognised English proficiency tests, depending on their chosen institution and programme.\n\n• IELTS Academic: An internationally recognised English language test assessing listening, reading, writing and speaking skills.\n\n• PTE Academic: A computer based English proficiency test widely accepted by New Zealand universities.\n\nOther accepted qualifications may include LanguageCert, TOEFL iBT, Cambridge English and other university approved English language tests, subject to individual institutional requirements.',
      },
      {
        title: 'Scholarships in New Zealand',
        img: '/assets/images/study-in-newzealand-images/scholarship-in-nz.jpg',
        text: 'New Zealand offers a range of scholarship opportunities for international students. The New Zealand Excellence Awards, funded by the New Zealand government, provide significant financial support for high achieving international students across various disciplines.\n\nUniversities also offer their own merit scholarships, bursaries and research funding opportunities. At GGE, we help students explore all available scholarship options and identify the most suitable funding based on their academic profile and financial circumstances.',
      },
      {
        title: 'Our Services',
        img: '/assets/images/study-in-newzealand-images/our-service.jpg',
        text: 'At GGE, our counsellors guide you at every stage of your New Zealand study journey.\n\n• Consultation & University Selection\n\n• Admission & Document Assistance\n\n• Scholarship & English Language Guidance\n\n• SOP & Student Visa Guidance\n\n• Pre-Departure Assistance',
      },
    ],
  },
};

export async function generateStaticParams() {
  const pages = getTopLevelPages();
  return pages
    .filter((p) => p.slug !== 'about-us' && p.slug !== 'contact-us' && p.slug !== 'faq')
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return { title: 'Page Not Found | Global Group of Education' };
  return {
    title: `${page.cleanTitle} | Global Group of Education`,
    description: page.meta_description || 'Global Group of Education - International Student Consultancy',
  };
}

export default async function DynamicSlugPage({ params }) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  const isDestination = slug.startsWith('study-in-') || slug === 'choose-your-destination';
  const destInfo = destinationData[slug] || null;

  // Smart title casing: abbreviations stay ALL-CAPS, 'in' stays lowercase, rest Title Case
  const ABBRS = new Set(['uk', 'usa', 'uae', 'aus', 'nz']);
  const LOWER_WORDS = new Set(['in', 'of', 'the', 'and', 'a', 'an']);
  const formattedTitle = page.cleanTitle
    .split(' ')
    .map((word, i) => {
      const w = word.toLowerCase();
      if (ABBRS.has(w)) return word.toUpperCase();
      if (i !== 0 && LOWER_WORDS.has(w)) return w;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');

  return (
    <div>
      {/* Banner */}
      <div className="relative text-white text-center overflow-hidden" style={{ minHeight: '460px' }}>
        <div className="absolute inset-0 z-0">
          <img
            src={destInfo?.banner || '/assets/images/about-bg.jpg'}
            alt={page.cleanTitle}
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0" style={{ background: 'rgba(8,15,36,0.30)' }}></div>
        </div>
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-16 px-6 lg:px-10">
          <h1 style={{ fontSize: '44px', lineHeight: '54px', fontWeight: '700', color: '#fff' }}>{formattedTitle}</h1>
          {(destInfo?.desc && slug !== 'study-in-australia') && (
            <p style={{ fontSize: '14px', color: '#fff', fontWeight: '400' }} className="max-w-2xl mx-auto mt-4 leading-relaxed">{destInfo?.desc || page.meta_description}</p>
          )}
        </div>
      </div>

      {/* Destination highlights cards */}
      {destInfo && destInfo.highlights.length > 0 && (
        <section className="bg-gray-50 py-10">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <div className="text-center mb-8">
              <h2 className="text-[#0b1a37] font-semibold">Key Highlights</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {destInfo.highlights.map((h) => (
                <div key={h.title} className="group relative bg-white rounded-xl border border-[#fbaf1b]/20 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                    style={{ backgroundImage: `url(${destInfo.banner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="absolute inset-0" style={{ background: 'rgba(8,15,36,0.75)' }}></div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-lg bg-[#162544] group-hover:bg-[#fbaf1b] flex items-center justify-center mb-3 transition-colors duration-300">
                      <h.icon size={20} className="text-white" />
                    </div>
                    <h3 className="text-[#0b1a37] group-hover:text-white font-semibold text-sm mb-1 transition-colors duration-300">{h.title}</h3>
                    <p className="text-gray-500 group-hover:text-gray-200 text-xs leading-relaxed transition-colors duration-300">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Content — hide if contentCards exist */}
      {(!destInfo?.contentCards?.length || destInfo?.article?.length > 0) && (
      <section className="bg-white py-10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div className="bg-white rounded-xl border border-[#fbaf1b]/30 shadow-sm p-6 mb-6">

                {/* Destination article content */}
                {destInfo?.article?.length > 0 ? (
                  destInfo.article.map((block, idx) =>
                    block.type === 'heading' ? (
                      <h3 key={idx} className="text-[#0b1a37] font-bold text-base mt-6 mb-2 pb-2 border-b border-[#fbaf1b]/30">{block.text}</h3>
                    ) : (
                      <p key={idx} className="text-gray-600 text-sm leading-relaxed mb-4">{block.text}</p>
                    )
                  )
                ) : page.content?.length > 0 ? (
                  page.content.map((para, idx) => {
                    const cleaned = para.replace(/[\u{1F1E0}-\u{1F1FF}]{2}/gu, '').trim();
                    if (!cleaned) return null;
                    const testimonialPhrases = [
                      'consultants of this recruitment',
                      'consultants of global group',
                      'gge counsellors were very helpful',
                      'extremely satisfied with the service',
                      'the team of a global group',
                      'the supportive team of the global',
                      'i am very grateful to the global',
                      'i am mian waqar',
                      'hellow,my name',
                      'i got my offer letter',
                      'i am very grateful',
                    ];
                    const lower = cleaned.toLowerCase();
                    if (testimonialPhrases.some(p => lower.startsWith(p))) return null;
                    const isHeading = cleaned.length <= 60 && !/[.!?]$/.test(cleaned);
                    return isHeading ? (
                      <h3 key={idx} className="text-[#0b1a37] font-bold text-base mt-6 mb-2 pb-2 border-b border-[#fbaf1b]/30">{cleaned}</h3>
                    ) : (
                      <p key={idx} className="text-gray-600 text-sm leading-relaxed mb-4">{cleaned}</p>
                    );
                  })
                ) : (
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {page.raw_text_summary || 'Please contact our education counsellors for comprehensive details on this program.'}
                  </p>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
      )}

      {/* Testimonials */}
      {/* <Testimonials /> */}

      {/* Content Cards — Australia style */}
      {destInfo?.contentCards?.length > 0 && (
        <section className="bg-white py-6">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col gap-8">
            {destInfo.contentCards.map((card, i) => (
              <div key={i}
                style={{ top: '80px', zIndex: i + 1 }}
                className={`lg:sticky flex flex-col lg:flex-row items-stretch bg-white rounded-xl border border-gray-100 shadow-md overflow-hidden ${i % 2 !== 0 ? '' : 'lg:flex-row-reverse'}`}>
                {/* Image */}
                <div className="flex-shrink-0 w-full lg:w-[42%] p-4 overflow-hidden rounded-xl">
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-[1.03]" style={{ minHeight: '280px', maxHeight: '320px' }} />
                </div>
                {/* Text */}
                <div className="flex-1 min-w-0 flex flex-col justify-center p-8">
                  <h3 className="text-[#0b1a37] font-bold text-lg mb-3">{card.title}</h3>
                  {card.text.split('\n\n').map((para, j) => (
                    para.startsWith('•') ? (
                      <ul key={j} className="mb-2 flex flex-col gap-1.5">
                        {para.split('\n').filter(l => l.trim()).map((line, k) => (
                          <li key={k} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: '#212529' }}>
                            <span className="text-[#fbaf1b] font-bold mt-0.5 flex-shrink-0">•</span>
                            <span>{line.replace(/^•\s*/, '')}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j} className="text-sm leading-relaxed mb-2" style={{ color: '#212529' }}>{para}</p>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
