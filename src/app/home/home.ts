import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { jsonData } from '../../model';
import { JsonService } from '../json-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  users: jsonData[] = [];

  newUser: jsonData = {
    id: 0,
    name: '',
    email: '',
    isActive: false,
  };

  service = inject(JsonService);

  ngOnInit() {
    this.getUsers();
  }

  // GET USERS
  getUsers() {
    this.service.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (error) => {
        alert(error.message || 'Error fetching data');
      },
    });
  }

  // EDIT USER (load into form)
  editUser(user: jsonData) {
    this.newUser = { ...user };
  }

  // ADD OR UPDATE
  addUserOrUpdate() {
    if (this.newUser.id) {
      // UPDATE
      this.service.updateUser(this.newUser).subscribe({
        next: () => {
          alert('User updated successfully');
          this.getUsers();
          this.resetForm();
        },
        error: (error) => {
          alert(error.message || 'Error updating user');
        },
      });
    } else {
      // ADD
      this.service.addUser(this.newUser).subscribe({
        next: () => {
          alert('User added successfully');
          this.getUsers();
          this.resetForm();
        },
        error: (error) => {
          alert(error.message || 'Error adding user');
        },
      });
    }
  }

  patchUserStatus(id: number, currentStatus: boolean) {
    this.service.patchUserStatus(id, !currentStatus).subscribe({
      next: () => {
        alert('Status updated successfully');
        this.getUsers();
      },
      error: (error) => {
        alert(error.message || 'Error updating status');
      },
    });
  }

  // RESET FORM
  resetForm() {
    this.newUser = {
      id: 0,
      name: '',
      email: '',
      isActive: false,
    };
  }
}
