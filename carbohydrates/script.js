(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
    const readingPassages = {
    r1: {
        title: "Carbohydrates: Types, Structure, and Role in the Body",
        paragraphs: [

			"[1] Carbohydrates are one of the three main macronutrients required by the human body. They are the body's primary source of energy and are found in foods such as grains, fruits, vegetables, and dairy products. During digestion, carbohydrates are broken down into glucose, which is used by cells to produce energy.",

			"[2] Carbohydrates can be divided into two main groups: simple carbohydrates and complex carbohydrates. Simple carbohydrates are sugars composed of one or two sugar units. Complex carbohydrates contain many sugar units linked together.",

			"[3] Monosaccharides are the simplest form of carbohydrates and consist of only one sugar unit. The most common monosaccharides are glucose, fructose, and galactose. Glucose is especially important because it circulates in the bloodstream and provides energy to body cells.",

			"[4] Disaccharides are composed of two monosaccharides joined together. Examples include sucrose (glucose + fructose), lactose (glucose + galactose), and maltose (glucose + glucose). These sugars must be broken down during digestion before the body can use them.",

			"[5] Complex carbohydrates are known as polysaccharides. These molecules consist of long chains of glucose units. Important examples include starch, glycogen, and fiber.",

			"[6] Starch is the storage form of carbohydrate in plants and is found in foods such as potatoes, rice, and bread. Glycogen is the storage form of carbohydrate in animals and is stored in the liver and muscles.",

			"[7] Dietary fiber is also a polysaccharide but differs from starch because humans lack the enzymes necessary to digest it. Instead of being absorbed, fiber passes through the digestive system and helps maintain digestive health.",

			"[8] Fiber plays several important roles in the body. It helps regulate bowel movements, supports healthy gut bacteria, and may reduce the risk of chronic diseases such as heart disease and type 2 diabetes.",

			"[9] Choosing whole-food carbohydrate sources such as fruits, vegetables, and whole grains provides fiber, vitamins, and minerals. Highly processed carbohydrates, however, often contain fewer nutrients.",

			"[10] Understanding the structure and function of carbohydrates helps individuals make informed dietary choices and maintain balanced nutrition."
					]
		}
	};

    const vocabList = [
		{ term: "carbohydrate", definition: "a macronutrient that provides energy to the body" },
		{ term: "glucose", definition: "a simple sugar used by the body for energy" },
		{ term: "monosaccharide", definition: "a carbohydrate made of one sugar unit" },
		{ term: "disaccharide", definition: "a carbohydrate composed of two sugar units" },
		{ term: "polysaccharide", definition: "a carbohydrate consisting of many sugar units" },
		{ term: "starch", definition: "the storage form of carbohydrates in plants" },
		{ term: "glycogen", definition: "the storage form of carbohydrates in animals" },
		{ term: "fiber", definition: "a carbohydrate that cannot be digested by human enzymes" },
		{ term: "digestion", definition: "the process of breaking food into smaller molecules" },
		{ term: "enzyme", definition: "a biological molecule that speeds up chemical reactions" },
		{ term: "nutrient", definition: "a substance that provides nourishment essential for growth and health" },
		{ term: "macronutrient", definition: "a nutrient required in large amounts such as carbohydrates, fats, or proteins" }
	];

    const exercises = [
        // --- PREVIEW (2 questions) ---
        {
            type: "preview",
            readingId: "r1",
            label: "A. Preview – write TWO questions you expect the article to answer.",
            numberOfFields: 2,
            rows: 2
        },

        // --- VOCABULARY MATCH (12 items) – shuffled to avoid a,b,c order ---
        {
            type: "vocabMatch",
            readingId: "r1",
            items: (() => {
                // Create array of letters a-l
                const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
                // Shuffle the letters
                const shuffled = [...letters];
                for (let i = shuffled.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                }
                // Assign shuffled letters to vocab items
                return vocabList.map((v, index) => ({
                    term: v.term,
                    definition: v.definition,
                    correct: shuffled[index]
                }));
            })()
        },

        // --- MULTIPLE CHOICE (4 questions) ---
        {
			type:"mcq",
			question:"1. What is the primary role of carbohydrates in the body?",
			options:[
			"Building muscle",
			"Providing energy",
			"Regulating hormones",
			"Producing vitamins"
			],
			correctIndex:1
			},

			{
			type:"mcq",
			question:"2. Which of the following is a monosaccharide?",
			options:[
			"Sucrose",
			"Glucose",
			"Maltose",
			"Starch"
			],
			correctIndex:1
			},

			{
			type:"mcq",
			question:"3. Which carbohydrate is stored in the human liver and muscles?",
			options:[
			"Glycogen",
			"Starch",
			"Fiber",
			"Lactose"
			],
			correctIndex:0
			},

			{
			type:"mcq",
			question:"4. Why is fiber beneficial to digestion?",
			options:[
			"It increases blood sugar rapidly",
			"It is completely digested",
			"It helps move waste through the digestive tract",
			"It provides protein"
			],
			correctIndex:2
		},

        // --- TRUE/FALSE (10 statements) ---
        {
			type:"truefalse",
			statements:[
			"1. Monosaccharides contain only one sugar unit.",
			"2. Glycogen is the storage carbohydrate in animals.",
			"3. Fiber can be fully digested by humans.",
			"4. Starch is commonly found in plant foods.",
			"5. Carbohydrates provide energy for body cells."
			],
			answers:[true,true,false,true,true]
		},

        // --- SHORT ANSWER (5 questions) ---
        {
			type:"shortAnswer",
			questions:[
			"1. What are the three main types of carbohydrates?",
			"2. Why is glucose important to the body?",
			"3. What is the difference between starch and glycogen?",
			"4. Why is fiber considered beneficial for digestive health?",
			"5. Why are whole-food carbohydrate sources recommended?"
			],

			sampleAnswers:[
			"Monosaccharides, disaccharides, and polysaccharides.",
			"Glucose provides energy for body cells and circulates in the bloodstream.",
			"Starch stores carbohydrates in plants while glycogen stores carbohydrates in animals.",
			"Fiber cannot be digested and helps move waste through the digestive system.",
			"They provide fiber, vitamins, minerals, and other nutrients."
			]
		},

        // --- VOCABULARY FILL (using the words in new sentences) ---
        {
			type:"bankFill",
			wordBank:vocabList.map(v=>v.term),

			items:[
			"Carbohydrates are an important __________ that provides energy.",
			"The simplest carbohydrates are called __________.",
			"__________ is the main sugar circulating in the bloodstream.",
			"Plants store carbohydrates in the form of __________.",
			"Animals store carbohydrates in the form of __________.",
			"__________ helps maintain digestive health.",
			"Complex carbohydrates made of many sugars are called __________.",
			"An __________ helps break down food during digestion.",
			"Carbohydrates are broken down during __________.",
			"A __________ provides substances necessary for growth and health."
			],

			correctWords:[
			"macronutrient",
			"monosaccharides",
			"glucose",
			"starch",
			"glycogen",
			"fiber",
			"polysaccharides",
			"enzyme",
			"digestion",
			"nutrient"
			]
		}
    ];

    // ------------------------------------------------------------
    //  R E N D E R   (data driven)
    // ------------------------------------------------------------
    const container = document.getElementById('dynamicExercises');
    const answerDiv = document.getElementById('answerKeyDisplay');

    // Use the enhanced answer key styles
    answerDiv.classList.remove('answer-panel');
    answerDiv.classList.add('answer-key-panel');

    function renderAll() {
        container.innerHTML = ''; // start fresh

        // Add the only reading passage
        const readingDiv = document.createElement('div');
        readingDiv.className = 'reading-box';
        readingDiv.innerHTML = `<h3> ${readingPassages.r1.title}</h3>${readingPassages.r1.paragraphs.map(p => `<p>${p}</p>`).join('')}`;
        container.appendChild(readingDiv);

        exercises.forEach((ex, idx) => {
            const card = document.createElement('div');
            card.className = 'exercise-card';

            // PREVIEW
            if (ex.type === 'preview') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">PREVIEW</span><span class="ex-title">${ex.label}</span></div>`;
                for (let i = 0; i < ex.numberOfFields; i++) {
                    let ta = document.createElement('textarea');
                    ta.rows = ex.rows;
                    ta.style.width = '100%';
                    ta.style.marginBottom = '10px';
                    ta.style.borderRadius = '10px';
                    ta.style.padding = '10px';
                    card.appendChild(ta);
                }
            }
            // VOCAB MATCH
            else if (ex.type === 'vocabMatch') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">VOCAB MATCH</span><span class="ex-title">B. Match each word to the correct definition (write the letter a‑l)</span></div>`;
                
                // Build definition map from items
                const defMap = {};
                ex.items.forEach(item => { defMap[item.correct] = item.definition; });
                
                // Display definitions in alphabetical order by letter
                const letters = Object.keys(defMap).sort();
                const defPanel = document.createElement('div');
                defPanel.className = 'definitions-panel';
                letters.forEach(letter => {
                    const span = document.createElement('span');
                    span.className = 'def-item';
                    span.innerHTML = `<span class="def-letter">${letter.toUpperCase()}.</span> ${defMap[letter]}`;
                    defPanel.appendChild(span);
                });
                card.appendChild(defPanel);

                // Table for terms
                const table = document.createElement('table');
                table.className = 'matching';
                let tbody = '';
                ex.items.forEach((item, i) => {
                    tbody += `<tr><td>${i+1}. ${item.term}</td><td>____ <input type="text" class="match-input" placeholder="letter" maxlength="1"></td></tr>`;
                });
                table.innerHTML = tbody;
                card.appendChild(table);
            }
            // MCQ
            else if (ex.type === 'mcq') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">MULTIPLE CHOICE</span></div><p><strong>${ex.question}</strong></p><div class="choices-row"></div>`;
                let row = card.querySelector('.choices-row');
                ex.options.forEach((opt, optIdx) => {
                    let letter = String.fromCharCode(65 + optIdx);
                    let label = document.createElement('label');
                    label.className = 'radio-option';
                    label.innerHTML = `<input type="radio" name="mcq_${idx}_${optIdx}" value="${optIdx}"> ${letter}. ${opt}`;
                    row.appendChild(label);
                });
            }
            // TRUE/FALSE
            else if (ex.type === 'truefalse') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">TRUE / FALSE</span></div>`;
                ex.statements.forEach((stmt, sIdx) => {
                    let div = document.createElement('div');
                    div.style.margin = '10px 0';
                    div.innerHTML = `${stmt} <br> <label class="tf-option"><input type="radio" name="tf_${idx}_${sIdx}" value="T"> T</label> <label class="tf-option"><input type="radio" name="tf_${idx}_${sIdx}" value="F"> F</label>`;
                    card.appendChild(div);
                });
            }
            // MAIN IDEA MATCH
            else if (ex.type === 'mainIdeaMatch') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">MAIN IDEA MATCH</span><span class="ex-title">Write paragraph number (1‑10)</span></div>`;
                ex.headings.forEach((head, hidx) => {
                    let div = document.createElement('div');
                    div.style.margin = '10px 0';
                    div.innerHTML = `${head} → <input type="text" style="width:50px;" placeholder="">`;
                    card.appendChild(div);
                });
            }
            // SHORT ANSWER
            else if (ex.type === 'shortAnswer') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">SHORT ANSWER</span></div>`;
                ex.questions.forEach((q, qIdx) => {
                    let div = document.createElement('div');
                    div.className = 'short-answer-box';
                    div.innerHTML = `<p><strong>${q}</strong></p><textarea rows="2" style="width:100%;"></textarea>`;
                    card.appendChild(div);
                });
            }
            // BANK FILL (vocabulary in context)
            else if (ex.type === 'bankFill') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">VOCABULARY IN CONTEXT</span></div><div class="word-bank">📦 ${ex.wordBank.join(' · ')}</div>`;
                ex.items.forEach((sent, sIdx) => {
                    let div = document.createElement('div');
                    div.className = 'fill-item';
                    div.innerHTML = `${sent} <input type="text" style="flex:1;">`;
                    card.appendChild(div);
                });
            }
            // PARAGRAPH RESPONSE
            else if (ex.type === 'paragraphResponse') {
                card.innerHTML = `<div class="ex-header"><span class="ex-tag">WRITTEN RESPONSE</span></div><p style="white-space:pre-wrap;">${ex.prompt}</p><textarea rows="${ex.rows||6}" style="width:100%;"></textarea>`;
            }
            container.appendChild(card);
        });
    }

    // --- clear all inputs ---
    function clearAll() {
        document.querySelectorAll('input, textarea').forEach(el => {
            if (el.type !== 'button' && el.type !== 'submit') {
                if (el.type === 'radio' || el.type === 'checkbox') el.checked = false;
                else el.value = '';
            }
        });
    }

    // --- generate structured answer key HTML from exercises data ---
    function generateAnswerKeyHTML() {
        let html = `<h3>📋 ANSWER KEY</h3>`;

        exercises.forEach((ex, idx) => {
            if (ex.type === 'preview') {
                html += `<div class="key-section"><h4>🔹 A. Preview questions</h4>`;
                html += `<div class="key-item"><strong>1.</strong> What is the unprecedented transformation mentioned? (example)</div>`;
                html += `<div class="key-item"><strong>2.</strong> How do campaigns distort facts? (example)</div>`;
                html += `<p class="key-note">(Open‑ended – your questions may vary, but should relate to the text.)</p>`;
                html += `</div>`;
            }
            else if (ex.type === 'vocabMatch') {
                html += `<div class="key-section"><h4>🔸 B. Vocabulary match</h4><table>`;
                ex.items.forEach((item, i) => {
                    html += `<tr><td>${i+1}. ${item.term}</td><td><strong>${item.correct}</strong> (${item.definition})</td></tr>`;
                });
                html += `</table></div>`;
            }
            else if (ex.type === 'mcq') {
                html += `<div class="key-section"><h4>🔹 Multiple choice</h4>`;
                html += `<div class="key-item"><strong>${ex.question}</strong> → ${String.fromCharCode(65+ex.correctIndex)}. ${ex.options[ex.correctIndex]}</div>`;
                html += `</div>`;
            }
            else if (ex.type === 'truefalse') {
                html += `<div class="key-section"><h4>🔸 True / False</h4><table>`;
                ex.statements.forEach((stmt, i) => {
                    let answer = ex.answers[i] ? 'T' : 'F';
                    html += `<tr><td>${stmt}</td><td><strong>${answer}</strong></td></tr>`;
                });
                html += `</table></div>`;
            }
            else if (ex.type === 'mainIdeaMatch') {
                html += `<div class="key-section"><h4>🔹 Main idea match</h4>`;
                ex.headings.forEach((head, hidx) => {
                    let paraNum = ex.correctParagraphNumbers[hidx];
                    html += `<div class="key-item"><strong>${head}</strong> → Paragraph ${paraNum}</div>`;
                });
                html += `</div>`;
            }
            else if (ex.type === 'shortAnswer') {
                html += `<div class="key-section"><h4>🔸 Short answer (sample)</h4>`;
                ex.questions.forEach((q, qIdx) => {
                    html += `<div class="key-item"><strong>Q${qIdx+1}:</strong> ${ex.sampleAnswers[qIdx]}</div>`;
                });
                html += `<p class="key-note">(Answers should be in full sentences; these are possible responses.)</p>`;
                html += `</div>`;
            }
            else if (ex.type === 'bankFill') {
                html += `<div class="key-section"><h4>🔹 Vocabulary in context</h4>`;
                ex.items.forEach((sent, i) => {
                    html += `<div class="key-item"><strong>${15+i}.</strong> ${sent} → <strong>${ex.correctWords[i]}</strong></div>`;
                });
                html += `</div>`;
            }
            else if (ex.type === 'paragraphResponse') {
                html += `<div class="key-section"><h4>🔹 Written response (sample with vocabulary)</h4>`;
                html += `<div class="key-item" style="display:block; border-bottom:none;">${ex.sampleAnswer}</div>`;
                html += `<p class="key-note">(Answers will vary. The sample above uses at least three vocabulary words, which are bolded.)</p>`;
                html += `</div>`;
            }
        });
        return html;
    }

    // --- show answers panel ---
    function showAnswers() {
        const panel = document.getElementById('answerKeyDisplay');
        panel.innerHTML = generateAnswerKeyHTML();
        panel.style.display = 'block';
        window.scrollTo({ top: panel.offsetTop - 20, behavior: 'smooth' });
    }

    // initialization
    renderAll();
    document.getElementById('showAnswersBtn').addEventListener('click', showAnswers);
    document.getElementById('clearAllBtn').addEventListener('click', clearAll);
})();