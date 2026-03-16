(function() {
    // ------------------------------------------------------------
    //  D A T A   S T O R A G E   –   modify only this section
    // ------------------------------------------------------------
	const readingPassages = {
		r1: {
			title: "Introduction à l’imagerie du système nerveux central",
			paragraphs: [

				"[1] L’imagerie médicale joue un rôle fondamental dans l’exploration du système nerveux central. Avant le développement des techniques d’imagerie, l’étude du cerveau se faisait essentiellement par dissection ou autopsie, ce qui donnait une vision incomplète et statique de cet organe complexe.",

				"[2] Grâce aux progrès technologiques, il est aujourd’hui possible d’observer le cerveau in vivo. Les techniques d’imagerie permettent d’étudier les structures anatomiques, les flux sanguins et parfois même certaines activités fonctionnelles du cerveau.",

				"[3] Le développement de la neuro-imagerie a largement contribué aux progrès des neurosciences et des sciences cognitives. Depuis la fin du XXe siècle, ces techniques ont permis de mieux comprendre l’organisation et le fonctionnement du cerveau humain.",

				"[4] Plusieurs techniques sont utilisées pour explorer le système nerveux central. Les principales sont la radiographie conventionnelle, la tomodensitométrie (scanner), l’imagerie par résonance magnétique (IRM), l’angiographie et l’échographie.",

				"[5] Chaque technique possède ses avantages et ses limites. Certaines méthodes sont particulièrement utiles pour visualiser les structures osseuses, tandis que d’autres permettent une analyse détaillée des tissus mous comme le cerveau ou la moelle épinière.",

				"[6] La tomodensitométrie est souvent utilisée en urgence, notamment dans le contexte des traumatismes crâniens. Elle permet de détecter rapidement les hémorragies intracrâniennes ou les fractures du crâne.",

				"[7] L’imagerie par résonance magnétique est considérée comme l’examen de référence pour l’étude du cerveau. Elle offre une excellente résolution des tissus mous et permet d’identifier de nombreuses pathologies neurologiques.",

				"[8] L’angiographie est utilisée pour étudier les vaisseaux cérébraux. Elle permet notamment de diagnostiquer des malformations vasculaires ou des anévrismes.",

				"[9] L’échographie et le Doppler peuvent également être utilisés dans certaines situations pour analyser la circulation sanguine cérébrale.",

				"[10] L’ensemble de ces techniques constitue aujourd’hui un outil indispensable pour le diagnostic, la surveillance et parfois même le traitement de nombreuses pathologies du système nerveux central."
			]
		}
	};

	const vocabList = [

		{term:"neuro-imagerie",definition:"ensemble des techniques permettant d’étudier le cerveau et le système nerveux"},
		{term:"système nerveux central",definition:"ensemble formé par l’encéphale et la moelle épinière"},
		{term:"radiographie",definition:"technique d’imagerie utilisant les rayons X"},
		{term:"tomodensitométrie",definition:"examen d’imagerie appelé scanner utilisant les rayons X en coupes"},
		{term:"IRM",definition:"imagerie par résonance magnétique utilisant un champ magnétique puissant"},
		{term:"angiographie",definition:"technique d’imagerie permettant d’étudier les vaisseaux sanguins"},
		{term:"échographie",definition:"imagerie utilisant des ultrasons pour visualiser les organes"},
		{term:"diagnostic",definition:"identification d’une maladie à partir d’examens médicaux"},
		{term:"flux sanguin",definition:"circulation du sang dans les vaisseaux"},
		{term:"structure anatomique",definition:"élément constituant le corps humain"},
		{term:"hémorragie intracrânienne",definition:"saignement à l’intérieur du crâne"},
		{term:"pathologie neurologique",definition:"maladie affectant le système nerveux"}
	];

    const exercises = [
        // --- PREVIEW (2 questions) ---
		{
			type:"preview",
			readingId:"r1",
			label:"A. Avant la lecture, écrivez deux questions auxquelles le texte pourrait répondre.",
			numberOfFields:2,
			rows:2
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
			question: "1. Quelle technique est considérée comme l’examen de référence pour l’étude du cerveau ?",
			options: [
				"La radiographie",
				"L’IRM",
				"L’échographie",
				"La thermographie"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			question: "2. Quelle technique est souvent utilisée en urgence pour les traumatismes crâniens ?",
			options: [
				"IRM",
				"Scanner",
				"Radiographie pulmonaire",
				"Échographie"
			],
			correctIndex: 1
		},

        // --- TRUE/FALSE (10 statements) ---
		{
			type: "truefalse",
			statements: [
				"1. La neuro-imagerie permet d’observer le cerveau chez un patient vivant.",
				"2. La radiographie est la meilleure technique pour étudier les tissus mous du cerveau.",
				"3. L’IRM permet une excellente visualisation des structures cérébrales.",
				"4. L’angiographie permet d’étudier les vaisseaux sanguins."
			],
			answers: [true, false, true, true]
		},

        // --- VOCABULARY FILL (using the words in new sentences) ---
		{
			type: "bankFill",

			wordBank:[...vocabList.map(v=>v.term)].sort(()=>Math.random()-0.5),

			items: [
				"La __________ permet d’étudier le cerveau et le système nerveux.",
				"Le __________ comprend le cerveau et la moelle épinière.",
				"La __________ utilise les rayons X pour produire des images.",
				"La __________ permet d’obtenir des images en coupes du corps.",
				"L’__________ utilise un champ magnétique pour produire des images.",
				"L’__________ permet d’étudier les vaisseaux sanguins.",
				"L’__________ utilise des ultrasons pour visualiser les organes.",
				"Le __________ correspond à l’identification d’une maladie.",
				"Une __________ correspond à une partie du corps.",
				"L’__________ est un saignement à l’intérieur du crâne."
			],

			correctWords: [
				"neuro-imagerie",
				"système nerveux central",
				"radiographie",
				"tomodensitométrie",
				"IRM",
				"angiographie",
				"échographie",
				"diagnostic",
				"structure anatomique",
				"hémorragie intracrânienne"
			]
		},
		
		{
			type: "shortAnswer",
			questions: [
				"1. Définissez la neuro-imagerie.",
				"2. Citez quatre techniques d’imagerie utilisées pour explorer le système nerveux central.",
				"3. Pourquoi l’IRM est-elle considérée comme l’examen de référence ?"
			],

			sampleAnswers: [
				"Ensemble des techniques d’imagerie permettant d’étudier le cerveau et le système nerveux.",
				"Radiographie, scanner (TDM), IRM, angiographie, échographie.",
				"Parce qu’elle offre une excellente résolution des tissus mous et permet de détecter de nombreuses pathologies."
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
				html += `<div class="key-item"><strong>1.</strong> Pourquoi l’imagerie médicale est-elle importante pour l’étude du cerveau ?</div>`;
				html += `<div class="key-item"><strong>2.</strong> Quelles techniques d’imagerie peuvent être utilisées pour observer les structures cérébrales ?</div>`;
				html += `<p class="key-note">(Questions ouvertes – les réponses peuvent varier mais doivent être liées au thème de la neuro-imagerie.)</p>`;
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