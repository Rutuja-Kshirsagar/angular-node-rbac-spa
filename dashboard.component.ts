import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.ts',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any;
  records$: Observable<string[]> | undefined;
  allUsers$: Observable<any[]> | undefined;
  isLoading: boolean = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.user = this.userService.currentUserValue;
    
    // Showcase async processing using RxJS streams + async pipe in HTML
    if (this.user) {
      this.isLoading = true;
      
      // Inject a 2000ms delay explicitly to showcase UI async state handling
      this.records$ = this.userService.getUserRecords(this.user.id, 2000);
      
      if (this.user.role === 'Admin') {
        this.allUsers$ = this.userService.getAllUsers(2000);
      }
      
      // Turn off template spinner fallback contextually
      this.records$.subscribe({
        next: () => this.isLoading = false,
        error: () => this.isLoading = false
      });
    }
  }

  onLogout(): void {
    this.userService.logout();
    window.location.reload();
  }
}import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.ts',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any;
  records$: Observable<string[]> | undefined;
  allUsers$: Observable<any[]> | undefined;
  isLoading: boolean = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.user = this.userService.currentUserValue;
    
    // Showcase async processing using RxJS streams + async pipe in HTML
    if (this.user) {
      this.isLoading = true;
      
      // Inject a 2000ms delay explicitly to showcase UI async state handling
      this.records$ = this.userService.getUserRecords(this.user.id, 2000);
      
      if (this.user.role === 'Admin') {
        this.allUsers$ = this.userService.getAllUsers(2000);
      }
      
      // Turn off template spinner fallback contextually
      this.records$.subscribe({
        next: () => this.isLoading = false,
        error: () => this.isLoading = false
      });
    }
  }

  onLogout(): void {
    this.userService.logout();
    window.location.reload();
  }
}