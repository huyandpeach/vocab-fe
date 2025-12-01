<template>
    <div class="word-list-wrapper">
        <h1 class="page-title">Word List</h1>

        <div class="ui raised segment word-table-container">
            <table class="ui celled compact table modern-table">
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>
                            <i class="united kingdom flag"></i>
                            English
                        </th>
                        <th>
                            <i class="china flag"></i>
                            Chinese
                        </th>
                        <th>
                            <i class="vietnam flag"></i>
                            Vietnamese
                        </th>
                        <th class="center aligned">
                            Menu
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(word, index) in paginateWords" :key="index">
                        <td>{{ (currentPage - 1) * pageSize + index + 1 }}</td>
                        <td>{{ word.english }}</td>
                        <td>{{ word.chinese }}</td>
                        <td>{{ word.vietnamese }}</td>

                        <td class="center aligned action-col">
                            <router-link
                                :to="{ name: 'Show', params: { id: word._id } }"
                                class="icon-btn view"
                            >
                                <i class="eye icon"></i>
                            </router-link>

                            <router-link
                                :to="{ name: 'Edit', params: { id: word._id } }"
                                class="icon-btn edit"
                            >
                                <i class="edit outline icon"></i>
                            </router-link>

                            <a
                                @click.prevent="onDelete(word._id)"
                                class="icon-btn delete"
                            >
                                <i class="trash icon"></i>
                            </a>
                        </td>
                    </tr>
                </tbody>
            </table>

            <p v-show="words.length === 0" class="empty-text">
                No words found.
            </p>
        </div>

        <!-- Pagination -->
        <div
            v-if="totalPages > 1"
            class="pagination-modern">
            <a
                class="item"
                :class="{ disabled: currentPage === 1 }"
                @click.prevent="prevPage"
            >
                <i class="arrow alternate circle left icon"></i>
            </a>

            <span class="item page-indicator">
                Page {{ currentPage }} / {{ totalPages }}
            </span>

            <a
                class="item"
                :class="{ disabled: currentPage === totalPages }"
                @click.prevent="nextPage"
            >
                <i class="arrow alternate circle right icon"></i>
            </a>
        </div>
    </div>
</template>

<script>
import { ref, onMounted, computed } from "vue";
import { deleteVocabById, viewAllVocabs } from "../helpers/api";
import Swal from "sweetalert2";

export default {
    name: "Words",
    setup() {
        const words = ref([]);
        const currentPage = ref(1);
        const pageSize = ref(8);

        onMounted(async () => {
            words.value = (await viewAllVocabs()) || [];
        });

        const paginateWords = computed(() => {
            const start = (currentPage.value - 1) * pageSize.value;
            return words.value.slice(start, start + pageSize.value);
        });

        const totalPages = computed(
            () => Math.ceil(words.value.length / pageSize.value)
        );

        const prevPage = () => {
            if (currentPage.value > 1) currentPage.value--;
        };

        const nextPage = () => {
            if (currentPage.value < totalPages.value) currentPage.value++;
        };

        const onDelete = async (id) => {
            const result = await Swal.fire({
                title: "Are you sure?",
                text: "This word will be permanently deleted.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Delete",
                cancelButtonText: "Cancel",
            });

            if (result.isConfirmed) {
                await deleteVocabById(id);
                words.value = words.value.filter((word) => word._id !== id);

                Swal.fire({
                    toast: true,
                    icon: "success",
                    title: "Deleted successfully",
                    position: "top-end",
                    timer: 1200,
                    showConfirmButton: false,
                });
            }
        };

        return {
            words,
            paginateWords,
            currentPage,
            totalPages,
            pageSize,
            prevPage,
            nextPage,
            onDelete,
        };
    },
};
</script>

<style scoped>
.word-list-wrapper {
    max-width: 900px;
    margin: 0 auto;
}

.page-title {
    text-align: center;
    margin-bottom: 18px;
    font-weight: 700;
    font-size: 26px;
}

.word-table-container {
    border-radius: 16px !important;
    padding: 20px !important;
}

.modern-table {
    border-radius: 14px !important;
    overflow: hidden;
    font-size: 15px;
}

.modern-table thead th {
    background: #f9fafb !important;
    font-weight: 600;
}

.icon-btn {
    cursor: pointer;
    padding: 8px;
    border-radius: 8px;
    margin: 0 3px;
    color: #444;
    transition: 0.15s;
}

.icon-btn:hover {
    background: #f2f2f2;
}

.icon-btn.view:hover {
    background: #e6f4ff;
    color: #0b6ef6;
}

.icon-btn.edit:hover {
    background: #fff4d6;
    color: #c28100;
}

.icon-btn.delete:hover {
    background: #ffe6e6;
    color: #d00000;
}

.empty-text {
    text-align: center;
    margin-top: 10px;
    color: #777;
}

.pagination-modern {
    display: flex !important;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin: 20px auto !important;
    padding: 6px 12px;
    border-radius: 12px;
    background-color: #f4f4f4;
    width: fit-content;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.pagination-modern .item {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 8px 14px;
    font-size: 14px;
    border-radius: 8px;
    cursor: pointer;
    color: #555;
    transition: 0.2s;
    user-select: none;
}

.pagination-modern .item:hover {
    background-color: #e0e0e0;
}

.pagination-modern .item.disabled {
    cursor: not-allowed;
    opacity: 0.5;
}

.pagination-modern .page-indicator {
    min-width: 90px;
    text-align: center;
    font-weight: 500;
    color: #333;
}
</style>
