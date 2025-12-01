<template>
    <div class="edit-wrapper">
        <h1 class="page-title">Edit Word</h1>

        <div class="ui raised segment form-card">
            <form @submit.prevent="onSubmit">

                <!-- English -->
                <div class="field-block">
                    <label>
                        <i class="united kingdom flag"></i>
                        English
                    </label>
                    <input type="text" v-model="word.english" required />
                </div>

                <!-- Chinese + Pinyin row -->
                <div class="field-block row-two">
                    <!-- Chinese -->
                    <div class="half-block">
                        <label>
                            <i class="china flag"></i>
                            Chinese
                        </label>
                        <input type="text" v-model="word.chinese" required />
                    </div>

                    <!-- Pinyin -->
                    <div class="half-block">
                        <label>
                            <i class="china flag"></i>
                            Pinyin
                        </label>
                        <input type="text" v-model="word.pinyin" required />
                    </div>
                </div>

                <!-- Vietnamese -->
                <div class="field-block">
                    <label>
                        <i class="vietnam flag"></i>
                        Vietnamese
                    </label>
                    <input type="text" v-model="word.vietnamese" required />
                </div>

                <!-- Buttons -->
                <div class="button-group">
                    <button class="ui primary button submit-btn">
                        <i class="check icon"></i>
                        Update Word
                    </button>

                    <router-link class="ui grey button back-btn" :to="{ name: 'Words' }">
                        <i class="arrow left icon"></i>
                        Back
                    </router-link>
                </div>

            </form>
        </div>
    </div>
</template>


<script>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { viewVocabById, updateVocabById } from "../helpers/api";
import Swal from "sweetalert2";

export default {
    name: "Edit",
    setup() {
        const word = ref({});
        const route = useRoute();
        const router = useRouter();

        onMounted(async () => {
            const result = await viewVocabById(route.params.id);

            if (!result) {
                Swal.fire({
                    icon: "error",
                    title: "Word not found!",
                });
                word.value = {};
            } else {
                word.value = result;
            }
        });

        const onSubmit = async () => {
            const result = await updateVocabById(route.params.id, word.value);

            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 1500,
            });

            if (!result) {
                Toast.fire({ icon: "error", title: "Failed to update!" });
            } else {
                Toast.fire({ icon: "success", title: "Updated successfully!" });
                router.push("/words");
            }
        };

        return { word, onSubmit };
    },
};
</script>

<style scoped>
.edit-wrapper {
    max-width: 700px;
    margin: 0 auto;
    padding: 24px;
}

.page-title {
    text-align: center;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 18px;
}

.form-card {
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
    font-size: 15px;
}

.row-two {
    display: flex;
    gap: 20px;
}

.half-block {
    flex: 1;
}

.button-group {
    display: flex;
    gap: 12px;
    margin-top: 12px;
    flex-wrap: wrap;
}

.submit-btn {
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
