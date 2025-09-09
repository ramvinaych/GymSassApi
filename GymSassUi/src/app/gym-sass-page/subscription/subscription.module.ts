import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { SubscriptionRoutingModule } from './subscription-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SubscriptionFormComponent } from './components/subscription-form/subscription-form.component';
import { PaginationComponent } from 'src/app/common-component/pagination/pagination.component';


@NgModule({
  declarations: [SubscriptionFormComponent],
  imports: [
    CommonModule,
    SubscriptionRoutingModule,
    ReactiveFormsModule,
    PaginationComponent,
    FormsModule
  ],
  providers:[DatePipe]
})
export class SubscriptionModule { }
