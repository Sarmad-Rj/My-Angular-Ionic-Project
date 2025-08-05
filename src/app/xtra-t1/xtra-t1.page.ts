import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-xtra-t1',
  templateUrl: './xtra-t1.page.html',
  styleUrls: ['./xtra-t1.page.scss'],
})
export class XtraT1Page implements OnInit {
  constructor(
    public alertController: AlertController,
    public toastController: ToastController,
    public router: Router
  ) {}

  ngOnInit() {}
  username: any;
  password: any;
  public showLoginButton: boolean = false;

  async login() {
    this.router.navigate(['insta']);
  }

  logData4(event?: any) {
    if (this.username === 'SARMAD') {
      if (this.password === '12345') {
        this.showLoginButton = true;
      }
    } else {
      this.showLoginButton = false;
    }
  }
}
// if (this.username === 'SARMAD') {
//   if (this.password === '12345') {
//     const toast = await this.toastController.create({
//       message: 'Login successful',
//       duration: 2000,
//       color: 'success',
//     });
//     toast.present();
//   } else {
//     const alert = await this.alertController.create({
//       header: 'Error',
//       message: 'Wrong password',
//       buttons: ['OK'],
//     });
//     alert.present();
//   }
// } else {
//   const alert = await this.alertController.create({
//     header: 'Error',
//     message: 'Wrong username',
//     buttons: ['OK'],
//   });
//   alert.present();
// }
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// if (this.username && this.password) {
//   const alert = await this.alertController.create({
//     header: '',
//     message: 'Successfully login',
//     buttons: [{ text: 'Okay' }],
//   });
//   await alert.present();
//   // Simulate a back end call.
//   setTimeout(() => {
//     this.showMessage('You are logged in!');
//     this.showLoginButton = true;
//   }, 2000);
// } else {
//   // this.showMessage('Please enter both username and password!');
// }
// }
// async signup() {
// const alert = await this.alertController.create({
//   header: 'Signing up',
//   message: 'Please wait...',
//   buttons: [{ text: 'Okay' }],
// });
// await alert.present();
// const credentials = {
//   username: this.username,
//   password: this.password,
// };
// localStorage.setItem('credentials', JSON.stringify(credentials));
// // this.showMessage(`Your account has been created for ${this.username}!`
// // + ` You can now log in.`);
// this.login();
// .
// .
// .
// .
// .
// .
// .
// .
// .
// checkPassword() {
//   if (this.password === '12345') {
//     this.showLoginButton = true;
//   } else {
//     this.showLoginButton = false;
//   }
// }
