import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { GuardsModule } from './guards/guards.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/taskdb'),
    UsersModule,
    TasksModule,
    AuthModule,
    GuardsModule,
  ],
})
export class AppModule {}
