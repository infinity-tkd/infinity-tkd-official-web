/** Khmer for the two application pages: coaching jobs (app/join-team) and student projects (app/incubator). See lib/useKhmer.ts. */

/** What both forms say when something is missing or goes wrong. */
const FORM_MESSAGES = {
  'Please complete all required fields.': 'សូមបំពេញកន្លែងដែលត្រូវការទាំងអស់។',
  'Please enter a valid email address.': 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។',
} as const

export const JOIN_TEAM_KM = {
  ...FORM_MESSAGES,
  'Why coach at Infinity Taekwondo': 'ហេតុអ្វីបង្រៀននៅ អុីនហ្វីនីធី តេក្វាន់ដូ',
  'Teach at two branches': 'បង្រៀននៅសាខាពីរ',
  'Kouk Khleang in Sen Sok, and the National Olympic Stadium.': 'គោកឃ្លាង ខណ្ឌសែនសុខ និងពហុកីឡដ្ឋានជាតិអូឡាំពិក។',
  'Keep learning': 'បន្តរៀន',
  'Train with our founders, SEA Games medallists Keo Moni and Chon Sovan.': 'ហ្វឹកហាត់ជាមួយស្ថាបនិករបស់យើង គឺអ្នកឈ្នះមេដាយស៊ីហ្គេម Keo Moni និង Chon Sovan។',
  'Prepare athletes': 'ត្រៀមកីឡាករ',
  'Help students get ready for competitions in Cambodia and abroad.': 'ជួយសិស្សត្រៀមខ្លួនសម្រាប់ការប្រកួតក្នុងប្រទេសកម្ពុជា និងនៅក្រៅប្រទេស។',
  'Agree it together': 'ព្រមព្រៀងគ្នា',
  'We talk about hours and pay at the interview, before you decide.': 'យើងនិយាយអំពីម៉ោងធ្វើការ និងប្រាក់ឈ្នួលនៅពេលសម្ភាស មុនពេលអ្នកសម្រេចចិត្ត។',
  'Who we are looking for': 'អ្នកដែលយើងកំពុងស្វែងរក',

  'Taekwondo Instructor': 'គ្រូបង្រៀនតេក្វាន់ដូ',
  'Full-time or part-time': 'ពេញម៉ោង ឬក្រៅម៉ោង',
  'Kouk Khleang & Olympic branches': 'សាខាគោកឃ្លាង និងសាខាអូឡាំពិក',
  'Kukkiwon 2nd Dan or higher': 'Kukkiwon Dan ទី ២ ឬខ្ពស់ជាងនេះ',
  'Teach classes for children, teenagers and adults: basics, recognized and freestyle poomsae, hosinsul and good manners in the dojang.':
    'បង្រៀនថ្នាក់កុមារ យុវវ័យ និងមនុស្សពេញវ័យ៖ ចលនាមូលដ្ឋាន Poomsae ផ្លូវការ និង Freestyle Poomsae ការពារខ្លួន Hosinsul និងសុជីវធម៌ក្នុងដូជាំង។',
  'Teach the class and keep it safe': 'បង្រៀនថ្នាក់ និងរក្សាសុវត្ថិភាព',
  'Help students get ready for their belt test': 'ជួយសិស្សត្រៀមប្រឡងខ្សែក្រវាត់',
  'Tell parents how their child is doing': 'ប្រាប់ឪពុកម្តាយអំពីការរីកចម្រើនរបស់កូន',
  'Freestyle & Tricking Coach': 'គ្រូបង្វឹក Freestyle & Tricking',
  'Part-time, evenings and weekends': 'ក្រៅម៉ោង ពេលល្ងាច និងចុងសប្តាហ៍',
  'Kouk Khleang branch': 'សាខាគោកឃ្លាង',
  'Black belt, or proven tricking experience': 'ខ្សែក្រវាត់ខ្មៅ ឬមានបទពិសោធន៍ Tricking ច្បាស់លាស់',
  'Teach jumping, spinning and acrobatic kicks one step at a time, and help students build a freestyle routine.':
    'បង្រៀនលោតទាត់ ទាត់បង្វិល និងក្បាច់ហក់ ម្តងមួយជំហាន ហើយជួយសិស្សរៀបចំការសម្តែង Freestyle។',
  'Teach every kick from its simplest version up': 'បង្រៀនក្បាច់ទាត់នីមួយៗ ចាប់ពីទម្រង់សាមញ្ញបំផុត',
  'Spot students while they learn to land': 'ចាំទប់សិស្ស ពេលពួកគេរៀនចុះចត',
  'Help students put a routine to music': 'ជួយសិស្សដាក់ការសម្តែងជាមួយភ្លេង',
  'Rank:': 'កម្រិត៖',
  Selected: 'បានជ្រើសរើស',
  Choose: 'ជ្រើសរើស',

  'We have your application': 'យើងបានទទួលពាក្យសុំរបស់អ្នកហើយ',
  'Thank you. We will read it and get in touch about an interview and a trial class.':
    'សូមអរគុណ។ យើងនឹងអាន ហើយទាក់ទងទៅអ្នកអំពីការសម្ភាស និងថ្នាក់បង្រៀនសាកល្បង។',
  'Your full name': 'ឈ្មោះពេញរបស់អ្នក',
  'e.g. Kukkiwon 3rd Dan / Acrobatics Coach': 'ឧ. Kukkiwon Dan ទី ៣ / គ្រូបង្វឹកកាយសម្ព័ន្ធ',
  'Summarize your martial arts coaching history, tournament medals, and why you want to teach at Infinity...':
    'សរសេរសង្ខេបអំពីបទពិសោធន៍បង្រៀនក្បាច់គុន មេដាយប្រកួត និងហេតុអ្វីអ្នកចង់បង្រៀននៅ Infinity...',
  'Submitting Application...': 'កំពុងផ្ញើពាក្យសុំ...',
  'Prefer direct messaging? Reach out on Telegram': 'ចង់ផ្ញើសារផ្ទាល់មែនទេ? ទាក់ទងមកតាម Telegram',
  'Please wait a moment before submitting another application.': 'សូមរង់ចាំបន្តិច មុនពេលផ្ញើពាក្យសុំមួយទៀត។',
  'Please remove any HTML or code from your statement and try again.': 'សូមលុប HTML ឬកូដចេញពីអត្ថបទរបស់អ្នក រួចព្យាយាមម្តងទៀត។',
  'We could not send your application. Please try again, or write to us on Telegram.':
    'យើងមិនអាចផ្ញើពាក្យសុំរបស់អ្នកបានទេ។ សូមព្យាយាមម្តងទៀត ឬសរសេរមកយើងតាម Telegram។',
} as const

