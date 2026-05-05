import { Student } from "./data/student";
import { IStudent } from "./data/types";
import { useClassStore } from "./modules/class.store";

export class Kudo {
    private generateStudentByDefault(names: string[]) {
        const students: IStudent[] = [];
        for (const name of names) {
            const student = new Student(name);
            students.push(student);
        }
        return students;
    }

    init() {
        const classStore = useClassStore();
        classStore.batchAddStudents(this.generateStudentByDefault(["陈熙柔", "章驰", "王承昌", "夏一凡", "杨芯蕾", "李昊宇", "汪子轩", "王卓航", "贾文昊", "阮子敖", "刘雨沫", "潘梓涵", "鲍思源", "林允浩", "蒋鑫", "漆宇轩", "郑承浩", "张昭阳", "石佳欢", "刘昊辰", "谢子豪", "王俊尧", "张伟祺", "兰佳怡", "冯艾瑞", "张兴悦", "胡锦汐", "李慧晨", "潘博文", "姚瑞", "盛嘉莹", "孙志浩", "丁浩宇", "梁睿"]));
        classStore.setWays([
            {
                label: "moral",
                display: "德育",
                wayItems: ["文明礼貌", "集体荣誉", "值日表现", "志愿服务", "好人好事", "纪律表现", "班级贡献", "感恩行为"],
            },
            {
                label: "study",
                display: "学习",
                wayItems: ["课堂表现", "作业质量", "学业进步", "竞赛获奖", "帮扶同学", "自主学习", "考勤加分"],
            },
            {
                label: "sports",
                display: "体育",
                wayItems: ["体育赛事", "日常锻炼", "体育达标", "体育活动", "体能进步", "运动礼仪"]
            }
        ]);
    }
}