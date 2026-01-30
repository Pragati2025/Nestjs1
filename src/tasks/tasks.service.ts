import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task } from './schemas/task.schema';
import { Model } from 'mongoose';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<Task>) {}

  async create(data: Partial<Task>) {
    const task = new this.taskModel(data);
    return task.save();
  }

  async findAll(userId: string) {
    return this.taskModel.find({ userId });
  }

  async update(id: string, data: Partial<Task>) {
    return this.taskModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return this.taskModel.findByIdAndDelete(id);
  }
}
