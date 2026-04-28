const vocabData = {
    1: [
        { 
            word: "Abundant", type: "Adjective", meaning_en: "More than enough", meaning_hi: "प्रचुर मात्रा में", 
            sentences: ["There was abundant food at the party.", "Opportunities are abundant if you look carefully."], 
            pronunciation: "uh-buhn-duhnt", memory_trick: "Abundant sounds like 'a bundle' → bundle means a lot",
            synonyms: [
                {
                    word: "Plentiful", type: "Adjective", meaning_en: "Available in large amounts", meaning_hi: "बहुतायत में उपलब्ध",
                    pronunciation: "plen-ti-ful", sentences: ["Water is plentiful in this region.", "We had plentiful resources for the project."],
                    memory_trick: "Plenty → plentiful = a lot"
                },
                {
                    word: "Ample", type: "Adjective", meaning_en: "More than sufficient", meaning_hi: "पर्याप्त से अधिक",
                    pronunciation: "am-pul", sentences: ["She had ample time to prepare.", "There is ample space in the room."],
                    memory_trick: "Ample sounds like 'ample amount'"
                }
            ],
            antonyms: [
                {
                    word: "Scarce", type: "Adjective", meaning_en: "Very little available", meaning_hi: "कमी होना",
                    pronunciation: "skairs", sentences: ["Food was scarce during the drought.", "Jobs are scarce in that area."],
                    memory_trick: "Scarce sounds like 'scare' → not enough"
                },
                {
                    word: "Limited", type: "Adjective", meaning_en: "Restricted in amount", meaning_hi: "सीमित",
                    pronunciation: "lim-i-tid", sentences: ["We have limited resources.", "Seats are limited for the event."],
                    memory_trick: "Limit → limited = restricted"
                }
            ]
        },
        { 
            word: "Diligent", type: "Adjective", meaning_en: "Hardworking and careful", meaning_hi: "मेहनती", 
            sentences: ["She is a diligent student who always does her homework.", "Diligent work always pays off in the long run."], 
            pronunciation: "dil-i-juhnt", memory_trick: "Diligent -> Delhi+Gent (gentlemen in Delhi are hardworking)",
            synonyms: [
                {
                    word: "Industrious", type: "Adjective", meaning_en: "Working energetically and devotedly", meaning_hi: "परिश्रमी",
                    pronunciation: "in-dus-tree-uhs", sentences: ["He is an industrious worker.", "The industrious ants gathered food all summer."],
                    memory_trick: "Industry -> involves hard work"
                },
                {
                    word: "Hardworking", type: "Adjective", meaning_en: "Working with energy and commitment", meaning_hi: "कठोर परिश्रमी",
                    pronunciation: "hahrd-wur-king", sentences: ["She is a hardworking nurse.", "His hardworking nature earned him a promotion."],
                    memory_trick: "Self-explanatory"
                }
            ],
            antonyms: [
                {
                    word: "Lazy", type: "Adjective", meaning_en: "Unwilling to work or use energy", meaning_hi: "आलसी",
                    pronunciation: "lay-zee", sentences: ["Don't be so lazy on weekends.", "He felt too lazy to cook dinner."],
                    memory_trick: "Lazy rhymes with daisy -> lying around like a flower"
                },
                {
                    word: "Careless", type: "Adjective", meaning_en: "Not giving sufficient attention", meaning_hi: "लापरवाह",
                    pronunciation: "kair-lis", sentences: ["His careless mistake cost the company money.", "She was careless with her belongings."],
                    memory_trick: "Care + less = without care"
                }
            ]
        },
        { 
            word: "Lucid", type: "Adjective", meaning_en: "Easy to understand, clear", meaning_hi: "स्पष्ट", 
            sentences: ["The teacher gave a lucid explanation of the topic.", "She had a lucid dream where she could control everything."], 
            pronunciation: "loo-sid", memory_trick: "Lucid -> Look and See it -> visible and clear",
            synonyms: [
                {
                    word: "Clear", type: "Adjective", meaning_en: "Easy to perceive, understand, or interpret", meaning_hi: "साफ़",
                    pronunciation: "kleer", sentences: ["The instructions were very clear.", "He has a clear understanding of the rules."],
                    memory_trick: "Self-explanatory"
                },
                {
                    word: "Plain", type: "Adjective", meaning_en: "Easy to perceive or understand", meaning_hi: "सपाट",
                    pronunciation: "pleyn", sentences: ["She spoke in plain English.", "The meaning is quite plain."],
                    memory_trick: "Plain sounds like plane -> straightforward"
                }
            ],
            antonyms: [
                {
                    word: "Confusing", type: "Adjective", meaning_en: "Difficult to understand", meaning_hi: "भ्रमित करने वाला",
                    pronunciation: "kuhn-fyoo-zing", sentences: ["The movie's plot was confusing.", "He gave a confusing answer."],
                    memory_trick: "Con + fuse = wires getting mixed up"
                },
                {
                    word: "Unclear", type: "Adjective", meaning_en: "Not easy to see, hear, or understand", meaning_hi: "अस्पष्ट",
                    pronunciation: "uhn-kleer", sentences: ["The reason for his departure remains unclear.", "The audio recording was unclear."],
                    memory_trick: "Un + clear = not clear"
                }
            ]
        },
        { 
            word: "Obsolete", type: "Adjective", meaning_en: "No longer in use", meaning_hi: "अप्रचलित", 
            sentences: ["Typewriters are now obsolete.", "The software became obsolete after the new update."], 
            pronunciation: "ob-suh-leet", memory_trick: "Obsolete -> 'ab so late' -> It is too late, it's outdated",
            synonyms: [
                {
                    word: "Outdated", type: "Adjective", meaning_en: "No longer useful or acceptable", meaning_hi: "पुराना",
                    pronunciation: "out-dey-tid", sentences: ["This is an outdated map of the city.", "Her fashion sense is a bit outdated."],
                    memory_trick: "Out of date"
                },
                {
                    word: "Old-fashioned", type: "Adjective", meaning_en: "In or according to styles or types no longer current", meaning_hi: "पुराने ज़माने का",
                    pronunciation: "ohld-fash-uhnd", sentences: ["He has some old-fashioned views.", "She wore an old-fashioned dress."],
                    memory_trick: "Old fashion"
                }
            ],
            antonyms: [
                {
                    word: "Modern", type: "Adjective", meaning_en: "Relating to the present or recent times", meaning_hi: "आधुनिक",
                    pronunciation: "mod-ern", sentences: ["They live in a modern apartment.", "Modern technology is amazing."],
                    memory_trick: "Mode -> current trend"
                },
                {
                    word: "Current", type: "Adjective", meaning_en: "Belonging to the present time", meaning_hi: "वर्तमान",
                    pronunciation: "kur-uhnt", sentences: ["Keep your current address updated.", "What is the current situation?"],
                    memory_trick: "Current flows now"
                }
            ]
        },
        { 
            word: "Candid", type: "Adjective", meaning_en: "Honest and telling the truth", meaning_hi: "स्पष्टवादी", 
            sentences: ["Please be candid with your feedback.", "He gave a candid interview about his struggles."], 
            pronunciation: "kan-did", memory_trick: "Candies -> Kids love candies and are always honest/candid",
            synonyms: [
                {
                    word: "Frank", type: "Adjective", meaning_en: "Open, honest, and direct", meaning_hi: "साफ़-साफ़",
                    pronunciation: "frangk", sentences: ["Let me be perfectly frank with you.", "He gave a frank assessment of the problem."],
                    memory_trick: "Frank speaks freely"
                },
                {
                    word: "Honest", type: "Adjective", meaning_en: "Free of deceit and untruthfulness", meaning_hi: "ईमानदार",
                    pronunciation: "on-ist", sentences: ["She is known for being an honest person.", "Give me your honest opinion."],
                    memory_trick: "Self-explanatory"
                }
            ],
            antonyms: [
                {
                    word: "Secretive", type: "Adjective", meaning_en: "Inclined to conceal feelings and intentions", meaning_hi: "रहस्यमयी",
                    pronunciation: "see-kri-tiv", sentences: ["He is very secretive about his past.", "The company has a secretive culture."],
                    memory_trick: "Keeps secrets"
                },
                {
                    word: "Deceitful", type: "Adjective", meaning_en: "Guilty of or involving deceit; deceiving or misleading others", meaning_hi: "कपटी",
                    pronunciation: "dih-seet-fuhl", sentences: ["The advertisement was deceitful.", "He has a deceitful character."],
                    memory_trick: "Deceive + full"
                }
            ]
        }
    ],
    2: [
        { 
            word: "Tenacious", type: "Adjective", meaning_en: "Not easily giving up", meaning_hi: "दृढ़", 
            sentences: ["The tenacious athlete refused to quit.", "You must be tenacious to succeed in this industry."], 
            pronunciation: "tuh-nay-shuhs", memory_trick: "Tenacious -> Ten Ashes -> fighting even after burning 10 times",
            synonyms: [
                {
                    word: "Persistent", type: "Adjective", meaning_en: "Continuing firmly in a course of action", meaning_hi: "लगातार",
                    pronunciation: "per-sis-tuhnt", sentences: ["He was persistent in his efforts.", "Persistent rain ruined the picnic."],
                    memory_trick: "Persist -> continue"
                },
                {
                    word: "Determined", type: "Adjective", meaning_en: "Having made a firm decision", meaning_hi: "दृढ़-निश्चयी",
                    pronunciation: "dih-tur-mind", sentences: ["She is determined to win.", "His determined attitude helped him overcome obstacles."],
                    memory_trick: "Self-explanatory"
                }
            ],
            antonyms: [
                {
                    word: "Weak", type: "Adjective", meaning_en: "Lacking the power to perform physically demanding tasks", meaning_hi: "कमज़ोर",
                    pronunciation: "week", sentences: ["She felt weak after the illness.", "That was a weak excuse."],
                    memory_trick: "Self-explanatory"
                },
                {
                    word: "Yielding", type: "Adjective", meaning_en: "Giving way under pressure", meaning_hi: "दबने वाला",
                    pronunciation: "yeel-ding", sentences: ["He has a yielding personality.", "The yielding mattress was not comfortable."],
                    memory_trick: "Yield -> surrender"
                }
            ]
        },
        { 
            word: "Meticulous", type: "Adjective", meaning_en: "Showing great attention to detail", meaning_hi: "अत्यंत सावधान", 
            sentences: ["He is meticulous about keeping his desk clean.", "She planned the event with meticulous care."], 
            pronunciation: "muh-tik-yuh-luhs", memory_trick: "Meticulous -> Metric Calculate -> exact calculation requires attention",
            synonyms: [
                {
                    word: "Careful", type: "Adjective", meaning_en: "Making sure of avoiding potential danger or harm", meaning_hi: "सावधान",
                    pronunciation: "kair-fuhl", sentences: ["Be careful on the wet floor.", "He is a careful driver."],
                    memory_trick: "Full of care"
                },
                {
                    word: "Precise", type: "Adjective", meaning_en: "Marked by exactness and accuracy", meaning_hi: "सटीक",
                    pronunciation: "pri-sahys", sentences: ["Be precise in your measurements.", "She gave precise instructions."],
                    memory_trick: "Pre + cise -> exact cut"
                }
            ],
            antonyms: [
                {
                    word: "Careless", type: "Adjective", meaning_en: "Not giving sufficient attention or thought", meaning_hi: "लापरवाह",
                    pronunciation: "kair-lis", sentences: ["His careless driving caused the accident.", "A careless mistake ruined the painting."],
                    memory_trick: "Care + less"
                },
                {
                    word: "Sloppy", type: "Adjective", meaning_en: "Careless and unsystematic", meaning_hi: "मैला",
                    pronunciation: "slop-ee", sentences: ["His work is often sloppy.", "Please don't wear sloppy clothes to the office."],
                    memory_trick: "Slop -> mess"
                }
            ]
        },
        { 
            word: "Inevitable", type: "Adjective", meaning_en: "Certain to happen", meaning_hi: "अपरिहार्य", 
            sentences: ["Making mistakes is an inevitable part of learning.", "The change is inevitable, we must adapt."], 
            pronunciation: "in-ev-i-tuh-buhl", memory_trick: "In Every Table -> something present everywhere, cannot be avoided",
            synonyms: [
                {
                    word: "Unavoidable", type: "Adjective", meaning_en: "Not able to be avoided, prevented, or ignored", meaning_hi: "अनिवार्य",
                    pronunciation: "uhn-uh-voi-duh-buhl", sentences: ["The accident was unavoidable.", "There will be unavoidable delays."],
                    memory_trick: "Un + avoidable"
                },
                {
                    word: "Certain", type: "Adjective", meaning_en: "Known for sure", meaning_hi: "निश्चित",
                    pronunciation: "sur-tn", sentences: ["I am certain about this.", "It is certain that the sun will rise."],
                    memory_trick: "Self-explanatory"
                }
            ],
            antonyms: [
                {
                    word: "Preventable", type: "Adjective", meaning_en: "Able to be prevented or avoided", meaning_hi: "रुकने योग्य",
                    pronunciation: "pri-ven-tuh-buhl", sentences: ["Most fires are preventable.", "This disease is entirely preventable."],
                    memory_trick: "Prevent + able"
                },
                {
                    word: "Avoidable", type: "Adjective", meaning_en: "Able to be avoided or prevented", meaning_hi: "बचने योग्य",
                    pronunciation: "uh-voi-duh-buhl", sentences: ["Such mistakes are avoidable.", "The conflict was avoidable."],
                    memory_trick: "Avoid + able"
                }
            ]
        },
        { 
            word: "Pragmatic", type: "Adjective", meaning_en: "Solving problems practically", meaning_hi: "व्यावहारिक", 
            sentences: ["We need a pragmatic approach to solve this issue.", "She is always pragmatic and never emotional about business."], 
            pronunciation: "prag-mat-ik", memory_trick: "Pragmatic -> Practical + Automatic",
            synonyms: [
                {
                    word: "Practical", type: "Adjective", meaning_en: "Of or concerned with the actual doing or use of something", meaning_hi: "यथार्थवादी",
                    pronunciation: "prak-ti-kuhl", sentences: ["He has practical experience.", "That's a practical solution."],
                    memory_trick: "Practice -> doing it"
                },
                {
                    word: "Realistic", type: "Adjective", meaning_en: "Having or showing a sensible and practical idea of what can be achieved", meaning_hi: "व्यावहारिक",
                    pronunciation: "ree-uh-lis-tik", sentences: ["We need to be realistic about our goals.", "It's a realistic expectation."],
                    memory_trick: "Real -> grounded in reality"
                }
            ],
            antonyms: [
                {
                    word: "Idealistic", type: "Adjective", meaning_en: "Characterized by idealism; unrealistically aiming for perfection", meaning_hi: "आदर्शवादी",
                    pronunciation: "ahy-dee-uh-lis-tik", sentences: ["She is too idealistic to survive in politics.", "His idealistic views clashed with reality."],
                    memory_trick: "Ideal -> perfect but not real"
                },
                {
                    word: "Impractical", type: "Adjective", meaning_en: "Not adapted for use or action", meaning_hi: "अव्यावहारिक",
                    pronunciation: "im-prak-ti-kuhl", sentences: ["That is an impractical design.", "He gave an impractical suggestion."],
                    memory_trick: "Im + practical"
                }
            ]
        },
        { 
            word: "Resilient", type: "Adjective", meaning_en: "Able to recover quickly", meaning_hi: "लचीला", 
            sentences: ["Children are often very resilient.", "The company proved to be resilient during the economic crisis."], 
            pronunciation: "ri-zil-yuhnt", memory_trick: "Resilient -> Re-Silent -> become quiet/normal again quickly",
            synonyms: [
                {
                    word: "Tough", type: "Adjective", meaning_en: "Able to endure hardship or pain", meaning_hi: "मज़बूत",
                    pronunciation: "tuhf", sentences: ["It has been a tough year.", "He is a tough competitor."],
                    memory_trick: "Self-explanatory"
                },
                {
                    word: "Flexible", type: "Adjective", meaning_en: "Capable of bending easily without breaking", meaning_hi: "लचीला",
                    pronunciation: "flek-suh-buhl", sentences: ["You need to be flexible in your approach.", "The rules are somewhat flexible."],
                    memory_trick: "Flex -> bend"
                }
            ],
            antonyms: [
                {
                    word: "Fragile", type: "Adjective", meaning_en: "Easily broken or damaged", meaning_hi: "नाज़ुक",
                    pronunciation: "fraj-uhl", sentences: ["Be careful, that glass is fragile.", "The economy is still fragile."],
                    memory_trick: "Self-explanatory"
                },
                {
                    word: "Vulnerable", type: "Adjective", meaning_en: "Susceptible to physical or emotional attack or harm", meaning_hi: "संवेदनशील",
                    pronunciation: "vuhl-ner-uh-buhl", sentences: ["Children are most vulnerable to the disease.", "He felt very vulnerable after the divorce."],
                    memory_trick: "Self-explanatory"
                }
            ]
        }
    ],
    3: [
        { 
            word: "Amicable", type: "Adjective", meaning_en: "Friendly and peaceable", meaning_hi: "मैत्रीपूर्ण", 
            sentences: ["They reached an amicable agreement.", "The divorce was surprisingly amicable."], 
            pronunciation: "am-i-kuh-buhl", memory_trick: "Amicable -> Ami (friend) + Cable -> Friendly connection",
            synonyms: [
                { word: "Friendly", type: "Adjective", meaning_en: "Kind and pleasant", meaning_hi: "दोस्ताना", pronunciation: "frend-lee", sentences: ["He gave me a friendly smile.", "She is very friendly."], memory_trick: "Self-explanatory" },
                { word: "Cordial", type: "Adjective", meaning_en: "Warm and friendly", meaning_hi: "सौहार्दपूर्ण", pronunciation: "kor-juhl", sentences: ["We received a cordial welcome.", "The meeting was very cordial."], memory_trick: "Cordial -> core (heart) friendly" }
            ],
            antonyms: [
                { word: "Hostile", type: "Adjective", meaning_en: "Unfriendly; antagonistic", meaning_hi: "शत्रुतापूर्ण", pronunciation: "hos-tl", sentences: ["The crowd was hostile.", "He gave me a hostile glare."], memory_trick: "Hostile -> hostage (bad)" },
                { word: "Unfriendly", type: "Adjective", meaning_en: "Not friendly", meaning_hi: "अमित्र", pronunciation: "uhn-frend-lee", sentences: ["He was cold and unfriendly.", "It was an unfriendly environment."], memory_trick: "Un + friendly" }
            ]
        },
        { 
            word: "Vibrant", type: "Adjective", meaning_en: "Full of energy and life", meaning_hi: "जीवंत", 
            sentences: ["Hong Kong is a vibrant city.", "She wore a vibrant red dress."], 
            pronunciation: "vahy-bruhnt", memory_trick: "Vibrant -> Vibrating -> full of energy",
            synonyms: [
                { word: "Lively", type: "Adjective", meaning_en: "Full of life and energy", meaning_hi: "ज़िंदादिल", pronunciation: "lahyv-lee", sentences: ["It was a lively party.", "She has a lively personality."], memory_trick: "Live -> lively" },
                { word: "Energetic", type: "Adjective", meaning_en: "Showing or involving great activity or vitality", meaning_hi: "ऊर्जावान", pronunciation: "en-er-jet-ik", sentences: ["He is an energetic child.", "We had an energetic workout."], memory_trick: "Energy -> energetic" }
            ],
            antonyms: [
                { word: "Dull", type: "Adjective", meaning_en: "Lacking interest or excitement", meaning_hi: "सुस्त", pronunciation: "duhl", sentences: ["The lecture was very dull.", "It's a dull gray day."], memory_trick: "Self-explanatory" },
                { word: "Pale", type: "Adjective", meaning_en: "Light in color or having little color", meaning_hi: "फीका", pronunciation: "peyl", sentences: ["She looked pale and tired.", "The paint was a pale blue."], memory_trick: "Self-explanatory" }
            ]
        },
        { 
            word: "Profound", type: "Adjective", meaning_en: "Very great or intense", meaning_hi: "गहरा", 
            sentences: ["The speech had a profound impact on me.", "He showed profound wisdom for his age."], 
            pronunciation: "pruh-found", memory_trick: "Profound -> Pro + Found -> found something deep",
            synonyms: [
                { word: "Deep", type: "Adjective", meaning_en: "Extending far down", meaning_hi: "गहरा", pronunciation: "deep", sentences: ["The ocean is very deep.", "He took a deep breath."], memory_trick: "Self-explanatory" },
                { word: "Intense", type: "Adjective", meaning_en: "Of extreme force, degree, or strength", meaning_hi: "तीव्र", pronunciation: "in-tens", sentences: ["The heat was intense.", "He has an intense personality."], memory_trick: "In + tense" }
            ],
            antonyms: [
                { word: "Superficial", type: "Adjective", meaning_en: "Existing or occurring at or on the surface", meaning_hi: "सतही", pronunciation: "soo-per-fish-uhl", sentences: ["The wound is only superficial.", "His knowledge is superficial."], memory_trick: "Super + surface" },
                { word: "Mild", type: "Adjective", meaning_en: "Not severe, serious, or harsh", meaning_hi: "हल्का", pronunciation: "mahyld", sentences: ["We had a mild winter.", "He has a mild temperament."], memory_trick: "Self-explanatory" }
            ]
        },
        { 
            word: "Serene", type: "Adjective", meaning_en: "Calm and peaceful", meaning_hi: "शांत", 
            sentences: ["The lake was completely serene.", "She had a serene expression on her face."], 
            pronunciation: "suh-reen", memory_trick: "Serene -> Siren-free -> peaceful and no sirens",
            synonyms: [
                { word: "Calm", type: "Adjective", meaning_en: "Not showing or feeling nervousness", meaning_hi: "शांत", pronunciation: "kahm", sentences: ["Stay calm and don't panic.", "The sea is calm today."], memory_trick: "Self-explanatory" },
                { word: "Tranquil", type: "Adjective", meaning_en: "Free from disturbance; calm", meaning_hi: "प्रशांत", pronunciation: "trang-kwil", sentences: ["We spent a tranquil afternoon in the park.", "It is a tranquil village."], memory_trick: "Tranquilizer makes you calm" }
            ],
            antonyms: [
                { word: "Turbulent", type: "Adjective", meaning_en: "Characterized by conflict, disorder, or confusion", meaning_hi: "अशांत", pronunciation: "tur-byuh-luhnt", sentences: ["It was a turbulent period in history.", "The flight was very turbulent."], memory_trick: "Turbulence on a plane" },
                { word: "Noisy", type: "Adjective", meaning_en: "Making or given to making a lot of noise", meaning_hi: "शोरगुल वाला", pronunciation: "noi-zee", sentences: ["The street is very noisy.", "It was a noisy classroom."], memory_trick: "Noise -> noisy" }
            ]
        },
        { 
            word: "Versatile", type: "Adjective", meaning_en: "Able to adapt to many functions", meaning_hi: "बहुमुखी", 
            sentences: ["Eggs are a very versatile food.", "A versatile actor can play many different roles."], 
            pronunciation: "vur-suh-tl", memory_trick: "Versatile -> Various styles",
            synonyms: [
                { word: "Adaptable", type: "Adjective", meaning_en: "Able to adjust to new conditions", meaning_hi: "अनुकूल", pronunciation: "uh-dap-tuh-buhl", sentences: ["You need to be adaptable to succeed.", "Humans are very adaptable."], memory_trick: "Adapt + able" },
                { word: "Flexible", type: "Adjective", meaning_en: "Ready and able to change so as to adapt to different circumstances", meaning_hi: "लचीला", pronunciation: "flek-suh-buhl", sentences: ["My schedule is flexible.", "We need a flexible plan."], memory_trick: "Flex -> bend" }
            ],
            antonyms: [
                { word: "Limited", type: "Adjective", meaning_en: "Restricted in size, amount, or extent", meaning_hi: "सीमित", pronunciation: "lim-i-tid", sentences: ["We have limited resources.", "Her experience is limited."], memory_trick: "Limit -> limited" },
                { word: "Inflexible", type: "Adjective", meaning_en: "Unwilling to change or compromise", meaning_hi: "अपरिवर्तनीय", pronunciation: "in-flek-suh-buhl", sentences: ["His attitude is inflexible.", "The rules are inflexible."], memory_trick: "In + flexible" }
            ]
        }
    ],
    4: [
        { 
            word: "Lethargic", type: "Adjective", meaning_en: "Sluggish and apathetic", meaning_hi: "सुस्त", 
            sentences: ["I feel lethargic after eating a large meal.", "The hot weather makes everyone lethargic."], 
            pronunciation: "luh-thahr-jik", memory_trick: "Let + target -> let go of target, become lethargic",
            synonyms: [
                { word: "Sluggish", type: "Adjective", meaning_en: "Slow-moving or inactive", meaning_hi: "आलसी", pronunciation: "sluhg-ish", sentences: ["He felt sluggish all day.", "The economy is sluggish."], memory_trick: "Slug -> slow bug" },
                { word: "Lazy", type: "Adjective", meaning_en: "Unwilling to work or use energy", meaning_hi: "सुस्त", pronunciation: "lay-zee", sentences: ["Don't be so lazy.", "He is a lazy dog."], memory_trick: "Self-explanatory" }
            ],
            antonyms: [
                { word: "Energetic", type: "Adjective", meaning_en: "Showing or involving great activity", meaning_hi: "ऊर्जावान", pronunciation: "en-er-jet-ik", sentences: ["He is an energetic leader.", "The children are very energetic."], memory_trick: "Energy -> energetic" },
                { word: "Active", type: "Adjective", meaning_en: "Engaging or ready to engage in physically energetic pursuits", meaning_hi: "सक्रिय", pronunciation: "ak-tiv", sentences: ["He is an active member of the club.", "She has an active lifestyle."], memory_trick: "Action -> active" }
            ]
        },
        { 
            word: "Impeccable", type: "Adjective", meaning_en: "Without any flaws", meaning_hi: "त्रुटिहीन", 
            sentences: ["He has impeccable taste in music.", "Her manners are always impeccable."], 
            pronunciation: "im-pek-uh-buhl", memory_trick: "Im (no) + pecc (mistake) -> without mistake",
            synonyms: [
                { word: "Flawless", type: "Adjective", meaning_en: "Without any blemishes or imperfections", meaning_hi: "दोषरहित", pronunciation: "flaw-lis", sentences: ["Her performance was flawless.", "It is a flawless diamond."], memory_trick: "Flaw + less" },
                { word: "Perfect", type: "Adjective", meaning_en: "Having all the required or desirable elements", meaning_hi: "उत्तम", pronunciation: "pur-fikt", sentences: ["It was a perfect day.", "Nobody is perfect."], memory_trick: "Self-explanatory" }
            ],
            antonyms: [
                { word: "Imperfect", type: "Adjective", meaning_en: "Not perfect; faulty or incomplete", meaning_hi: "अपूर्ण", pronunciation: "im-pur-fikt", sentences: ["The world is imperfect.", "We have imperfect information."], memory_trick: "Im + perfect" },
                { word: "Flawed", type: "Adjective", meaning_en: "Blemished, damaged, or imperfect", meaning_hi: "दोषपूर्ण", pronunciation: "flawd", sentences: ["The plan was fundamentally flawed.", "He is a flawed character."], memory_trick: "Has flaws" }
            ]
        },
        { 
            word: "Frugal", type: "Adjective", meaning_en: "Economical with money", meaning_hi: "मितव्ययी", 
            sentences: ["He leads a frugal lifestyle to save money.", "A frugal shopper always compares prices."], 
            pronunciation: "froo-guhl", memory_trick: "Frugal -> Free + Girl -> looks for free things",
            synonyms: [
                { word: "Thrifty", type: "Adjective", meaning_en: "Using money and other resources carefully", meaning_hi: "किफायती", pronunciation: "thrif-tee", sentences: ["She is a thrifty shopper.", "Being thrifty will help you save."], memory_trick: "Thrift store -> cheap" },
                { word: "Economical", type: "Adjective", meaning_en: "Giving good value or service in relation to the amount of money, time, or effort spent", meaning_hi: "आर्थिक", pronunciation: "ek-uh-nom-i-kuhl", sentences: ["It's an economical car to run.", "This is a more economical option."], memory_trick: "Economy -> economical" }
            ],
            antonyms: [
                { word: "Extravagant", type: "Adjective", meaning_en: "Lacking restraint in spending money or using resources", meaning_hi: "फिजूलखर्च", pronunciation: "ik-strav-uh-guhnt", sentences: ["He has an extravagant lifestyle.", "That's an extravagant claim."], memory_trick: "Extra -> too much" },
                { word: "Wasteful", type: "Adjective", meaning_en: "Using or expending something of value carelessly, extravagantly, or to no purpose", meaning_hi: "अपव्ययी", pronunciation: "weyst-fuhl", sentences: ["It's wasteful to leave the lights on.", "He is wasteful with his money."], memory_trick: "Waste + full" }
            ]
        },
        { 
            word: "Adequate", type: "Adjective", meaning_en: "Satisfactory in quantity", meaning_hi: "पर्याप्त", 
            sentences: ["This amount is adequate for our needs.", "The room was small but adequate."], 
            pronunciation: "ad-i-kwit", memory_trick: "Add + equate -> added enough to equate to need",
            synonyms: [
                { word: "Sufficient", type: "Adjective", meaning_en: "Enough; adequate", meaning_hi: "काफ़ी", pronunciation: "suh-fish-uhnt", sentences: ["We have sufficient food for the week.", "Is the heating sufficient?"], memory_trick: "Self-explanatory" },
                { word: "Enough", type: "Adjective", meaning_en: "As much or as many as required", meaning_hi: "पर्याप्त", pronunciation: "ih-nuhf", sentences: ["I've had enough to eat.", "Are there enough chairs?"], memory_trick: "Self-explanatory" }
            ],
            antonyms: [
                { word: "Insufficient", type: "Adjective", meaning_en: "Not enough; inadequate", meaning_hi: "अपर्याप्त", pronunciation: "in-suh-fish-uhnt", sentences: ["The funds are insufficient.", "There is insufficient evidence."], memory_trick: "In + sufficient" },
                { word: "Lacking", type: "Adjective", meaning_en: "Missing or not available", meaning_hi: "कमी", pronunciation: "lak-ing", sentences: ["The soup is lacking in flavor.", "We are lacking the necessary tools."], memory_trick: "Lack -> missing" }
            ]
        },
        { 
            word: "Ambiguous", type: "Adjective", meaning_en: "Open to more than one interpretation", meaning_hi: "अस्पष्ट", 
            sentences: ["The ending of the movie was ambiguous.", "His answer was ambiguous and unhelpful."], 
            pronunciation: "am-big-yoo-uhs", memory_trick: "Ambi (both) + guess -> multiple guesses possible",
            synonyms: [
                { word: "Unclear", type: "Adjective", meaning_en: "Not easy to see, hear, or understand", meaning_hi: "अस्पष्ट", pronunciation: "uhn-kleer", sentences: ["The instructions are unclear.", "His motives remain unclear."], memory_trick: "Un + clear" },
                { word: "Vague", type: "Adjective", meaning_en: "Of uncertain, indefinite, or unclear character or meaning", meaning_hi: "अस्पष्ट", pronunciation: "veyg", sentences: ["I only have a vague memory of the event.", "She gave a vague answer."], memory_trick: "Vague -> hazy" }
            ],
            antonyms: [
                { word: "Clear", type: "Adjective", meaning_en: "Easy to perceive, understand, or interpret", meaning_hi: "स्पष्ट", pronunciation: "kleer", sentences: ["The message is clear.", "The water is crystal clear."], memory_trick: "Self-explanatory" },
                { word: "Definite", type: "Adjective", meaning_en: "Clearly stated or decided; not vague or doubtful", meaning_hi: "निश्चित", pronunciation: "def-uh-nit", sentences: ["We need a definite answer.", "It is a definite improvement."], memory_trick: "Define -> definite" }
            ]
        }
    ],
    5: [
        { 
            word: "Pivotal", type: "Adjective", meaning_en: "Of crucial importance", meaning_hi: "निर्णायक", 
            sentences: ["He played a pivotal role in the team's success.", "This is a pivotal moment in our history."], 
            pronunciation: "piv-uh-tl", memory_trick: "Pivot -> central point on which things depend",
            synonyms: [
                { word: "Crucial", type: "Adjective", meaning_en: "Decisive or critical", meaning_hi: "महत्वपूर्ण", pronunciation: "kroo-shuhl", sentences: ["Vitamins are crucial for good health.", "It was a crucial mistake."], memory_trick: "Crossroad -> crucial decision" },
                { word: "Vital", type: "Adjective", meaning_en: "Absolutely necessary or important", meaning_hi: "अति महत्वपूर्ण", pronunciation: "vahyt-l", sentences: ["Water is vital for life.", "Secrecy is vital to the mission."], memory_trick: "Vital signs -> life" }
            ],
            antonyms: [
                { word: "Minor", type: "Adjective", meaning_en: "Lesser in importance", meaning_hi: "मामूली", pronunciation: "mahy-ner", sentences: ["It's only a minor problem.", "She played a minor role in the film."], memory_trick: "Self-explanatory" },
                { word: "Insignificant", type: "Adjective", meaning_en: "Too small or unimportant to be worth consideration", meaning_hi: "तुच्छ", pronunciation: "in-sig-nif-i-kuhnt", sentences: ["The difference is insignificant.", "He felt insignificant."], memory_trick: "In + significant" }
            ]
        },
        { 
            word: "Audacious", type: "Adjective", meaning_en: "Showing willingness to take bold risks", meaning_hi: "निडर", 
            sentences: ["She made an audacious decision to quit her job.", "It was an audacious plan, but it worked."], 
            pronunciation: "aw-dey-shuhs", memory_trick: "Audio+cious -> loud and fearless",
            synonyms: [
                { word: "Bold", type: "Adjective", meaning_en: "Showing a willingness to take risks", meaning_hi: "साहसी", pronunciation: "bohld", sentences: ["It was a bold move.", "She wears bold colors."], memory_trick: "Self-explanatory" },
                { word: "Daring", type: "Adjective", meaning_en: "Adventurous or audaciously bold", meaning_hi: "साहसी", pronunciation: "dair-ing", sentences: ["A daring rescue.", "He is a daring explorer."], memory_trick: "Dare -> daring" }
            ],
            antonyms: [
                { word: "Timid", type: "Adjective", meaning_en: "Showing a lack of courage or confidence", meaning_hi: "डरपोक", pronunciation: "tim-id", sentences: ["He was a timid child.", "She gave a timid smile."], memory_trick: "Self-explanatory" },
                { word: "Cautious", type: "Adjective", meaning_en: "Careful to avoid potential problems or dangers", meaning_hi: "सतर्क", pronunciation: "kaw-shuhs", sentences: ["Be cautious when crossing the road.", "He gave a cautious answer."], memory_trick: "Caution -> cautious" }
            ]
        },
        { 
            word: "Mitigate", type: "Verb", meaning_en: "Make less severe", meaning_hi: "कम करना", 
            sentences: ["We must take action to mitigate climate change.", "Medicine helped to mitigate the pain."], 
            pronunciation: "mit-i-geyt", memory_trick: "Miti (soil) + gate -> soil at gate prevents floods",
            synonyms: [
                { word: "Reduce", type: "Verb", meaning_en: "Make smaller or less in amount", meaning_hi: "घटाना", pronunciation: "ri-doos", sentences: ["Reduce your speed.", "The company aims to reduce costs."], memory_trick: "Self-explanatory" },
                { word: "Alleviate", type: "Verb", meaning_en: "Make (suffering, deficiency, or a problem) less severe", meaning_hi: "हल्का करना", pronunciation: "uh-lee-vee-eyt", sentences: ["This pill will alleviate the pain.", "They tried to alleviate poverty."], memory_trick: "All + leave -> let the pain leave" }
            ],
            antonyms: [
                { word: "Aggravate", type: "Verb", meaning_en: "Make (a problem, injury, or offense) worse", meaning_hi: "बिगाड़ना", pronunciation: "ag-ruh-veyt", sentences: ["Stress can aggravate the condition.", "Please don't aggravate him."], memory_trick: "Aggressive -> aggravate" },
                { word: "Intensify", type: "Verb", meaning_en: "Become or make more intense", meaning_hi: "तेज़ करना", pronunciation: "in-ten-suh-fahy", sentences: ["The pain intensified.", "They intensified their search."], memory_trick: "Intense -> intensify" }
            ]
        },
        { 
            word: "Eloquent", type: "Adjective", meaning_en: "Fluent or persuasive in speaking", meaning_hi: "वाक्पटु", 
            sentences: ["She gave an eloquent speech at the wedding.", "He was an eloquent defender of human rights."], 
            pronunciation: "el-uh-kwuhnt", memory_trick: "Elephant -> big and impressive, like eloquent speech",
            synonyms: [
                { word: "Articulate", type: "Adjective", meaning_en: "Having or showing the ability to speak fluently and coherently", meaning_hi: "सुवक्ता", pronunciation: "ahr-tik-yuh-lit", sentences: ["She is highly articulate.", "He gave an articulate presentation."], memory_trick: "Article -> articulate" },
                { word: "Persuasive", type: "Adjective", meaning_en: "Good at persuading someone to do or believe something through reasoning", meaning_hi: "प्रेरक", pronunciation: "per-swey-siv", sentences: ["He made a persuasive argument.", "She is a persuasive speaker."], memory_trick: "Persuade -> persuasive" }
            ],
            antonyms: [
                { word: "Inarticulate", type: "Adjective", meaning_en: "Unable to speak distinctly or express oneself clearly", meaning_hi: "अस्पष्ट", pronunciation: "in-ahr-tik-yuh-lit", sentences: ["He was almost inarticulate with rage.", "The drunken man was inarticulate."], memory_trick: "In + articulate" },
                { word: "Hesitant", type: "Adjective", meaning_en: "Tentative, unsure, or slow in acting or speaking", meaning_hi: "हिचकिचाने वाला", pronunciation: "hez-i-tuhnt", sentences: ["She took a hesitant step.", "He was hesitant to agree."], memory_trick: "Hesitate -> hesitant" }
            ]
        },
        { 
            word: "Innovative", type: "Adjective", meaning_en: "Advanced and original", meaning_hi: "अभिनव", 
            sentences: ["The company is known for innovative products.", "She presented an innovative solution to the problem."], 
            pronunciation: "in-uh-vey-tiv", memory_trick: "Inno (new) + vative (way) -> new way",
            synonyms: [
                { word: "Inventive", type: "Adjective", meaning_en: "Having the ability to create or design new things or to think originally", meaning_hi: "रचनात्मक", pronunciation: "in-ven-tiv", sentences: ["He is an inventive genius.", "She gave an inventive performance."], memory_trick: "Invent -> inventive" },
                { word: "Creative", type: "Adjective", meaning_en: "Relating to or involving the imagination or original ideas", meaning_hi: "रचनात्मक", pronunciation: "kree-ey-tiv", sentences: ["She is very creative.", "Cooking is a creative process."], memory_trick: "Create -> creative" }
            ],
            antonyms: [
                { word: "Traditional", type: "Adjective", meaning_en: "Existing in or as part of a tradition; long-established", meaning_hi: "पारंपरिक", pronunciation: "truh-dish-uh-nl", sentences: ["They wore traditional dress.", "It's a traditional recipe."], memory_trick: "Tradition -> traditional" },
                { word: "Unoriginal", type: "Adjective", meaning_en: "Lacking originality; derivative", meaning_hi: "मौलिक नहीं", pronunciation: "uhn-uh-rij-uh-nl", sentences: ["The plot was highly unoriginal.", "His ideas are unoriginal."], memory_trick: "Un + original" }
            ]
        }
    ]
};

