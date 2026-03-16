(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Cholesterol and Cardiovascular Disease",
			paragraphs: [

				"[1] Cholesterol is a waxy substance found in the blood and in body cells. It plays an important role in the production of hormones, vitamin D, and substances that help digest food.",

				"[2] The body produces most of the cholesterol it needs in the liver. However, cholesterol is also obtained from certain foods, particularly animal products.",

				"[3] Cholesterol travels through the bloodstream in particles called lipoproteins. Two major types are low-density lipoprotein (LDL) and high-density lipoprotein (HDL).",

				"[4] LDL cholesterol is often called 'bad cholesterol' because high levels can lead to the buildup of plaque inside arteries.",

				"[5] Plaque buildup narrows the arteries and reduces blood flow. This condition is known as atherosclerosis.",

				"[6] HDL cholesterol is known as 'good cholesterol' because it helps remove excess cholesterol from the bloodstream.",

				"[7] Diet can influence cholesterol levels. Diets high in saturated fats and trans fats can increase LDL cholesterol.",

				"[8] Regular physical activity, healthy eating, and maintaining a healthy weight can improve cholesterol levels.",

				"[9] High cholesterol is a major risk factor for cardiovascular diseases such as heart attacks and strokes.",

				"[10] Understanding cholesterol and its role in the body helps individuals make better dietary and lifestyle choices."
			]
		}
	};

	const vocabList = [{
			term: "cholesterol",
			definition: "a waxy substance found in blood and body cells"
		},
		{
			term: "lipoprotein",
			definition: "a particle that transports cholesterol through the bloodstream"
		},
		{
			term: "LDL",
			definition: "low-density lipoprotein often called bad cholesterol"
		},
		{
			term: "HDL",
			definition: "high-density lipoprotein known as good cholesterol"
		},
		{
			term: "artery",
			definition: "a blood vessel that carries blood away from the heart"
		},
		{
			term: "plaque",
			definition: "a buildup of fat and cholesterol inside artery walls"
		},
		{
			term: "atherosclerosis",
			definition: "narrowing of arteries caused by plaque buildup"
		},
		{
			term: "cardiovascular disease",
			definition: "diseases affecting the heart and blood vessels"
		},
		{
			term: "saturated fat",
			definition: "a type of fat that can increase LDL cholesterol levels"
		},
		{
			term: "risk factor",
			definition: "a condition that increases the chance of disease"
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
			question: "1. What is the main role of cholesterol in the body?",
			options: [
				"Producing energy",
				"Producing hormones and aiding digestion",
				"Building muscle",
				"Controlling blood pressure"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "2. Which type of cholesterol is considered 'bad cholesterol'?",
			options: [
				"HDL",
				"LDL",
				"Triglycerides",
				"Glucose"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "3. What does HDL cholesterol do?",
			options: [
				"Increases plaque in arteries",
				"Produces insulin",
				"Removes excess cholesterol from the bloodstream",
				"Creates blood glucose"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "4. What is atherosclerosis?",
			options: [
				"Low blood sugar",
				"Narrowing of arteries caused by plaque buildup",
				"High insulin levels",
				"Muscle inflammation"
			],
			correctIndex: 1
		},

		{
			type: "truefalse",
			readingId: "r1",
			statements: [
				"1. Cholesterol is produced by the liver.",
				"2. LDL cholesterol helps remove cholesterol from the bloodstream.",
				"3. Plaque buildup can narrow arteries.",
				"4. HDL cholesterol is considered protective.",
				"5. High cholesterol increases heart disease risk."
			],
			answers: [true, false, true, true, true]
		},

		{
			type: "shortAnswer",
			readingId: "r1",
			questions: [
				"1. What is cholesterol?",
				"2. What is the difference between LDL and HDL?",
				"3. What causes atherosclerosis?",
				"4. How can lifestyle influence cholesterol levels?",
				"5. Why is high cholesterol dangerous?"
			],

			sampleAnswers: [
				"A waxy substance found in blood and body cells.",
				"LDL contributes to plaque buildup while HDL removes excess cholesterol.",
				"Plaque buildup inside artery walls.",
				"Healthy diet, exercise, and weight control can improve cholesterol levels.",
				"It increases the risk of cardiovascular diseases."
			]
		},
		
		{
			type: "bankFill",

			wordBank: [...vocabList.map(v => v.term)].sort(() => Math.random() - 0.5),

			items: [
				"La __________ est une technique d’imagerie utilisant les rayons X.",
				"Les __________ sont utilisés pour produire l’image radiologique.",
				"Une __________ correspond à la position utilisée pour réaliser une radiographie.",
				"L’__________ est utilisée pour étudier les sinus maxillaires.",
				"Une __________ correspond à une cassure d’un os.",
				"Le __________ correspond à la colonne vertébrale.",
				"Une __________ correspond à une maladie affectant les os.",
				"L’__________ correspond à une accumulation de liquide dans le cerveau.",
				"Les __________ sont des cavités aériennes situées dans les os de la face.",
				"Une __________ correspond à la propagation d’une tumeur vers d’autres organes."
			],

			correctWords: [
				"radiographie",
				"rayons X",
				"incidence radiographique",
				"incidence de Blondeau",
				"fracture",
				"rachis",
				"pathologie osseuse",
				"hydrocéphalie",
				"sinus",
				"métastase"
			]
		},

		{
			type: "paragraphResponse",
			prompt: "Write a short paragraph explaining why HDL cholesterol is considered beneficial for heart health.",
			rows: 7,
			sampleAnswer: "HDL cholesterol is often called good cholesterol because it helps remove excess cholesterol from the bloodstream. By transporting cholesterol back to the liver, HDL helps prevent plaque buildup in arteries. This process reduces the risk of atherosclerosis and cardiovascular disease. Maintaining healthy HDL levels through exercise and diet can improve heart health."
		}

	];

    // ------------------------------------------------------------
    //  R E N D E R   (data driven) – unchanged from template
    // ------------------------------------------------------------
    const container = document.getElementById('dynamicExercises');
    const answerDiv = document.getElementById('answerKeyDisplay');

    answerDiv.classList.remove('answer-panel');
    answerDiv.classList.add('answer-key-panel');

    function renderAll() {
        container.innerHTML = '';

        // Add reading passage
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
                
                const defMap = {};
                ex.items.forEach(item => { defMap[item.correct] = item.definition; });
                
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
            // BANK FILL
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
                html += `<div class="key-item"><strong>1.</strong> Why is there division over urban growth? (example)</div>`;
                html += `<div class="key-item"><strong>2.</strong> What criteria might both sides agree on? (example)</div>`;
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