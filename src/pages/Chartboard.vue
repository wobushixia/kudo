<template>
  <div class="charts-container min-h-screen p-4 md:p-6">
    <div class="flex flex-col lg:flex-row gap-4 md:gap-6 h-full">
      <!-- 左侧饼图卡片 -->
      <div class="lg:w-1/2">
        <Card class="h-full">
          <template #title>
            <div class="flex items-center gap-2">
              <i class="pi pi-chart-pie text-blue-500"></i>
              <span>产品销售分布</span>
            </div>
          </template>
          <template #subtitle>各类产品的销售比例分析</template>
          <template #content>
            <div class="h-80 md:h-96">
              <v-chart
                class="w-full h-full"
                :option="pieChartOption"
                :autoresize="true"
              />
            </div>
          </template>
        </Card>
      </div>

      <!-- 右侧柱状图和折线图 -->
      <div class="lg:w-1/2 flex flex-col gap-4 md:gap-6">
        <!-- 柱状图卡片 -->
        <div class="flex-1">
          <Card class="h-full">
            <template #title>
              <div class="flex items-center gap-2">
                <i class="pi pi-chart-bar text-green-500"></i>
                <span>月度销售趋势</span>
              </div>
            </template>
            <template #subtitle>2024年1-7月销售数据</template>
            <template #content>
              <div class="h-64 md:h-80">
                <v-chart
                  class="w-full h-full"
                  :option="barChartOption"
                  :autoresize="true"
                />
              </div>
            </template>
          </Card>
        </div>

        <!-- 折线图卡片 -->
        <div class="flex-1">
          <Card class="h-full">
            <template #title>
              <div class="flex items-center gap-2">
                <i class="pi pi-chart-line text-purple-500"></i>
                <span>用户增长趋势</span>
              </div>
            </template>
            <template #subtitle>近一周用户数据变化</template>
            <template #content>
              <div class="h-64 md:h-80">
                <v-chart
                  class="w-full h-full"
                  :option="lineChartOption"
                  :autoresize="true"
                />
              </div>
              <div class="mt-4 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-1">
                    <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span class="text-sm text-gray-600">新用户</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <div class="w-3 h-3 rounded-full bg-green-500"></div>
                    <span class="text-sm text-gray-600">活跃用户</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <span class="text-sm text-gray-600">总用户数</span>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-sm text-gray-500">周增长率</p>
                  <p class="text-lg font-bold text-green-600">+12.5%</p>
                </div>
              </div>
            </template>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Card from 'primevue/card';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { PieChart, BarChart, LineChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components';
import VChart from 'vue-echarts';

use([
  CanvasRenderer,
  PieChart,
  BarChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
]);

const pieChartOption = ref({
  title: {
    text: '',
    left: 'center'
  },
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b}: ¥{c}万 ({d}%)',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#ccc',
    textStyle: {
      color: '#fff'
    }
  },
  legend: {
    orient: 'vertical',
    right: 10,
    top: 'center',
    textStyle: {
      fontSize: 12
    }
  },
  series: [
    {
      name: '销售比例',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['40%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: true,
        formatter: '{d}%',
        fontSize: 14
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 16,
          fontWeight: 'bold'
        },
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      },
      labelLine: {
        show: true
      },
      data: [
        { value: 335, name: '德育' },
        { value: 310, name: '服装鞋帽' },
        { value: 234, name: '家居用品' },
        { value: 135, name: '图书音像' },
        { value: 1548, name: '食品饮料' }
      ]
    }
  ],
  color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
});

// 柱状图配置
const barChartOption = ref({
  title: {
    text: '',
    left: 'center'
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    formatter: '¥{c}万',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    textStyle: {
      color: '#fff'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '10%',
    top: '10%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'category',
      data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月'],
      axisLine: {
        lineStyle: {
          color: '#9ca3af'
        }
      },
      axisLabel: {
        color: '#4b5563',
        fontSize: 12
      }
    }
  ],
  yAxis: [
    {
      type: 'value',
      name: '销售额(万元)',
      nameTextStyle: {
        color: '#4b5563',
        fontSize: 12
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#9ca3af'
        }
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#e5e7eb'
        }
      },
      axisLabel: {
        color: '#4b5563',
        fontSize: 12
      }
    }
  ],
  series: [
    {
      name: '销售额',
      type: 'bar',
      barWidth: '60%',
      data: [120, 200, 150, 80, 70, 110, 130],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#10b981' },
            { offset: 1, color: '#047857' }
          ]
        },
        borderRadius: [4, 4, 0, 0]
      },
      emphasis: {
        itemStyle: {
          shadowColor: 'rgba(0, 0, 0, 0.5)',
          shadowBlur: 10
        }
      }
    }
  ]
});

// 折线图配置
const lineChartOption = ref({
  title: {
    text: '',
    left: 'center'
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985'
      }
    },
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    textStyle: {
      color: '#fff'
    }
  },
  legend: {
    data: ['新用户', '活跃用户', '总用户数'],
    top: 5,
    textStyle: {
      fontSize: 12
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '12%',
    top: '15%',
    containLabel: true
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: {
        lineStyle: {
          color: '#9ca3af'
        }
      },
      axisLabel: {
        color: '#4b5563',
        fontSize: 12
      }
    }
  ],
  yAxis: [
    {
      type: 'value',
      name: '用户数(千人)',
      nameTextStyle: {
        color: '#4b5563',
        fontSize: 12
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#9ca3af'
        }
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#e5e7eb'
        }
      },
      axisLabel: {
        color: '#4b5563',
        fontSize: 12
      }
    }
  ],
  series: [
    {
      name: '新用户',
      type: 'line',
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#3b82f6'
      },
      symbol: 'circle',
      symbolSize: 8,
      itemStyle: {
        color: '#3b82f6',
        borderColor: '#fff',
        borderWidth: 2
      },
      data: [120, 132, 101, 134, 90, 230, 210]
    },
    {
      name: '活跃用户',
      type: 'line',
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#10b981'
      },
      symbol: 'circle',
      symbolSize: 8,
      itemStyle: {
        color: '#10b981',
        borderColor: '#fff',
        borderWidth: 2
      },
      data: [220, 182, 191, 234, 290, 330, 310]
    },
    {
      name: '总用户数',
      type: 'line',
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#ef4444'
      },
      symbol: 'circle',
      symbolSize: 8,
      itemStyle: {
        color: '#ef4444',
        borderColor: '#fff',
        borderWidth: 2
      },
      data: [820, 932, 901, 934, 1290, 1330, 1320]
    }
  ]
});
</script>

<style scoped>
.charts-container {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>