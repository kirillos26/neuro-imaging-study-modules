(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1:{
		title:"Radiographie du crâne et du rachis",
		paragraphs:[

		"[1] La radiographie conventionnelle est l’une des premières techniques utilisées en imagerie médicale pour explorer le crâne et le rachis. Elle utilise les rayons X pour produire des images des structures internes du corps.",

		"[2] Dans le passé, la radiographie était largement utilisée pour l’exploration du système nerveux central. Cependant, elle est aujourd’hui en grande partie remplacée par des techniques plus performantes comme la tomodensitométrie et l’IRM.",

		"[3] L’image radiographique est une image de projection. Les différentes structures anatomiques sont superposées sur l’image finale, ce qui peut rendre l’interprétation difficile.",

		"[4] Pour obtenir une meilleure analyse anatomique, plusieurs incidences radiographiques sont réalisées. Les incidences les plus fréquentes sont l’incidence de face, de profil et certaines incidences spécifiques comme l’incidence de Blondeau.",

		"[5] Les sinus de la face apparaissent progressivement au cours du développement de l’enfant. Les cellules ethmoïdales sont visibles dès la naissance, les sinus maxillaires apparaissent vers 18 mois, les sinus sphénoïdaux vers 3 ans et les sinus frontaux vers 6 à 7 ans.",

		"[6] La radiographie du crâne peut être utilisée dans certaines situations traumatiques, notamment pour rechercher une fracture des os du crâne.",

		"[7] Elle peut également être utilisée pour l’étude de certaines pathologies osseuses comme les tumeurs osseuses, les métastases ou les maladies osseuses métaboliques.",

		"[8] La radiographie permet aussi d’identifier certains dispositifs médicaux comme les prothèses auditives ou les cathéters de dérivation en cas d’hydrocéphalie.",

		"[9] Dans l’exploration du rachis, la radiographie permet d’évaluer l’alignement des vertèbres, la présence de fractures ou certaines anomalies des tissus mous prévertébraux.",

		"[10] Malgré ses limites, la radiographie conserve un intérêt dans certaines situations cliniques, notamment dans les contextes d’urgence ou lorsque des techniques plus avancées ne sont pas disponibles."
		]
		}
	};

	const vocabList = [

		{term:"radiographie",definition:"technique d’imagerie utilisant les rayons X"},
		{term:"rayons X",definition:"rayonnement utilisé pour produire des images médicales"},
		{term:"image de projection",definition:"image obtenue par superposition des structures anatomiques"},
		{term:"incidence radiographique",definition:"position spécifique utilisée pour réaliser une radiographie"},
		{term:"incidence de Blondeau",definition:"incidence radiographique utilisée pour l’étude des sinus maxillaires"},
		{term:"sinus",definition:"cavité remplie d’air située dans les os de la face"},
		{term:"fracture",definition:"rupture ou cassure d’un os"},
		{term:"rachis",definition:"ensemble des vertèbres formant la colonne vertébrale"},
		{term:"vertèbre",definition:"os constituant la colonne vertébrale"},
		{term:"métastase",definition:"propagation d’une tumeur cancéreuse vers d’autres organes"},
		{term:"pathologie osseuse",definition:"maladie affectant les os"},
		{term:"hydrocéphalie",definition:"accumulation anormale de liquide dans le cerveau"}
	];

	const exercises = [
		
		{
			type: "preview",
			readingId: "r1",
			label: "A. Avant la lecture, écrivez deux questions auxquelles le texte pourrait répondre.",
			numberOfFields: 2,
			rows: 2
		},
		
		{
			type: "vocabMatch",
			readingId: "r1",
			items: (() => {
				const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j','k','l'];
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
			question: "1. Quelle technologie est utilisée pour produire une radiographie ?",
			options: [
				"Ultrasons",
				"Rayons X",
				"Champ magnétique",
				"Ondes radio"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Quelle incidence radiographique est utilisée pour étudier les sinus maxillaires ?",
			options: [
				"Incidence de profil",
				"Incidence de Blondeau",
				"Incidence axiale",
				"Incidence oblique"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "3. Quelle structure est étudiée dans la radiographie du rachis ?",
			options: [
				"Le foie",
				"Les vertèbres",
				"Le cœur",
				"Les poumons"
			],
			correctIndex: 1
		},

		{
			type: "truefalse",
			statements: [
				"1. La radiographie utilise les rayons X.",
				"2. Les structures anatomiques ne se superposent pas sur une radiographie.",
				"3. La radiographie peut être utilisée pour détecter des fractures.",
				"4. Le rachis correspond à la colonne vertébrale."
			],
			answers: [true, false, true, true]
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
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce qu’une radiographie ?",
				"2. Pourquoi la radiographie présente-t-elle des limites dans l’étude du cerveau ?",
				"3. Citez deux indications de la radiographie du crâne."
			],

			sampleAnswers: [
				"Technique d’imagerie utilisant les rayons X pour visualiser les structures internes.",
				"Parce que les structures se superposent sur l’image et les tissus mous sont mal visualisés.",
				"Recherche de fractures du crâne, exploration des sinus, étude des pathologies osseuses."
			]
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
				html += `<div class="key-section"><h4>🔹 A. Questions de prélecture</h4>`;
				html += `<div class="key-item"><strong>1.</strong> Quelles structures du crâne ou de la colonne vertébrale peuvent être étudiées par radiographie ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Pourquoi la radiographie peut-elle être limitée pour l’étude du cerveau ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à la radiographie.)</p>`;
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