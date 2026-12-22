import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  info = '';

  placeholder1: String = 'Enter Username';
  placeholder2: String = 'Enter Password';
  placeholder3: String = 'Confirm Password';

  user = {
    username: '',
    userpwd: '',
    confirm_pwd: '',
  };

  showInfo() {
    this.info = `Username = ${this.user.username}\nPassword = ${this.user.userpwd}\nConfirm Password = ${this.user.confirm_pwd}`;
    alert(this.info);
  }
}
