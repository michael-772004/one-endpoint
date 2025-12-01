import { prop, getModelForClass } from "@typegoose/typegoose";

export class Todo {
  @prop({ required: false })
  public id?: string;

  @prop({ required: true, trim: true })
  public title!: string;

  @prop({ required: false, trim: true })
  public description?: string;

  @prop({ default: false })
  public isCompleted?: boolean;

  @prop({ default: Date.now })
  public date?: Date;
}

export const TodoModel = getModelForClass(Todo);
