import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'my-app';

  name: any;
  email: any;
  ratings: any;
  recommend: any;
  comments: any;
  privayPolicy: any;

  NgOnInit() {

  }
  submitForm() {
    console.log('working');
    console.log('User Name', this.name);
    console.log('User Email', this.email);
    console.log('User Rating', this.ratings);
    console.log('User Recommendation', this.recommend);
    console.log('User Comments', this.comments);
    console.log('User Privay Policy', this.privayPolicy);


    
  }
}
