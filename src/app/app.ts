import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegisterService } from './services/register.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  users: any[] = [];

  user = {
    name: '',
    email: '',
    mobile: ''   // ✅ MUST match backend property
  };

  constructor(private registerService: RegisterService) {}

  ngOnInit() {
    this.loadUsers();
  }

  register() {
    this.registerService.register(this.user).subscribe(() => {
      alert("Registered Successfully");

      this.user = { name: '', email: '', mobile: '' };

      this.loadUsers();
    });
  }

  loadUsers() {
    this.registerService.getUsers().subscribe(data => {
      this.users = data;
    });
  }
}