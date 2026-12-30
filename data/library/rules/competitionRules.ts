import type { LibraryItem } from '../types'
import { ruleDocuments } from './ruleDocuments'

export const competitionRulesItems: LibraryItem[] = [
  {
    id: 'rule-01',
    slug: 'world-kyorugi-scoring-system-points',
    name: 'World Kyorugi Point Scoring Values & Best-of-3 Format',
    koreanName: '세계태권도연맹 겨루기 득점 체계 & 3회전 2선승제',
    romanized: 'World Kyorugi Deukjeom Chegye (Best of 3)',
    category: 'competition-rules',
    aboutSparring: true,
    difficulty: 'Intermediate',
    beltLevel: 'Green Belt+',
    badgeColor: '#EF2F38',
    pdfUrl: ruleDocuments.kyorugi.file,
    sourceName: 'World Taekwondo Official Competition Rules (2026 Edition)',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'In World Taekwondo sparring a punch to the body is worth 1 point, a kick to the body 2 and a kick to the head 3. A spinning kick scores 4 to the body and 6 to the head. Many events are the best of three rounds.',
    seo: {
      title: 'Kyorugi Scoring 2026: Taekwondo Sparring Points',
      description:
        'Kyorugi points under the 2026 World Taekwondo rules: 1 for a punch, 2 for a body kick, 3 for the head, 4 and 6 for spinning kicks. Ties and penalties too.',
      keywords: ['kyorugi scoring', 'taekwondo sparring points', 'taekwondo scoring system', 'world taekwondo rules 2026', 'best of three taekwondo'],
    },
    readNext: ['poomsae-vs-kyorugi', 'electronic-scoring-in-taekwondo'],
    meaning: 'Dynamic, spectator-friendly Olympic combat rewarding aggressive precision and high rotational kicking.',
    steps: [
      '1 Point — Valid Punch (Momtong Jireugi) directly impacting the trunk protector with full knuckle and balance.',
      '2 Points — Valid Direct Kick to the electronic trunk protector (Hogu) exceeding sensor impact threshold.',
      '3 Points — Valid Direct Kick to the head with enough impact, registered by the electronic headgear, or by the judges when normal headgear is worn.',
      '4 Points — Valid Turning/Spinning Kick to the trunk (Back Kick, Spinning Hook Kick): the 2 points of the kick are doubled.',
      '6 Points — Valid Turning/Spinning Kick to the head (360 Hook Kick, Tornado Kick): the 3 points of the kick are doubled. Until the end of 2025 it was 5 points.',
    ],
    keyDetails: [
      'Best-of-3 Format: The athlete who wins 2 out of 3 two-minute rounds wins the match immediately.',
      'Round Tie-Breaker Priority: (1) More points from turning kicks, (2) The first to score through the electronic system, not counting Gam-jeom points, (3) More registered hits that did not score, (4) The first registered hit, (5) Decision of the referee and judges.',
      'Point Gap: A lead of 15 points ends the round. This is not used in senior semi-finals and finals. Until the end of May 2026 the gap was 12 points.',
      'Electronic PSS: World Taekwondo recognises systems from Daedo, KPNP and WayChamp. The protectors register the kicks; judges confirm punches and add the points for turning.',
    ],
    commonMistakes: [
      'Believing total points accumulate across rounds; each round score resets to 0–0 at the start of the next round.',
      'Striking below the waist or attacking an opponent while they are down on the mat.',
    ],
    translations: {
      km: {
        name: 'ប្រព័ន្ធពិន្ទុ World Kyorugi & ការប្រកួត ៣ ទឹក',
        summary: 'ក្នុងការប្រកួត Kyorugi របស់ World Taekwondo ការដាល់ចំដងខ្លួនបាន ១ ពិន្ទុ ការទាត់ចំដងខ្លួនបាន ២ ពិន្ទុ និងការទាត់ចំក្បាលបាន ៣ ពិន្ទុ។ ការទាត់បង្វិលខ្លួនបាន ៤ ពិន្ទុចំដងខ្លួន និង ៦ ពិន្ទុចំក្បាល។ ការប្រកួតជាច្រើនមាន ៣ ទឹក អ្នកណាឈ្នះ ២ ទឹក អ្នកនោះឈ្នះ។',
      },
      zh: {
        name: '世界跆拳道竞技对战得分规则 (三局两胜制)',
        summary: '世界跆拳道联盟 (WT) 竞技对战：拳击躯干得 1 分，踢击躯干得 2 分，踢击头部得 3 分。旋转踢击躯干得 4 分，击头得 6 分。许多比赛采用三局两胜制。',
      },
      ko: {
        name: 'WT 공인 겨루기 득점 규정 & 3회전 2선승제',
        summary: '세계태권도연맹(WT) 겨루기에서 몸통 주먹은 1점, 몸통 발차기는 2점, 머리 발차기는 3점입니다. 회전 발차기는 몸통 4점, 머리 6점이며, 많은 대회가 3회전 2선승제로 열립니다.',
      },
    },
  },
  {
    id: 'rule-02',
    slug: 'world-kyorugi-gamjeom-penalties-ivr',
    name: 'World Kyorugi Gam-Jeom Penalties & Video Replay (IVR)',
    koreanName: '겨루기 감점 규정 및 비디오 판독 (IVR)',
    romanized: 'Kyorugi Gamjeom Gyu-jeong & Instant Video Replay',
    category: 'competition-rules',
    aboutSparring: true,
    difficulty: 'Advanced',
    beltLevel: 'Blue Belt+',
    badgeColor: '#0042EA',
    pdfUrl: ruleDocuments.kyorugi.file,
    sourceName: 'World Taekwondo Official Referee Guidelines',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'A comprehensive guide to illegal acts resulting in Gam-Jeom penalties (awarding +1 point to opponent) and coach Instant Video Replay (IVR) card challenge procedures.',
    meaning: 'Ensuring fair play, safety, and eliminating stalling or ungentlemanly combat tactics.',
    steps: [
      'Boundary Violations: A Gam-Jeom is given as soon as any part of a foot crosses the boundary line, unless a prohibited act by the opponent caused it.',
      'Falling Down: A fall gives a Gam-Jeom, unless a prohibited act by the opponent caused it, both athletes fell after an accidental collision, or the athlete fell after scoring with a turning kick.',
      'Clinching & Grabbing: Grabbing, holding, pushing an opponent, or lifting the leg for >3 seconds without kicking (Cut-kick stalling).',
      'Attacking Below the Belt: Kicking the groin or legs deliberately.',
      'Max Gam-Jeom Rule: If an athlete receives 5 Gam-Jeoms in a single round, the opponent automatically wins that round.',
    ],
    keyDetails: [
      'Instant Video Replay (IVR): Each coach has 1 card per match and can ask about one action from the last 5 seconds: a fall, the boundary line, an attack after Kal-yeo, points for turning, or a penalty against their own athlete.',
      'Head Kicks: With electronic headgear, a coach cannot ask for a replay of a head kick that did not score. Only the referee can, after starting a count for a strong impact to the head.',
      'Technical Card (since June 2026): A second card for clock errors, wrong scoreboard entries and equipment faults. If the jury finds no fault, the athlete gets a Gam-Jeom.',
      'If the coach’s IVR challenge is accepted by the review jury, the card is retained; if rejected, the card is forfeited for the remainder of the match.',
    ],
    commonMistakes: [
      'Lifting the knee and stalling in the air (known as "monkey kick" or "chicken leg") which is now penalized immediately under WT 2026 rules.',
    ],
    translations: {
      km: {
        name: 'ការពិន័យ Gam-Jeom & ការមើលវីដេអូឡើងវិញ (IVR)',
        summary: 'ការណែនាំលម្អិតអំពីកំហុសដែលនាំឱ្យមានការពិន័យ Gam-Jeom (+1 ពិន្ទុដល់គូប្រកួត) និងសិទ្ធិតវ៉ាវីដេអូ IVR របស់គ្រូបង្វឹក។',
      },
      zh: {
        name: '竞技犯规扣分 (Gam-Jeom) 与录像审议 (IVR) 机制',
        summary: '世跆联竞技扣分细则（出界、倒地、消极抬腿提膝防守）与教练录像申诉卡 (Instant Video Replay) 申请核实流程。',
      },
      ko: {
        name: '겨루기 감점 규정 및 비디오 판독(IVR) 심판 규칙',
        summary: '한계선 이탈, 고의 넘어짐, 클린치 및 3초 이상 컷트발 지연에 대한 감점 처리와 감독관 비디오 판독 청구권 규정입니다.',
      },
    },
  },
  {
    id: 'rule-03',
    slug: 'world-poomsae-scoring-accuracy-deductions',
    name: 'World Recognized Poomsae Accuracy & Deductions (4.0 Max)',
    koreanName: '공인 품새 정확도 채점 기준 (4.0점 만점 & 감점 기준)',
    romanized: 'World Poomsae Jeonghwakdo Chaejeom (4.0 Max)',
    category: 'competition-rules',
    difficulty: 'Advanced',
    beltLevel: 'Red Belt+',
    badgeColor: '#09BB00',
    pdfUrl: ruleDocuments.poomsae.file,
    sourceName: 'World Taekwondo Poomsae Competition Rules & Explanations',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'In World Taekwondo Recognized Poomsae competition, the Accuracy score begins at 4.0 points. Judges deduct -0.1 for minor errors and -0.3 for major errors.',
    meaning: 'Exact technique, in line with traditional Kukkiwon geometry.',
    steps: [
      '-0.1 Minor Deduction: Minor tremor of the hand/foot, incorrect fist angle, slight hesitation, or inaccurate chamber height.',
      '-0.3 Major Deduction: Incorrect stance length (e.g. Ap-kubi shorter than 4.5 foot lengths), incorrect hand placement, or missed movement.',
      'Side-by-Side Restart (-1.2 Points): Referees assess standard deductions plus two major deductions (-0.6 each / -1.2 total) for restarts.',
      'Origin/Ending Exemption: Deductions are no longer assessed for starting and ending on different spots on the mat.',
      'Lead Arm Accuracy Exemption: Missing lead arm trajectory is evaluated under Presentation rather than an Accuracy deduction.',
    ],
    keyDetails: [
      'Referees: 5 or 7 international referees evaluate independently; highest and lowest scores are discarded to eliminate bias.',
      'Cutoff System: Athletes perform 2 designated forms in head-to-head single elimination rounds.',
    ],
    commonMistakes: [
      'Rushing through transitions without holding stances for standard 1-second focus intervals.',
    ],
    translations: {
      km: {
        name: 'ការកាត់ពិន្ទុភាពត្រឹមត្រូវនៃ Poomsae (៤.០ ពិន្ទុអតិបរមា)',
        summary: 'នៅក្នុងការប្រកួត Poomsae ពិន្ទុភាពត្រឹមត្រូវចាប់ផ្តើមពី ៤.០ ពិន្ទុ។ អាជ្ញាកណ្តាលកាត់ -០.១ សម្រាប់កំហុសតូច និង -០.៣ សម្រាប់កំហុសធំ។',
      },
      zh: {
        name: '公认品势准确度裁判评分准则 (4.0满分扣分制)',
        summary: '品势大赛准确度基础分为4.0分。微小瑕疵扣0.1分；重大失误扣0.3分；同场重赛额外扣除1.2分。',
      },
      ko: {
        name: '공인 품새 정확성 채점 기준 (4.0점 만점 감점 방식)',
        summary: '품새 경기 정확성 배점 4.0점 기준: 사소한 동작 결함 -0.1점, 서기 자세 길이 불량 등 중대 결함 -0.3점, 재시작 시 -1.2점 감점 기준입니다.',
      },
    },
  },
  {
    id: 'rule-04',
    slug: 'world-poomsae-presentation-scoring',
    name: 'World Recognized Poomsae Presentation Scoring (6.0 Max Evaluation)',
    koreanName: '공인 품새 표현력 채점 기준 (6.0점 만점 평가)',
    romanized: 'World Poomsae Pyohyeonryeok Chaejeom (6.0 Max)',
    category: 'competition-rules',
    difficulty: 'Elite',
    beltLevel: 'Black Belt (Dan)',
    badgeColor: '#A855F7',
    pdfUrl: ruleDocuments.poomsae.file,
    sourceName: 'World Taekwondo Poomsae Competition Rules & Explanations',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'The Presentation component (6.0 points base) evaluates Speed & Power (2.0), Control of Power & Rhythm (2.0), and Expression of Energy & Kihap (2.0).',
    meaning: 'The artistic, energetic soul of Taekwondo showing internal breath control, explosiveness, and martial dignity.',
    steps: [
      'Speed & Power (2.0 Points): Explosive kinetic snap at the moment of impact without stiffness in initial acceleration.',
      'Control of Power, Speed & Rhythm (2.0 Points): Smooth deceleration, tension-relaxation contrast, and tempo matching the form’s philosophy.',
      'Expression of Energy (2.0 Points): Steady eye gaze (Siseon), loud sharp Kihap, and martial confidence (Dojang dignity).',
    ],
    keyDetails: [
      'Total Score Formula: Accuracy (Max 4.0) + Presentation (Max 6.0) = Total Out of 10.0 Points.',
      'Uniform Regulations: Competitors must wear certified WT Poomsae Dobok (Yudanja white top with black collar & dark navy pants).',
    ],
    commonMistakes: [
      'Tensing muscles prematurely throughout the entire form, which reduces maximum strike velocity at impact point.',
    ],
    translations: {
      km: {
        name: 'ពិន្ទុការសម្តែងនៃ Poomsae (៦.០ ពិន្ទុអតិបរមា)',
        summary: 'ពិន្ទុការសម្តែង (៦.០ ពិន្ទុ) វាយតម្លៃលើល្បឿន & កម្លាំង (២.០), ការគ្រប់គ្រងចង្វាក់ (២.០) និងការបញ្ចេញថាមពល & Kihap (២.០)។',
      },
      zh: {
        name: '公认品势表现力裁判评分准则 (6.0满分综合考量)',
        summary: '品势表现力基础分6.0分：速度与力量（2.0分）、力量与节奏控制（2.0分）以及气势与气合呐喊精神面貌（2.0分）。',
      },
      ko: {
        name: '공인 품새 표현력 심사 기준 (6.0점 만점 평가 항목)',
        summary: '표현력 6.0점 기준: 속도와 힘(2.0점), 완급과 리듬(2.0점), 기의 표현 및 기합(2.0점)을 종합 평가하는 공식 심사 기준입니다.',
      },
    },
  },
  {
    id: 'rule-05',
    slug: 'freestyle-poomsae-technical-scoring-rules',
    name: 'Freestyle Poomsae Technical Skills (#1–#5) & 6.0 Point Allocation',
    koreanName: '자유품새 기술 점수 6.0점 배점 및 필수 5대 기술 규정',
    romanized: 'Freestyle Poomsae Gisul Deukjeom (6.0 Max)',
    category: 'competition-rules',
    difficulty: 'Elite',
    beltLevel: 'Black Belt (Dan)',
    badgeColor: '#FF5733',
    pdfUrl: ruleDocuments.poomsae.file,
    sourceName: 'World Taekwondo Freestyle Poomsae Scoring Guidelines',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'Freestyle Poomsae Technical Score (6.0 max) mandates five compulsory skills executed in chronological sequence: Jumping Side Kick, Multi-Kicks in One Jump, Spin Kick Gradient, Consecutive Sparring Kicks, and Acrobatic Kicking.',
    meaning: 'Dynamic fusion of Olympic Taekwondo power, high rotational acrobatics, and martial expression.',
    steps: [
      'Skill #1 Jumping Side Kick: Base score 0.1–0.7 plus Height Bonus (+0.1 Body, +0.2 Face, +0.3 Over Face). Minimum belt height required.',
      'Skill #2 Multiple Kicks in One Jump: Base score 0.1–0.7 plus Quantity Bonus (+0.1 for 3 kicks, +0.2 for 4 kicks, +0.3 for 5 kicks with ≥80% extension).',
      'Skill #3 Gradient of Spins: Base score 0.1–0.7 plus Rotation Bonus (+0.1 for 360°, +0.2 for 540°, +0.3 for 720°+ airborne rotation).',
      'Skill #4 Consecutive Sparring Kicks: 3–5 bounces in place followed by 7–10 sparring kicks in a continuous direction (+0.1 to +0.3 level bonus).',
      'Skill #5 Acrobatic Kicking: Base score 0.1–0.7 plus Inversion Bonus (+0.1 to +0.3). Max 3 acrobatic kicks per routine (-0.3 per excess).',
      'Skill #6 Basic Movements (1.0 Pt): Standardized stances (Dwitkubi, Beom, Hakdari -0.3 each if missing) and practicability.',
    ],
    keyDetails: [
      'Routine Duration: 90 to 100 seconds strictly. Under 90s or over 100s receives mandatory -0.3 total deduction.',
      'Music Regulations: Must contain no lyrics, spoken words, humming, or loud whistling. Copyright clearance mandatory.',
      'Setup Delay: Max 3 seconds preparation window before acrobatic tricks; >3s incurs -0.3 deduction.',
    ],
    commonMistakes: [
      'Executing the 5 mandatory technical skills out of chronological order, which negates technical scoring bonuses.',
      'Delivering duck-feet / flipper kicks without 80% knee extension, resulting in 0.0 points.',
    ],
    translations: {
      km: {
        name: 'ពិន្ទុបច្ចេកទេស Freestyle Poomsae (៦.០ ពិន្ទុ & ជំនាញទាំង ៥)',
        summary: 'Freestyle Poomsae តម្រូវឱ្យសម្តែងជំនាញក្បាច់ទាត់ពិបាកៗចំនួន ៥ តាមលំដាប់លំដោយ រួមទាំងការលោតទាត់ចំហៀង ការទាត់បង្វិល និងកាយសម្ព័ន្ធ។',
      },
      zh: {
        name: '自由品势技术分6.0满分评定及五大必选难度动作',
        summary: '世跆联自由品势技术分（6.0满分）五大必选动作按顺序执行：腾空侧踢、腾空多段踢、旋风踢回旋梯度、竞技连续踢击与空翻特技踢击。',
      },
      ko: {
        name: '자유품새 기술점수(6.0점 만점) 및 필수 5대 기술 규정집',
        summary: '자유품새 기술점수 6.0점 기준: 뛰어 옆차기, 도약 다단차기, 회전도 발차기, 겨루기 연속발, 아크로바틱 발차기 필수 5대 동작 채점 기준입니다.',
      },
    },
  },
  {
    id: 'rule-06',
    slug: 'world-poomsae-slow-movements-timing-rules',
    name: 'Recognized Poomsae Slow Movements (5–8s vs 8s Standardized Timings)',
    koreanName: '공인 품새 완급 조절 및 완동작(5~8초 / 8초) 표준 규정',
    romanized: 'Poomsae Wandongjak Pyojun Gyu-jeong (5-8s & 8s)',
    category: 'competition-rules',
    difficulty: 'Advanced',
    beltLevel: 'Red Belt+',
    badgeColor: '#0042EA',
    pdfUrl: ruleDocuments.poomsae.file,
    sourceName: 'World Taekwondo Recognized Poomsae Slow Movement Standards',
    sourceUrl: 'https://www.worldtaekwondo.org/inside/documents/rar/list',
    summary:
      'Official WT standard specifies 5–8 second recommended window for dynamic tension movements and a full 8-second fixed count for high-dan meditative postures.',
    meaning: 'The mastery of internal breath (Danjeon Hohup), isometric isometric tension, and spiritual composure.',
    steps: [
      '5 to 8-Second Window: Taegeuk 6 (Arae-Hechomakki), Taegeuk 7 (Bojumeok), Koryo (Tongmilgi), Keumgang (Arae-Hechomakki), Shipjin (Hwangsomakki, Bawimilgi), Jitae (Bakkatmakki, Olgulmakki), Chonkwon (Taesanmilgi).',
      '8-Second Full Duration: Taegeuk 8 (Dangyo Teokjireugi), Koryo (Mejumeok Arae Pyojeokchigi), Keumgang (Hakdari Keumgang Makki), Pyongwon (Tongmilgi combined), Shipjin (Keula Oligi), Jitae (Olgulmakki & Barojireugi combined), Chonkwon (Nalgaepyogi).',
      'Breathing Protocol: Inhale smoothly during chamber, exhale with focused abdominal compression through the final second of completion.',
    ],
    keyDetails: [
      'Execution Speed: Constant uniform velocity without sudden deceleration or stuttering motion.',
      'Balance: Stance wobbles during Hakdari Seogi (Crane Stance) or Moa Seogi incur an immediate -0.1 accuracy deduction.',
    ],
    commonMistakes: [
      'Executing the slow movement too quickly (<5 seconds), which fails to demonstrate breath control and kinetic deceleration.',
    ],
    translations: {
      km: {
        name: 'ចលនាយឺតក្នុង Poomsae (ស្តង់ដារ ៥-៨ វិនាទី & ៨ វិនាទី)',
        summary: 'ការណែនាំផ្លូវការអំពីចលនាយឺត (Slow Movements) ក្នុងមេគុនតេក្វាន់ដូ ចាប់ពី ៥ ដល់ ៨ វិនាទី និង ៨ វិនាទីពេញ។',
      },
      zh: {
        name: '公认品势慢动作节奏与呼吸引导标准 (5-8秒与8秒恒定规范)',
        summary: '世跆联品势慢动作规范：太极六章至天拳等5-8秒发力动作，以及太极八章、高丽、金刚鹤腿立等8秒固定静力性动作标准。',
      },
      ko: {
        name: '공인 품새 완동작(느린 동작) 시간 및 호흡 기준 규정',
        summary: '태극 6장~천권 5~8초 권장 완동작과 태극 8장, 고려, 금강학다리서기 등 8초 고정 완동작의 정확한 속도 및 단전호흡 기준집입니다.',
      },
    },
  },
]
