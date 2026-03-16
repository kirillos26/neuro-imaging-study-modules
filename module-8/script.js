(function() {

	const readingPassages = {
		r1: {
			title: "Understanding Fad Diets",
			paragraphs: [

				"[1] Fad diets are eating patterns that promise rapid weight loss or dramatic health benefits but often lack strong scientific evidence.",

				"[2] Many fad diets eliminate certain food groups or emphasize one type of food. Examples include very low-carbohydrate diets, extremely low-fat diets, or diets focused on specific food combinations.",

				"[3] These diets often become popular because they promise quick results. However, many of these claims are not supported by long-term research.",

				"[4] Some fad diets can lead to short-term weight loss because they reduce calorie intake. However, weight loss may not be sustainable over time.",

				"[5] Restrictive diets may also lead to nutrient deficiencies if important food groups are eliminated.",

				"[6] Nutrition experts recommend balanced diets that include a variety of foods such as fruits, vegetables, whole grains, lean proteins, and healthy fats.",

				"[7] Scientific research shows that long-term health depends on sustainable lifestyle habits rather than extreme diet patterns.",

				"[8] When evaluating a diet, it is important to examine scientific evidence, nutritional balance, and potential health risks.",

				"[9] Diets that promote rapid weight loss, require expensive supplements, or eliminate entire food groups should be carefully evaluated.",

				"[10] Understanding how to critically analyze diet claims helps individuals make informed decisions about nutrition and health."
			]
		}
	};

	const vocabList = [{
			term: "fad diet",
			definition: "a diet that promises quick results but lacks scientific support"
		},
		{
			term: "nutrient deficiency",
			definition: "a lack of essential vitamins or minerals in the body"
		},
		{
			term: "balanced diet",
			definition: "a diet that includes a variety of foods and nutrients"
		},
		{
			term: "restriction",
			definition: "limiting or eliminating certain foods from the diet"
		},
		{
			term: "scientific evidence",
			definition: "information supported by scientific research and studies"
		},
		{
			term: "sustainable",
			definition: "able to be maintained long-term without harm"
		},
		{
			term: "calorie",
			definition: "a unit that measures the energy provided by food"
		},
		{
			term: "nutrition",
			definition: "the process of obtaining nutrients from food"
		},
		{
			term: "health risk",
			definition: "a factor that increases the chance of disease"
		},
		{
			term: "diet claim",
			definition: "a statement about the benefits or effects of a diet"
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
			question: "1. What is a fad diet?",
			options: [
				"A scientifically proven long-term eating pattern",
				"A diet that promises quick results without strong evidence",
				"A diet recommended by doctors",
				"A diet based on balanced nutrition"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "2. Why do fad diets often cause short-term weight loss?",
			options: [
				"They increase vitamin intake",
				"They reduce calorie intake",
				"They increase muscle mass",
				"They increase fiber intake"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "3. What is a major risk of restrictive diets?",
			options: [
				"Increased muscle growth",
				"Nutrient deficiencies",
				"Improved digestion",
				"Increased energy levels"
			],
			correctIndex: 1
		},

		{
			type: "mcq",
			readingId: "r1",
			question: "4. What should be examined when evaluating a diet?",
			options: [
				"Only weight loss speed",
				"Scientific evidence and nutritional balance",
				"Advertising claims",
				"Social media popularity"
			],
			correctIndex: 1
		},

		{
			type: "truefalse",
			readingId: "r1",
			statements: [
				"1. Fad diets usually promise rapid weight loss.",
				"2. Many fad diet claims lack scientific evidence.",
				"3. Balanced diets include a variety of food groups.",
				"4. Restrictive diets can lead to nutrient deficiencies.",
				"5. Sustainable lifestyle habits are important for long-term health."
			],
			answers: [true, true, true, true, true]
		},

		{
			type: "shortAnswer",
			readingId: "r1",
			questions: [
				"1. What is a fad diet?",
				"2. Why are fad diets often popular?",
				"3. What is one health risk of restrictive diets?",
				"4. Why is a balanced diet recommended?",
				"5. What factors should be considered when evaluating diets?"
			],

			sampleAnswers: [
				"A diet that promises quick results but lacks scientific evidence.",
				"They promise rapid weight loss or dramatic health benefits.",
				"Nutrient deficiencies due to restricted food groups.",
				"A balanced diet provides all necessary nutrients.",
				"Scientific evidence, nutritional balance, and health risks."
			]
		},
		
		{
			type: "bankFill",

			wordBank: [...vocabList.map(v => v.term)].sort(() => Math.random() - 0.5),

			items: [
				"Une __________ correspond à une maladie affectant le cerveau.",
				"L’__________ correspond à un trouble de la circulation cérébrale.",
				"Un __________ est causé par l’obstruction d’un vaisseau.",
				"Un __________ est causé par la rupture d’un vaisseau.",
				"Un __________ correspond à une accumulation de sang dans le cerveau.",
				"Une __________ correspond à une masse anormale dans le cerveau.",
				"Un __________ est une tumeur développée à partir des méninges.",
				"Un __________ est une tumeur de l’hypophyse.",
				"Une __________ est une tumeur secondaire provenant d’un autre cancer.",
				"Une __________ est une anomalie présente dès la naissance."
			],

			correctWords: [
				"pathologie cérébrale",
				"AVC",
				"AVC ischémique",
				"AVC hémorragique",
				"hématome intracérébral",
				"tumeur cérébrale",
				"méningiome",
				"adénome hypophysaire",
				"métastase cérébrale",
				"malformation congénitale"
			]
		},

		{
			type: "paragraphResponse",
			prompt: "Write a short paragraph explaining why fad diets are often not recommended by nutrition experts.",
			rows: 7,
			sampleAnswer: "Fad diets are often not recommended because they promise rapid weight loss without strong scientific evidence. Many fad diets eliminate important food groups and can lead to nutrient deficiencies. Although they may cause short-term weight loss, the results are often not sustainable. Nutrition experts recommend balanced diets that include a variety of foods and support long-term health."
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