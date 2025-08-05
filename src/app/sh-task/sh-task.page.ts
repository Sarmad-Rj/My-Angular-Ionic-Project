import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sh-task',
  templateUrl: './sh-task.page.html',
  styleUrls: ['./sh-task.page.scss'],
})
export class ShTaskPage implements OnInit {
  constructor(public router: Router) {}

  ngOnInit() {}
  sh_task1() {
    this.router.navigate(['sh-task1-modal']);
  }
}
