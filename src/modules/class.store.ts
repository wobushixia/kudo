import { defineStore } from "pinia";
import { IGroup, IStudent, Class, IWay } from "../data/types";

export const useClassStore = defineStore('class', {
    state: (): {
        students: Map<number, IStudent>,
        groups: Map<number, IGroup>,
        ways: IWay[]
    } => ({
        students: new Map<number, IStudent>(),
        groups: new Map<number, IGroup>(),
        ways: new Array<IWay>()
    }),

    getters: {
        allStudents: (state) => Array.from(state.students.values()),
        allGroups: (state) => Array.from(state.groups.values()),
        allWays: (state) => state.ways.values,

        getStudentById: (state) => (id: number) => state.students.get(id),
        getGroupById: (state) => (id: number) => state.groups.get(id),

        getStudentsInGroup: (state) => (groupId: number) => {
            const group = state.groups.get(groupId);
            return group ? group.members : [];
        },

        ungroupedStudents: (state) => {
            return Array.from(state.students.values())
                .filter(student => !student.group);
        },

        getGroupByStudent: (state) => (studentId: number) => {
            const student = state.students.get(studentId);
            return student ? student.group : null;
        },

        stats: (state) => ({
            totalStudents: state.students.size,
            totalGroups: state.groups.size,
            groupedStudents: Array.from(state.students.values())
                .filter(student => student.group !== null).length,
            ungroupedStudents: Array.from(state.students.values())
                .filter(student => student.group === null).length,
            totalScore: state.students.size > 0
                ? Array.from(state.students.values())
                    .reduce((sum, student) => {
                        const studentTotal = student.studentWay.reduce((total, way) => {
                            const wayTotal = way.studentWayItems.reduce(
                                (waySum, item) => waySum + item.score,
                                0
                            );
                            return total + wayTotal;
                        }, 0);
                        return sum + studentTotal;
                    }, 0)
                : 0
        }),

        classData: (state): Class => ({
            groups: Array.from(state.groups.values())
        }),

        nextStudentId: (state) => {
            if (state.students.size === 0) return 0;
            return Math.max(...Array.from(state.students.keys())) + 1;
        },

        nextGroupId: (state) => {
            if (state.groups.size === 0) return 0;
            return Math.max(...Array.from(state.groups.keys())) + 1;
        }
    },

    actions: {
        createStudent(student: IStudent): number {
            const id = this.nextStudentId;
            this.students.set(id, student);
            return id;
        },

        createGroup(group: IGroup): number {
            const id = this.nextGroupId;
            this.groups.set(id, group);
            return id;
        },

        removeStudent(id: number): boolean {
            const student = this.students.get(id);
            if (!student) return false;

            if (student.group) {
                const group = student.group;
                const index = group.members.indexOf(student);
                if (index > -1) {
                    group.remove(index);
                }
            }

            this.students.delete(id);
            return true;
        },

        removeGroup(id: number): boolean {
            const group = this.groups.get(id);
            if (!group) return false;

            group.members.forEach(student => {
                student.group = null;
            });

            this.groups.delete(id);
            return true;
        },

        updateStudent(id: number, updates: Partial<IStudent>): boolean {
            const student = this.students.get(id);
            if (!student) return false;

            Object.assign(student, updates);
            return true;
        },

        updateGroup(id: number, updates: Partial<IGroup>): boolean {
            const group = this.groups.get(id);
            if (!group) return false;

            Object.assign(group, updates);
            return true;
        },

        addStudentToGroup(studentId: number, groupId: number): boolean {
            const student = this.students.get(studentId);
            const group = this.groups.get(groupId);

            if (!student || !group) return false;

            if (student.group && student.group !== group) {
                const oldGroup = student.group;
                const index = oldGroup.members.indexOf(student);
                if (index > -1) {
                    oldGroup.remove(index);
                }
            }

            group.add(student);
            return true;
        },

        removeStudentFromGroup(studentId: number, groupId: number): boolean {
            const student = this.students.get(studentId);
            const group = this.groups.get(groupId);

            if (!student || !group) return false;

            const index = group.members.indexOf(student);
            if (index > -1) {
                group.remove(index);
                return true;
            }

            return false;
        },

        setGroupMembers(groupId: number, studentIds: number[]): boolean {
            const group = this.groups.get(groupId);
            if (!group) return false;

            const students = studentIds
                .map(id => this.students.get(id))
                .filter((student): student is IStudent => student !== undefined);

            group.set(students);
            return true;
        },

        moveStudentToGroup(studentId: number, targetGroupId: number): boolean {
            const student = this.students.get(studentId);
            const targetGroup = this.groups.get(targetGroupId);

            if (!student || !targetGroup) return false;

            if (student.group) {
                const currentGroup = student.group;
                const index = currentGroup.members.indexOf(student);
                if (index > -1) {
                    currentGroup.remove(index);
                }
            }

            targetGroup.add(student);
            return true;
        },

        batchAddStudents(students: IStudent[]): number[] {
            return students.map(student => this.createStudent(student));
        },

        searchStudents(keyword: string): IStudent[] {
            const lowerKeyword = keyword.toLowerCase();
            return Array.from(this.students.values())
                .filter(student =>
                    student.name.toLowerCase().includes(lowerKeyword)
                );
        },

        getGroupTotalScore(group: IGroup): number {
            if (!group || group.members.length === 0) return 0;

            return group.members.reduce((sum, student) => {
                const studentTotal = student.studentWay.reduce((total, way) => {
                    return total + way.studentWayItems.reduce(
                        (waySum, item) => waySum + item.score, 0
                    );
                }, 0);
                return sum + studentTotal;
            }, 0);
        },

        setWays(ways: IWay[]) {
            this.ways = ways;
        },

        importData(data: { students: IStudent[], groups: IGroup[] }): void {
            this.students.clear();
            this.groups.clear();

            data.students.forEach(student => {
                this.createStudent(student);
            });

            data.groups.forEach(group => {
                this.createGroup(group);
            });
        },

        exportData() {
            return {
                students: this.allStudents,
                groups: this.allGroups
            };
        },

        reset(): void {
            this.students.clear();
            this.groups.clear();
        }
    }
});