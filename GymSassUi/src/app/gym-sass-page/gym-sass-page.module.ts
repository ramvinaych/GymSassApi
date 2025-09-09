import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GymSassPageRoutingModule } from './gym-sass-page-routing.module';
import { SubscriptionFormComponent } from './subscription/components/subscription-form/subscription-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    GymSassPageRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class GymSassPageModule { }
