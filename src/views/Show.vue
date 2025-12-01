<template>
    <div class="show-wrapper">
        <h1 class="page-title">Word Details</h1>

        <div class="ui raised segment show-card">

            <!-- English -->
            <div class="field-block">
                <label>
                    <i class="united kingdom flag"></i>
                    English
                </label>
                <input type="text" :value="word.english" disabled />
            </div>
            
            <!-- Chinese + Pinyin row -->
            <div class="field-block row-two">
                <!-- Chinese -->
                <div class="half-block">
                    <label>
                        <i class="china flag"></i>
                        Chinese
                    </label>
                    <input type="text" :value="word.chinese" disabled />
                </div>

                <!-- Pinyin -->
                <div class="half-block">
                    <label>
                        <i class="china flag"></i>
                        Pinyin
                    </label>
                    <input type="text" :value="word.pinyin" disabled />
                </div>
            </div>

            <!-- Vietnamese -->
            <div class="field-block">
                <label>
                    <i class="vietnam flag"></i>
                    Vietnamese
                </label>
                <input type="text" :value="word.vietnamese" disabled />
            </div>

            <!-- Buttons -->
            <div class="button-group">
                <router-link
                    class="ui yellow button edit-btn"
                    :to="{ name: 'Edit', params: { id: route.params.id } }"
                >
                    <i class="edit icon"></i>
                    Edit Word
                </router-link>

                <router-link
                    class="ui grey button back-btn"
                    :to="{ name: 'Words' }"
                >
                    <i class="arrow left icon"></i>
                    Back to List
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { viewVocabById } from "../helpers/api";

export default {
    name: "Show",
    setup() {
        const word = ref({});
        const route = useRoute();

        onMounted(async () => {
            const result = await viewVocabById(route.params.id);
            word.value = result || {};
        });

        return { word, route };
    }
};
</script>

<style scoped>
.show-wrapper {
    max-width: 700px;
    margin: 0 auto;
}

.page-title {
    text-align: center;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 18px;
}

.show-card {
    border-radius: 16px !important;
    padding: 26px !important;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
}

.field-block {
    margin-bottom: 20px;
}

.field-block label {
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}

.field-block input {
    padding: 12px !important;
    border-radius: 10px !important;
    border: 1px solid #dcdcdc !important;
    background: #f9f9f9 !important;
    color: #444 !important;
    cursor: not-allowed;
    font-size: 15px;
}

/* 2-column row for Chinese + Pinyin */
.row-two {
    display: flex;
    gap: 20px;
}

.half-block {
    flex: 1;
}

.edit-btn {
    width: 100%;
    margin-top: 10px;
    padding: 14px !important;
    border-radius: 12px !important;
    font-size: 16px !important;
}

.back-btn {
    width: 100%;
    margin-top: 10px;
    padding: 14px !important;
    border-radius: 12px !important;
    font-size: 16px !important;
    background-color: #ccc !important;
    color: #000 !important;
}
.back-btn:hover {
    background-color: #b3b3b3 !important;
}
.button-group {
    display: flex;
    gap: 12px;
    margin-top: 12px;
    flex-wrap: wrap;
}

.edit-btn {
    flex: 1;
    padding: 14px !important;
    border-radius: 12px !important;
    font-size: 16px !important;
}

.back-btn {
    flex: 1;
    padding: 14px !important;
    border-radius: 12px !important;
    font-size: 16px !important;
    background-color: #ccc !important;
    color: #000 !important;
    text-align: center;
}

.back-btn:hover {
    background-color: #b3b3b3 !important;
}

</style>