export const INCUBATOR_KM = {
  ...FORM_MESSAGES,
  'How it works': 'របៀបដំណើរការ',
  'Send your idea': 'ផ្ញើគំនិតរបស់អ្នក',
  'A few sentences are enough. Use the form at the end of this page.': 'ប្រយោគពីរបីគឺគ្រប់គ្រាន់។ ប្រើទម្រង់នៅចុងទំព័រនេះ។',
  'We reply': 'យើងឆ្លើយតប',
  'We read every idea and get in touch by phone or email.': 'យើងអានគំនិតទាំងអស់ ហើយទាក់ទងទៅអ្នកតាមទូរស័ព្ទ ឬអ៊ីមែល។',
  'Agree a plan': 'ព្រមព្រៀងលើផែនការ',
  'You and a coach decide what to do, when, and what help you need.': 'អ្នក និងគ្រូបង្វឹកសម្រេចថាត្រូវធ្វើអ្វី ពេលណា និងត្រូវការជំនួយអ្វី។',
  'Do it and show it': 'ធ្វើ ហើយបង្ហាញ',
  'Run your project, then share it with the dojang.': 'អនុវត្តគម្រោងរបស់អ្នក រួចចែករំលែកវាជាមួយដូជាំង។',
  'Planning with a coach': 'រៀបផែនការជាមួយគ្រូបង្វឹក',
  'Talk your idea through with a coach, so it is safe and small enough to finish.': 'ពិភាក្សាគំនិតរបស់អ្នកជាមួយគ្រូបង្វឹក ដើម្បីឱ្យវាមានសុវត្ថិភាព និងអាចធ្វើចប់បាន។',
  'A place to try it': 'កន្លែងសម្រាប់សាកល្បង',
  'Ask us for time on the mats to practise, test or rehearse.': 'សុំម៉ោងប្រើកម្រាលពីយើង ដើម្បីហ្វឹកហាត់ សាកល្បង ឬហាត់សម។',
  'People to show it to': 'អ្នកទស្សនា',
  'When it is ready, show the result to the other students at the dojang.': 'ពេលវារួចរាល់ បង្ហាញលទ្ធផលដល់សិស្សដទៃទៀតនៅដូជាំង។',
  'Ideas to start from': 'គំនិតសម្រាប់ចាប់ផ្តើម',
  'Choose this': 'ជ្រើសរើសមួយនេះ',

  'We have your idea': 'យើងបានទទួលគំនិតរបស់អ្នកហើយ',
  'Thank you. We will read it and get in touch by phone or email.': 'សូមអរគុណ។ យើងនឹងអាន ហើយទាក់ទងទៅអ្នកតាមទូរស័ព្ទ ឬអ៊ីមែល។',
  'Your Full Name': 'ឈ្មោះពេញរបស់អ្នក',
  'e.g. Green Belt, 1st Dan': 'ឧ. ខ្សែក្រវាត់បៃតង, Dan ទី ១',
  'WhatsApp / Phone': 'លេខទូរស័ព្ទ / WhatsApp',
  'Email Address': 'អាសយដ្ឋានអ៊ីមែល',
  'What do you want to do, who is it for, and what help do you need?': 'តើអ្នកចង់ធ្វើអ្វី សម្រាប់នរណា ហើយត្រូវការជំនួយអ្វី?',
  'Sending...': 'កំពុងផ្ញើ...',
  'Please wait a moment before sending another idea.': 'សូមរង់ចាំបន្តិច មុនពេលផ្ញើគំនិតមួយទៀត។',
  'Please remove any HTML or code from your text and try again.': 'សូមលុប HTML ឬកូដចេញពីអត្ថបទរបស់អ្នក រួចព្យាយាមម្តងទៀត។',
  'We could not send your idea. Please try again.': 'យើងមិនអាចផ្ញើគំនិតរបស់អ្នកបានទេ។ សូមព្យាយាមម្តងទៀត។',
} as const
