import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../shared/services/task/task.service';
import { MensagemSnackService } from '../../shared/services/message/snack.service';
import { Router } from '@angular/router';
import { getCurrentUserData, removeUserData } from '../../utils/localStorage';

@Component({
  selector: 'app-profile-sidebar',
  standalone: false,
  templateUrl: './profile-sidebar.component.html',
  styleUrl: './profile-sidebar.component.css'
})
export class ProfileSidebarComponent implements OnInit {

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
    const userData = getCurrentUserData();
    this.userId = userData.user.id;
    this.userEmail = userData.user.email;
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
    this.taskService.listar(this.userId).subscribe({
      next: (tasks) => {
        this.totalTasks = tasks.length;
        this.completedTasks = tasks.filter(t => t.status === 'feito').length;
        this.pendingTasks = tasks.filter(t => t.status === 'pendente').length;
        this.isLoading = false;
      },
      error: () => {
        this.snackService.erro('Erro ao carregar dados do perfil.');
        this.isLoading = false;
      }
    });
  }
}
