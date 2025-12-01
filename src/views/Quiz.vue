<template>
    <div class="quiz-page-wrapper">
        <h2 class="page-title">Vocab Quick Test</h2>

        <!-- Controls -->
        <div class="controls">
        <div class="mode-select">
            <label class="mode-label">Select test mode:</label>
            <select v-model="mode" class="mode-dropdown">
            <option value="cn-to-en">Chinese → English</option>
            <option value="en-to-cn">English → Chinese</option>
            <option value="cn-to-vi">Chinese → Vietnamese</option>
            <option value="vi-to-cn">Vietnamese → Chinese</option>
            <option value="en-to-vi">English → Vietnamese</option>
            <option value="vi-to-en">Vietnamese → English</option>
            </select>
        </div>

        <button class="ui button" @click="loadQuiz" :disabled="loading">Reload Quiz</button>
        <button class="ui primary button" @click="checkAnswers" :disabled="loading || !quizData.length">Check Answers</button>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="loading">Loading quiz...</div>

        <!-- Quiz Items -->
        <div v-else>
        <div v-if="quizData.length === 0" class="no-quiz">No quiz data.</div>

        <div v-for="(word, index) in quizData" :key="word._id || index" class="quiz-item">
            <p class="question"><strong>{{ getQuestion(word) }}</strong></p>

            <input
            v-model="userAnswers[index]"
            placeholder="Enter answer..."
            class="ui input quiz-input"
            />

            <p v-if="checked" class="result-line">
            <span :class="{ correct: isCorrect(index, word), wrong: !isCorrect(index, word) }">
                {{ isCorrect(index, word) ? 'Correct!' : 'Wrong!' }}
            </span>
            <br />
            <span class="normal-text">Correct answer: {{ getAnswer(word) }}</span>
            </p>
        </div>

        <div v-if="checked" class="score-line">
            <strong>Score: {{ score }} / {{ quizData.length }}</strong>
        </div>
        </div>
    </div>
</template>

<script>
import { getRandomVocabs } from "../helpers/api";

export default {
    name: "QuizPage",

    data() {
        return {
        quizData: [],
        userAnswers: [],
        loading: false,
        checked: false,
        score: 0,
        mode: 'cn-to-en',
        };
    },

    methods: {
        async loadQuiz() {
        this.loading = true;
        this.checked = false;
        this.score = 0;

        try {
            const data = await getRandomVocabs();
            this.quizData = Array.isArray(data) ? data : [];
            this.userAnswers = this.quizData.map(() => "");
        } catch (err) {
            console.error("loadQuiz error:", err);
            this.quizData = [];
            this.userAnswers = [];
        } finally {
            this.loading = false;
        }
        },

        getQuestion(word) {
        switch (this.mode) {
            case 'cn-to-en': return word.chinese;
            case 'en-to-cn': return word.english;
            case 'cn-to-vi': return word.chinese;
            case 'vi-to-cn': return word.vietnamese;
            case 'en-to-vi': return word.english;
            case 'vi-to-en': return word.vietnamese;
        }
        },

        getAnswer(word) {
        switch (this.mode) {
            case 'cn-to-en': return word.english;
            case 'en-to-cn': return word.chinese;
            case 'cn-to-vi': return word.vietnamese;
            case 'vi-to-cn': return word.chinese;
            case 'en-to-vi': return word.vietnamese;
            case 'vi-to-en': return word.english;
        }
        },

        isCorrect(index, word) {
        const user = (this.userAnswers[index] || "").trim().toLowerCase();
        const correct = (this.getAnswer(word) || "").trim().toLowerCase();
        return user !== "" && user === correct;
        },

        checkAnswers() {
        if (!this.quizData.length) return;
        this.userAnswers = this.userAnswers.map(a => a == null ? "" : a);
        this.checked = true;
        this.score = this.quizData.reduce((s, w, i) => s + (this.isCorrect(i, w) ? 1 : 0), 0);
        },
    },

    mounted() {
        this.loadQuiz();
    },
};
</script>

<style scoped>
.quiz-page-wrapper {
    max-width: 640px;
    margin: 0 auto;
    padding: 20px;
}

.page-title {
    text-align: center;
    font-size: 26px;
    font-weight: 700;
    margin-bottom: 18px;
}

.controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}

.mode-select {
    display: flex;
    flex-direction: column;
}

.mode-label {
    font-weight: 500;
    margin-bottom: 4px;
}

.mode-dropdown {
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
}

.quiz-item {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 12px;
    background: #fafafa;
    transition: 0.2s;
}

.quiz-item:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.quiz-input {
    width: 100%;
    padding: 10px 12px !important;
    border-radius: 10px !important;
    margin-top: 8px;
    font-size: 15px;
}

.result-line {
    margin-top: 8px;
}

.correct {
    color: #2a9d8f;
    font-weight: 600;
}

.wrong {
    color: #e63946;
    font-weight: 600;
}

.normal-text {
    font-size: 14px;
    color: gray;
}

.score-line {
    margin-top: 14px;
    font-size: 16px;
    text-align: center;
    font-weight: 600;
}

.loading {
    font-style: italic;
    text-align: center;
    margin-top: 10px;
}

.no-quiz {
    text-align: center;
    color: #777;
    margin-top: 12px;
}
</style>
