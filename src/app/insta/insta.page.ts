import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-insta',
  templateUrl: './insta.page.html',
  styleUrls: ['./insta.page.scss'],
})
export class InstaPage implements OnInit {
  constructor(public router: Router) {}
  public test: any = [
    {
      id: 1,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Noor',
      img: './../../assets/5-img.avif',
    },
    {
      id: 2,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Usman',
      img: './../../assets/1-img.jpeg',
    },
    {
      id: 3,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Muneeb',
      img: './../../assets/2-img.jpeg',
    },
    {
      id: 4,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Sarmad',
      img: './../../assets/3-img.jpeg',
    },
    {
      id: 5,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'safdar',
      img: './../../assets/1-img.jpeg',
    },
    {
      id: 6,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Khan',
      img: './../../assets/2-img.jpeg',
    },
    {
      id: 7,
      avtimg: './../../assets/pfp/images.jpeg',
      name: 'Rehman',
      img: './../../assets/3-img.jpeg',
    },
  ];
  public g: any = 34;
  ngOnInit() {
    console.log(this.test[0].name);
    // console.warn(this.test[0].name);
    // console.error(this.test[0].name);
    // console.time(this.test[0].name); // it'll not show output at first call
    // console.time(this.test[0].name); // on 2nd call it'll tell with warning that output is alread exsits
    // console.timeEnd(this.test[0].name); // shows time in ms
    // console.timeLog(this.test[0].name); // same as timeEnd but with lil diff, and nhi samjh ayi
    // console.timeStamp(this.test[0].name); // nothing changed, This method does not display anything unless used in the inspector. Adds an event with the label label to the Timeline panel of the inspector.
    // console.clear(this.test[0].name);
    // console.count(this.test[0].name);
    // console.count(this.test[0].name);
    // console.count(this.test[0].name); // it'll count the output, like how many times is called it before
    // console.countReset(this.test[0].name);
    // console.debug(this.test[0].name); // no diff
    // console.dir(this.test[0].name); // no diff
    // console.dir(this.test[0].name); // no diff
    // console.dirxml(this.test[0].name); // no diff
    // console.dirxml(this.test[0].name); // no diff
    // console.group(this.test[0].name); // next consols ka group bna dega
    // console.groupCollapsed(this.test[0].name); // same as group but next all consols will remain collapsed
    // console.groupEnd(this.test[0].name); //pta nhi, error aa rha ha
    // console.info(this.test[0].name); // no diff
    // console.profile(this.test[0].name); // error, This method does not display anything unless used in the inspector. Starts a JavaScript CPU profile with an optional label.
    // console.table(this.test[0].name); // nothing changed
    // console.trace(this.test[0].name); // provid info about current code
    console.log(this.test[0].name);
  }

  goto() {
    this.router.navigate(['home1']);
  }
}
