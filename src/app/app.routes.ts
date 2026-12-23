import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { ToDoList } from './to-do-list/to-do-list';
import { UserData } from './user-data/user-data';
import { ListData } from './list-data/list-data';

export const routes: Routes = [
  {path:'', component:Home},
  {path:'two-way', component:TwoWayBinding},
  {path:'todo', component:ToDoList},
  {path:'user-data', component:UserData},
  {path:'list-data', component:ListData}
];
