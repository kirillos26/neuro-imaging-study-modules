(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Échographie et Doppler en imagerie médicale",
			paragraphs: [

				"[1] L’échographie est une technique d’imagerie médicale utilisant des ultrasons pour produire des images des structures internes du corps. Les ultrasons sont des ondes acoustiques dont la fréquence est supérieure à celle des sons audibles.",

				"[2] Dans un examen échographique, un appareil appelé échographe émet des ultrasons qui traversent les tissus du corps. Une partie de ces ondes est réfléchie par les structures internes et renvoyée vers la sonde.",

				"[3] Les échos reçus par la sonde sont convertis en signaux électriques et analysés par un ordinateur qui reconstruit une image sur l’écran.",

				"[4] Les ultrasons se propagent dans les tissus avec une vitesse moyenne d’environ 1540 mètres par seconde dans les tissus mous du corps humain.",

				"[5] L’échographie présente plusieurs avantages : elle est non invasive, ne produit pas de rayonnements ionisants et peut être répétée sans risque pour le patient.",

				"[6] Cependant, l’échographie possède aussi certaines limites. Les structures osseuses et l’air empêchent la propagation correcte des ultrasons et peuvent limiter l’analyse de certaines régions du corps.",

				"[7] Plusieurs modes d’imagerie existent en échographie, notamment le mode A, le mode B et le mode TM.",

				"[8] Le mode B est le mode le plus utilisé en échographie médicale. Il permet d’obtenir des images bidimensionnelles des organes.",

				"[9] Le Doppler est une technique associée à l’échographie qui permet d’étudier la circulation du sang dans les vaisseaux.",

				"[10] Le Doppler transcrânien permet notamment de mesurer la vitesse du flux sanguin dans certaines artères cérébrales et constitue un outil utile dans l’exploration de certaines pathologies neurologiques."
			]
		}
	};

	const vocabList = [

		{
			term: "échographie",
			definition: "technique d’imagerie utilisant des ultrasons"
		},
		{
			term: "ultrasons",
			definition: "ondes acoustiques de haute fréquence utilisées en médecine"
		},
		{
			term: "échographe",
			definition: "appareil utilisé pour réaliser une échographie"
		},
		{
			term: "sonde",
			definition: "transducteur émettant et recevant les ultrasons"
		},
		{
			term: "onde acoustique",
			definition: "vibration mécanique se propageant dans un milieu"
		},
		{
			term: "mode B",
			definition: "mode échographique produisant une image bidimensionnelle"
		},
		{
			term: "mode A",
			definition: "mode échographique unidimensionnel représenté par des pics"
		},
		{
			term: "mode TM",
			definition: "mode échographique étudiant les mouvements au cours du temps"
		},
		{
			term: "Doppler",
			definition: "technique permettant d’étudier la circulation sanguine"
		},
		{
			term: "flux sanguin",
			definition: "circulation du sang dans les vaisseaux"
		},
		{
			term: "Doppler transcrânien",
			definition: "examen Doppler permettant d’étudier les artères cérébrales"
		},
		{
			term: "transducteur",
			definition: "dispositif convertissant les ultrasons en signaux électriques"
		}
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
			question: "1. Quelle technologie est utilisée en échographie ?",
			options: [
				"Rayons X",
				"Ultrasons",
				"Champ magnétique",
				"Rayons gamma"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Quel appareil est utilisé pour réaliser une échographie ?",
			options: [
				"Scanner",
				"IRM",
				"Échographe",
				"Radiographie"
			],
			correctIndex: 2
		},

		{
			type: "mcq",
			question: "3. Que permet d’étudier la technique Doppler ?",
			options: [
				"La température corporelle",
				"La circulation sanguine",
				"La densité osseuse",
				"La pression artérielle"
			],
			correctIndex: 1
		}, {
			type: "truefalse",
			statements: [
				"1. L’échographie utilise des ultrasons.",
				"2. Les ultrasons sont des ondes acoustiques.",
				"3. L’échographie utilise des rayons X.",
				"4. Le Doppler permet d’étudier le flux sanguin."
			],
			answers: [true, true, false, true]
		}, {
			type: "bankFill",

			wordBank: vocabList.map(v => v.term).sort(() => Math.random() - 0.5),

			items: [
				"L’__________ utilise des ultrasons pour produire des images.",
				"Les __________ sont des ondes acoustiques de haute fréquence.",
				"L’__________ est l’appareil utilisé pour réaliser l’examen.",
				"La __________ émet et reçoit les ultrasons.",
				"Une __________ est une vibration mécanique.",
				"Le __________ produit une image bidimensionnelle.",
				"Le __________ produit une représentation unidimensionnelle.",
				"Le __________ étudie les mouvements au cours du temps.",
				"Le __________ permet d’étudier le flux sanguin.",
				"Le __________ permet d’étudier certaines artères cérébrales."
			],

			correctWords: [
				"échographie",
				"ultrasons",
				"échographe",
				"sonde",
				"onde acoustique",
				"mode B",
				"mode A",
				"mode TM",
				"Doppler",
				"Doppler transcrânien"
			]
		}, {
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce que l’échographie ?",
				"2. Quel est le rôle du Doppler en imagerie médicale ?",
				"3. Citez un avantage et une limite de l’échographie."
			],

			sampleAnswers: [
				"Technique d’imagerie médicale utilisant des ultrasons pour visualiser les organes.",
				"Le Doppler permet d’étudier la circulation sanguine dans les vaisseaux.",
				"Avantage : absence de rayonnements ionisants. Limite : difficulté à explorer les structures derrière l’os ou l’air."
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
				html += `<div class="key-item"><strong>1.</strong> Comment les ultrasons permettent-ils de produire des images en médecine ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Que peut-on apprendre sur la circulation sanguine grâce à la technique Doppler ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à l’échographie.)</p>`;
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