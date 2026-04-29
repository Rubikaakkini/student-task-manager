import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  task = '';

  tasks: any[] = [];

  addTask() {

    if(this.task.trim() !== '') {

      this.tasks.push({
        name: this.task,
        completed: false
      });

      this.task = '';
    }
  }

  toggleTask(index: number) {

    this.tasks[index].completed =
    !this.tasks[index].completed;
  }

  deleteTask(index: number) {

    this.tasks.splice(index, 1);
  }
}