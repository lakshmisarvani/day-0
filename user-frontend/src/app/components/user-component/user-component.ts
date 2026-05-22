import { ChangeDetectionStrategy, Component, ChangeDetectorRef } from '@angular/core'; // 1. Import ChangeDetectorRef
import { User } from '../../services/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
  changeDetection: ChangeDetectionStrategy.Default 
})
export class UserComponent {
  users: any[] = [];

  newUser = {
    name: '',
    email: '',
    password: ''
  };

  // 2. Inject ChangeDetectorRef into the constructor
  constructor(private userService: User, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data: any[]) => {
        this.users = data || [];
        this.cdr.detectChanges(); // Force UI sync on load
      },
      error: (err) => {
        console.error('Failed to load users:', err);
      }
    });
  }

  addUser() {
    this.userService.addUser(this.newUser).subscribe({
      next: (res: any) => {
        console.log('Backend response received:', res); // Log to verify the structural format

        // Fallback check: handle both direct object or nested data property
        const savedUser = res?.data || res; 

        if (savedUser) {
          // Push directly into array to bypass any DB delay fetching
          this.users = [...this.users, savedUser];
          
          // 3. FORCE Angular to repaint the template right now
          this.cdr.detectChanges(); 
        }

        // Clear form
        this.newUser = { name: '', email: '', password: '' };
      },
      error: (err) => {
        console.error('Failed to add user:', err);
        alert('Error adding user. Please try again.');
      }
    });
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.users = this.users.filter(u => u._id !== id); // Instant local delete layout update
        this.cdr.detectChanges(); // Force UI update
      },
      error: (err) => {
        console.error('Failed to delete user:', err);
      }
    });
  }
}