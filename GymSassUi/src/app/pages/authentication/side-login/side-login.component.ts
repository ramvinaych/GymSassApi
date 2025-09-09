import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AccountService } from 'src/app/services/account.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-side-login',
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule],
  templateUrl: './side-login.component.html',
})
export class AppSideLoginComponent implements OnInit {
  form: FormGroup;
  constructor(private router: Router, private accountService: AccountService, private ts: ToastrService) { }
  ngOnInit(): void {
    this.form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required]),
    });
  }

  get f() {
    return this.form.controls;
  }

  submit() {
    console.log(this.form.value);
    const email = this.form.value.email ?? '';
    const password = this.form.value.password ?? '';
    this.accountService.login({ email, password }).subscribe({
      next: (response) => {
        if (response.success == true) {
          this.accountService.saveToken(response.data);
          this.ts.success('Login successful');
          this.router.navigate(['subscription']);
        } else {
          this.ts.warning(response.message)
          console.log('fgdgd')
        }

      },
      error: (error) => {
        // console.error('Login failed', error);
        this.ts.warning('Login failed', error)
      }
    });
  }
}
