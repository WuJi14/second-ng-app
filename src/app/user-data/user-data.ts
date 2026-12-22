import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-user-data',
  styleUrl: './user-data.scss',
  templateUrl: './user-data.html',
})
export class UserData {
  loading:boolean=false
  error='';
  users:any[]=[];
  http=inject(HttpClient);

  load(){
    alert("Hello");
    this.loading=true;
    this.error='';
    this.http.get<any>('https://jsonplaceholder.typicode.com/users').subscribe(
      {
        next: (data) => {this.users = data; this.loading = false; },
        error: () => {this.error = 'Fail to laod users'; this.loading = false; }
      }
    )
  }
}
