import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-ts-task5-input-login',
  templateUrl: './ts-task5-input-login.page.html',
  styleUrls: ['./ts-task5-input-login.page.scss'],
})
export class TsTask5InputLoginPage implements OnInit {
  constructor(
    public alertController: AlertController,
    public toastController: ToastController
  ) {}

  ngOnInit() {}
  public username: any;
  public password: any;
  incorrectAttempts: number = 0;
  showCountdown: boolean = false;
  countdown: number = 30;

  async login() {
    console.log('userName: ', this.username);
    console.log('password: ', this.password);
    if (this.username === 'SARMAD') {
      if (this.password === 'XOXO') {
        const toast = await this.toastController.create({
          message: 'Login successful 🎉🎉🎉',
          position: 'top',
          duration: 4000,
          color: 'secondary',
        });
        toast.present();
      } else {
        // const alert = await this.alertController.create({
        //   header: 'Error',
        //   message: 'Your password is wrong!!',
        //   // cssClass: 'alrt',
        //   buttons: ['OK'],
        // });
        // alert.present();
        this.incorrectAttempts++;
        if (this.incorrectAttempts >= 3) {
          this.showCountdown = true;
          this.countdownTimer();
          this.incorrectAttempts = 0; // Reset attempts
          const alert = await this.alertController.create({
            // header: 'Error',
            message: `Too many wrong attempts!! Please wait for ${this.countdown}s`,
            // cssClass: 'alrt',
            buttons: ['OK'],
          });
          alert.present();
        } else if (this.incorrectAttempts < 3) {
          const alert = await this.alertController.create({
            header: 'Error',
            message: 'Your password is wrong!!',
            // cssClass: 'alrt',
            buttons: ['OK'],
          });
          alert.present();
        } else {
          // Move the button away on wrong credentials
        }
      }
    } else {
      const alert = await this.alertController.create({
        header: 'Error',
        message: 'Username is not available.',
        // cssClass: 'alrt',
        buttons: ['OK'],
      });
      alert.present();
    }
  }

  //----------------- tells both are wrong even if the one input is wrong ------------------//
  // async login() {
  //   if (this.username === 'Sarmad' && this.password === '12345a') {
  //     const toast = await this.toastController.create({
  //       message: 'Login successful',
  //       duration: 2000,
  //       color: 'success',
  //     });
  //     toast.present();
  //   } else {
  //     const alert = await this.alertController.create({
  //       header: 'Error',
  //       message: 'Wrong username or password',
  //       buttons: ['OK'],
  //     });
  //     alert.present();
  //   }
  // }

  passwordType: string = 'password';
  passwordIcon: string = 'eye-off';
  togglePasswordVisibility() {
    this.passwordType = this.passwordType === 'password' ? 'text' : 'password';
    this.passwordIcon = this.passwordIcon === 'eye-off' ? 'eye' : 'eye-off';
  }
  countdownTimer() {
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(interval);
        this.resetCountdown();
      }
    }, 1000);
  }

  resetCountdown() {
    this.showCountdown = false;
    this.countdown = 30;
  }
}
