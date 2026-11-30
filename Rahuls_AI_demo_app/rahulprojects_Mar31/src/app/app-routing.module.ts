import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RahulAIComponent } from './rahul-ai/rahul-ai.component';

const routes: Routes = [
  { path: 'rahul-ai', component: RahulAIComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
