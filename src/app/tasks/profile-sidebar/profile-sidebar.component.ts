import { Component, Input, OnInit } from '@angular/core';
import { TaskService } from '../../shared/services/task/task.service';
import { MensagemSnackService } from '../../shared/services/message/snack.service';
import { Router } from '@angular/router';
import { getCurrentUserData, removeUserData } from '../../utils/localStorage';
import { Task } from '../../shared/model/Task';

@Component({
  selector: 'app-profile-sidebar',
  standalone: false,
  templateUrl: './profile-sidebar.component.html',
  styleUrl: './profile-sidebar.component.css'
})
export class ProfileSidebarComponent implements OnInit {

  @Input() tasks: Task[] = [];

  isOpen = false;
  isLoading = false;

  userId = '';
  userName = '';
  userEmail = '';
  userCreatedAt = '';

  totalTasks = 0;
  completedTasks = 0;
  pendingTasks = 0;

  constructor(
    private taskService: TaskService,
    private snackService: MensagemSnackService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.userEmail = 'user@email.com';
    this.userName = 'John Doe';
    this.userCreatedAt = '01/01/2023';
  }

  get userFirstName(): string {
    return this.userName.split(' ')[0] ?? '';
  }

  openSidebar(): void {
    this.isOpen = true;
    this.fetchProfileData();
  }

  closeSidebar(): void {
    this.isOpen = false;
  }

  logout(): void {
    removeUserData();
    this.router.navigate(['/sign-in']);
  }

  private fetchProfileData(): void {
    this.isLoading = true;
    this.totalTasks = this.tasks.length;
    this.completedTasks = this.tasks.filter(t => t.status === 'feito').length;
    this.pendingTasks = this.tasks.filter(t => t.status === 'pendente').length;
    this.isLoading = false;
  }
}
