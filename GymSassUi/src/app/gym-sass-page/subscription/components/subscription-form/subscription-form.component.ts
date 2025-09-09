
import { DatePipe } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserSubscriptionService } from 'src/app/services/user-subscription.service';


@Component({
  selector: 'app-subscription-form',

  standalone: false,
  templateUrl: './subscription-form.component.html',
  styleUrl: './subscription-form.component.scss',
})
export class SubscriptionFormComponent implements OnInit {
  subscriptionForm!: FormGroup;
  private userSubscriptionService = inject(UserSubscriptionService);
  private datePipe = inject(DatePipe);
  private ts = inject(ToastrService);
  userSubList: any[] = []; 
  totalItems: number = 0;
  pageSize: number = 10;
  pageNumber: number = 1;
  search: string = '';
  id: number = 0;


  ngOnInit(): void {
    this.subscriptionForm = new FormGroup({
      id: new FormControl(0),
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required]),
      phoneNumber: new FormControl('', [Validators.required]),
      paymentStatus: new FormControl('', [Validators.required]),
      subscriptionStartDate: new FormControl('', [Validators.required]),
      subscriptionEndDate: new FormControl('', [Validators.required]),
      subscriptionType: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    })

    // this.getAllSubscriptionUsers(); 
    this.subscriptionPaging({ page: this.pageNumber, pageSize: this.pageSize,Search :this.search });
  }
  onSubmit() {
    if (this.subscriptionForm.valid) {
      console.log(this.subscriptionForm.value);
      alert('Subscription successful!');
    }
  }

  save(text: string): void {
    if (this.subscriptionForm.invalid) {
      this.subscriptionForm.markAllAsTouched();
      return
    }

    let payload:any
     payload = {
      name: this.subscriptionForm.controls['name'].value,
      email: this.subscriptionForm.controls['email'].value,
      phoneNumber: this.subscriptionForm.controls['phoneNumber'].value,
      password: this.subscriptionForm.controls['password'].value,
      paymentStatus: this.subscriptionForm.controls['paymentStatus'].value,
      subscriptionStartDate: this.subscriptionForm.controls['subscriptionStartDate'].value,
      subscriptionEndDate: this.subscriptionForm.controls['subscriptionEndDate'].value,
      subscriptionType: this.subscriptionForm.controls['subscriptionType'].value
    }

    if(text === 'save') { 
      payload.id = 0;
    }else{
     payload.id = this.subscriptionForm.controls['id'].value;
    }

    this.addSubscriptionUser(payload,text);

  }

  addSubscriptionUser(payload: any,text: string): void {
    this.userSubscriptionService.addSubscriptionUser(payload).subscribe({
      next: (res) => {
        if (res && res.success == true) {
          if(text === 'save') {
            this.ts.success('Subscription added And Password sent to user email successfully');
          } else {
            this.ts.success('Subscription updated successfully');
          }
          this.subscriptionForm.reset();
          this.id = 0;
          this.subscriptionPaging({ page: this.pageNumber, pageSize: this.pageSize, Search: this.search });
        }
      },
      error: (err) => {
        this.ts.warning(err.message || err);
      }
    });
  }

  getAllSubscriptionUsers(): void {
    this.userSubscriptionService.getAllSubscriptionUsers().subscribe({
      next: (res) => {
        if (res && res.success == true) {
          if(res.data && Array.isArray(res.data)) {
            console.log('All Subscription Users:', res.data);
            this.userSubList = res.data;
          }else{
            this.userSubList = [];
          }
        }else{
          this.ts.warning(res.Message || 'Failed to fetch subscription users');
          this.userSubList = [];
        }
      },
      error: (err) => {
        this.userSubList = [];
        this.ts.warning(err.message || err);
      }
    });
  }

  changePage(event : any){
    this.pageNumber = event;
    this.subscriptionPaging({ page: this.pageNumber, pageSize: this.pageSize, Search: this.search });
  }

  subscriptionPaging(payload: any): void {
    this.userSubscriptionService.subscriptionPagination(payload).subscribe({
      next: (res) => {
        if (res && res.success == true) {
          if(res.data && res.data.length > 0) {
           this.userSubList = res.data;
           this.totalItems = res.totalItems;
          }
     
        } else {
          this.ts.warning(res.Message || 'Failed to fetch subscription users');
          this.userSubList = [];
          this.totalItems = 0;
        }
      },
      error: (err) => {
        this.userSubList = [];
        this.totalItems = 0;
        this.ts.warning(err.message || err);
      }
    });
  }

  onchangePage(event: any): void {
    
    const selectedValue = event.target.value;
    this.pageSize = Number(selectedValue);
    this.subscriptionPaging({ page: this.pageNumber, pageSize: this.pageSize, Search: this.search });
  } 

  clearAll(){
    this.id = 0;
    this.subscriptionForm.reset();
  }

  edit(id: number): void {
    if (id) {
      this.id = id
      this.getSubscriptionUserById(id);
    } else {
      this.ts.warning('Invalid subscription user ID');
    }
  }

  getSubscriptionUserById(id: number): void {
    this.userSubscriptionService.getSubscriptionUserById(id).subscribe({
      next: (res) => {
        if (res && res.success == true) {
          // this.subscriptionForm.patchValue(res.data);
          this.subscriptionForm.controls['id'].patchValue(res.data.id);
          this.subscriptionForm.controls['name'].patchValue(res.data.name);
          this.subscriptionForm.controls['email'].patchValue(res.data.email);
          this.subscriptionForm.controls['phoneNumber'].patchValue(res.data.phoneNumber);
          this.subscriptionForm.controls['paymentStatus'].patchValue(res.data.paymentStatus);
          this.subscriptionForm.controls['subscriptionStartDate'].patchValue(this.datePipe.transform(res.data.subscriptionStartDate , 'yyyy-MM-dd'));
          this.subscriptionForm.controls['subscriptionEndDate'].patchValue(this.datePipe.transform(res.data.subscriptionEndDate , 'yyyy-MM-dd'));
          this.subscriptionForm.controls['subscriptionType'].patchValue(res.data.subscriptionType , 'yyyy-MM-dd');
        } else {
          this.ts.warning(res.Message || 'Failed to fetch subscription user');
        }
      },
      error: (err) => {
        this.ts.warning(err.message || err);
      }
    });
  }

  inActive(id: number): void {
    if (id) {
      this.userSubscriptionService.inActiveSubscriptionUser(id).subscribe({
        next: (res) => {
          if (res && res.success == true) {
            this.ts.success('Deleted successfully');
            this.subscriptionPaging({ page: this.pageNumber, pageSize: this.pageSize, Search: this.search });
          } else {
            this.ts.warning(res.Message || 'Failed to delete subscription user');
          }
        },
        error: (err) => {
          this.ts.warning(err.message || err);
        }
      });
    } else {
      this.ts.warning('Invalid subscription user ID');
    }
  }

}
