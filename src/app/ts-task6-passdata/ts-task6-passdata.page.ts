import { Component, OnInit } from '@angular/core';
import { ItemReorderEventDetail } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-ts-task6-passdata',
  templateUrl: './ts-task6-passdata.page.html',
  styleUrls: ['./ts-task6-passdata.page.scss'],
})
export class TsTask6PassdataPage implements OnInit {
  constructor(private alertController: AlertController) {}

  ngOnInit() {}
  items = ['Sarmad', 'Javad', 'Ahsan', 'Ali'];

  addItem(newItem: string) {
    this.items.push(newItem);
  }
  handleReorder(ev: CustomEvent<ItemReorderEventDetail>) {
    // The `from` and `to` properties contain the index of the item
    // when the drag started and ended, respectively
    console.log('Dragged from index', ev.detail.from, 'to', ev.detail.to);

    // Finish the reorder and position the item in the DOM based on
    // where the gesture ended. This method can also be called directly
    // by the reorder group
    ev.detail.complete();
  }
  remove(s: any) {
    const index = this.items.indexOf(s);
    if (index > -1) {
      this.items.splice(index, 1);
    }
  }
  async edit(item: any) {
    const alert = await this.alertController.create({
      header: 'Edit the name',
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder: 'Enter new name',
          value: item,
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            // console.log('Alert canceled');
          },
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: (data) => {
            // console.log('Alert confirmed');
            const index = this.items.indexOf(item);
            if (index > -1) {
              this.items[index] = data.name; // replace the old name with the new name
            }
          },
        },
      ],
    });

    await alert.present();
  }
}
