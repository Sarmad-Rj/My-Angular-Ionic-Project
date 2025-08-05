import { Component, OnInit } from '@angular/core';
import { AlertService } from '../service/alert.service';
import { ToastService } from '../service/toast.service';
@Component({
  selector: 'app-ts-task3',
  templateUrl: './ts-task3.page.html',
  styleUrls: ['./ts-task3.page.scss'],
})
export class TsTask3Page implements OnInit {
  constructor(
    public alertService: AlertService,
    public toastservice: ToastService
  ) {}
  public alrt = {
    header: 'This is a alert',
    message: 'This is a message',
    css: 'alrt',
  };
  public warn = {
    header: 'This is a warning',
    message: 'This is a warning message',
    css: 'warn',
  };
  public Suc = {
    header: 'Task is successfully completed',
    message: 'Congratulations... 🎉🎉🎉',
    css: 'Suc',
  };
  public t_Suc = {
    message: 'buy Successfully... 🎉🎉🎉',
    duration: 1000,
    color: 'success',
    position: 'bottom',
    icon: 'bag',
    // text: 'Okay',
  };
  public t_Err = {
    message: 'Sorry, Network is busy!',
    duration: 1500,
    color: 'danger',
    position: 'top',
    text: 'Retry',
  };
  public t_Well = {
    message: 'Welcome Buddy (❁´◡`❁)',
    duration: 5000,
    // color: 'secondary',
    position: 'top',
    css: 'center',
    // text: 'End',
  };
  showAlert() {
    // this.alertService.presentAlert();
    this.alertService.presentCustomAlert(this.alrt);
  }
  showWarn() {
    // this.alertService.presentAlert();
    this.alertService.presentCustomAlert(this.warn);
  }
  showSuc() {
    // this.alertService.presentAlert();
    this.alertService.presentCustomAlert(this.Suc);
  }
  showToastSuc() {
    this.toastservice.presentToast(this.t_Suc);
  }
  showToastErr() {
    this.toastservice.presentToast(this.t_Err);
  }
  showToastWell() {
    this.toastservice.presentToast(this.t_Well);
  }
  ngOnInit() {}
}
