export interface IGroup {
    name: string;
    members: IStudent[];
    add(student: IStudent): void
    set(students: IStudent[]): void
    remove(index: number): void
}

export interface IStudent {
    name: string
    studentWay: IStudentWay[]
    group: IGroup | null
    setGroup(group: IGroup): void,
    getScore(): number,
    findItemIndex(wayLabel: string, itemLabel: string): { wayIndex: number, itemIndex: number } | null,
    findWayIndex(wayLabel: string): number | null
}

export interface Class {
    groups: IGroup[]
}

export interface IWay {
    display: string,
    label: string,
    wayItems: string[]
}

export interface IStudentWay {
    display: string,
    label: string,
    studentWayItems: IStudentWayItem[]
}

export interface IStudentWayItem {
    wayItem: string,
    score: number
}
