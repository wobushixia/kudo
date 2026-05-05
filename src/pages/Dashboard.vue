<template>
  <Dialog v-model:visible="visible" modal header="Edit Profile" class="w-1/3 h-1/2 min-w-100">
    <template #header>
      <div class="inline-flex items-center justify-center gap-2">
        加分/减分
      </div>
    </template>

    <Stepper value="1" class="w-full h-full">
      <StepList>
        <Step value="1">选择加减分方面</Step>
        <Step value="2">选择分数及原因</Step>
      </StepList>
      <StepPanels>
        <StepPanel v-slot="{ activateCallback }" value="1">
          <div class="flex flex-col">
            <div class="flex-auto flex justify-center items-center font-medium">
              <div class="grid grid-cols-2 lg:grid-cols-3 gap-2 w-full">
                <Card class="aspect-square" v-for="(way, i) in ways" @click="chooseWay(i, activateCallback)">
                  <template #content>
                    <div class="flex items-center justify-center aspect-square w-full">
                      <div class="flex flex-col gap-2 m-auto items-center justify-center text-center h-full">
                        <span class="text-sm text-surface-500">{{ way.display }}</span>
                        <Avatar size="xlarge" shape="circle"></Avatar>
                      </div>
                    </div>
                  </template>
                </Card>
              </div>
            </div>
          </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="2">
          <div class="flex flex-col">
            <div class="flex-auto flex flex-col justify-center items-center font-medium">
              你选择了：{{ choseWay?.display }}
              <div class="grid grid-cols-2 lg:grid-cols-3 gap-2 w-full">
                <Card class="aspect-square" v-for="(item, i) in choseWay?.wayItems" @click="submitScoreAction(i)">
                  <template #content>
                    <div class="flex items-center justify-center aspect-square w-full">
                      <div class="flex flex-col gap-2 m-auto items-center justify-center text-center h-full">
                        <span class="text-sm text-surface-500">{{ item }}</span>
                      </div>
                    </div>
                  </template>
                </Card>
              </div>
            </div>
          </div>
        </StepPanel>
      </StepPanels>
    </Stepper>
  </Dialog>
  <div>
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
      <Card v-for="n in 34" @click="openDialog(n - 1)" :key="n" class="aspect-square">
        <template #content>
          <div class="flex items-center justify-center aspect-square w-full">
            <div class="flex flex-col gap-2 m-auto items-center justify-center text-center h-full">
              <span class="text-sm text-surface-500">{{ students.get(n - 1)?.name }}</span>
              <Avatar :label="students.get(n - 1)?.name.charAt(0)" size="xlarge" shape="circle"></Avatar>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToast } from 'primevue/usetoast';
import { useClassStore } from '@/modules/class.store';
import { ref } from 'vue';
import { IWay } from '@/data/types';

const visible = ref(false);

const classStore = useClassStore();
const toast = useToast();

const choseWay = ref<IWay>();
const studentIndex = ref();

const chooseWay = (index: number, ac: (value: string | number) => void) => {
  choseWay.value = ways[index];
  ac("2");
}

const submitScoreAction = (itemIndex: number) => {
  visible.value = false;
  const prev = students.get(studentIndex.value);
  const wayIndex = prev!.findWayIndex(choseWay.value!.label!);
  if (wayIndex === -1) return;
  prev!.studentWay[wayIndex!].studentWayItems[itemIndex].score += 1;
  classStore.updateStudent(studentIndex.value, prev!);
}

const openDialog = (index: number) => {
  studentIndex.value = index;

  visible.value = true;
};

const ways = classStore.ways;
const students = classStore.students;
</script>
