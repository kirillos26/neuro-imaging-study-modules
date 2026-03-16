(function() {

	const readingPassages = {
		r1: {
			title: "IRM de diffusion, perfusion et diagnostic de l’AVC",
			paragraphs: [

				"[1] L’imagerie par résonance magnétique permet d’utiliser plusieurs techniques avancées pour analyser le cerveau. Parmi celles-ci, l’imagerie de diffusion et l’imagerie de perfusion jouent un rôle essentiel dans le diagnostic des accidents vasculaires cérébraux.",

				"[2] L’imagerie de diffusion étudie les mouvements microscopiques des molécules d’eau dans les tissus biologiques. Ces mouvements sont appelés mouvements browniens.",

				"[3] Dans un tissu normal, les molécules d’eau se déplacent librement dans toutes les directions. Ce phénomène est appelé diffusion libre.",

				"[4] Dans certaines situations pathologiques, le mouvement des molécules d’eau est limité. On parle alors de diffusion restreinte.",

				"[5] Lors d’un accident vasculaire cérébral ischémique, les cellules cérébrales sont privées d’oxygène et d’énergie. Cette situation entraîne un œdème cytotoxique et une restriction de la diffusion.",

				"[6] Grâce à l’imagerie de diffusion, les zones touchées par un AVC peuvent être détectées très précocement, parfois seulement quelques minutes après l’ischémie.",

				"[7] Le coefficient apparent de diffusion, appelé ADC, permet de mesurer quantitativement le degré de mobilité des molécules d’eau dans les tissus.",

				"[8] L’imagerie de perfusion étudie la circulation sanguine dans le cerveau et permet d’évaluer l’apport sanguin aux tissus cérébraux.",

				"[9] La comparaison entre les images de diffusion et de perfusion permet d’identifier la pénombre ischémique, c’est-à-dire une zone cérébrale encore viable mais menacée.",

				"[10] Ces techniques avancées sont très importantes pour le diagnostic précoce de l’AVC et pour orienter la prise en charge thérapeutique des patients."
			]
		}
	};

	const vocabList = [

		{
			term: "diffusion",
			definition: "mouvement microscopique des molécules d’eau dans les tissus"
		},
		{
			term: "mouvement brownien",
			definition: "déplacement aléatoire des molécules dans un liquide"
		},
		{
			term: "diffusion libre",
			definition: "déplacement normal des molécules d’eau dans un tissu"
		},
		{
			term: "diffusion restreinte",
			definition: "limitation du mouvement des molécules d’eau"
		},
		{
			term: "AVC ischémique",
			definition: "interruption de la circulation sanguine dans une partie du cerveau"
		},
		{
			term: "œdème cytotoxique",
			definition: "gonflement des cellules dû à une souffrance cellulaire"
		},
		{
			term: "coefficient ADC",
			definition: "mesure quantitative de la diffusion de l’eau dans les tissus"
		},
		{
			term: "perfusion",
			definition: "circulation du sang dans les tissus"
		},
		{
			term: "pénombre ischémique",
			definition: "zone cérébrale menacée mais encore récupérable"
		},
		{
			term: "ischémie",
			definition: "diminution ou arrêt de l’apport sanguin à un tissu"
		},
		{
			term: "tractographie",
			definition: "technique IRM permettant de visualiser les fibres nerveuses"
		},
		{
			term: "IRM de diffusion",
			definition: "technique IRM permettant d’étudier le mouvement des molécules d’eau"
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
				const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'];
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
			question: "1. Que permet d’étudier l’imagerie de diffusion ?",
			options: [
				"La température du cerveau",
				"Le mouvement des molécules d’eau",
				"Le rythme cardiaque",
				"La pression sanguine"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Quelle pathologie peut être détectée très précocement grâce à l’IRM de diffusion ?",
			options: [
				"La grippe",
				"L’AVC ischémique",
				"Le diabète",
				"La pneumonie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "3. Que représente la pénombre ischémique ?",
			options: [
				"Une zone cérébrale morte",
				"Une zone cérébrale encore récupérable",
				"Une fracture du crâne",
				"Une tumeur cérébrale"
			],
			correctIndex: 1
		},

		{
			type: "truefalse",
			statements: [
				"1. L’imagerie de diffusion étudie les mouvements des molécules d’eau.",
				"2. L’AVC ischémique provoque une diffusion restreinte.",
				"3. L’ADC mesure la diffusion des molécules d’eau.",
				"4. La pénombre ischémique correspond à une zone cérébrale déjà détruite."
			],
			answers: [true, true, true, false]
		},

		{
			type: "bankFill",

			wordBank: vocabList.map(v => v.term).sort(() => Math.random() - 0.5),

			items: [
				"La __________ étudie les mouvements microscopiques de l’eau.",
				"Le __________ correspond au déplacement aléatoire des molécules.",
				"La __________ correspond au mouvement normal de l’eau.",
				"La __________ correspond à une limitation de ce mouvement.",
				"Un __________ correspond à une interruption de la circulation sanguine.",
				"L’__________ correspond au gonflement des cellules.",
				"Le __________ mesure la diffusion de l’eau.",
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
			type: "shortAnswer",
			questions: [
				"1. Qu’est-ce que l’imagerie de diffusion ?",
				"2. Que signifie le coefficient ADC ?",
				"3. Qu’est-ce que la pénombre ischémique ?"
			],

			sampleAnswers: [
				"Technique IRM permettant d’étudier les mouvements microscopiques des molécules d’eau.",
				"Coefficient apparent de diffusion mesurant la mobilité des molécules d’eau.",
				"Zone cérébrale encore viable mais menacée lors d’un AVC."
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
				html += `<div class="key-section"><h4>🔹 A. Questions de prélecture</h4>`;
				html += `<div class="key-item"><strong>1.</strong> Comment l’imagerie médicale peut-elle aider à diagnostiquer un AVC ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Quelles informations l’imagerie de diffusion peut-elle donner sur les tissus cérébraux ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées à l’imagerie de l’AVC.)</p>`;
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