const quizData = {
    1: [
        { type: "mcq", question: "What is the meaning of 'Abundant'?", options: ["More than enough", "Very small amount", "Angry", "Lazy"], answer: 0 },
        { type: "mcq", question: "Which word is an antonym of 'Diligent'?", options: ["Industrious", "Lazy", "Clear", "Frank"], answer: 1 },
        { type: "fill_blank", question: "The teacher gave a _____ explanation of the topic.", answer: "lucid" },
        { type: "mcq", question: "'Outdated' is a synonym for which word?", options: ["Candid", "Diligent", "Lucid", "Obsolete"], answer: 3 },
        { type: "mcq", question: "Someone who is completely honest is...", options: ["Candid", "Abundant", "Obsolete", "Diligent"], answer: 0 },
        { type: "fill_blank", question: "Typewriters are now _____. (Hint: No longer in use)", answer: "obsolete" },
        { type: "mcq", question: "Which of the following is a synonym for 'Abundant'?", options: ["Scarce", "Plentiful", "Clear", "Old"], answer: 1 },
        { type: "mcq", question: "What is the antonym of 'Lucid'?", options: ["Confusing", "Plain", "Clear", "Honest"], answer: 0 },
        { type: "sentence", question: "Use the synonym 'Industrious' in a simple sentence.", keyword: "industrious", example: "He is an industrious worker." },
        { type: "sentence", question: "Make a sentence using 'Scarce'.", keyword: "scarce", example: "Food was scarce during the drought." }
    ],
    2: [
        { type: "mcq", question: "What does 'Tenacious' mean?", options: ["Giving up easily", "Not giving up easily", "Very weak", "Angry"], answer: 1 },
        { type: "mcq", question: "Which word means 'certain to happen'?", options: ["Inevitable", "Meticulous", "Pragmatic", "Resilient"], answer: 0 },
        { type: "fill_blank", question: "He is _____ about keeping his desk clean. (Hint: attentive to detail)", answer: "meticulous" },
        { type: "mcq", question: "'Practical' is a synonym for...", options: ["Pragmatic", "Resilient", "Meticulous", "Inevitable"], answer: 0 },
        { type: "mcq", question: "Which word means to recover quickly?", options: ["Resilient", "Meticulous", "Pragmatic", "Inevitable"], answer: 0 },
        { type: "fill_blank", question: "Change is _____, we must adapt.", answer: "inevitable" },
        { type: "mcq", question: "An antonym for 'Resilient' is...", options: ["Tough", "Fragile", "Strong", "Flexible"], answer: 1 },
        { type: "mcq", question: "A synonym for 'Meticulous' is...", options: ["Precise", "Careless", "Tenacious", "Sloppy"], answer: 0 },
        { type: "sentence", question: "Use 'Inevitable' in a simple sentence.", keyword: "inevitable", example: "Mistakes are inevitable when learning." },
        { type: "sentence", question: "Write a sentence using the antonym 'Careless'.", keyword: "careless", example: "His careless mistake ruined the project." }
    ],
    3: [
        { type: "mcq", question: "What does 'Amicable' mean?", options: ["Hostile", "Friendly", "Slow", "Angry"], answer: 1 },
        { type: "mcq", question: "Which word means 'calm and peaceful'?", options: ["Vibrant", "Profound", "Serene", "Versatile"], answer: 2 },
        { type: "fill_blank", question: "Hong Kong is a _____ city. (Hint: full of energy)", answer: "vibrant" },
        { type: "mcq", question: "If someone can adapt to many functions, they are...", options: ["Versatile", "Serene", "Profound", "Vibrant"], answer: 0 },
        { type: "mcq", question: "The opposite of 'Superficial' is...", options: ["Serene", "Amicable", "Profound", "Versatile"], answer: 2 },
        { type: "fill_blank", question: "The divorce was surprisingly _____. (Hint: friendly)", answer: "amicable" },
        { type: "mcq", question: "A synonym for 'Serene' is...", options: ["Turbulent", "Noisy", "Tranquil", "Deep"], answer: 2 },
        { type: "mcq", question: "An actor who can play many roles is...", options: ["Amicable", "Versatile", "Serene", "Profound"], answer: 1 },
        { type: "sentence", question: "Use 'Serene' in a simple sentence.", keyword: "serene", example: "The beach was very serene at dawn." },
        { type: "sentence", question: "Write a sentence using 'Versatile'.", keyword: "versatile", example: "The smartphone is a versatile device." }
    ],
    4: [
        { type: "mcq", question: "What does 'Lethargic' mean?", options: ["Energetic", "Sluggish", "Happy", "Fast"], answer: 1 },
        { type: "mcq", question: "Which word means 'without any flaws'?", options: ["Impeccable", "Frugal", "Adequate", "Ambiguous"], answer: 0 },
        { type: "fill_blank", question: "He lived a _____ lifestyle to save money.", answer: "frugal" },
        { type: "mcq", question: "If something is 'unclear', it is...", options: ["Ambiguous", "Adequate", "Impeccable", "Lethargic"], answer: 0 },
        { type: "mcq", question: "What is a synonym for 'Sufficient'?", options: ["Adequate", "Frugal", "Lethargic", "Ambiguous"], answer: 0 },
        { type: "fill_blank", question: "Her manners are always _____. (Hint: flawless)", answer: "impeccable" },
        { type: "mcq", question: "An antonym for 'Lethargic' is...", options: ["Lazy", "Energetic", "Sluggish", "Slow"], answer: 1 },
        { type: "mcq", question: "The ending of the movie was...", options: ["Frugal", "Impeccable", "Ambiguous", "Adequate"], answer: 2 },
        { type: "sentence", question: "Use 'Frugal' in a simple sentence.", keyword: "frugal", example: "She is very frugal with her spending." },
        { type: "sentence", question: "Write a sentence using 'Impeccable'.", keyword: "impeccable", example: "His style is impeccable." }
    ],
    5: [
        { type: "mcq", question: "What does 'Pivotal' mean?", options: ["Minor", "Important", "Ugly", "Slow"], answer: 1 },
        { type: "mcq", question: "Which word means 'to make less severe'?", options: ["Mitigate", "Audacious", "Eloquent", "Innovative"], answer: 0 },
        { type: "fill_blank", question: "It was an _____ plan, but it worked. (Hint: bold)", answer: "audacious" },
        { type: "mcq", question: "An 'articulate' speaker is...", options: ["Eloquent", "Mitigate", "Innovative", "Pivotal"], answer: 0 },
        { type: "mcq", question: "Which word means 'advanced and original'?", options: ["Innovative", "Mitigate", "Eloquent", "Audacious"], answer: 0 },
        { type: "fill_blank", question: "This is a _____ moment in our history. (Hint: crucial)", answer: "pivotal" },
        { type: "mcq", question: "An antonym for 'Mitigate' is...", options: ["Reduce", "Alleviate", "Aggravate", "Help"], answer: 2 },
        { type: "mcq", question: "A synonym for 'Innovative' is...", options: ["Creative", "Traditional", "Old", "Boring"], answer: 0 },
        { type: "sentence", question: "Use 'Mitigate' in a simple sentence.", keyword: "mitigate", example: "We need plans to mitigate the damage." },
        { type: "sentence", question: "Write a sentence using 'Innovative'.", keyword: "innovative", example: "The team proposed an innovative solution." }
    ]
};


// Data Validation
function getValidatedWord(day, index) {
    const dayData = vocabData[day];
    if (!dayData || !dayData[index]) return null;
    const wordObj = dayData[index];
    
    // Fallback missing fields
    return {
        word: wordObj?.word || 'Unknown Word',
        type: wordObj?.type || 'Unknown Type',
        meaning_en: wordObj?.meaning_en || 'Meaning not available',
        meaning_hi: wordObj?.meaning_hi || 'अर्थ उपलब्ध नहीं है',
        pronunciation: wordObj?.pronunciation || 'N/A',
        sentences: wordObj?.sentences || ['No example available.', 'No example available.'],
        memory_trick: wordObj?.memory_trick || 'No trick available.',
        synonyms: wordObj?.synonyms || [],
        antonyms: wordObj?.antonyms || []
    };
}
