import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubscriptionFormComponent } from './subscription/components/subscription-form/subscription-form.component';

const routes: Routes = [
  {
    path:'',
    loadChildren:()=>import('./subscription/subscription.module').then(m=> m.SubscriptionModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GymSassPageRoutingModule { }
