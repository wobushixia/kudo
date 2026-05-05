<template>
    <div class="card sticky bottom-0 w-full">
        <Toolbar>
            <template #start>
                <Button icon="pi pi-plus" class="mr-2" severity="secondary" text />
                <Button icon="pi pi-print" class="mr-2" severity="secondary" text />
            </template>

            <template #center>
                <Tooltip v-tooltip="'随机点人'">
                    <Button @click="toast.add({summary: '随机点人', life: 3000,severity: 'info', detail: `${classStore.students.get(Math.floor(Math.random() * classStore.students.size))?.name}`})" aria-label="choose randomly" icon="pi pi-users" severity="secondary" variant="outlined"
                        rounded></Button>
                </Tooltip>
            </template>

            <template #end>

            </template>
        </Toolbar>
    </div>
</template>

<script setup lang="ts">
import { useClassStore } from '@/modules/class.store';
import { useToast } from 'primevue/usetoast';

const classStore = useClassStore();
const toast = useToast()

</script>
