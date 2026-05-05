import { IStudent, IGroup } from "./types";

export class Group implements IGroup {
  name: string;
  members: IStudent[];
  constructor(name: string, members: IStudent[] = []) {
    this.members = members;
    this.name = name;
  }
  add(member: IStudent) {
    this.members.push(member)
  }
  remove(index: number) {
    this.members.splice(index, 1);
  }
  set(members: IStudent[]) {
    this.members = members
  }
}
