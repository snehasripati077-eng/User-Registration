import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  user = {
    name: '',
    email: '',
    age: '',
    course: ''
  };

  submitted = false;

  register() {
    this.submitted = true;
  }

  clearForm() {
    this.user = {
      name: '',
      email: '',
      age: '',
      course: ''
    };

    this.submitted = false;
  }
}
