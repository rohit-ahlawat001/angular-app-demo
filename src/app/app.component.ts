import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {
  title = 'my-app';
loginScreen:boolean =false;
  // name: any;
  // email: any;
  // ratings: any;
  // recommend: any;
  // comments: any;
  privayPolicy: any;

  // Login form new
  username:any;
  email:any;
  password:any;
  confirmpassword:any;
  gender:any;
  skillA:any;
  skillR:any;
  skillV:any;
  country:any;
  termsConditions:any;  

  constructor(
    private toaster: ToastrService,
  ){}

  NgOnInit() {

  }
  // submitForm() {
  //   console.log('working');
  //   console.log('User Name', this.name);
  //   console.log('User Email', this.email);
  //   console.log('User Rating', this.ratings);
  //   console.log('User Recommendation', this.recommend);
  //   console.log('User Comments', this.comments);
  //   console.log('User Privay Policy', this.privayPolicy);


    
  // }
  loginSignUP(){
    console.log('Form Submitted', this.username , this.email , this.password , this.confirmpassword , this.gender, this.country, this.skillA,this.skillR ,this.skillV, this.termsConditions);
   alert('Registration Successful 🎉');
    setTimeout(() => {
    this.resetFormn();
    this.loginScreen = true;
    }, 500)
  }
  resetFormn(){
    this.username = this.email = this.password = this.confirmpassword = this.gender = this.country = this.skillA
    = this.skillR = this.skillV = '';
    this.termsConditions = false;
  }
}
