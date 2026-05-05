<template>
    <div class="card sticky top-0">
        <Menubar :model="navItems" class="rounded-none">
            <template #start>
                <img src="../assets/icon.png" class="w-8">
            </template>
            <template #item="{ item, props, hasSubmenu }">

                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span>{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
                </a>
            </template>
            <template #end>
                <div class="flex flex-row justify-center items-center gap-4">
                    <div class="bg-highlight-emphasis pr-3 rounded-md flex gap-2 items-center">

                        <Button icon="pi pi-user-edit" label="切换身份"></Button>
                        <span>语文</span>
                    </div>
                    <Button severity="secondary" :icon="'pi ' + currentTheme" @click="toggleDarkMode()" />
                </div>
            </template>
        </Menubar>
        <Breadcrumb :home="home" :model="breadcrumbItems" class="h-10 flex shadow">
            <template #item="{ item }">
                <RouterLink class="cursor-pointer" :to="item.url!" :class="item.color">
                    <span :class="item.icon" :style="item.style"></span>
                    <span>{{ item.label }}</span>
                </RouterLink>
            </template>
        </Breadcrumb>
    </div>
</template>

<script setup lang="ts">
import { MenuItem } from "primevue/menuitem";
import { computed, Ref, ref, watch } from "vue";
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();

const breadcrumbItems = computed(() => {
    const paths = route.path.split('/').filter(Boolean)
    return paths.map((p, index) => ({
        label: p,
        url: '/' + paths.slice(0, index + 1).join('/'),
        color: index === paths.length - 1 ? "text-primary" : "",
        style: index === paths.length - 1 ? { color: 'var(--p-primary-color)' } : ""
    }))
})

const currentTheme = ref("pi-sun");

const toggleDarkMode = () => {
    document.documentElement.classList.toggle("kudo-dark");
    currentTheme.value = currentTheme.value === "pi-sun" ? "pi-moon" : "pi-sun";
};

const home = ref({ icon: 'pi pi-home', url: '/' });
const navItems = ref([
    {
        label: '仪表盘',
        icon: 'pi pi-objects-column',
        command: () => {
            router.push('/');
        }
    },
    {
        label: '图表分析',
        icon: 'pi pi-chart-line',
        command: () => {
            router.push('/chart');
        }
    },
    {
        label: '设置',
        icon: 'pi pi-cog',
        command: () => {
            router.push('/setting');
        }
    }
]);
</script>
