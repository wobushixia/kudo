import { IStudent, IGroup, IStudentWay, IStudentWayItem } from "./types";

export class Student implements IStudent {
  name: string;
  studentWay: IStudentWay[];
  group: IGroup | null;
  constructor(name: string, group = null) {
    this.name = name;
    this.studentWay = [];
    this.group = group;
    this.studentWay = [{
      label: "moral",
      display: "德育",
      studentWayItems: [
        { score: 0, wayItem: "文明礼貌" },
        { score: 0, wayItem: "集体荣誉" },
        { score: 0, wayItem: "值日表现" },
        { score: 0, wayItem: "志愿服务" },
        { score: 0, wayItem: "好人好事" },
        { score: 0, wayItem: "纪律表现" },
        { score: 0, wayItem: "班级贡献" },
        { score: 0, wayItem: "感恩行为" }
      ]
    },
    {
      label: "study",
      display: "学习",
      studentWayItems: [
        { score: 0, wayItem: "课堂表现" },
        { score: 0, wayItem: "作业质量" },
        { score: 0, wayItem: "学业进步" },
        { score: 0, wayItem: "竞赛获奖" },
        { score: 0, wayItem: "帮扶同学" },
        { score: 0, wayItem: "自主学习" },
        { score: 0, wayItem: "考勤加分" }
      ]
    },
    {
      label: "sports",
      display: "体育",
      studentWayItems: [
        { score: 0, wayItem: "课堂表现" },
        { score: 0, wayItem: "作业质量" },
        { score: 0, wayItem: "学业进步" },
        { score: 0, wayItem: "竞赛获奖" },
        { score: 0, wayItem: "帮扶同学" },
        { score: 0, wayItem: "自主学习" },
        { score: 0, wayItem: "考勤加分" }]
    },
    {
      label: "other",
      display: "其他",
      studentWayItems: []
    }]
  }
  setGroup(group: IGroup) {
    this.group = group;
  }
  getScore(): number {
    return this.studentWay.reduce((total, way) => {
      return total + way.studentWayItems.reduce(
        (waySum, item) => waySum + item.score, 0
      );
    }, 0);
  }
  findItemIndex(wayLabel: string, itemLabel: string): { wayIndex: number, itemIndex: number } | null {
    const wayIndex = this.studentWay.findIndex(w => w.label === wayLabel);
    if (wayIndex === -1) return null;

    const itemIndex = this.studentWay[wayIndex].studentWayItems
      .findIndex(item => item.wayItem === itemLabel);
    if (itemIndex === -1) return null;

    return { wayIndex, itemIndex };
  }

  findWayIndex(wayLabel: string): number {
    return this.studentWay.findIndex(w => w.label === wayLabel);
  }
}
