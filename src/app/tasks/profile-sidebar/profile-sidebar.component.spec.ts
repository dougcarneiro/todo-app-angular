import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ProfileSidebarComponent } from './profile-sidebar.component';
import { TaskService } from '../../shared/services/task/task.service';
import { MensagemSnackService } from '../../shared/services/message/snack.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { Task } from '../../shared/model/Task';
import { MaterialModule } from '../../shared/modules/material.module';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

const mockTaskService = {
  listar: jasmine.createSpy('listar').and.returnValue(of([]))
};

const mockSnackService = {
  erro: jasmine.createSpy('erro')
};

const mockRouter = {
  navigate: jasmine.createSpy('navigate')
};

describe('ProfileSidebarComponent', () => {
  let component: ProfileSidebarComponent;
  let fixture: ComponentFixture<ProfileSidebarComponent>;

  beforeEach(() => {
    localStorage.setItem('accessToken', 'fake-token');
    localStorage.setItem('userId', 'user-123');

    mockTaskService.listar.calls.reset();
    mockTaskService.listar.and.returnValue(of([]));

    TestBed.configureTestingModule({
      declarations: [ProfileSidebarComponent],
      imports: [MaterialModule, CommonModule, NoopAnimationsModule],
      providers: [
        { provide: TaskService, useValue: mockTaskService },
        { provide: MensagemSnackService, useValue: mockSnackService },
        { provide: Router, useValue: mockRouter },
      ]
    });

    fixture = TestBed.createComponent(ProfileSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should read userId from localStorage on init', () => {
    expect(component.userId).toBe('user-123');
  });

  it('should start with drawer closed', () => {
    expect(component.isOpen).toBeFalse();
  });

  it('openSidebar() sets isOpen to true and fetches data', fakeAsync(() => {
    const allTasks: Task[] = [
      { id: 1, status: 'feito', removido: false },
      { id: 2, status: 'pendente', removido: false },
      { id: 3, status: 'feito', removido: false },
    ];
    mockTaskService.listar.and.returnValue(of(allTasks));

    component.openSidebar();
    tick();

    expect(component.isOpen).toBeTrue();
    expect(component.totalTasks).toBe(3);
    expect(component.completedTasks).toBe(2);
    expect(component.pendingTasks).toBe(1);
    expect(component.isLoading).toBeFalse();
  }));

  it('closeSidebar() sets isOpen to false', () => {
    component.isOpen = true;
    component.closeSidebar();
    expect(component.isOpen).toBeFalse();
  });

  it('logout() clears localStorage and navigates to /sign-in', () => {
    component.logout();
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('userId')).toBeNull();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-in']);
  });

  it('userFirstName returns only the first word of the name', () => {
    component.userName = 'João Silva';
    expect(component.userFirstName).toBe('João');
  });

  it('userFirstName returns empty string when userName is empty', () => {
    component.userName = '';
    expect(component.userFirstName).toBe('');
  });
});
