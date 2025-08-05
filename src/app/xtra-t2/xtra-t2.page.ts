import { Component, OnInit } from '@angular/core';
import { NavController, AlertController } from '@ionic/angular';
@Component({
  selector: 'app-xtra-t2',
  templateUrl: './xtra-t2.page.html',
  styleUrls: ['./xtra-t2.page.scss'],
})
export class XtraT2Page implements OnInit {
  constructor(
    public alertController: AlertController,
    private navCtrl: NavController
  ) {}
  ngOnInit() {}
  // passwordAttempts = 0;
  // showCountdown = false;
  // countdown = 30;
  // showAlert = false;

  // showHide(passwordInput: any) {
  //   passwordInput.type =
  //     passwordInput.type === 'password' ? 'text' : 'password';
  // }

  // login() {
  //   const password = (<HTMLInputElement>(
  //     document.getElementById('passwordInput')
  //   )).value;
  //   if (password !== '12345') {
  //     this.passwordAttempts++;
  //     if (this.passwordAttempts > 3) {
  //       this.showAlert = true;
  //       this.showCountdown = true;
  //       const countdownInterval = setInterval(() => {
  //         this.countdown--;
  //         if (this.countdown === 0) {
  //           clearInterval(countdownInterval);
  //           this.showCountdown = false;
  //           this.passwordAttempts = 0;
  //           this.countdown = 30;
  //         }
  //       }, 1000);
  //     }
  //   }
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
  // .
  username: any;
  password: any;
  incorrectAttempts: number = 0;
  showCountdown: boolean = false;
  countdown: number = 30;
  async login() {
    if (this.username === 'SARMAD' && this.password === '12345') {
      // Successful login
      console.log('Login successful!');
    } else {
      this.incorrectAttempts++;
      if (this.incorrectAttempts >= 3) {
        this.showCountdown = true;
        this.countdownTimer();
        this.incorrectAttempts = 0; // Reset attempts
      } else {
        // Move the button away on wrong credentials
      }
    }
  }

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'Wait 30 seconds',
      subHeader: 'You have reached the maximum number of incorrect attempts.',
      message: 'Please wait and try again.',
    });

    await alert.present();

    const { role } = await alert.onDidDismiss();
    if (role === 'backdrop') {
      this.resetCountdown();
    }
  }

  countdownTimer() {
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(interval);
        this.resetCountdown();
      }
    }, 3000);

    this.presentAlert();
  }

  resetCountdown() {
    this.showCountdown = false;
    this.countdown = 30;
  }
}
