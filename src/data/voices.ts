// hike दें तो नाम के आगे छोटा नंबर दिखता है
// home के testimonial grid के कार्ड; laptop पर दो column, इसी क्रम में; mentorship की बात करने वाले चुने गए हैं। ashishshukla.dev/reviews से, शब्द जैसे लिखे गए थे वैसे ही
export type Voice = { name: string; role: string; photo: string; quote?: string; text?: string; hike?: string; source?: string; url?: string };

export const voices: Voice[] = [
  {"name": "Keval Kapadia", "role": "Senior Frontend Engineer at SafeGold", "photo": "/voices/keval-kapadia.webp", "text": "Made the switch from Data Analyst to Senior Frontend Engineer.", "hike": "120%"},
  {"name": "Dharshini Balasundaram", "role": "Test Engineer at CGI", "photo": "/voices/linkedin-dharshinibalasundaram.webp", "source": "linkedin", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7190274534283923456/", "quote": "He made complex topics feel accessible and engaging. … Your mentorship made this learning experience exceptional."},
  {"name": "Madhav Nakra", "role": "Freelance Software Engineer at GroTechMinds", "photo": "/voices/linkedin-madhav-nakra.webp", "source": "linkedin", "url": "https://www.linkedin.com/feed/update/urn:li:share:7091379198425993216/", "quote": "It was one of the best decisions to connect with CodeKaro. Thank you, team CodeKaro and Mr. Ashish Shukla sir who has been a great mentor throughout the course."},
  {"name": "Kartik Singh", "role": "Frontend Software Engineer at Agyom", "photo": "/voices/linkedin-kartik-singh-6b63871a5.webp", "source": "linkedin", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7073207465626017793/", "quote": "It's been an incredible learning journey, and I can't wait to explore more. … Getting great mentorship from Ashish Shukla Codekaro"},
  {"name": "Pruthiviraj Asula", "role": "Senior Consultant at Accenture", "photo": "/stories/pruthiviraj-asula-avatar.webp", "text": "From Angular Developer to Senior Consultant, after four and a half years at one company.", "hike": "91%"},
  {"name": "Kshitij Nimje", "role": "System Engineer at Tata Consultancy Services", "photo": "/voices/linkedin-kshitijsde57.webp", "source": "linkedin", "url": "https://www.linkedin.com/feed/update/urn:li:share:7088162231359541248/", "quote": "I'm beyond grateful to shout out a HUGE thank you to Ashish Shukla for making my web development learning experience an absolute breeze! your guidance and unwavering support have been instrumental in my progress."},
  {"name": "Laxmi Priya", "role": "Product Specialist at Freshworks", "photo": "/stories/laxmi-priya-avatar.webp", "text": "From System Support Engineer to Product Specialist.", "hike": "80%"},
  {"name": "Ashish Mehta", "role": "Salesforce Technology Engineer at techcarrot", "photo": "/voices/linkedin-mehta-ashish.webp", "source": "linkedin", "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7079114713246089216/", "quote": "Mentor Ashish Shukla really made complex concepts easy for me to learn and help me apply them very efficiently."},
  {"name": "Prince Thakur", "role": "Python Developer", "photo": "/voices/prince-thakur.webp", "text": "Went from failing multiple interviews as a fresher to getting a job at Tata ClassEdge."},
];

// "What our students say" के ऊपर का video। अभी नमूना है: src खाली रहे तो नकली player और "Sample" का label दिखता है।
// असली video मिलने पर: file public/stories/ में रखें, src और poster में उसका रास्ता लिखें, फिर photo, name, role और about बदलें
export const videoStory = {
  src: '', poster: '',
  photo: '', name: 'Student name', role: 'Role at company',
  about: 'A short description of the student: where they started, what they worked on with their mentor and the role they have now.',
  // नमूने के captions (at = सेकंड); असली video में इनकी ज़रूरत नहीं
  length: 45,
  captions: [
    { at: 0, line: 'The student talks about their job before the mentorship.' },
    { at: 15, line: 'The student talks about code reviews and calls with the mentor.' },
    { at: 30, line: 'The student talks about interviews and the new role.' },
  ],
};
