(function() {

    const readingPassages = {
        r1: {
            title: "Glycemic Index and Glycemic Load",
            paragraphs: [

                "[1] Carbohydrates affect blood glucose levels differently depending on their chemical structure and how quickly they are digested. Scientists developed the Glycemic Index (GI) to measure how quickly a food raises blood sugar after it is eaten.",

                "[2] The glycemic index ranks carbohydrate foods on a scale from 0 to 100. Foods with a high glycemic index cause blood sugar to rise quickly, while foods with a low glycemic index cause a slower, more gradual increase.",

                "[3] High glycemic foods include white bread, sugary drinks, and many processed cereals. These foods are digested rapidly and release glucose quickly into the bloodstream.",

                "[4] Low glycemic foods include whole grains, legumes, vegetables, and many fruits. These foods contain fiber and complex carbohydrates that slow digestion and glucose absorption.",

                "[5] Although the glycemic index is useful, it does not consider how much carbohydrate is actually eaten in a serving of food. For this reason, researchers introduced the concept of Glycemic Load.",

                "[6] Glycemic Load (GL) measures the impact of both the quality and the quantity of carbohydrates in food. It combines the glycemic index with the amount of carbohydrates consumed.",

                "[7] Glycemic Load is calculated using the following formula: GL = (Glycemic Index × grams of carbohydrate) ÷ 100.",

                "[8] Foods with a high glycemic load can cause large increases in blood glucose levels. Over time, frequent spikes in blood sugar may increase the risk of developing type 2 diabetes.",

                "[9] Diets that emphasize low glycemic load foods may help improve blood sugar control and support long-term metabolic health.",

                "[10] Understanding glycemic index and glycemic load helps individuals make informed dietary choices and balance their carbohydrate intake."
            ]
        }
    };

    const vocabList = [{
            term: "glycemic index",
            definition: "a ranking of foods based on how quickly they raise blood glucose"
        },
        {
            term: "glycemic load",
            definition: "a measure that considers both GI and the amount of carbohydrates eaten"
        },
        {
            term: "blood glucose",
            definition: "the amount of sugar circulating in the bloodstream"
        },
        {
            term: "digestion",
            definition: "the process of breaking food into smaller molecules"
        },
        {
            term: "absorption",
            definition: "the movement of nutrients from the digestive tract into the bloodstream"
        },
        {
            term: "processed food",
            definition: "food that has been altered from its natural state"
        },
        {
            term: "whole grain",
            definition: "a grain that contains all parts of the grain kernel"
        },
        {
            term: "fiber",
            definition: "a carbohydrate that cannot be digested"
        },
        {
            term: "carbohydrate",
            definition: "a macronutrient that provides energy"
        },
        {
            term: "metabolic health",
            definition: "the body's ability to regulate blood sugar and energy use"
        }
    ];

    const exercises = [

		{
			type: "preview",
			readingId: "r1",
			label: "A. Preview – Write TWO questions you expect the reading to answer.",
			numberOfFields: 2,
			rows: 2
		},
		
		{
			type: "vocabMatch",
			readingId: "r1",
			items: (() => {
				const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
				const shuffled = [...letters];

				for (let i = shuffled.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
				}

				return vocabList.map((v, index) => ({
					term: v.term,
					definition: v.definition,
					correct: shuffled[index]
				}));

			})()
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "1. What does the Glycemic Index measure?",
			options: [
				"Fat content of foods",
				"How quickly foods raise blood sugar",
				"Vitamin content",
				"Protein digestion"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "2. Which food usually has a high Glycemic Index?",
			options: [
				"Beans",
				"White bread",
				"Vegetables",
				"Lentils"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "3. What does Glycemic Load measure?",
			options: [
				"Only the glycemic index",
				"Only carbohydrate quality",
				"GI and amount of carbohydrates eaten",
				"Protein and fat intake"
			],
			correctIndex: 2
		},

		{
			type: "truefalse",
			readingId: "r1",
			statements: [
				"1. Glycemic Index measures how quickly foods raise blood sugar.",
				"2. High GI foods digest slowly.",
				"3. Glycemic Load includes portion size.",
				"4. Whole grains often have lower GI than processed grains.",
				"5. Frequent blood sugar spikes may increase diabetes risk."
			],
			answers: [true, false, true, true, true]
		},

		{
			type: "shortAnswer",
			readingId: "r1",
			questions: [
				"1. What is the Glycemic Index?",
				"2. What is Glycemic Load?",
				"3. Why is Glycemic Load more useful than Glycemic Index alone?",
				"4. Give two examples of low GI foods.",
				"5. Why can high glycemic diets be unhealthy?"
			],

			sampleAnswers: [
				"A ranking that measures how quickly foods raise blood glucose levels.",
				"A measurement that combines GI and the amount of carbohydrates eaten.",
				"It considers both carbohydrate quality and portion size.",
				"Examples include beans, vegetables, and whole grains.",
				"They may cause repeated blood sugar spikes and increase disease risk."
			]
		},
		
		{
			type: "bankFill",

			wordBank: [...vocabList.map(v => v.term)].sort(() => Math.random() - 0.5),

			items: [
				"La __________ étudie les mouvements microscopiques de l’eau.",
				"Le __________ correspond au déplacement aléatoire des molécules.",
				"La __________ correspond au mouvement normal de l’eau.",
				"La __________ correspond à une limitation de ce mouvement.",
				"Un __________ correspond à l’obstruction d’un vaisseau cérébral.",
				"L’__________ correspond au gonflement des cellules.",
				"Le __________ mesure la diffusion des molécules d’eau.",
				"La __________ correspond à la circulation du sang dans les tissus.",
				"La __________ correspond à une zone cérébrale encore récupérable.",
				"L’__________ correspond à une diminution de l’apport sanguin."
			],

			correctWords: [
				"diffusion",
				"mouvement brownien",
				"diffusion libre",
				"diffusion restreinte",
				"AVC ischémique",
				"œdème cytotoxique",
				"coefficient ADC",
				"perfusion",
				"pénombre ischémique",
				"ischémie"
			]
		},

		{
			type: "paragraphResponse",
			prompt: "Write a short paragraph explaining why Glycemic Load is important for understanding carbohydrate intake.",
			rows: 7,
			sampleAnswer: "Glycemic load helps explain how foods affect blood sugar levels because it considers both the glycemic index and the amount of carbohydrates eaten. Foods with high glycemic load can cause large increases in blood glucose levels. Over time, frequent spikes in blood sugar may increase the risk of metabolic diseases such as type 2 diabetes."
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