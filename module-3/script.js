(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Diabetes: Blood Glucose and Insulin",
			paragraphs: [

				"[1] Diabetes mellitus is a disease characterized by high levels of glucose in the bloodstream. Glucose is a type of sugar that provides energy for the body’s cells.",

				"[2] When carbohydrates are eaten, they are broken down into glucose during digestion. This glucose enters the bloodstream and must be transported into body cells to be used for energy.",

				"[3] The hormone insulin helps move glucose from the blood into body cells. Insulin is produced by specialized cells in the pancreas.",

				"[4] In healthy individuals, insulin allows glucose to enter cells and keeps blood glucose levels within a normal range.",

				"[5] Type 1 diabetes occurs when the immune system destroys insulin-producing cells in the pancreas. As a result, the body produces little or no insulin.",

				"[6] People with type 1 diabetes must take insulin injections or use insulin pumps to regulate blood glucose levels.",

				"[7] Type 2 diabetes is the most common form of diabetes. In this condition, the body either does not produce enough insulin or the cells become resistant to insulin.",

				"[8] Risk factors for type 2 diabetes include obesity, physical inactivity, poor diet, and genetic predisposition.",

				"[9] If diabetes is not properly managed, it can lead to complications such as heart disease, kidney damage, nerve damage, and vision problems.",

				"[10] Healthy eating, regular physical activity, and maintaining a healthy weight can help reduce the risk of developing type 2 diabetes."
			]
		}
	};

	const vocabList = [{
			term: "diabetes",
			definition: "a disease characterized by high blood glucose levels"
		},
		{
			term: "glucose",
			definition: "a sugar in the blood used by cells for energy"
		},
		{
			term: "insulin",
			definition: "a hormone that helps glucose enter body cells"
		},
		{
			term: "pancreas",
			definition: "an organ that produces insulin"
		},
		{
			term: "insulin resistance",
			definition: "when body cells do not respond properly to insulin"
		},
		{
			term: "type 1 diabetes",
			definition: "a condition where the body produces little or no insulin"
		},
		{
			term: "type 2 diabetes",
			definition: "a condition where the body becomes resistant to insulin"
		},
		{
			term: "blood glucose",
			definition: "the amount of sugar circulating in the bloodstream"
		},
		{
			term: "hormone",
			definition: "a chemical messenger produced by glands in the body"
		},
		{
			term: "risk factor",
			definition: "a condition or behavior that increases disease risk"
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
			question: "1. What is the main function of insulin?",
			options: [
				"Break down carbohydrates",
				"Transport glucose into body cells",
				"Produce glucose in the liver",
				"Destroy bacteria"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "2. Which organ produces insulin?",
			options: [
				"Liver",
				"Kidney",
				"Pancreas",
				"Heart"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "3. What happens in type 1 diabetes?",
			options: [
				"The body produces too much insulin",
				"The immune system destroys insulin-producing cells",
				"The liver stops producing glucose",
				"The pancreas produces extra glucose"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "4. Which condition describes insulin resistance?",
			options: [
				"Type 1 diabetes",
				"Type 2 diabetes",
				"Gestational diabetes",
				"Hypoglycemia"
			],
			correctIndex: 1
		},

		{
			type: "truefalse",
			readingId: "r1",
			statements: [
				"1. Glucose provides energy for body cells.",
				"2. Insulin helps move glucose into cells.",
				"3. Type 1 diabetes occurs when the immune system destroys insulin-producing cells.",
				"4. Type 2 diabetes is the least common type.",
				"5. Healthy lifestyle habits can reduce diabetes risk."
			],
			answers: [true, true, true, false, true]
		},

		{
			type: "shortAnswer",
			readingId: "r1",
			questions: [
				"1. What is diabetes?",
				"2. What role does insulin play in the body?",
				"3. What causes type 1 diabetes?",
				"4. What is insulin resistance?",
				"5. Name two lifestyle factors that increase diabetes risk."
			],

			sampleAnswers: [
				"A disease characterized by high blood glucose levels.",
				"Insulin helps glucose move from the bloodstream into body cells.",
				"The immune system destroys insulin-producing cells in the pancreas.",
				"When body cells do not respond properly to insulin.",
				"Poor diet, obesity, and physical inactivity."
			]
		},
		
		{
			type: "bankFill",

			wordBank: [...vocabList.map(v => v.term)].sort(() => Math.random() - 0.5),

			items: [
				"La __________ est aussi appelée scanner.",
				"Le __________ permet de réaliser cet examen.",
				"Une __________ correspond à une image en coupe du corps.",
				"Le __________ est le tissu fonctionnel du cerveau.",
				"Un __________ correspond à une lésion du crâne ou du cerveau.",
				"Une __________ correspond à un saignement intracrânien.",
				"Un __________ correspond à une accumulation de sang.",
				"L’__________ permet une acquisition continue des images.",
				"La __________ permet d’obtenir une image tridimensionnelle.",
				"Un __________ correspond à une altération des fonctions nerveuses."
			],

			correctWords: [
				"tomodensitométrie",
				"scanner",
				"coupe tomographique",
				"parenchyme cérébral",
				"traumatisme crânien",
				"hémorragie intracrânienne",
				"hématome",
				"acquisition hélicoïdale",
				"reconstruction 3D",
				"déficit neurologique"
			]
		},

		{
			type: "paragraphResponse",
			prompt: "Write a short paragraph explaining the difference between type 1 and type 2 diabetes.",
			rows: 7,
			sampleAnswer: "Type 1 diabetes occurs when the immune system destroys insulin-producing cells in the pancreas, preventing the body from producing insulin. People with type 1 diabetes must take insulin to regulate blood glucose levels. Type 2 diabetes occurs when the body becomes resistant to insulin or does not produce enough insulin. Lifestyle factors such as diet and physical activity often influence type 2 diabetes risk."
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
                html += `<div class="key-item"><strong>1.</strong> How has the way people form bonds changed? (example)</div>`;
                html += `<div class="key-item"><strong>2.</strong> What is one controversy mentioned? (example)</div>`;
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