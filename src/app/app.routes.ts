import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { ToDoList } from './to-do-list/to-do-list';

export const routes: Routes = [
  {path:'', component:Home},
  {path:'two-way', component:TwoWayBinding},
  {path:'todo', component:ToDoList}
];
